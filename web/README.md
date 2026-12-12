# 웹 · 부원이 빈 시간을 고르면 운영진 승인 없이 장비 예약이 확정된다

SHAPE 동아리 웹은 소식·로드맵·장비 예약을 한곳에 모은 사이트다. 장비 예약 담당 학생(웹 담당)이 운영진 승인 단계를 없애고, 서버가 라이선스와 시간 겹침을 확인하게 바꿨다. 로그인 없이 같은 흐름을 눌러 볼 수 있도록 가상 데이터로 도는 체험판을 함께 만들었다.

**[체험판 열기](https://shan1343.github.io/shape-openai-showcase/)** · [운영 사이트](https://www.snu-shape.com) · [장 조각 6–8 (PPTX)](slides/web.pptx)

## 6장 · 처음 온 학생이 보는 화면

<img src="assets/demo-home-20261211.png" alt="체험판 홈 첫 화면. 맨 위에 체험판 띠와 처음 상태로 버튼" width="800">

*체험판 홈(12월 11일 로컬 빌드 캡처). 메뉴 순서와 배치는 운영 사이트의 비로그인 첫 화면과 같고, 맨 위 띠만 체험판에 더했다.*

| 누가 | 무엇을 찾나 | 어디로 |
| --- | --- | --- |
| 처음 온 학생 · 외부 파트너 | 어떤 동아리인지, 어떻게 들어가는지 | 홈 · 소개 · [소식](https://www.snu-shape.com/news) · 조직 · 언론 · 파트너 · 문의 |
| 부원 | 이번 주 수업, 쓸 장비, 지난 결과물 | 공지 · [로드맵](https://www.snu-shape.com/roadmap) · 교육 · [장비](https://www.snu-shape.com/equipment) · 마이페이지 |
| 운영진 | 권한, 일정, 장비 이용 조건, 예외 | 회원·권한 관리, 장비 조건, 사진 누락 같은 예외만 처리(관리 화면은 비공개라 규칙만 적는다) |
| 다음 기수 | 대회·연구가 어디에 남았는지 | [대회 로드맵](https://www.snu-shape.com/roadmap/competition) · SHAPE-UP · 이 저장소 |

## 7장 · 예약이 확정되는 장면

<img src="assets/equipment-reserve-20261201.png" alt="12월 1일 비로그인으로 연 AI Worker 예약 양식" width="800">

*12월 1일 비로그인으로 연 운영 사이트 AI Worker 예약 양식. 맨 위에 "운영진 승인 없이 선착순으로 바로 확정됩니다" 안내가 있다.*

| 걸음 | 서버가 하는 일 | 공개 근거 |
| --- | --- | --- |
| 장비 선택 | 장비에 필요한 라이선스를 회원이 가졌는지 확인한다 | [`assert_eligible`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/reservations.py#L213-L231) · [라이선스 없는 회원 테스트](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/tests/test_api.py#L142) |
| 시간 선택 | 같은 호기에서 시간이 겹치는 신청을 찾는다 | [`overlapping_pending`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/reservations.py#L297-L336) |
| 취소 | 취소한 시간을 다른 부원이 다시 잡을 수 있게 연다 | [취소 후 빈 칸 테스트](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/tests/test_api.py#L216) |

**예약 담당 학생이 정한 것** (날짜는 동아리 웹 저장소에 변경이 들어간 날)

| 날짜 | 결정 |
| --- | --- |
| 8월 29일 | 예약이 스스로 돌아가게 하고, 시간이 겹친 신청만 사람에게 남긴다. |
| 10월 26일 | 확정 알림을 부원이 이미 쓰는 Slack 예약 채널로 옮긴다. 예약마다 스레드가 생기고, 사용 전후 사진은 그 스레드에 올린다. |
| 10월 28일 | 모든 예약을 선착순 즉시 확정으로 바꾼다. 라이선스·사용 제한·시간 겹침은 서버가 확인하고, 사람은 사진 기록이 빠진 경우만 본다(1회 경고, 2회부터 3일 정지). |
| 11월 12일 | 웹 계정이 없는 외부 팀은 공유 구글 캘린더에 일정을 적는다. 팀 접두어가 붙은 일정만 OMY 예약으로 읽고, 두 대가 한꺼번에 막히지 않게 2호기에 배정하며, 접두어 오타도 받아 준다. |
| 11월 14일 | GPU 워크스테이션 1호기를 사진 제출 의무에서 빼고, 그 때문에 받은 과거 경고 1건을 지운다. |

11월 12일 규칙은 학생이 Codex와 대화하며 정했다. 첫 요청에는 대상 장비가 빠져 있었고, 학생이 대상을 OMY로 정정한 뒤 2호기 기본 배정과 접두어 오타 허용을 덧붙이며 요청을 네 번 고쳤다. Codex는 기존 캘린더 연동을 조사하고 구현·테스트·운영 배포를 맡았다. 공개 판본 `1302390`(11월 28일)은 겹치지 않는 신청을 자동 승인하는 단계까지다. 10월 28일부터 운영 사이트는 모든 예약을 선착순 즉시 확정하며, 이 변경은 비공개 운영 저장소에 있다.

<img src="assets/demo-booking-confirmed-20261211.png" alt="체험판에서 OMY 1호기를 예약한 직후 뜬 확정 창" width="800">

*체험판에서 OMY 1호기 10:00–11:30을 신청한 직후(가상 데이터). 같은 칸은 '확정'으로 잠기고, 마이페이지 내 예약과 알림에 바로 나타난다.*

## 8장 · Slack·캘린더로 이어지는 예약

| 날짜 | 방향 | 확인한 범위 |
| --- | --- | --- |
| 10월 26일 | 웹 → Slack | 확정 알림을 부원이 쓰는 Slack 예약 채널 스레드로 보낸다. 12월 11일 운영 채널에서 확정 알림, 같은 스레드의 사진, 뒤이은 봇 응답을 확인했다. 사진이 웹 기록까지 저장됐는지는 이 기록만으로 단정하지 않는다. |
| 11월 12일 | 공유 캘린더 → 웹 | 웹 계정이 없는 외부 팀의 일정 중 팀 접두어가 붙은 것만 OMY 2호기 예약으로 읽는다. 규칙을 정한 과정은 위 7장 표 아래에 있다. |
| 공개 판본 | 웹 → 구글 캘린더 | 확정한 예약을 캘린더에 등록하고 취소하면 지운다([`publish`·`withdraw`](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/google_calendar.py#L156-L194)). |

날짜는 동아리 웹 저장소에 변경이 들어간 날이다. 세 연결 모두 웹 백엔드가 Slack·Google API를 직접 부르며 MCP가 아니다. Slack 예약 스레드는 부원 이름과 장비 사진이 그대로 남은 채널이라 공개본에 싣지 않고, 8장은 위 세 연결의 날짜와 공개 코드로 설명한다. 스레드를 보여 주려면 [체험판](https://shan1343.github.io/shape-openai-showcase/)의 예약 확정 알림을 연다.

## 체험판에서 해 볼 것

1. [장비 예약](https://shan1343.github.io/shape-openai-showcase/equipment/reserve/?equipment=omy)에서 날짜와 시간 칸을 고르고 목적을 골라 신청한다.
2. [마이페이지](https://shan1343.github.io/shape-openai-showcase/mypage/)에서 내 예약과 알림을 보고, 예약을 취소하면 같은 칸이 다시 열린다.
3. AI Worker는 체험 회원에게 라이선스가 없어 잠겨 있다. 맨 위 **처음 상태로**를 누르면 내 예약·알림이 처음으로 돌아간다.

<img src="assets/demo-mypage-20261211.png" alt="체험판 마이페이지의 내 예약과 알림" width="800">

| 화면 | 체험판 | 빠진 것과 이유 |
| --- | --- | --- |
| 홈·소개·소식·게시판·로드맵·장비·자료실 | 원래 탐색 순서와 배치 그대로, 내용은 가상 예시 | 실제 회원 이름·사진·첨부는 싣지 않았다 |
| 예약·내 예약·취소·알림·사용 전후 사진 | 브라우저 저장소에서 동작, 사진은 대체 이미지 | 운영 서버·Slack·캘린더로 요청을 보내지 않는다 |
| 로그인·관리자·글쓰기·자료 등록 | 첫 방문에 가명 '체험 회원'으로 자동 로그인 | OAuth와 관리 기능은 정적 사이트에서 뺐다 |

체험판 원본은 [`sesepark/shape-new-web@1302390`](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071)의 `frontend/`다. 웹 담당이 저장소 소유자다. 글꼴은 Pretendard([OFL](mock/public/fonts/pretendard-1.3.9/OFL.txt)), 3D 모델은 Apache-2.0으로 공개된 ROBOTIS [ai_worker](https://github.com/ROBOTIS-GIT/ai_worker)·[ai_sapiens](https://github.com/ROBOTIS-GIT/ai_sapiens)·[open_manipulator](https://github.com/ROBOTIS-GIT/open_manipulator)와 [SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100)의 URDF 메시를 줄여 만들었다. 권리를 확인하지 못한 장비 사진과 배너는 빼고 심볼로 바꿨다. 로컬에서는 `cd web/mock && npm ci && npm run build` 뒤 `out/`을 `/shape-openai-showcase/` 아래에 두고 연다.

## 도구 기록

- **당시 Codex(11월 4일, 12–14일):** 예약 초안·달력 오류 전수조사, 외부 팀 예약 연동 구현과 테스트, 예약 안내 문구, 장비별 사진 면제, 운영 배포와 응답 확인(예약 담당 학생의 Codex 세션과 커밋 6개).
- **당시 MCP:** 11월 3일 학생이 "관리자와 일반 부원 입장을 따라가며 어색한 곳을 찾고, 배포하지 말고 로컬로 띄워 달라"고 요청했고, Codex가 브라우저 제어 MCP로 로컬 화면을 직접 눌러 점검했다. 11월 12일에는 휴대폰·중간 폭 화면을 같은 방식으로 확인했고, 학생은 개선 목록 중 우선순위 1만 채택하고 로드맵 달력 변경은 이전이 낫다며 되돌렸다. Slack·캘린더 연결 자체는 MCP가 아니다.
- **당시 다른 도구:** 웹 저장소 커밋 215개 중 103개(8월 23일–11월 26일)에는 다른 AI 코딩 도구와 함께 쓴 표시가 있어 Codex로 적지 않았다. 10월 28일 즉시 확정 전환 등 나머지 커밋은 도구 기록이 없다. ChatGPT 사용 흔적은 찾지 못했다.
- **이번 발표 편집(12월 11일):** 원본 프런트를 정적 체험판으로 옮기는 작업(가짜 API·가상 데이터·하위 경로)은 Codex가 했고, 웹 담당 쪽에서 Playwright로 실제 브라우저를 띄워 45개 화면의 새로고침, 예약·중복 신청·취소·초기화, iPhone 13 폭 메뉴를 확인했다.
