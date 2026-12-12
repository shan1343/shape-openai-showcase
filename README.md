# SHAPE의 한 학기, Codex와 함께한 네 가지 일

**[22장 발표 보기](https://shan1343.github.io/shape-openai-showcase/talk/)**　·　[오프라인 저장용 HTML](slides/SHAPE.html)　·　[팀 미리보기 영상](https://shan1343.github.io/shape-openai-showcase/talk/preview.mp4)

[장별 화면과 피드백](slides/review.md)　·　[공통 의견 남기기](https://github.com/shan1343/shape-openai-showcase/pull/30)　·　[내 에이전트로 수정하기](AGENTS.md)

서울대학교 휴머노이드 로봇 동아리 SHAPE가 웹 운영과 교육, 대회, G1 연구에서 Codex와 함께한 일들을 모았습니다. 웹 담당자가 정한 예약 규칙은 코드에, 강사가 고친 설명은 다음 수업에 남았습니다. 아래에서 직접 예약하고, 강의 예제의 숫자를 바꾸고, 휴대폰 세 대로 움직인 G1 기록을 돌려 볼 수 있습니다.

<img src="assets/hero-shape-20261212.jpg" alt="왼쪽부터 경진대회에서 바구니를 옮기는 휴머노이드, 시상대의 SHAPE 팀, 휴대폰 세 대로 G1을 움직이는 학생, 휴대폰 한 대로 G1 팔을 움직이는 장면. 사람 얼굴은 흐림 처리" width="800">

*경진대회 본선(11월 13–14일, 대구 EXCO) · 시상 · 휴대폰으로 G1을 움직인 연구실 실험(11월 21–22일). 얼굴은 흐림 처리했다.*

학부생 8명이 11월 국제로봇콘테스트 휴머노이드 경진대회에서 시뮬레이션과 실물 경기 모두 1위로 종합 우승했다([학부 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492), 11월 25일).

### 휴대폰에서 바로

- **[웹에서 가상 예약해 보기](https://shan1343.github.io/shape-openai-showcase/)** · 로그인 없이 장비와 시간을 골라 예약하고 취소한다. 가상 데이터라 외부로 아무것도 보내지 않는다.
- **[W4 노트북 실행하기](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/main/education/w4-attention.ipynb)** · `BANK_QUERY`를 `1.0`에서 `2.0`으로 바꿔 money 비중이 바뀌는지 본다.
- **[G1 기록 다시 보기](https://sesepark.github.io/smartphone-g1-teleop/)** · 11월 22일 휴대폰 세 대 실험을 사람 자세와 G1 목표 자세로 나란히 재생한다.

## 이어지는 방식

<img src="assets/relay-structure-20261212.png" alt="사람이 정한다 → 에이전트가 실행한다 → 파일로 남는다 → 다음 사람이 연다. W3 역전파 장표를 예로 든 그림" width="800">

강사가 설명 방식을 고치면(사람), 조교는 자기 Codex로 장표를 다시 만들고(에이전트), 그 방식을 수업 제작 스킬에 남기며(파일), 다음 주 강사는 거기서 출발한다(다음 사람). 웹은 활동의 입구, GitHub는 다시 실행하는 결과, 노션 · 드라이브는 권한별 원자료, Slack은 알림 채널이다. 네 곳 사이의 자동 동기화는 없고, 사람이 각자 계정으로 읽고 남긴다.

## 네 영역의 대표 결과

| 영역 | 실제로 작동하는 장면 | 근거와 다시 해 보는 곳 |
| --- | --- | --- |
| [웹](web/README.md) | 부원이 빈 시간을 고르면 운영진 승인 없이 바로 확정되고, 서버가 Slack 메시지와 구글 캘린더 등록을 처리한다. 규칙은 웹 담당 학생이 정했고, 11월 외부 팀 일정 연동의 구현과 관리자 · 부원 화면 점검은 Codex가 했다 | [체험판](https://shan1343.github.io/shape-openai-showcase/) · 공개 코드 [`reservations.py`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/reservations.py) |
| [교육](education/README.md) | 강사가 고친 W3 역전파 설명이 수업 제작 스킬로 남아 W4 장표에 다시 쓰였다. 수강생은 같은 예제의 값을 바꿔 계산한다 | [W4 노트북](education/w4-attention.ipynb) · [W3 수정 전후 그림](education/assets/w3-backward-before-after.png) |
| [대회](competition/README.md) | 293.8/300점, 실물 1위. 학생 여덟 명이 바구니 배송·상품 진열·계산 과제를 준비했다. Codex로 진열 과제의 실행과 채점 기록을 정리했다 | 결정 추적 PR 네 개 · 학부 공지 |
| [G1 연구](g1/README.md) | 휴대폰 세 대로 실물 G1 상체를 168초 원격조작하고 KRoC 2027에 저자 3명으로 투고했다 | [재생기](https://sesepark.github.io/smartphone-g1-teleop/) · [논문 · 실험 기록](https://github.com/sesepark/smartphone-g1-teleop/tree/c2c770f51b36f4cdc7c6670154961b2e55365657) |

<img src="assets/demo-booking-20261212.gif" alt="체험판에서 장비와 시간을 골라 예약하고 마이페이지에서 확인하는 화면 녹화. 가상 데이터" width="560">

*체험판 예약 흐름(12월 12일 녹화, 가상 데이터, 외부로 보내는 요청 없음).*

<img src="assets/g1-run7-motion.gif" alt="실험 7 기록에서 다시 그린 움직임. 왼쪽 사람 자세(휴대폰 추정), 가운데 G1 목표 자세, 아래 양팔 목표 각도 그래프" width="720">

*G1 실험 7(11월 22일) 기록 35–47초를 그대로 다시 그린 것. 사람 자세는 휴대폰 세 대로 추정한 값, G1은 SONIC에 보낸 목표 자세이며 로봇 관절 측정값이 아니다.*

## 직접 실행해 보기 · W4 Attention

1. [Colab](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/main/education/w4-attention.ipynb)에서 첫 셀을 그대로 실행한다.
2. 예상 결과: `money Weight 0.7054`, `bank Output [0.9649, 0.5892]`. 강사 장표 41쪽의 `0.705`와 같다.
3. `BANK_QUERY = 2.0`으로 바꿔 다시 실행한다. 예상 결과: `money Weight 0.8789`, `bank Output [0.9978, 0.2422]`.
4. 다음에 고쳐 볼 곳: `keys`나 `values`의 숫자 하나를 바꾸거나 단어를 하나 더 넣고, 어느 Weight가 커지는지 먼저 예상한 뒤 실행한다. 장표와 숫자가 어긋나면 [교육 README](education/README.md)의 반올림 주의를 본다.

## 12월 22일 발표

[발표 조작법과 원고](slides/README.md) · [장별 원고](slides/script.md) · [예상 질문](submission/qa.md)

동아리 소개 1–3장, 웹 운영 4–7장, 교육 8–11장, 대회 12–14장, G1 연구 15–20장, 다음 기수에 넘기는 자료 21–22장입니다. 5장에서는 웹 화면을 고르고, 11장에서는 예제 숫자를 바꾸고, 18장에서는 실험 기록을 3D로 돌려 볼 수 있습니다.

## 학생이 정한 것과 Codex가 한 일

- **웹** · 학생이 정한 것: 운영진 승인 없이 즉시 확정(10월 28일), 외부 팀 일정은 제목에 팀 이름이 들어간 것만 예약으로 읽기(11월 12일), 화면 점검 목록에서 고칠 것만 채택. Codex가 한 일: 외부 팀 일정 연동(11월 12–14일)의 조사 · 구현 · 테스트 · 운영 배포, 브라우저 제어 MCP로 관리자·부원 화면 점검(11월 3 · 12일). 10월의 즉시 확정 · Slack 연동 커밋에는 도구 기록이 없어 Codex로 적지 않았다. 확인할 곳: [web/ · 4–7장](web/README.md), 공개 코드 [`reservations.py`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/reservations.py#L213-L231)
- **교육** · 학생이 정한 것: W2 중심 강의(UIUC Robotics Review), W3 초안의 역전파 표를 그림 위 화살표로 고치게 하고 그 규칙을 제작 스킬에 남겨 W4에 다시 쓴 것. Codex가 한 일: 강의 후보 비교, 장표·발표 메모·실습 코드 제작, 같은 입력으로 장표와 노트북 대조. 확인할 곳: [education/ · 8–11장](education/README.md)
- **대회** · 학생이 정한 것: 과제별 전략, 대회장 리허설, 주최 측 확인 후 채점 기준과 테스트 수정. Codex가 한 일: 팀 저장소 PR 46개 중 2개를 `codex/` 브랜치에서 작성(과제 B 실행·채점 기록, 병합 복구). 확인할 곳: [competition/ · 12–14장](competition/README.md)
- **G1** · 학생이 정한 것: 공개 모델부터 돌리기, 휴대폰 입력으로 방향 전환, 실물 실험, 논문. Codex가 한 일: SONIC 정책 통합과 운영 화면(`codex/` 브랜치, 10월 17–20일), 폰 앱 설치·시험(11월 16일). 확인할 곳: [g1/ · 15–20장](g1/README.md)

MCP(AI가 외부 도구를 부르는 연결)로 확인한 것은 두 가지다. 웹에서는 Codex가 브라우저를 조작해 관리자·부원 화면을 직접 눌러 봤고(11월 3일·12일), G1에서는 GitHub 커넥터로 공개 저장소 파일을 읽었다(11월 16일). Slack·캘린더 연동은 웹 서버가 API를 직접 부르는 코드라 MCP가 아니다. ChatGPT에 물은 질문 기록은 찾지 못해 적지 않았다. 기록상 다른 도구로 한 작업은 Codex로 바꿔 적지 않았다. 쇼케이스 준비 중에는 원본 웹 프런트를 가상 데이터 체험판으로 옮기는 일을 Codex가 했고, 자동 브라우저 시험으로 45개 화면과 예약·취소·초기화 흐름을 확인했다.

## 원본과 확인 범위

- **웹:** 운영 사이트는 비로그인 화면만 열었다. 운영 채널에서 알림과 사진을 확인했고 운영 코드에서 일정을 등록·삭제하는 경로를 확인했다. 공개 체험판은 가상 예약만 처리하며 Slack과 캘린더에 요청을 보내지 않는다. 체험판의 원본은 웹 담당이 공개한 [`sesepark/shape-new-web@1302390`](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071)이다.
- **교육:** 공개 노트북의 계산(`0.7054`, `0.8789`)을 다시 실행해 장표와 같은 값을 얻었다. 강의 원본 PPT와 수업 당시 기록은 교육 담당의 확인을 따랐다.
- **대회:** 결과와 인원은 [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492)를 따랐다. 팀 저장소는 비공개라 PR 수와 날짜만 적었다.
- **G1:** 논문·실험 기록·재생기는 공개 저장소의 고정 커밋으로 연결했다. 논문은 KRoC 2027에 투고한 상태이며 심사 결과 전이다. SuperMimic과 SONIC의 방법과 원래 코드는 원저자 작업이다.


## 여러분 동아리에서 해 볼 것

- **사람이 매번 승인하는 일이 있다면** 그 승인에서 실제로 확인하는 조건을 적는다. 서버가 확인할 수 있는 조건과 사람만 판단할 예외를 나누고, 그 목록을 Codex에 주고 구현과 테스트를 맡긴다.
- **수업이나 발표를 준비한다면** 예제 하나를 정하고 장표·발표 메모·실습 코드가 같은 숫자를 쓰게 Codex에 만들게 한다. 계산이 서로 맞는지 대조하게 하고, 고친 설명 방식은 Codex가 작업 전에 읽는 지침 파일(`AGENTS.md`)에 한 줄로 남긴다.
- **팀 코드가 한 저장소에 모인다면** 반복되는 실행·채점 기록 정리를 Codex 브랜치에 맡기고, 병합은 사람이 PR에서 정한다.

## 행사와 제출

이 레포는 서울대학교 OpenAI Student Collective의 [AI 프로젝트 쇼케이스](https://snu-student-collective.pages.dev/showcase/)(2026년 12월 22일)에 SHAPE가 준비한 발표 자료다. 체험판은 main에 병합될 때마다 GitHub Actions가 [GitHub Pages](https://shan1343.github.io/shape-openai-showcase/)에 배포한다. PR마다 [검사 워크플로](.github/workflows/pr-check.yml)가 문구·그림 크기·링크와 체험판 빌드를 확인한다.

## 팀 작업 기록

웹·대회·G1은 [PR #26](https://github.com/shan1343/shape-openai-showcase/pull/26), 교육은 [PR #25](https://github.com/shan1343/shape-openai-showcase/pull/25), 발표 틀은 [PR #23](https://github.com/shan1343/shape-openai-showcase/pull/23)에서 만들었다. 12월 이전의 팀 안내·신청 초안·이전 발표자료는 `archive/*` 태그(가장 최근은 [`archive/pre-integration-20261212`](https://github.com/shan1343/shape-openai-showcase/tree/archive/pre-integration-20261212))에 남겼다.
