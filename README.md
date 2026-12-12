# SHAPE의 한 학기, Codex와 함께한 네 가지 일

**[발표 열기 ↗](https://shan1343.github.io/shape-openai-showcase/talk/)**　·　[웹 체험판](https://shan1343.github.io/shape-openai-showcase/)　·　[SHAPE 공식 홈페이지](https://www.snu-shape.com/)

서울대학교 휴머노이드 로봇 동아리 SHAPE에는 이번 학기 70명이 함께했습니다. 수업을 준비하는 조교도, 대회에 나가는 선수도, 로봇을 연구하는 팀원도 학생입니다. 한 사람이 Codex와 해결한 일을 다음 부원은 어디서부터 이어 갈 수 있을까요?

<a href="https://shan1343.github.io/shape-openai-showcase/talk/"><img src="assets/hero-g1-lab-20261102.jpg" width="800" alt="연구실에서 두 팔을 든 학생과 휴머노이드 G1. 사진을 누르면 발표가 열립니다."></a>

*SHAPE 연구팀의 G1 실험 현장*

## 한 학기 동안 만든 것

### [웹 개발](web/README.md) · 처음 동아리를 찾을 때부터 프로젝트를 마칠 때까지

신입 부원은 선배들의 대회와 연구 기록을 보고 지원합니다. 가입한 뒤에는 같은 홈페이지에서 수업 자료를 찾고 SHAPE-UP 프로젝트에 참여합니다. 운영진은 이곳에서 공용 장비 14종을 관리합니다.

외부 팀이 로봇 팔 2호기를 쓰는 시간에도 부원은 1호기를 예약할 수 있어야 했습니다. Codex로 기존 예약 코드를 찾아 이 조건을 반영하고 테스트했습니다. 운영 사이트에서는 예약을 취소하면 Slack 알림과 구글 캘린더도 함께 바뀝니다.

[가상 장비 예약하기](https://shan1343.github.io/shape-openai-showcase/equipment/reserve/)　·　[프로젝트 둘러보기](https://shan1343.github.io/shape-openai-showcase/shape-up/)

### [교육](education/README.md) · 강사가 고친 그림이 다음 주 교안으로

역전파를 설명할 때 강사는 앞에서 쓴 신경망 그림을 그대로 두고 화살표만 뒤집었습니다. 조교가 이 설명 방식을 Codex 스킬에 담았습니다. 다음 주에는 예제가 바뀌어도 같은 방식으로 교안을 만들 수 있었습니다.

[수업 예제를 Colab에서 열고](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/main/education/w4-attention.ipynb) `BANK_QUERY`를 1에서 2로 바꿔 보세요. 문장 속 `bank`가 `money`에 두는 가중치가 0.7054에서 0.8789로 달라집니다.

### [대회](competition/README.md) · 여덟 명이 같은 조건에서 연습한 방법

마트 휴머노이드 챌린지에서 로봇은 바구니를 옮기고 상품을 진열한 뒤 계산까지 해야 했습니다. 팀원들은 Codex와 모의 경기 실행·채점 절차를 맞추고, 실제 진열대 앞에서 어긋난 동작을 조정했습니다. SHAPE는 시뮬레이션과 실물 경기 모두 1위로 [종합 우승](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492)을 차지했습니다.

### [연구](g1/README.md) · 휴대폰 세 대로 G1을 조종할 수 있을까?

양손에 한 대씩, 허리에 한 대. 연구팀은 휴대폰 신호로 사람의 자세를 추정하고 실물 G1의 상체를 움직였습니다. Codex와 휴대폰 앱을 개발하고 실험 기록을 정리해 KRoC 2027에 [논문을 투고했습니다](g1/assets/kroc2027-paper-p1-20261125.png).

[실험 기록을 3D로 돌려 보기 ↗](https://sesepark.github.io/smartphone-g1-teleop/) · 사람의 추정 자세와 같은 시각에 G1으로 보낸 목표 자세를 비교할 수 있습니다.

---

[오프라인 발표 HTML 다운로드](https://raw.githubusercontent.com/shan1343/shape-openai-showcase/main/slides/SHAPE.html)　·　[발표 대본](slides/script.md)　·　[22장 미리보기](slides/contact.jpg)

서울대학교 OpenAI Student Collective · [Final Showcase](https://snu-student-collective.pages.dev/showcase/) · 2026년 12월 22일
