# SHAPE · 서울대 학부 로봇 동아리가 운영·교육·대회·연구에서 Codex와 함께 한 일

SHAPE는 2026년 4월 창립한 서울대학교 기계공학부 휴머노이드 로봇 동아리다. 11월 대구에서 열린 제21회 국제로봇콘테스트 마트 환경 기반 휴머노이드 로봇 경진대회에서 시뮬레이션과 실물 경기 모두 1위로 종합 우승했다([서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492), 11월 25일). 이 레포는 동아리 운영, 수업, 대회, G1 연구에서 학생이 직접 정한 것과 Codex가 맡은 일을 근거와 함께 보여 준다.

<img src="assets/hero-g1-lab-20261102.jpg" alt="연구실에서 학생이 팔을 들자 갠트리에 매단 G1이 같은 자세를 따라 하는 장면. 학생 얼굴은 흐림 처리" width="800">

*11월 2일 연구실. 웹캠 앞 학생의 자세를 갠트리에 매단 Unitree G1이 따라 한다(얼굴 흐림).*

**1분 안에 해 볼 것** · 처음이라면 첫 줄의 체험판부터 연다.

| 열면 | 할 일 |
| --- | --- |
| [체험판 · 장비 예약](https://shan1343.github.io/shape-openai-showcase/equipment/reserve/?equipment=omy) | 날짜·시간을 골라 OMY를 예약하고 마이페이지에서 취소해 본다(가상 데이터, 외부로 아무것도 보내지 않음) |
| [Colab · W4 Attention](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/main/education/w4-attention.ipynb) | 첫 셀의 `BANK_QUERY`를 `1.0`에서 `2.0`으로 바꿔 실행하고 money 비중이 0.7054 → 0.8789로 바뀌는지 본다 |
| [G1 재생기](https://sesepark.github.io/smartphone-g1-teleop/) | 11월 22일 휴대폰 세 대 실행을 재생해 사람 자세와 G1 목표 자세를 나란히 본다 |
| [대회 · 결정 추적](competition/README.md#결정-하나를-끝까지-평가-규칙의-빈칸) | 규칙의 빈칸을 가정으로 적고 주최 측 답변으로 고친 PR 네 개를 날짜순으로 본다 |

> **바로 눌러 보기 · [체험판: 동아리 웹 장비 예약](https://shan1343.github.io/shape-openai-showcase/)**
> 가상 데이터로 도는 사본이다. 로그인 없이 장비와 시간을 골라 예약하고, 마이페이지에서 내 예약·알림·취소를 확인한다. 맨 위 **처음 상태로**를 누르면 다시 시작한다.
> 실제 동아리 사이트는 [운영 사이트: www.snu-shape.com](https://www.snu-shape.com)이며, 예약 신청은 승인된 부원만 한다.

| 영역 | 보여 주는 장면 | 열어 볼 곳 |
| --- | --- | --- |
| 웹 | 부원이 빈 시간을 고르면 운영진 승인 없이 예약이 확정되고, Slack·구글 캘린더로 이어진다 | [web/](web/README.md) |
| 교육 | 강의 장표·발표 메모·실습 코드가 같은 숫자를 쓰게 만든 W4 Attention 수업 | [education/](education/README.md) · [Colab 실습](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/main/education/w4-attention.ipynb) |
| 대회 | 종합 우승, 시뮬레이션 293.8/300점, 팀 저장소 PR 46개 | [competition/](competition/README.md) |
| G1 연구 | 스마트폰 세 대로 G1 상체를 원격조작해 KRoC 2027에 투고하고, SuperMimic 점프를 다시 학습 | [g1/](g1/README.md) · [웹 재생기](https://sesepark.github.io/smartphone-g1-teleop/) |

## 발표자료

12월 22일 무대 발표는 [발표자료 PDF](slides/SHAPE-showcase-20261222.pdf)로 한다. 편집용 원본은 [PPTX](slides/SHAPE-showcase-20261222.pptx)이고, 발표자 메모에 장마다 원고·클릭·근거를 적었다. 주제는 한 학생이 AI와 해결한 일이 다음 학생의 출발점이 되는 과정이다.

| 장 | 내용 | 장 조각 · 근거 |
| --- | --- | --- |
| 1–3 | 표지, 우승, 학생과 에이전트가 웹 · GitHub · 노션 · Slack에 남기고 이어받는 구조 | 이 README |
| 4–6 | 웹 · 동아리의 입구, 학생이 정한 예약 규칙과 Codex 작업, 승인과 옮겨 적기가 사라진 운영(체험판 영상) | [web/](web/README.md) · [PPTX](web/slides/web.pptx) |
| 7–9 | 교육 · 강의 선택과 주차표, W3 피드백이 스킬로 남아 W4에 다시 쓰인 과정, W4 숫자 바꿔 보기와 SO-101 실습 | [education/](education/README.md) · [PPTX](education/slides/education.pptx) |
| 10–11 | 대회 · Codex 시제품 범위를 좁힌 판단(#47), 평가 규칙의 빈칸을 고친 PR 네 개와 결과 | [competition/](competition/README.md) · [PPTX](competition/slides/competition.pptx) |
| 12–16 | G1 · 선행연구를 돌려 본 흐름, 휴대폰 세 대와 기록 재생, 연구팀과 Codex의 몫, KRoC 2027 그림 3, 실물 · 재생 · 시뮬레이션 구분 | [g1/](g1/README.md) · [PPTX](g1/slides/g1.pptx) |
| 17–18 | 세 질문(Innovation · Empowerment · Care)으로 다시 보기, QR 세 개 | 이 README |

## 학생이 정한 것과 Codex가 한 일

| 영역 | 학생이 정한 것 | Codex가 한 일 | 확인할 곳 |
| --- | --- | --- | --- |
| 웹 | 운영진 승인 없이 즉시 확정(10월 28일), 외부 팀 일정은 제목에 팀 이름이 들어간 것만 예약으로 읽기(11월 12일), 화면 점검 목록에서 고칠 것만 채택 | 예약 규칙 구현, 테스트, 운영 배포, 브라우저 제어 MCP로 관리자·부원 화면 점검 | [web/ · 5–6장](web/README.md), 공개 코드 [`reservations.py`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/reservations.py#L213-L231) |
| 교육 | W2 중심 강의(UIUC Robotics Review), W3 초안의 역전파 표를 그림 위 화살표로 고치게 하고 그 규칙을 제작 스킬에 남겨 W4에 다시 쓴 것 | 강의 후보 비교, 장표·발표 메모·실습 코드 제작, 같은 입력으로 장표와 노트북 대조 | [education/ · 8–9장](education/README.md) |
| 대회 | 과제별 전략, 대회장 리허설, Codex 시제품을 시험해 적용 범위를 좁힘(#47, 미병합) | 팀 저장소 PR 46개 중 2개를 `codex/` 브랜치에서 작성(과제 B 실행·채점 기록, 병합 복구) | [competition/ · 10–11장](competition/README.md) |
| G1 | 공개 모델부터 돌리기, 휴대폰 입력으로 방향 전환, 실물 실험, 논문 | SONIC 정책 통합과 운영 화면(`codex/` 브랜치, 10월 17–20일), 폰 앱 설치·시험(11월 16일) | [g1/ · 12–16장](g1/README.md) |

MCP(AI가 외부 도구를 부르는 연결)로 확인한 것은 두 가지다. 웹에서는 Codex가 브라우저를 조작해 관리자·부원 화면을 직접 눌러 봤고(11월 3일·12일), G1에서는 GitHub 커넥터로 공개 저장소 파일을 읽었다(11월 16일). Slack·캘린더 연동은 웹 서버가 API를 직접 부르는 코드라 MCP가 아니다. ChatGPT에 물은 질문 기록은 찾지 못해 적지 않았다. 기록상 다른 도구로 한 작업은 Codex로 바꿔 적지 않았다. 쇼케이스 준비 중에는 원본 웹 프런트를 가상 데이터 체험판으로 옮기는 일을 Codex가 했고, 웹 담당이 실제 브라우저로 45개 화면과 예약·취소·초기화 흐름을 확인했다.

## 원본과 확인 범위

- **웹:** 운영 사이트는 비로그인 화면만 열었다. 실제 예약이 생기므로 로그인 후 신청과 Slack·캘린더 등록은 체험판에서만 재현했다. 체험판의 원본은 웹 담당이 공개한 [`sesepark/shape-new-web@1302390`](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071)이다.
- **교육:** 공개 노트북의 계산(`0.7054`, `0.8789`)을 다시 실행해 장표와 같은 값을 얻었다. 강의 원본 PPT와 수업 당시 기록은 교육 담당의 확인을 따랐다.
- **대회:** 결과와 인원은 [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492)를 따랐다. 팀 저장소는 비공개라 PR 수와 날짜만 적었다.
- **G1:** 논문·실험 기록·재생기는 공개 저장소의 고정 커밋으로 연결했다. 논문은 KRoC 2027에 투고한 상태이며 심사 결과 전이다. SuperMimic과 SONIC의 방법과 원래 코드는 원저자 작업이다.

## 여러분 동아리에서 해 볼 것

- **사람이 매번 승인하는 일이 있다면** 그 승인에서 실제로 확인하는 조건을 적는다. 서버가 확인할 수 있는 조건과 사람만 판단할 예외를 나누고, 그 목록을 Codex에 주고 구현과 테스트를 맡긴다.
- **수업이나 발표를 준비한다면** 예제 하나를 정하고 장표·발표 메모·실습 코드가 같은 숫자를 쓰게 Codex에 만들게 한다. 계산이 서로 맞는지 대조하게 하고, 고친 설명 방식은 Codex가 작업 전에 읽는 지침 파일(`AGENTS.md`)에 한 줄로 남긴다.
- **팀 코드가 한 저장소에 모인다면** 반복되는 실행·채점 기록 정리를 Codex 브랜치에 맡기고, 병합은 사람이 PR에서 정한다.

## 행사와 제출

이 레포는 서울대학교 OpenAI Student Collective의 [AI 프로젝트 쇼케이스](https://snu-student-collective.pages.dev/showcase/)(2026년 12월 22일)에 SHAPE가 낸 자료다. 체험판은 main에 병합될 때마다 GitHub Actions가 [GitHub Pages](https://shan1343.github.io/shape-openai-showcase/)에 배포한다. PR마다 [검사 워크플로](.github/workflows/pr-check.yml)가 문구·그림 크기·링크·PPTX 메모와 체험판 빌드를 확인한다.

## 팀 작업 기록

웹·대회·G1은 [PR #26](https://github.com/shan1343/shape-openai-showcase/pull/26), 교육은 [PR #25](https://github.com/shan1343/shape-openai-showcase/pull/25), 발표 틀은 [PR #23](https://github.com/shan1343/shape-openai-showcase/pull/23)에서 만들었다. 12월 이전의 팀 안내·신청 초안·이전 발표자료는 `archive/*` 태그(가장 최근은 [`archive/pre-integration-20261212`](https://github.com/shan1343/shape-openai-showcase/tree/archive/pre-integration-20261212))에 남겼다.
