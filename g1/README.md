# G1 · 학부생 셋이 스마트폰 세 대로 Unitree G1 상체를 원격조작하고 KRoC 2027에 투고했다

SHAPE의 G1 연구는 공개된 동작 추종 연구를 공부하는 데서 시작해 시뮬레이션, 정책 통합, 실물 원격조작, 논문 투고, SuperMimic 재학습으로 이어졌다. 11월 22일에는 손에 든 휴대폰 두 대와 허리 벨트의 한 대로 갠트리에 매단 G1의 상체를 실시간으로 움직였다. 이 과정을 정리한 논문을 KRoC 2027에 투고했고, 실험 기록과 웹 재생기를 공개했다.

[웹 재생기](https://sesepark.github.io/smartphone-g1-teleop/) · [논문·실험 기록 저장소](https://github.com/sesepark/smartphone-g1-teleop/tree/c2c770f51b36f4cdc7c6670154961b2e55365657)

## 15장 · G1 연구

| 저장소 | 공개 범위 | 여기서 쓰는 것 |
| --- | --- | --- |
| [sesepark/smartphone-g1-teleop](https://github.com/sesepark/smartphone-g1-teleop/tree/c2c770f51b36f4cdc7c6670154961b2e55365657) | 공개 | 논문 PDF, 실물 실행 기록, 웹 재생기, [논문 수치와 근거](https://github.com/sesepark/smartphone-g1-teleop/blob/c2c770f51b36f4cdc7c6670154961b2e55365657/EVIDENCE.md) |
| [sesepark/g1-project](https://github.com/sesepark/g1-project/tree/7c3c3abc7610276295ea367a6b67f00156c9f36a) | 공개 | 10월 26일 MuJoCo [시뮬레이션 기록 재생](https://github.com/sesepark/g1-project/blob/7c3c3abc7610276295ea367a6b67f00156c9f36a/docs/videos/simulation.mp4), 11월 2일 실물 원격조작 사진 |
| [ukjae001/g1_sim2real](https://github.com/ukjae001/g1_sim2real/tree/f0ff3a69dad1d4c334d2024b2579e61fe04db55a) | 공개 | MuJoCo·강화학습 실행 환경 |
| snu-shape/2026-2-shape-up-g1 | 비공개 | 2026년 2학기 SHAPE-UP G1 팀 저장소. 이름과 설명만 적는다 |

## 15장 · 연구 흐름

| 날짜 | 한 일과 판단 | 근거 |
| --- | --- | --- |
| 10월 13일 | 처음부터 새로 만들기보다 공개 모델 SONIC을 G1에서 돌려 병목을 찾기로 회의에서 정했다 | 팀 회의록, [NVIDIA SONIC](https://github.com/NVlabs/GR00T-WholeBodyControl) |
| 10월 17–20일 | SONIC 정책을 공통 실행기와 운영 화면에 붙였다 | 팀 비공개 저장소의 `codex/` 브랜치 커밋 |
| 10월 26일 | MuJoCo에서 10 m 주행을 통과했고, 컵 조작은 10회 중 0회였다. 못 한 항목도 보고서에 남겼다 | [g1-project 검증 표](https://github.com/sesepark/g1-project/blob/7c3c3abc7610276295ea367a6b67f00156c9f36a/README.md#verification-status) |
| 10월 30일–11월 2일 | 행사용 플레이어에 SONIC과 BeyondMimic을 넣고 시뮬레이션에서 정책 전환 3회를 확인했다. 점프는 실물에 올리지 않았다 | 팀 저장소 커밋(11월 2일) |
| 11월 이후 | 후속 논문 후보 4편 중 [SuperMimic](https://github.com/HybridRobotics/supermimic/tree/5fb92297ab4fe3d86629d9f0c635334791bb0d5f)·SONIC-K1을 먼저 읽고 하나를 재현하기로 했다 | 발표 준비 계획 문서 |
| 11월 16일 | 큰 논문 재현은 열흘 일정에 무리라고 보고, 휴대폰 입력을 G1에 잇기로 정했다 | 팀 회의록, 같은 날 커밋 |
| 11월 22일 | 폰 3대 실물 7회. 입력이 0.2초 넘게 끊기면 멈추는 문제를 다음 실험(짧은 공백에서 자세 유지)으로 정했다 | 아래 17장 |

SuperMimic과 SONIC은 원저자 작업이다. 팀이 맡은 부분은 이를 G1 실행기·운영 화면·폰 입력에 연결하고 실물에서 확인한 것이다.

## 16–18장 · 스마트폰 원격조작

<img src="assets/teleop-web-replay-20261122.jpg" alt="11월 22일 폰 3대 실행을 다시 보는 웹 재생기 화면" width="640">

*11월 22일 마지막 폰 3대 실행(run 7)의 [웹 재생기](https://sesepark.github.io/smartphone-g1-teleop/). 사람 자세와 G1 목표 자세는 추정 서버가 기록한 값이며 로봇을 측정한 값은 아니다.*

| 확인한 것 | 값 | 근거 |
| --- | --- | --- |
| 입력 | iOS 폰 두 대(양손), Android 폰 한 대(허리 벨트) | run 7 `session.json` |
| SONIC 목표 자세 전송 | 50 Hz(설정), 미래 구간을 채우려고 일부러 0.35초 늦춤(설정) | run 7 `sonic-live.json` |
| 자세 추정 지연 | p95 114 ms(2분 38초 시점 10초 구간, 서버 보고) · 로봇 구간 전체 p95 115.2 ms(사후 계산). 0.35초와 폰→로봇 전체 지연은 들어 있지 않다 | 논문 4.1절, 그림 3(b) |
| 자동 정지 | 프레임 간격 0.2초 초과 시 추정 초기화, 0.5초 무전송 시 정지 | run 7 기록과 컨트롤러 결과 |
| 마지막 실행 길이 | 컨트롤러가 168.3초 동안 프레임을 받았다 | [EVIDENCE.md 4절](https://github.com/sesepark/smartphone-g1-teleop/blob/c2c770f51b36f4cdc7c6670154961b2e55365657/EVIDENCE.md#4-real-robot-demonstration) |

휴대폰 AR로 팔꿈치를 추정하는 방법은 한 팔 녹화 3건을 사후 재생해 비교한 예비 결과다(고도각 오차 3건 중 2건 감소, 손목 떨림 증가, 로봇에는 아직 안 씀, [원문](https://github.com/sesepark/smartphone-g1-teleop/blob/c2c770f51b36f4cdc7c6670154961b2e55365657/README.ko.md)). 공개 재생기에서 보이는 동작은 기록 재생이다. 팀이 실물에서 확인한 동작은 11월 21일 한 팔 시연과 11월 22일 폰 3대 실행(7회)이며, 갠트리에 매단 상태의 상체 추종이다. 발표장에 실물이 없어도 17~18장에서 같은 기록을 볼 수 있다. 논문 그림 2(현장 사진, 얼굴 흐림)는 [원본 저장소](https://github.com/sesepark/smartphone-g1-teleop/blob/c2c770f51b36f4cdc7c6670154961b2e55365657/figures/fig2_real_g1.jpg)에 링크만 두고, 발표 17장에는 같은 날 찍은 흐림 처리 현장 사진을 쓴다.

<img src="assets/teleop-system-20261125.png" alt="폰 입력에서 G1 컨트롤러까지의 실시간 파이프라인 그림" width="560">

*논문 그림 1. 폰 IMU 수신부터 시간 동기화, IMUCoCo 자세 추정, 팔 방향 IK, SONIC 컨트롤러까지. 설정값만 담은 손 그림이다.*

## 19장 · KRoC 2027

<img src="assets/kroc2027-paper-p1-20261125.png" alt="KRoC 2027 투고 원고 첫 쪽" width="420">

*투고 원고 첫 쪽(11월 25일 판본). 제목 "손에 든 스마트폰으로 G1 휴머노이드 상체 원격조작 / Hand-Held Smartphone Teleoperation of a G1 Humanoid Upper Body", 저자 안상현·강재욱·박세환 3명으로 투고했다.*

상태는 **투고**다. 공개 저장소의 [논문 안내](https://github.com/sesepark/smartphone-g1-teleop/blob/c2c770f51b36f4cdc7c6670154961b2e55365657/paper/README.md)에 11월 25일 판본을 투고용으로 저자에게 보냈다고 적혀 있다. 채택·발표 여부는 아직 확인하지 않았다.

## 20장 · Supersonic 동작과 SuperMimic 시뮬레이션

기준 동작과 G1의 물리 시뮬레이션을 나란히 재생한다. 이 영상은 팀이 만든 33초짜리 비교 자료다. 휴대폰 실물 원격조작 연구와는 별도다.

| 날짜 | 장면 | 근거 |
| --- | --- | --- |
| 10월 23일 | 휴머노이드 AI 센터 행사에서 G1 전신 모션 실물 시연 | [동아리 로드맵](https://www.snu-shape.com/roadmap) |
| 11월 22일 · 25일 | 스마트폰 원격조작 실물 실행, KRoC 2027 투고 | 17·19장 |
| 12월 1일 | G1 중간발표: SONIC·BeyondMimic·SuperMimic 세 정책을 한 실행기에 붙였고, SuperMimic 전체 전환 시험 9개를 통과했다 | 아래 그림 |
| 겨울방학 | SuperMimic 재현과 집중 실험 | 중간발표 계획 |

<img src="assets/g1-midterm-supermimic-jump-20261201.png" alt="G1 중간발표 7쪽. SuperMimic 점프 수정" width="560">

*12월 1일 G1 중간발표 7쪽. 점프 동작이 첫 착지 뒤 약 5.2초에 넘어지던 문제를 손 포함 G1 모델(36.165 kg)과 explicit PD로 기존 가중치에서 추가 학습해 고쳤다(시뮬레이션). 그림 속 1,501은 단위를 원본 학습 기록으로 다시 확인하기 전이라 핵심 숫자로 쓰지 않으며, 실물 성공 횟수가 아니다. 같은 발표 [3쪽](assets/g1-midterm-backends-20261201.png)에 정책 백엔드 3종과 전환 시험 9/9가 있다.*

SuperMimic의 방법과 원래 코드는 원저자(HybridRobotics)의 작업이다. 팀은 학습 환경을 실행기의 물리 조건(2 ms 토크 PD, 20 ms 정책 주기)에 맞춰 다시 학습했다. Jetson에서는 11월 23일 추론까지 확인했고 모터 명령은 아직 검증하지 않았다. 무대 실물 시연 여부는 총괄이 리허설에서 정한다.

## 도구 기록

- **당시 Codex(10–11월):** 정책 통합 커밋은 팀 비공개 저장소의 `codex/` 브랜치에 있다(10월 17–20일). G1 팀 저장소 폴더에서 연 Codex 세션은 61개(10월 60, 11월 1)다. 폰 원격조작 프로젝트에서는 11월 16일 Codex가 실제 폰에 앱을 설치하고 폰 1대 시험을 진행했고(세션 6개), 11월 24일 논문 초안 PR 작업에도 썼다. 11월 16일 SONIC 세션에서는 Codex의 GitHub 커넥터로 공개 저장소 파일을 52회 조회했다.
- **기록 없음:** 논문 공부에 ChatGPT를 쓴 기록은 찾지 못해 적지 않았다.
- **이번 발표 편집(12월 11–12일):** 웹 담당이 공개 저장소의 논문·EVIDENCE·재생기를 대조해 실험 구간을 고르고 이 문서를 만들었다. 논문 첫 쪽은 공개 PDF에서 렌더링했다.
