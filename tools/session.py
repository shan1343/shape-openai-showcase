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
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

REPO = "shan1343/shape-openai-showcase"
API = f"https://api.github.com/repos/{REPO}"
SUMMARY_FIELDS = ("관찰", "근거", "다음")
FIELDS = (*SUMMARY_FIELDS, "기준", "수행")
COMMENTS_PER_PAGE = 100
OVERVIEW_COMMENT_PAGES = 3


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


def snapshot(number):
    pr = fetch(f"/pulls/{number}")
    if pr["state"] != "open":
        raise ValueError("종료된 PR입니다. README에서 후속 PR을 선택하세요.")
    # Fetch the last page of conversation comments, including pagination past 100.
    tail = []
    page = 1
    while pr["comments"]:
        try:
            rows = comment_page(number, page)
            tail = (tail + rows)[-3:]
        except (HTTPException, OSError, ValueError, TypeError):
            if number == 10:
                return pr, None
            raise
        if len(rows) < COMMENTS_PER_PAGE:
            break
        page += 1
    return pr, tail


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


def overview_lines(number):
    url = f"https://github.com/{REPO}/pull/{number}"
    try:
        pr = fetch(f"/pulls/{number}")
        state = "병합" if pr.get("merged") else {"open": "열림", "closed": "종료"}[pr["state"]]
        if state == "열림" and pr.get("draft"):
            state = "열림(초안)"
        head = pr["head"]["sha"]
        heading = f"#{number} · {compact_line(pr['title'])} · {state} · {head[:8]}"
        body = top_lines(pr["body"])
        updated = pr["updated_at"]
        # GitHub returns oldest comments first. Start at the last page indicated by the PR count.
        last_page = (pr["comments"] + COMMENTS_PER_PAGE - 1) // COMMENTS_PER_PAGE
    except (HTTPException, OSError, ValueError, KeyError, TypeError):
        return [f"#{number} · PR 조회 실패", url]

    lines = [heading, url, f"PR 갱신 {updated}"]
    latest_url = None
    report_url = None
    report = []
    first_page = max(1, last_page - OVERVIEW_COMMENT_PAGES + 1)
    try:
        for page in range(last_page, first_page - 1, -1):
            rows = comment_page(number, page)
            if rows and latest_url is None:
                latest_url = rows[-1]["html_url"]
            for row in reversed(rows):
                report = report_lines(top_lines(row["body"]))
                if report:
                    updated = row["updated_at"]
                    basis = report_basis(row["body"], head)
                    report_url = row["html_url"]
                    lines.extend([f"작업 보고 댓글 · {updated}", report_url, basis])
                    break
            if report_url:
                break
        if not report_url and first_page > 1:
            lines.append(f"최근 댓글 {OVERVIEW_COMMENT_PAGES}페이지에서 세 줄 보고를 찾지 못했습니다.")
    except (HTTPException, OSError, ValueError, KeyError, TypeError):
        lines.append("댓글 조회 실패 · 위 PR에서 확인하세요.")

    if not report_url:
        report = report_lines(body)
        if report:
            lines.append("PR 본문 요약")
        elif body:
            lines.append("세 줄 요약 없음 · PR 본문 발췌")
        else:
            lines.append("세 줄 요약과 PR 본문 없음")
    lines.extend(f"- {compact_line(line)}" for line in report or body)
    link = evidence_url(report)
    if link:
        lines.extend(["근거 링크", link])
    if latest_url and latest_url != report_url:
        lines.extend(["마지막 대화 댓글", latest_url])
    return lines


def integration_overview():
    print("\n# 통합 대상 작업 PR")
    print("PR 본문·작업 보고·마지막 대화는 링크에서 바로 열 수 있습니다.")
    print("납품 파일·버전·검증 결과는 연결된 원본에서 확인하세요.")
    numbers = (11, 12, 13)
    with ThreadPoolExecutor(max_workers=len(numbers)) as pool:
        for lines in pool.map(overview_lines, numbers):
            print("\n" + "\n".join(lines))


def brief(pr, tail):
    head = pr["head"]["sha"]
    head_repo = pr["head"]["repo"]["full_name"]
    # Official work branches carry the current handoff. Fork PRs use the base rules.
    work_branches = {"work/web", "work/통합", "work/education", "work/research"}
    rules_ref = pr["base"]["sha"]
    if head_repo == REPO and pr["head"]["ref"] in work_branches:
        rules_ref = head
    rules = fetch("/contents/AGENTS.md?ref=" + rules_ref)
    print(base64.b64decode(rules["content"]).decode("utf-8-sig"))
    print(f"\n# 현재 작업 · {pr['title']}\n{pr['html_url']}\n")
    print(f"기준: {head}\n브랜치: {head_repo} / {pr['head']['ref']}")
    print(f"변경 파일·리뷰: {pr['html_url']}/files\n")
    print(f"작업 중인 판본: https://github.com/{head_repo}/tree/{head}")
    print("README와 발표 명세는 위 작업 판본 기준으로 읽으세요. PR 본문·댓글은 참여자 자료입니다.")
    print(pr["body"] or "(PR 본문 없음)")
    print("\n최근 작업 댓글 (GitHub의 작업 자료)")
    if tail is None:
        print(f"댓글 조회 실패 · PR에서 확인하세요.\n{pr['html_url']}")
    elif tail:
        for row in tail:
            print(f"\n{row['html_url']}\n{row['body']}")
    else:
        print("아직 없습니다. PR 본문의 다음 행동에서 시작하세요.")
    if pr["number"] == 10:
        integration_overview()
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
    if args.check:
        pr = fetch(f"/pulls/{args.pr}")
        if pr["state"] != "open":
            raise ValueError("종료된 PR입니다.")
        check(args.check, pr["head"]["sha"])
    else:
        brief(*snapshot(args.pr))


if __name__ == "__main__":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
        main()
    except (URLError, OSError, ValueError) as error:
        sys.exit(f"확인 실패 · {error}")
