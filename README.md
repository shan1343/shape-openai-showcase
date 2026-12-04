# SHAPE · Codex로 수업을 준비하고, AI와 만든 웹으로 장비를 나눠 쓰는 로봇 동아리

SHAPE는 서울대학교 기계공학부 소속 휴머노이드 로봇 동아리다. 2026년 4월에 창립했고 2기 부원은 70명(정회원 30·준회원 40)이다([동아리 홈](https://www.snu-shape.com/), 12월 1일 기준). 학기마다 신입 부원을 위한 로봇·AI 수업을 열고, 로봇 팔과 GPU 장비를 함께 쓴다. 이 레포는 학생들이 AI와 함께 바꾼 두 가지 일을 보여 준다.

1. **[수업 준비](#1-수업-준비--강사가-짚은-숫자를-학생이-직접-바꾼다)** · 교육팀이 한 학기 커리큘럼을 Codex와 설계했다. 매주 장표·발표자 메모·실습 코드가 같은 예제 숫자를 쓰게 만들고 서로 맞는지 검산하는 일을 Codex에 맡겼다. 한 번 고친 설명 방식은 다음 주차에도 다시 쓴다.
2. **[장비 운영](#2-장비-운영--운영진-승인-없이-돌아가는-예약)** · 장비 예약 담당 학생이 운영진 승인 단계를 없애고, 무엇을 서버가 확인하고 무엇을 사람에게 남길지 정했다. 웹 계정이 없는 외부 팀의 예약 규칙은 학생이 Codex와 대화하며 정했고, 구현·테스트·배포는 Codex가 맡았다. 동아리 웹의 바탕은 Claude Code와 함께 만들었다(커밋 215개 중 103개).

> **1분 안에 해 보기** · [Colab에서 W4 예제](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb)를 열고 첫 코드 셀의 `BANK_QUERY = 1.0`을 `2.0`으로 바꿔 실행한다. `money`의 비중이 `0.7054`에서 `0.8789`로 바뀐다. 교육팀이 Codex로 강의 장표·발표자 메모·실습 코드를 같은 숫자로 만든 예제다. 여러분 동아리에서 따라 할 방법은 [맨 아래](#여러분-동아리에서-해-볼-것)에 있다.

## 관람객 체험

- [W4 실습 (Colab)](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb): Google 로그인 후 첫 코드 셀을 실행한다. `BANK_QUERY`를 `1.0`에서 `2.0`으로 바꾸고 다시 실행하면 `money Weight`가 `0.7054`에서 `0.8789`로 바뀐다. 로그인 없이 보려면 [저장된 노트북 출력](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb)과 [수업 화면](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/assets/w4-ppt-colab.png?raw=true)을 열면 된다.
- [AI Worker 예약 양식 (조회용)](https://www.snu-shape.com/equipment/reserve?equipment=b1e438bc-e9e0-4870-b673-f683f7dade4b): 로그인 없이 시간표와 예약 규칙을 볼 수 있다. 실제 신청은 승인된 부원만 가능하다. 사이트가 열리지 않으면 [12월 1일 예약 화면](docs/evidence/equipment-reserve-20261201.png)을 본다.
- [발표자료 PDF](submission/deck/SHAPE-showcase-20261222.pdf): 두 사례를 슬라이드로 볼 수 있다.
- [우리 동아리에서 따라 하기](#여러분-동아리에서-해-볼-것): 수업 자료 제작과 예약 운영에 적용할 방법을 정리했다.

## 1. 수업 준비 · 강사가 짚은 숫자를 학생이 직접 바꾼다

교육팀장은 “한 학기 뒤 신입 부원이 로봇 팔로 물체를 집으려면 첫 수업에서 무엇을 가르쳐야 하나”에서 출발했다. Codex와 함께 필요한 개념을 거슬러 올라가 주차별 일정을 짰다. [교육 로드맵](https://www.snu-shape.com/roadmap/education)에는 W2 로봇 하드웨어 및 동역학(10월 1일), W3–W4 AI 기초, W5–W6 강화학습, W7–W8 모방학습(11월 26일)으로 올라 있고, W9 최신 로봇 정책을 거쳐 1월 30일 DemoDay로 이어진다. 매주 예제를 하나 고르면 강의 그림, 강사가 짚을 숫자, 학생이 실행할 코드가 모두 필요했다. 교육팀은 이 제작과 검산을 Codex에 맡겼다.

![W4 PPT 41–42쪽의 Attention 계산, 41쪽 발표자 메모, 같은 예제를 두 조건으로 실행한 노트북 출력](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/assets/w4-ppt-colab.png?raw=true)

*W4 Attention 수업. 왼쪽은 강의 장표와 발표자 메모 발췌, 오른쪽은 같은 예제를 실행한 공개 노트북 출력이다.*

**직접 바꿔 보기.** 수업 실습을 쇼케이스용으로 옮긴 공개 노트북이다. [Colab에서 W4 예제](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb)를 열고 첫 코드 셀을 실행하면 `bank`가 `money`에 주는 비중(`money Weight`)이 `0.7054`로 나온다. `BANK_QUERY = 1.0`을 `2.0`으로 바꿔 다시 실행하면 `0.8789`가 된다. 강사가 장표로 설명한 계산을 학생이 손으로 바꿔 볼 수 있다. Colab에서 실행하려면 Google 로그인이 필요하다. 코드는 Python 표준 라이브러리(`math`)만 쓰므로 [GitHub에서 노트북](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb)의 코드 셀을 복사해 Python 3.6 이상에서 실행해도 같은 값이 나온다.

**교육팀이 정한 것**
- **계산은 학생이 손으로 따라갈 수 있어야 한다.** W3에서 신입 부원이 행렬 곱과 연쇄 법칙을 직접 따라가도록 중간 계산을 SHAPE 예제로 풀어 여러 장에 나눴다.
- **설명 방식을 고치면 다음 주에도 쓴다.** W3 역전파 초안은 학생이 신경망 그림과 미분값 표를 번갈아 봐야 했다. 교육팀장이 같은 그림 위에 거꾸로 가는 화살표와 미분값을 그려 달라고 했다. 이 원칙을 Codex가 새 주차를 만들기 전에 읽는 제작 지침 파일(Codex Skill)에 “Backward는 Forward와 동일한 Network에서 반대 방향의 Gradient를 표시한다”는 한 줄로 남겼다. 다음 주 W4의 BPTT(순환 신경망에서 시간을 거슬러 가는 역전파) 장표는 같은 방식으로 `1 × 0.5 × 0.5 × 0.5 = 0.125`를 그렸다.
- **고친 뒤에는 나머지가 그대로인지 확인한다.** W4에서 장표 한 장과 메모를 고친 뒤 나머지 80장이 이전 판본과 픽셀 단위로 같은지 Codex가 대조했다.

교육팀 조교도 Codex로 SO-101(교육용 오픈소스 로봇 팔)의 강화학습·모방학습 실습 교안을 만들었다. 주차별 기록과 그림 전후 비교는 [교육 사례 페이지](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/README.md)에 있다.

## 2. 장비 운영 · 운영진 승인 없이 돌아가는 예약

SHAPE는 양팔 로봇 AI Worker, 로봇 팔 OMY 두 대, GPU 워크스테이션 등 장비 14종을 함께 쓴다. 처음에는 예약 신청이 들어올 때마다 운영진 한 사람이 승인해야 했다. 장비 예약 관리를 맡은 학생이 이 단계를 없앴다. 10월 28일부터는 부원이 빈 시간을 고르면 그 자리에서 확정된다.

![12월 1일 비로그인으로 연 AI Worker 예약 양식. 선착순 즉시 확정 안내와 시간표](https://github.com/shan1343/shape-openai-showcase/blob/43e4647e7165631393541da5a614ca3881637ac7/docs/evidence/equipment-reserve-20261201.png?raw=true)

*12월 1일 비로그인으로 연 [AI Worker 예약 양식](https://www.snu-shape.com/equipment/reserve?equipment=b1e438bc-e9e0-4870-b673-f683f7dade4b). 맨 위에 “신청하면 운영진 승인 없이 선착순으로 바로 확정됩니다”가 있고, 시간표에는 공유 구글 캘린더에서 가져온 ‘외부 일정’이 따로 표시된다. 회원 정보는 화면에 없다.*

**직접 열어 보기.** 로그인하지 않아도 같은 화면을 볼 수 있다. 신청은 승인된 부원만 할 수 있다.

1. [보유 장비](https://www.snu-shape.com/equipment)에서 장비 14종과 예약 가능 여부를 본다.
2. [AI Worker 상세](https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b)에서 사전 조건 ‘AI Worker 라이센스’를 확인한다. 함께 쓰는 [AI Worker용 PC](https://www.snu-shape.com/equipment/8d0e1581-2187-4bec-a178-f99a87ea14da)는 라이센스가 필요 없다.
3. **이 장비 예약하기**를 누르면 예약 양식이 열린다. **예약 규칙** 버튼에서 사진 기록과 정지 규칙을 본다.

**예약 담당 학생이 정한 것**

날짜는 동아리 웹 저장소에 해당 변경이 들어간 날이다.

| 날짜 | 결정 |
| --- | --- |
| 8월 29일 | 예약이 스스로 돌아가게 하고, 시간이 겹친 신청만 사람에게 남긴다. |
| 10월 26일 | 확정 알림을 부원이 이미 쓰는 Slack 예약 채널로 옮긴다. 예약마다 스레드가 생기고, 사용 전후 사진을 그 스레드에 올리면 웹 기록에도 반영된다. |
| 10월 28일 | 모든 예약을 선착순 즉시 확정으로 바꾼다. 라이센스·사용 제한·시간 겹침은 서버가 확인한다. 사람은 사진 기록이 빠진 경우만 관리한다(1회 경고, 2회부터 3일 정지). |
| 11월 12일 | 웹 계정이 없는 협력 외부 팀은 공유 구글 캘린더에 일정을 적는다. 정해진 팀 접두어가 붙은 일정만 외부 팀의 OMY 예약으로 읽는다. OMY 두 대가 한꺼번에 막히지 않도록 외부 팀 예약은 2호기에 배정하고, 접두어 오타도 받아 준다. |
| 11월 14일 | GPU 워크스테이션 RTX PRO 6000 1호기는 사진 제출 의무에서 뺀다. 그 때문에 받은 과거 경고 1건도 지운다. |

11월 12일 규칙은 학생이 Codex와 대화하면서 정했다. 처음 요청에는 대상 장비가 빠져 있었다. 학생이 대상을 OMY로 정정하고, 2호기 기본 배정과 접두어 오타 허용을 덧붙이며 요청을 네 번 고친 끝에 규칙이 확정됐다. Codex는 기존 캘린더 연동을 조사하고 구현·테스트·운영 배포를 맡았다.

## AI가 한 일

| 사례 | 도구 | 한 일 | 확인한 근거 |
| --- | --- | --- | --- |
| 수업 준비 | **Codex** | 주차별 일정과 난이도 배분, 공개 강의·논문 후보 비교, 장표·발표자 메모·실습 코드 제작, 장표와 코드의 계산 대조, 수정 뒤 렌더 비교, PowerPoint 오류 검사기 | 교육 담당이 정리한 [제작·검증 기록](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/README.md)과 공개 노트북. 이 README를 정리하며 노트북 계산을 다시 돌려 같은 값을 얻었다. |
| 장비 운영 | **Claude Code** (8월 23일–11월 26일) | 동아리 웹 저장소 커밋 215개 중 103개를 함께 작성했다. 예약 쪽에서는 자동 확정의 첫 단계(8월 말), AI Worker 캘린더 연동, 학기에 맞춘 예약 기간 상한 | 커밋의 공동작성 표시 |
| 장비 운영 | **Codex** (11월 4일, 12–14일) | 예약 초안·달력 오류 전수조사, 외부 팀 예약 연동 구현과 테스트, 예약 안내 문구 정리, 장비별 사진 면제, 운영 배포와 응답 확인 | 예약 담당 학생의 Codex 세션 기록과 해당 커밋 6개 |
| 두 사례 | **ChatGPT** | 두 사례에서는 쓰지 않았다. | 두 사례의 작업 기록에서 사용 흔적을 찾지 못했다. |
| 이 README | Claude Code | 두 사례의 근거를 대조하고 운영 화면을 캡처해 편집했다. | 이 레포의 커밋 |

10월 28일 즉시 확정 전환을 포함해 9월 21일–11월 5일의 다른 예약 커밋과 11월 20–21일 커밋은 어떤 도구를 썼는지 기록이 남아 있지 않아 표에 넣지 않았다. 동아리 웹 저장소, Codex 세션 원문, 강의 원본 PPT·제작 Skill·Notion 교안은 비공개라서 숫자·발췌·요약만 옮겼다.

## 원본과 확인 범위

- **수업 준비:** 공개 노트북의 계산(`0.7054`, `0.8789`)을 다시 실행해 같은 값을 얻었다. 사례 페이지와 Colab 링크를 비로그인으로 열었다. 회원 전용 교육 자료실에서 W1–W8 자료의 제목·게시일·첨부 종류를 확인했다. 강의 원본 PPT, 제작 Skill, SO-101 교안 원문, 수업 후 학생 반응은 교육 담당의 기록을 따랐다.
- **장비 운영:** 예약 화면을 비로그인 상태로 데스크톱과 iPhone 13 폭에서 열었다(11월 29일, 12월 1일). 12월 1일 운영 사이트는 비공개 저장소의 최신 커밋으로 배포돼 있었다. 실제 예약이 생기므로 로그인 후 신청·확정과 Slack·캘린더 등록은 실행하지 않았다. 예약 건수와 이용 부원 수는 아직 집계하지 않았다.
- **공개 스냅숏과 다른 점:** 예약 담당 학생이 공개한 [`sesepark/shape-new-web@1302390`](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071)은 이전 판본이다. Slack·외부 팀 예약 코드가 없고, 로컬 샘플에서는 신청 상태가 ‘대기’로 보인다. 지금 운영 화면은 즉시 확정이다.

## 질문별로 열어 볼 곳

| 질문 | 먼저 열 곳 | 근거가 닿는 범위 |
| --- | --- | --- |
| 학생이 직접 내린 판단은 무엇인가? | 수업: [W3 피드백을 W4에 다시 쓴 장면](https://github.com/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/README.md#w3에서-한-번-고친-설명을-w4에서도-썼다) · 장비: [예약 담당 학생이 정한 것](#2-장비-운영--운영진-승인-없이-돌아가는-예약) | 수업은 교육팀장의 요청과 고친 장표의 전후 그림, 장비는 날짜별 규칙이다. |
| AI와 사람은 일을 어떻게 나눴나? | [AI가 한 일](#ai가-한-일) | 도구마다 확인한 근거를 따로 적었다. 근거가 없는 기간은 표에서 뺐다. |
| 수업 자료가 실제 수업에 쓰였나? | [교육 로드맵](https://www.snu-shape.com/roadmap/education)의 W2–W8 회차와 [W4 노트북](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb) | 회차 일정은 공개돼 있고 노트북 계산은 다시 실행해 맞췄다. 동아리 웹의 회원 전용 교육 자료실에는 W1–W8 강의 슬라이드가 회차와 같은 제목으로 올라 있고, W4 슬라이드와 실습 노트북은 수업 당일인 10월 15일에 올라왔다(12월 1일 회원 로그인으로 확인). 학생 반응은 교육 담당의 기록을 따랐다. |
| 예약은 실제로 운영 중인가? | [AI Worker 예약 양식](https://www.snu-shape.com/equipment/reserve?equipment=b1e438bc-e9e0-4870-b673-f683f7dade4b) | 비로그인으로 볼 수 있는 시간표와 즉시 확정 안내까지다. 예약 건수는 아직 집계하지 않았다. |
| ChatGPT는 어디에 썼나? | [AI가 한 일](#ai가-한-일)의 ChatGPT 행 | 두 사례에서는 쓰지 않았다. |

## 여러분 동아리에서 해 볼 것

- **수업이나 발표를 준비한다면** 예제 하나를 정하고 Codex에 장표·발표 메모·실습 코드가 같은 숫자를 쓰게 만들게 한다. 계산이 서로 맞는지 대조하게 하고, 고친 설명 방식은 Codex가 작업 전에 읽는 지침 파일(레포의 `AGENTS.md`나 Codex Skill)에 한 줄로 남긴다. 위의 “Backward는 Forward와 동일한 Network에서…”가 그런 한 줄이다.
- **사람이 매번 승인하는 일이 있다면** 그 승인에서 실제로 확인하는 조건을 적는다. 서버가 확인할 수 있는 조건과 사람만 판단할 수 있는 예외를 나누고, 그 목록을 Codex에 주고 구현을 맡긴다.

## 그 밖의 활동

SHAPE는 11월 13–14일 대구 EXCO에서 열린 제21회 국제로봇콘테스트 마트 환경 기반 휴머노이드 로봇 경진대회에서 종합 우승했다. [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11088/?mod=document&uid=22492) · [대회 준비 일정](https://www.snu-shape.com/roadmap/competition). 이 대회에서 AI를 어떻게 썼는지는 기록을 확인하지 못해 위 두 사례에 넣지 않았다.

## 행사와 제출

이 레포는 서울대학교 OpenAI Student Collective의 [AI 프로젝트 쇼케이스](https://snu-student-collective.pages.dev/showcase/)(2026년 12월 22일, 303동 해동첨단융합관)에 SHAPE가 낸 자료다. 무대 발표는 이 README와 같은 장면·숫자로 만든 [발표자료 PDF](submission/deck/SHAPE-showcase-20261222.pdf)로 한다. 편집용 원본은 [PPTX](submission/deck/SHAPE-showcase-20261222.pptx)다.

## 팀 작업 기록

이 README와 발표자료는 SHAPE 쇼케이스 팀 네 명이 나눠 만든 결과를 엮은 것이다. 역할 분담과 인계, 검수 기록은 [팀 작업 안내](docs/team-guide.md)와 [통합 PR #10](https://github.com/shan1343/shape-openai-showcase/pull/10)에 남아 있다.

사례별로 교육팀장은 수업 일정과 설명 방식을 정했고, 조교는 로봇 팔 실습 교안을 만들었다. 장비 예약 담당 학생은 예약 규칙을 정했다. 각 사례에서 AI가 맡은 작업은 [AI가 한 일](#ai가-한-일)에서 확인할 수 있다.
