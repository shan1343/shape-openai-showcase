# SHAPE · OpenAI 쇼케이스

**팀원은 [두 쪽짜리 작업 안내 PDF](docs/team-guide.pdf)를 열고, 자기 역할의 PR 주소와 시작 문장을 함께 복사해 에이전트에 건넨다.** GitHub 초대를 수락하면 네 작업 브랜치 어디에서든 기여할 수 있다. 팀의 진행 상황과 인계는 PR에 기록한다.

한 부원이 에이전트와 만든 교안이나 실험 기록을 다음 부원이 찾아 자기 일에 쓸 수 있을까? SHAPE가 이미 쓰는 웹은 그 자료를 찾는 입구다. 발표에서는 학생이 겪은 어려움, ChatGPT·Codex가 실제로 도운 일, 다음 학생에게 남은 결과를 보여준다.

| 역할과 작업 입구 | 본인이 정할 일 | 에이전트와 완성해 넘길 것 |
| --- | --- | --- |
| [총괄 · #10](https://github.com/shan1343/shape-openai-showcase/pull/10) | 어떤 사례가 학생의 변화를 가장 잘 보여주는지, 어디까지 공개할지 결정한다. | 후보의 근거와 원저자, 다른 부원이 할 수 있는 일을 비교한다. 실제 납품물을 열고 대표 사례·최종 병합·접수 판본을 확정한다. |
| [웹·통합 · #11](https://github.com/shan1343/shape-openai-showcase/pull/11) → [#10](https://github.com/shan1343/shape-openai-showcase/pull/10) | 기존 웹에서 장비·교육·SHAPE-UP·대회 중 하나의 입구를 골라, 그 뒤의 사람과 자료가 어떻게 연결되는지 따라간다. | #11에서 공개 화면 → 원본 → 다음 부원이 할 행동을 확인한다. Slack 알림이나 캘린더처럼 화면에 안내된 기능에는 실제 확인 범위를 붙인다. #10에서 교육·G1 결과를 받아 심사자가 따라갈 README와 발표 대사로 엮는다. |
| [교육 · #12](https://github.com/shan1343/shape-openai-showcase/pull/12) | 8조의 반복 질문, 기존 SO-101 실습, 원하는 MIT 강의 개념 등에서 학생이 실제 막히는 문제를 고른다. | 예를 들어 강의 개념 하나를 편집 가능한 PPT·예제·확인 문제로 만든다. 다른 학생이 답을 내는 데 필요한 원본·도구·힌트를 적고, 실제로 써 본 범위와 다음 회차 활용법을 넘긴다. |
| [G1 연구·실물 · #13](https://github.com/shan1343/shape-openai-showcase/pull/13) | 논문·선행연구, 실물 운용, 통신 지연 중 자신의 자료로 설명할 질문을 고른다. | 그림 한 장이나 특정 실험 회차로 결과를 재확인한다. 지연이라면 조건·측정값, 논문이라면 실제 진행 단계, 기록이라면 목표값과 실측값을 설명한다. 다음 부원이 검산할 위치를 넘기고, SuperMimic은 준비된 경우에 무대 후보로 제안한다. |

교육과 G1 담당자는 자기 자료에 맞춰 주제와 결과물 형식을 바꾸고 서로의 작업에도 기여할 수 있다. 한 판본이 완성되면 해당 PR 댓글 첫 세 줄에 **끝낸 일 · 열어볼 근거 · 다음 행동**을 쓴다. 다른 담당자에게 필요한 요청은 그 PR에 직접 남긴다. 중간 메시지를 자주 보내는 것보다 다른 사람이 실제로 열고 이어 쓸 결과 하나가 중요하다.

## 행사와 제출

팀 제출 목표는 **12월 15일**이다. 대표 한 명이 공개 레포 링크와 ChatGPT·Codex의 실제 활용 설명을 넣어 폼을 한 번 제출한다. 공개 행사는 15일 마감으로 안내하고, 11월 28일 팀에 온 메일에는 13일이 적혀 있었다. 아래는 팀이 확정한 작업 일정이다. [공개 행사 안내](https://snu-student-collective.pages.dev/showcase/) · [신청 폼](https://forms.gle/g3Zet1xRAJbaAFyh8)

### 총괄이 보는 일정과 결정

| 시점 | 마칠 일 |
| --- | --- |
| 12/2 무렵 | 웹은 기존 공개 자료로 첫 경로를 확인한다. 교육·G1은 각자 고른 문제로 직접 열 수 있는 첫 결과를 만든다. |
| 12/8 무렵 | 통합 담당이 다른 팀원의 설명 없이 결과물을 열어 본다. 어디서 막혔고 무엇을 고쳤는지 해당 PR에 남긴다. |
| 12/13 · 내부 검수 | 총괄이 대표 사례와 공개 범위를 고른다. 제출 직전까지 쓸 수 있는 README, 링크, 폼 답변을 맞춰 둔다. |
| **12/15 · 제출** | 채택한 영역 파일을 먼저 반영하고 제출본의 #10을 마지막에 병합한다. 대표가 폼을 접수하고 제출한 커밋과 접수 확인을 보관한다. |
| 12/22 · 무대 선정 시 | 약 10분 동안 발표자가 같은 결과를 연다. 발표 슬라이드, 정지 화면, 직접 확인한 실물 장면 중 가장 명확한 자료를 고른다. |

**영상의 용도.** 주최 측은 짧은 시연 영상과 서비스 링크를 프로젝트를 소개하는 자료의 예로 들었다. 팀 제출물은 공개 레포다. 발표에서 움직임 자체가 설명에 도움이 될 때만 이미 있는 클립을 선택한다. 새 영상 촬영·편집은 배정된 일이 없다.

## 원본과 확인 범위

- **웹과 운영.** [SHAPE 로드맵](https://www.snu-shape.com/roadmap)에서 활동을 찾는다. [운영 장비 페이지](https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b)와 예약 양식은 로봇·PC 자격과 신청 경로를 보여준다. 양식에 Slack 예약 스레드와 공유 캘린더 안내가 있다. 실제 운영 전달을 주장하려면 해당 회차의 공개 가능한 수신·일정 근거가 필요하다. 제작자의 [로컬 예약 예시](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071)는 접수 상태를 설명하는 별도 자료다.
- **연결해서 더 할 수 있는 일.** 예를 들어 담당자가 열 수 있는 Slack 예약 스레드를 ChatGPT와 함께 읽고, 변경된 준비물과 근거가 된 메시지를 찾아 다음 운영자에게 넘길 수 있다. 실제 시연에 채택하려면 같은 회차에서 예약·수신·후속 행동을 대조한다. 발표를 위한 팀원 간 연락은 GitHub PR에서 한다.
- **교육.** [교육 로드맵](https://www.snu-shape.com/roadmap/education)과 [교육자료 입구](https://www.snu-shape.com/education-materials)에서 시작한다. SO-101은 기존 교안 공유 흔적이 있다. [MIT 공개 강의](https://ocw.mit.edu/courses/6-832-underactuated-robotics-spring-2009/)를 이용한 수업 제작은 선택 가능한 새 작업이다. 후임 학생이 실제 사용하면 그 결과를 덧붙인다.
- **G1.** [공개 run7 재생기](https://sesepark.github.io/smartphone-g1-teleop/#replay)의 45.449초, 왼팔 68.8°는 제어 목표다. 실물에서 관찰한 움직임은 팀의 해당 회차 기록으로 설명한다. 연구 결과와 행사 시연은 각각 준비된 만큼 연결한다.
- **원본 접근.** GitHub는 코드와 판본, Notion·Drive는 교안과 연구 기록, Slack은 당시 결정과 운영 기능을 확인할 곳이다. Edu 계정은 각자의 작업 도구다. 원본을 열 수 있는 사람은 공개 가능한 사실과 확인 범위만 넘긴다. 발표 레포의 쓰기 권한은 다른 서비스의 권한과 별개다.

[웹 명세](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/web/WEB.md) · [교육 PR](https://github.com/shan1343/shape-openai-showcase/pull/12) · [G1 연구·실물 명세](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/research/G1.md) · [통합 명세와 병합 순서](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/%ED%86%B5%ED%95%A9/04-integration.md#main-병합-규칙) · [에이전트 공통 지침](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/web/AGENTS.md)

터미널에서는 최신 작업 브랜치에서 `python tools/session.py 11`을 실행한다. 총괄은 10, 교육은 12, G1은 13으로 바꾼다. 모바일에서는 같은 번호의 PR을 열면 된다. [PDF 편집 원본](docs/team-guide.html)은 A4·100%·여백 없음·머리글/바닥글 끔·배경 그래픽 켬으로 인쇄한 뒤 두 쪽과 링크를 확인한다.
