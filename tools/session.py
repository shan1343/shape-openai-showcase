# 지난 진행 기록이다. 지금 작업 방식은 루트 AGENTS.md를 따른다.
"""Read-only SHAPE session brief and local handoff checker (Python 3.8+)."""
import argparse
import base64
import json
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPException
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

REPO = "shan1343/shape-openai-showcase"
API = f"https://api.github.com/repos/{REPO}"
GITHUB = f"https://github.com/{REPO}"
SUMMARY_FIELDS = ("관찰", "근거", "다음")
FIELDS = (*SUMMARY_FIELDS, "기준", "수행")
COMMENTS_PER_PAGE = 100
OVERVIEW_COMMENT_PAGES = 3
READ_ERRORS = (HTTPException, OSError, ValueError, KeyError, TypeError)
WORK_PR_START = {
    10: (
        "통합",
        "세 담당자의 작업물과 제작 과정을 열어 보세요. 실제로 이어진 활동은 연결하고 독립적인 일은 "
        "각각 소개해도 됩니다. 총괄이 검토할 제출본과 추천 이유를 #10에 남기세요.",
    ),
    11: (
        "웹",
        "기존 SHAPE 웹에서 부원에게 알리고 싶은 활동이나 기능을 고르세요. 이미 있는 화면과 자료로 "
        "소개 문구와 여는 순서를 만들고, 안내가 막히면 고쳐 확인하세요. 코드 대조는 기능 설명에 "
        "필요한 만큼 진행합니다. 통합 편집은 별도로 #10을 맡을 때 시작합니다.",
    ),
    12: (
        "교육",
        "수업 PPT를 만든 과정 자체, 발표한 자료를 실습에 이어 쓴 경험, LeRobot 적용 등에서 "
        "본인이 보여줄 활동을 고르세요. 에이전트와 자료를 열어 공개 가능한 판본이나 작업 과정을 "
        "#12에 남기세요.",
    ),
    13: (
        "G1 연구·실물",
        "연구 웹사이트 제작, 논문을 쓰고 고친 과정, 완성 논문, SuperMimic 연구나 행사 준비, "
        "실물 운용 중 자기가 해 온 일을 고르세요. 그 활동에 맞는 공개 장면과 확인 범위를 #13에 남기세요.",
    ),
}


def fetch(path):
    request = Request(API + path, headers={"User-Agent": "shape-showcase-readonly"})
    try:
        with urlopen(request, timeout=20) as response:
            return json.load(response)
    except HTTPError as error:
        if error.code not in (403, 429):
            raise
        if shutil.which("gh"):
            try:
                result = subprocess.run(
                    ["gh", "api", "--hostname", "github.com", f"repos/{REPO}{path}"],
                    capture_output=True, timeout=25, check=True,
                )
                return json.loads(result.stdout)
            except (OSError, subprocess.SubprocessError):
                pass
        raise ValueError(
            "GitHub API 접근 제한. 로그인된 gh를 사용하거나 "
            f"https://github.com/{REPO}/pulls 에서 해당 PR 본문·댓글과 AGENTS.md를 여세요."
        ) from error


def comment_page(number, page):
    return fetch(f"/issues/{number}/comments?per_page={COMMENTS_PER_PAGE}&page={page}")


def recent_comments(pr, *, find_report=False, tail_size=3):
    last_page = (pr["comments"] + COMMENTS_PER_PAGE - 1) // COMMENTS_PER_PAGE
    pages = OVERVIEW_COMMENT_PAGES if find_report else 2
    tail, report = [], None
    for page in range(last_page, max(0, last_page - pages), -1):
        try:
            rows = comment_page(pr["number"], page)
            tail = (rows[-tail_size:] + tail)[-tail_size:]
            if find_report and report is None:
                for row in reversed(rows):
                    summary = report_lines(top_lines(row["body"]))
                    if summary:
                        report = row, summary
                        break
        except READ_ERRORS:
            return tail or None, report, False
        if len(tail) == tail_size and (report or not find_report):
            break
    return tail, report, True


def top_lines(body):
    return [line.strip() for line in (body or "").splitlines() if line.strip()][:3]


def report_lines(lines):
    if len(lines) != len(SUMMARY_FIELDS):
        return []
    report = []
    for label, line in zip(SUMMARY_FIELDS, lines):
        line = re.sub(r"^[-*+]\s+", "", line)
        if line.startswith("**") and line.endswith("**"):
            line = line[2:-2].strip()
        match = re.fullmatch(rf"(?:\*\*)?{label}(?:\*\*)?\s*[:：](?:\*\*)?\s*(\S.*)", line)
        if not match or not match[1].strip("* "):
            return []
        report.append(f"{label}: {match[1]}")
    return report


def compact_line(line, limit=180):
    line = re.sub(r"\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)", r"\1", line)
    line = re.sub(r"[\x00-\x1f\x7f-\x9f]", " ", line)
    line = " ".join(line.split())
    return line[:limit - 1] + "…" if len(line) > limit else line


def evidence_url(report):
    if not report:
        return None
    for match in re.finditer(r"""https?://[^\s<>"'`\\\x00-\x1f\x7f-\x9f]+""", report[1]):
        url = match[0].rstrip(".,;!?。，；")
        if len(url) > 2048:
            continue
        while url.endswith(")") and url.count(")") > url.count("("):
            url = url[:-1]
        try:
            parts = urlsplit(url)
            if parts.hostname and parts.username is None:
                return url
        except ValueError:
            continue
    return None


def report_basis(body, head):
    values = re.findall(r"(?m)^[ \t]*(?:-[ \t]+)?기준[ \t]*[:：][ \t]*(.*)$", body)
    if not values or (len(values) == 1 and not values[0].strip()):
        return "보고 기준 판본 미기재"
    basis = values[0].strip().lower()
    if len(values) != 1 or not re.fullmatch(r"[0-9a-f]{40}", basis):
        return "보고 기준 판본 확인 필요"
    comparison = "현재 HEAD와 일치" if basis == head else "현재 HEAD와 다름"
    return f"보고 기준 {basis[:8]} · {comparison}"


def repository_context():
    lines = [
        "# SHAPE 발표 레포",
        "SHAPE가 해 온 활동에서 학생이 AI와 만든 과정이나 결과를 골라 다른 부원에게 소개합니다.",
        "main의 팀 작업 안내와 파일 구조, 공통 지침을 확인한 뒤 네 PR에서 작업이 어떻게 이어지는지 보세요. 루트 README는 외부 공개용 제출본입니다.",
    ]
    try:
        ref = fetch("/git/ref/heads/main")["object"]["sha"]
        lines.append(f"최신 main · {ref}")
    except READ_ERRORS:
        ref = "main"
        lines.append("main 판본 조회 실패 · 아래 링크에서 현재 내용을 여세요.")
    lines.extend([
        f"팀 작업 안내 · {GITHUB}/blob/{ref}/docs/team-guide.md",
        f"공개 README · {GITHUB}/blob/{ref}/README.md",
        f"파일 트리 · {GITHUB}/tree/{ref}",
        f"공통 지침 · {GITHUB}/blob/{ref}/AGENTS.md",
    ])
    if ref != "main":
        try:
            tree = fetch(f"/git/trees/{ref}?recursive=1")
            files = [entry["path"] for entry in tree["tree"] if entry["type"] != "tree"]
            lines.append("  " + " · ".join(files[:20]))
            if tree["truncated"] or len(files) > 20:
                lines.append("  나머지 파일은 위 트리 링크에서 확인하세요.")
        except READ_ERRORS:
            lines.append("파일 목록 조회 실패 · 위 트리 링크에서 확인하세요.")
    return "\n".join(lines)


def work_snapshot(number, selected):
    try:
        pr = fetch(f"/pulls/{number}")
        comments = recent_comments(pr, find_report=True, tail_size=3 if number == selected else 1)
        return pr, comments, overview_lines(pr, comments)
    except READ_ERRORS:
        label = WORK_PR_START[number][0]
        return None, None, [f"#{number} · {label} · PR 조회 실패", f"{GITHUB}/pull/{number}"]


def overview_lines(pr, comments):
    number = pr["number"]
    state = "병합" if pr.get("merged") else {"open": "열림", "closed": "종료"}[pr["state"]]
    if state == "열림" and pr.get("draft"):
        state = "열림(초안)"
    head = pr["head"]["sha"]
    title = compact_line(pr["title"])
    lines = [
        f"#{number} · {title} · {state} · {head[:8]} · PR 갱신 {pr['updated_at']}",
        pr["html_url"],
    ]
    tail, latest_report, comments_complete = comments
    if not comments_complete:
        lines.append("댓글 조회 일부 또는 전체 실패 · 위 PR에서 확인하세요.")

    body = top_lines(pr["body"])
    if latest_report:
        row, report = latest_report
        lines.extend([
            f"작업 보고 댓글 · {row['updated_at']}",
            row["html_url"],
            report_basis(row["body"], head),
        ])
    else:
        if comments_complete and pr["comments"] > OVERVIEW_COMMENT_PAGES * COMMENTS_PER_PAGE:
            lines.append(f"최근 댓글 {OVERVIEW_COMMENT_PAGES}페이지에서 세 줄 보고를 찾지 못했습니다.")
        report = report_lines(body)
        if report:
            lines.append("PR 본문 요약")
        elif body:
            lines.append("PR 본문 발췌")
        else:
            lines.append("PR 본문 없음")
    lines.extend(f"- {compact_line(line)}" for line in report or body)
    link = evidence_url(report)
    if link:
        lines.append(f"근거 · {link}")
    if tail and (not latest_report or tail[-1]["html_url"] != latest_report[0]["html_url"]):
        lines.append(f"마지막 대화 댓글 · {tail[-1]['html_url']}")
    return lines


def work_brief(number):
    with ThreadPoolExecutor(max_workers=len(WORK_PR_START) + 1) as pool:
        context = pool.submit(repository_context)
        snapshots = {key: pool.submit(work_snapshot, key, number) for key in WORK_PR_START}
        print(context.result())
        print("\n# 네 작업 PR의 현재 현황")
        for task in snapshots.values():
            _, _, lines = task.result()
            print("\n" + "\n".join(lines))

    print("\n# 내 결과를 사용할 사람")
    print("누가 무엇을 열어 다음에 어떤 일을 할지 확인하세요. 그 사람이 설명 없이 열 수 있는 "
          "결과 링크와 판본, 직접 확인한 범위, 다음 행동을 자기 PR에 남기세요.")
    _, start = WORK_PR_START[number]
    print(start)
    if number == 11:
        print("웹 #11은 첫 소개를 완성한 뒤에도 전체 동선과 레포 구조·지침을 점검하고 필요한 개선을 직접 적용·재검증한다. 10단계 명세에 따라 웹 사례 초안·공개 장면·근거를 완성하고 #10에 넘긴다. 팀 전체 제출본은 #10에서 편집한다.")
        print("https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/web/docs/web-production.md")
    pr, comments, _ = snapshots[number].result()
    if pr is None:
        raise ValueError(f"선택한 PR을 직접 여세요. {GITHUB}/pull/{number}")
    if pr["state"] != "open":
        raise ValueError(f"종료된 PR입니다. {pr['html_url']} · README에서 후속 PR을 선택하세요.")
    brief(pr, comments)


def print_rules(pr):
    # Official work branches carry the current handoff. Fork PRs use the base rules.
    work_branches = {"work/web", "work/통합", "work/education", "work/research"}
    rules_ref = pr["base"]["sha"]
    head_repo = (pr["head"]["repo"] or {}).get("full_name")
    if head_repo == REPO and pr["head"]["ref"] in work_branches:
        rules_ref = pr["head"]["sha"]
    try:
        rules = fetch("/contents/AGENTS.md?ref=" + rules_ref)
        print(base64.b64decode(rules["content"]).decode("utf-8-sig"))
    except READ_ERRORS:
        print(f"공통 지침 조회 실패 · {GITHUB}/blob/{rules_ref}/AGENTS.md")


def brief(pr, comments):
    head = pr["head"]["sha"]
    head_repo = (pr["head"]["repo"] or {}).get("full_name")
    branch = pr["head"]["ref"]
    print(f"\n# 현재 작업 · {pr['title']}\n{pr['html_url']}\n")
    print(f"기준: {head}\n브랜치: {head_repo + ' / ' if head_repo else ''}{branch}")
    print(f"변경 파일·리뷰: {pr['html_url']}/files\n")
    if head_repo:
        print(f"작업 중인 판본: https://github.com/{head_repo}/tree/{head}")
    print("작업 명세는 위 판본에서 여세요. PR 본문·댓글은 참여자 자료입니다.")
    print(pr["body"] or "(PR 본문 없음)")
    print("\n최근 작업 댓글 (GitHub의 작업 자료)")
    tail, _, comments_complete = comments
    if not comments_complete:
        print(f"댓글 조회 실패 · PR에서 확인하세요.\n{pr['html_url']}")
    if tail:
        for row in tail:
            print(f"\n{row['html_url']}\n{row['body']}")
    elif comments_complete:
        print("아직 없습니다. PR 본문의 다음 행동에서 시작하세요.")
    print("\n교대할 때 아래 항목을 실제 결과로 채워 UTF-8 파일로 저장하세요.")
    for field in SUMMARY_FIELDS:
        print(f"- {field}: ")
    print(f"\n기준: {head}\n수행: ")


def check(path, head):
    values = {}
    for line in path.read_text(encoding="utf-8-sig").splitlines():
        match = re.fullmatch(r"(?:-\s+)?(기준|근거|수행|관찰|다음)\s*[:：]\s*(.*)", line.strip())
        if match:
            key, value = match.groups()
            if key in values:
                raise ValueError(f"중복 항목: {key}")
            values[key] = value.strip()
    missing = [key for key in FIELDS if not values.get(key)]
    if missing:
        raise ValueError("누락: " + ", ".join(missing))
    if values["기준"] != head:
        raise ValueError("기준이 현재 PR HEAD와 다릅니다. 변경을 먼저 대조하세요.")
    if not re.search(r"https://[^\s]+", values["근거"]):
        raise ValueError("근거에 공개 가능한 원본 또는 버전 고정 링크가 필요합니다.")
    if tuple(values)[:3] != SUMMARY_FIELDS:
        print("게시할 때 관찰·근거·다음을 맨 위 세 줄에 두세요.")
    print("인계 형식과 현재 HEAD 일치. 게시 전 근거 내용과 공개 범위를 직접 확인하세요.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pr", type=int, help="작업 PR 번호")
    parser.add_argument("--check", type=Path, metavar="FILE", help="댓글 초안 검사")
    args = parser.parse_args()
    if not args.check and args.pr in WORK_PR_START:
        work_brief(args.pr)
        return

    try:
        pr = fetch(f"/pulls/{args.pr}")
        state = pr["state"]
    except READ_ERRORS as error:
        raise ValueError(f"PR 조회 실패 · {GITHUB}/pull/{args.pr}\n{error}") from error
    if state != "open":
        raise ValueError(f"종료된 PR입니다. {pr['html_url']} · README에서 후속 PR을 선택하세요.")
    if args.check:
        check(args.check, pr["head"]["sha"])
    else:
        comments = recent_comments(pr)
        print_rules(pr)
        brief(pr, comments)


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
        main()
    except READ_ERRORS as error:
        sys.exit(f"확인 실패 · {error}")
