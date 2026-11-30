# Codex로 SHAPE의 장표·발표자 메모·실습을 준비하기

서울대학교 로봇 동아리 SHAPE 교육팀은 **PPT를 만들기 전, 신입 부원 교육의 첫 기획부터 Codex와 함께했다.** 학기 커리큘럼을 짜고, 주차별 학습 목표와 난이도를 나누고, 이론·실습 일정과 수업 시간을 배치하고, 참고할 강의와 논문 후보를 찾았다. 선정한 자료는 장표·발표자 메모·Colab으로 만들고 예제와 숫자가 일치하는지 확인했다. 교육팀장이 확정한 설명 방식은 Skill에 담아 다음 주차에 적용했다.

## W4 시연 · 장표의 숫자를 직접 실행하기

**[Attention 실습 노트북 열기](w4-attention.ipynb).** Jupyter에서 열거나 [Colab에 업로드](https://colab.research.google.com/)한 뒤 첫 코드 셀을 실행한다. `BANK_QUERY = 1.0`을 `2.0`으로 바꾸고 **같은 셀**을 다시 실행하면 `money Weight`가 **`0.7054 → 0.8789`**로 바뀐다. Key와 Value는 그대로이고 Query만 바뀐다.

![W4 Attention PPT 계산, 발표자 메모 한 줄, Query를 바꾼 공개용 노트북의 실행 결과](assets/w4-ppt-colab.png)

*W4 PPT 41~42쪽과 41쪽 발표자 메모를 발췌했다. 실습 화면에는 공개용 노트북의 두 조건을 실행한 결과를 담았다. 장표는 소수점 셋째 자리, 노트북은 넷째 자리까지 표시한다. 두 조건은 새 로컬 CPU Kernel에서 확인했다. 강의 참고 자료는 Alexander Amini와 Ava Amini의 [MIT 6.S191: Introduction to Deep Learning](https://introtodeeplearning.com/)이다.*

교육팀장이 정한 흐름은 **Score를 구하고 → Attention Weight로 바꾸고 → Value를 합하는 것**이었다. Codex는 이 순서를 장표의 계산, 발표자가 짚을 숫자와 멘트, 학생이 실행할 코드에 각각 반영했다. 기존 수업용 노트북에는 장표와 같은 Weight·Output이 나오는지 대조하는 검산도 넣었다. 공개판은 그 계산과 변경 실험을 발췌해 Python 표준 라이브러리로 실행할 수 있게 만들었다.

## 첫 교육 기획부터 주차별 일정과 Reference 선정까지

교육팀장은 신입 부원이 기초부터 실제 로봇 실습까지 경험해야 한다는 목표와 학기 운영 조건을 정했다. 이를 바탕으로 Codex와 **로봇 기초·AI 기초 → Reinforcement Learning → Imitation Learning → 실제 로봇 적용**으로 이어지는 학기 계획을 잡았다. 어떤 개념을 먼저 배워야 하는지 따져 주차별 난이도와 선수 지식을 정리하고, 각 회차에 이론과 실습을 어디에 배치할지, 파트별로 시간을 얼마나 쓸지 함께 계획했다. 예를 들어 W3에는 Neural Networks와 CNN의 기초를 두고, RNN과 Transformer는 다음 주차인 W4에 배치했다.

주차별 기획에서 Codex는 공개 강의 자료와 논문 후보를 찾아, 학생과 강사가 실제로 열어볼 수 있는지와 설명 수준이 수업에 맞는지를 비교했다. 교육팀장은 이 비교를 바탕으로 중심 Reference와 반드시 설명할 범위를 확정했다. Codex는 그 내용을 강의 순서와 예제로 구체화했다.

- **W2 로봇 운동학.** 여러 대안을 검토해 UIUC의 Robotics Review를 중심으로 정하고, Jacobian·Singularity 같은 개념은 *Modern Robotics*로 대조했다. 강의에서는 입문자가 로봇 팔의 움직임에서 계산으로 넘어갈 수 있도록 같은 자세의 그림과 수식을 연결했다. [UIUC Robotics Review](https://saurabhg.web.illinois.edu/teaching/ece598sg1/sp2025/slides/05-robo.pdf) · [Modern Robotics](https://hades.mech.northwestern.edu/index.php/Modern_Robotics)
- **W3 Neural Networks·CNN.** MIT 6.S191의 Lecture 1·3을 중심으로 Neural Networks에서 학습·일반화·CNN으로 이어지는 순서를 잡았다. 교육팀장이 Matrix 곱, 편미분, Chain rule의 중간 설명을 보강하기로 했고, Codex는 해당 계산을 여러 장에 나눠 SHAPE 예제로 풀었다. [MIT 6.S191](https://introtodeeplearning.com/)

## W3 피드백이 W4 장표가 되기까지

교육팀장은 W3 Backpropagation 초안에서 학생이 표의 미분값과 그림의 연결을 따로 읽어야 하는 점을 짚었다. 같은 Network에 **Gradient의 역방향 화살표를 그리고, 각 연결에서 곱하는 미분값을 그 위에 표시**해 달라고 요청했다. Codex는 화살표, 색, 미분 항의 곱을 대응시킨 장표와 발표자 메모를 만들었다.

![W3의 초기 Backward 계산 표와 피드백 후 Gradient 화살표가 들어간 장표](assets/w3-backward-feedback.png)

*W3 첫 전달본 24쪽과 관리본 50쪽 발췌. Alexander Amini와 Ava Amini의 [MIT 6.S191](https://introtodeeplearning.com/)과 [Stanford CS231n의 Backpropagation 설명](https://cs231n.github.io/optimization-2/)을 참고했다.*

교육팀은 이 피드백을 제작 Skill `shape-course-production`에 남겼다.

> Backward는 Forward와 동일한 Network에서 반대 방향의 Gradient를 표시한다.

W4 BPTT 보강 때 Codex는 이 원칙을 시간축에 적용했다. 같은 그림에서 순방향과 역방향을 확인하고, 세 연결의 미분값 `0.5`가 어떻게 곱해지는지 따라가게 했다.

![W4 BPTT 보강 장표에서 시간축 위 역방향 Gradient와 0.5의 연속 곱을 표시한 계산 도식](assets/w4-bptt-reuse.png)

*W4 보강본 20쪽 계산 도식 발췌. 강의 참고 자료는 Alexander Amini와 Ava Amini의 [MIT 6.S191](https://introtodeeplearning.com/)이다.*

**템플릿은 표지·Section divider·본문의 배치를, Skill은 설명 순서와 검증 방법을 맡는다.** Codex가 다음 주차를 제작할 때 디자인과 교육팀의 피드백을 각각 다시 쓸 수 있게 했다. W3 Colab에서 확정한 **완성 코드, 상세 주석, 조건 하나를 바꾸는 실험**도 W4 실습에 적용했다.

## 앞으로 자동화할 일 · 예제 변경부터 재검증까지

지금은 Codex로 장표와 메모를 수정하고, 실습을 실행하고, 결과를 대조하는 작업을 필요할 때 각각 실행한다. 다음 목표는 **공통 예제 한 곳을 바꾸면 영향을 받는 장표·메모·실습 셀을 찾고, 수정안과 검증 기록을 함께 준비하는 것**이다.

첫 적용 후보는 W6 PPO의 Gridworld다. 이전 확률 `0.25`, 새 확률 `0.30`과 `0.40`을 공통 입력으로 두고, 장표와 실습이 Ratio `1.2`와 `1.6`을 일관되게 표시하는지 대조한다. 바뀐 장표와 새 CPU Kernel의 실행 기록을 함께 남기고, 교육팀장이 내용과 난이도를 검토해 학생용 판본을 결정한다.

## 다른 주차의 제작과 검증 사례

| 장면 | Codex에 맡긴 일과 확인한 결과 |
| --- | --- |
| **W2 발표자 메모 49장** | Jacobian 설명을 손끝 방향 그림, 미분, 현재 자세 대입, 행렬 순으로 나눴다. 메모용 사본의 49장에 핵심 멘트와 설명 순서·장간 연결을 넣고, 메모 추가 전후의 화면이 일치하는지 렌더로 확인했다. [장표 전후 비교](assets/w2-jacobian.png) |
| **W4 장표 한 장만 수정** | FFN 설명을 고친 63쪽과 발표자 메모를 수정했다. 나머지 80장의 렌더가 이전 판본과 픽셀 단위로 일치했고, PowerPoint에서 검증용 사본을 저장한 뒤 다시 열었다. |
| **W3 MLP·CNN과 W4 ViT 실습** | MLP·CNN이 같은 데이터 분할을 쓰도록 만들고 Parameter 수와 학습 곡선을 함께 출력했다. W4 ViT에는 같은 Patch Projection을 Linear와 Conv2d로 계산해 대조하는 검산을 넣었다. [W3 CNN 로컬 CPU 실행 곡선](assets/w3-cnn-learning-curves.png) |
| **W3 PowerPoint 오류를 검사기에 반영** | Scatter chart에서 점 사이에 선이 생기거나 PPTX 병합 뒤 복구 경고가 나타난 원인을 조사했다. 점만 있어야 하는 계열의 연결선 설정과 Layout ID 중복을 발견하는 검사를 만들고, 이전 오류 형태를 검사기가 잡는지 테스트했다. |
| **W5·W6, W7·W8에 예제 재사용** | 같은 Gridworld를 DQN과 PPO에 이어 쓰고 발표자 메모가 같은 경로를 가리키도록 맞췄다. W7의 블록 집기 시연은 W8 ACT 설명에 이어 쓰고, W8 Diffusion Policy에서는 학습 단계와 로봇이 Action Chunk를 실행하는 시점을 별도 도식으로 정리했다. |

## 교육팀 조교가 Codex로 만든 SO-101 실습 교안

교육팀 조교는 SO-101 **RL·IL 교안을 Codex로 제작해 Notion에 정리**했다. 장비 실습 전 준비 조건과 단계별 확인 지점을 학생이 읽는 순서로 구성했다.

- **RL · W5 강화학습 실습 1.** Ubuntu와 SO-101 Teleoperation 준비부터 Isaac Lab 설치, PPO 시뮬레이션 학습 경로까지 구성했다. LeRobot 실기 환경과 Isaac Lab 학습 환경의 역할과 버전을 구분했다. Reach 정책의 실기 배포와 Jetson 환경 구성은 교안의 후속 작업으로 남아 있다.
- **IL · SO-101 카메라 연결부터 ACT 모방학습까지.** 카메라 미리보기, 종이컵 집기 시연 수집, 데이터셋 확인, ACT 학습, 로봇에서 시험하는 절차를 적었다. 확인한 데이터가 부족하면 시연을 보강하는 경로도 포함했다.

[SHAPE 교육 로드맵](https://www.snu-shape.com/roadmap/education) · [OpenAI 쇼케이스 교육 PR #12](https://github.com/shan1343/shape-openai-showcase/pull/12)
