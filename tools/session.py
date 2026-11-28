"""Read-only SHAPE session brief and local handoff checker (Python 3.8+)."""
import argparse
import base64
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

REPO = "shan1343/shape-openai-showcase"
API = f"https://api.github.com/repos/{REPO}"
SUMMARY_FIELDS = ("관찰", "근거", "다음")
FIELDS = (*SUMMARY_FIELDS, "기준", "수행")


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


def snapshot(number):
    pr = fetch(f"/pulls/{number}")
    if pr["state"] != "open":
        raise ValueError("종료된 PR입니다. README에서 후속 PR을 선택하세요.")
    # Fetch the last page of conversation comments, including pagination past 100.
    tail = []
    page = 1
    while pr["comments"]:
        rows = fetch(f"/issues/{number}/comments?per_page=100&page={page}")
        tail = (tail + rows)[-3:]
        if len(rows) < 100:
            break
        page += 1
    return pr, tail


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
    for row in tail:
        print(f"\n{row['html_url']}\n{row['body']}")
    if not tail:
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
