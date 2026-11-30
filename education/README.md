# Codex로 로봇 수업 준비를 자동화한 SHAPE

**한 학기 뒤에 신입 부원이 로봇 팔로 물체를 집으려면, 첫 수업에서는 무엇을 가르쳐야 할까?** 서울대학교 로봇 동아리 SHAPE 교육팀은 이 질문을 풀 때부터 Codex와 함께했다. 학기 계획을 짜고 나니 매주 반복할 일이 보였다. 예제 하나를 골라도 강의에서 보여줄 그림, 강사가 짚어 줄 숫자, 학생이 실행할 코드를 모두 준비해야 했다. 교육팀은 이 제작과 검산을 Codex에 맡기고, 수업을 검토하면서 얻은 피드백을 다음 강의에도 쓰도록 남겼다.

## 먼저, 로봇 팔 실습에서 거꾸로 한 학기를 설계했다

교육팀장은 수강 대상과 학기 운영 조건을 정했다. Codex와 함께 실제 로봇 적용에 필요한 개념을 거슬러 올라가며 **로봇·AI 기초 → Reinforcement Learning → Imitation Learning → 실제 로봇 적용** 순서로 주차별 일정을 짰다. 한 회차에 소화할 난이도와 선수 지식, 이론 설명과 실습에 쓸 시간도 함께 배분했다. W3에는 Neural Networks와 CNN을 놓고, 그 기초를 써야 하는 RNN과 Transformer는 W4에 배치했다.

일정이 정해지자 Codex가 공개 강의와 논문 후보를 찾아 학생이 자료를 열어볼 수 있는지, 어느 대목에서 설명이 어려워지는지를 비교했다. 교육팀장은 그 비교를 보고 주차별 중심 Reference와 직접 풀어 줄 계산을 골랐다.

- **W2 로봇 운동학.** UIUC Robotics Review를 중심에 두고 Jacobian과 Singularity는 *Modern Robotics*로 대조했다. 수업에서는 로봇 팔의 관절 하나를 움직일 때 손끝이 어느 쪽으로 가는지 그림에서 짚고, 같은 자세를 미분식에 대입했다. [UIUC Robotics Review](https://saurabhg.web.illinois.edu/teaching/ece598sg1/sp2025/slides/05-robo.pdf) · [Modern Robotics](https://hades.mech.northwestern.edu/index.php/Modern_Robotics)
- **W3 Neural Networks·CNN.** MIT 6.S191 Lecture 1·3을 중심으로 삼았다. 교육팀장은 신입 부원이 Matrix 곱과 Chain rule을 손으로 따라갈 수 있어야 한다고 봤다. Codex는 중간 계산을 SHAPE 예제로 풀어 여러 장에 나눴다. [MIT 6.S191](https://introtodeeplearning.com/)

## W4에서는 강사가 가리킨 숫자를 학생이 직접 바꾼다

Attention 수업에서 교육팀장이 고른 질문은 간단했다. `money / river / bank` 세 단어가 있을 때, **`bank`가 `money`에 얼마나 큰 비중을 줄까?** Codex는 같은 숫자로 강의 장표와 발표자 메모, Colab 실습을 만들었다. 장표에는 Score가 Weight로 바뀌는 계산을 그렸고, 41쪽 메모에는 강사가 그림을 짚으며 설명할 순서를 적었다. 학생용 코드에는 장표와 같은 Weight와 Output이 나오는지 확인하는 검산을 넣었다.

![W4 PPT 41~42쪽의 Attention 계산, 41쪽 발표자 메모, 같은 예제를 두 조건으로 실행한 노트북 출력](assets/w4-ppt-colab.png)

**화면의 계산을 직접 바꿔 보자.** 노트북의 첫 코드 셀을 실행하면 `money Weight`가 `0.7054`다. `BANK_QUERY = 1.0`을 `2.0`으로 바꿔 같은 셀을 다시 실행하면 **`0.8789`**가 된다. Key와 Value를 그대로 둬도 Query가 바뀌면 `bank`의 계산에서 `money`가 차지하는 비중이 커진다. 강사가 PPT로 설명한 바로 그 계산을 학생이 자기 손으로 바꿔 볼 수 있다. [Colab에서 바로 열기](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/b6cf0e4335ecad8460c987b7f0a8d84481ed0661/education/w4-attention.ipynb) · [GitHub에서 코드와 출력 보기](w4-attention.ipynb)

*그림 왼쪽은 W4 강의 장표와 메모 발췌다. 오른쪽은 수업용 예제를 Python 표준 라이브러리로 옮긴 쇼케이스 노트북의 출력이다. 두 조건 모두 새 로컬 CPU Kernel에서 확인했다. 장표는 소수점 셋째 자리, 노트북은 넷째 자리까지 표시한다. [W4 강의 Reference · MIT 6.S191](https://introtodeeplearning.com/)*

## W3에서 한 번 고친 설명을 W4에서도 썼다

W4에 이어진 제작 원칙 하나는 그 전 주 수업에서 나왔다. W3 Backpropagation 초안에서는 학생이 Network 그림과 미분값 표를 번갈아 보며 어느 값이 어느 연결에 해당하는지 찾아야 했다. 교육팀장은 **같은 그림 위에 Gradient가 거슬러 가는 화살표를 그리고, 각 연결에서 곱할 미분값을 그 자리에 써 달라**고 했다. Codex가 고친 장표에서는 손가락으로 화살표를 따라가며 미분값을 차례로 곱할 수 있다.

![위는 W3 초안의 Backward 계산 표, 아래는 같은 Network 위에 Gradient와 미분값을 표시한 수정본](assets/w3-backward-feedback.png)

*W3 초안 24쪽과 수정본 50쪽 발췌. [MIT 6.S191](https://introtodeeplearning.com/) · [Stanford CS231n의 Backpropagation 설명](https://cs231n.github.io/optimization-2/)*

교육팀은 이 피드백을 다음 강의를 만들 때 Codex가 읽을 제작 지침, 즉 Skill에 기록했다. `shape-course-production`에 남긴 문장이다.

> Backward는 Forward와 동일한 Network에서 반대 방향의 Gradient를 표시한다.

다음 주 W4에서는 같은 원칙을 시간축에 펼쳐 놓았다. BPTT 장표의 화살표를 세 칸 거슬러 가면 각 칸의 미분값이 실제 계산 **`1 × 0.5 × 0.5 × 0.5 = 0.125`**로 이어진다.

![W4 BPTT 20쪽에서 역방향 화살표를 따라 세 미분값을 곱하는 장면](assets/w4-bptt-reuse.png)

*W4 보강본 20쪽 발췌. [W4 강의 Reference · MIT 6.S191](https://introtodeeplearning.com/)*

**SHAPE Education 템플릿**에는 표지·Section divider·본문의 배치를 담았다. **제작 Skill**에는 그림을 설명하는 순서, 학생용 코드에 주석을 달고 조건 하나만 바꾸게 하는 방식, 결과를 확인하는 방법을 담았다. 덕분에 Codex로 새 주차를 준비할 때 이전 수업의 디자인과 교육팀이 검토한 설명 방식을 함께 꺼내 쓸 수 있었다.

강의안을 고친 뒤 확인하는 일도 자동화했다. W2에서는 49장에 발표자 메모를 넣은 뒤 앞뒤 판본을 렌더해 화면이 같은지 대조했다. W4에서는 FFN 장표 한 장과 메모를 고치고, 나머지 80장의 화면이 픽셀 단위로 일치하는지 확인했다.

<details>
<summary>W2부터 W8까지의 제작·검증 기록 펼치기</summary>

| 장면 | Codex에 맡긴 일과 확인한 결과 |
| --- | --- |
| **W2 발표자 메모 49장** | Jacobian 설명을 손끝 방향 그림, 미분, 현재 자세 대입, 행렬 순으로 나눴다. 메모용 사본의 49장에 핵심 멘트와 설명 순서·장간 연결을 넣고, 메모 추가 전후의 화면이 일치하는지 렌더로 확인했다. [장표 전후 비교](assets/w2-jacobian.png) |
| **W4 장표 한 장만 수정** | FFN 설명을 고친 63쪽과 발표자 메모를 수정했다. 나머지 80장의 렌더가 이전 판본과 픽셀 단위로 일치했고, PowerPoint에서 검증용 사본을 저장한 뒤 다시 열었다. |
| **W3 MLP·CNN과 W4 ViT 실습** | MLP·CNN이 같은 데이터 분할을 쓰도록 만들고 Parameter 수와 학습 곡선을 함께 출력했다. W4 ViT에는 같은 Patch Projection을 Linear와 Conv2d로 계산해 대조하는 검산을 넣었다. [W3 CNN 로컬 CPU 실행 곡선](assets/w3-cnn-learning-curves.png) |
| **W3 PowerPoint 오류를 검사기에 반영** | Scatter chart에서 점 사이에 선이 생기거나 PPTX 병합 뒤 복구 경고가 나타난 원인을 조사했다. 점만 있어야 하는 계열의 연결선 설정과 Layout ID 중복을 발견하는 검사를 만들고, 이전 오류 형태를 검사기가 잡는지 테스트했다. |
| **W5·W6, W7·W8에 예제 재사용** | 같은 Gridworld를 DQN과 PPO에 이어 쓰고 발표자 메모가 같은 경로를 가리키도록 맞췄다. W7의 블록 집기 시연은 W8 ACT 설명에 이어 쓰고, W8 Diffusion Policy에서는 학습 단계와 로봇이 Action Chunk를 실행하는 시점을 별도 도식으로 정리했다. |

</details>

## 교육팀 조교는 Codex로 실제 로봇을 다루는 교안을 만들었다

교육팀 조교는 Codex로 SO-101 강화학습(RL)과 모방학습(IL) 실습 교안을 만들어 Notion에 정리했다. 장비 실습에서는 카메라가 제대로 연결됐는지, 학습에 쓸 시연이 녹화됐는지부터 확인해야 한다. 조교는 학생이 각 단계에서 무엇을 보고 다음 단계로 넘어갈지 교안에 담았다.

- **RL · W5 강화학습 실습 1.** Ubuntu와 SO-101 Teleoperation 준비부터 Isaac Lab 설치, PPO 시뮬레이션 학습 경로까지 구성했다. LeRobot 실기 환경과 Isaac Lab 학습 환경의 역할과 버전을 구분했다. Reach 정책의 실기 배포와 Jetson 환경 구성은 교안의 후속 작업으로 남아 있다.
- **IL · SO-101 카메라 연결부터 ACT 모방학습까지.** 카메라 미리보기, 종이컵 집기 시연 수집, 데이터셋 확인, ACT 학습, 로봇에서 시험하는 절차를 적었다. 확인한 데이터가 부족하면 시연을 보강하는 경로도 포함했다.

## 다음 목표는 예제를 고쳤을 때 검증까지 이어지게 하는 것

지금은 교육팀이 주차별 수업을 설계하고, Codex에 자료 제작과 검증을 요청한다. 다음으로 연결하고 싶은 순간은 **강의 예제의 숫자 하나를 고쳤을 때**다.

첫 후보는 W6 PPO 수업의 Gridworld다. 이전 행동 확률이 `0.25`일 때 새 확률을 `0.30`에서 `0.40`으로 고치면 Ratio도 `1.2`에서 `1.6`으로 바뀐다. 앞으로는 **공통 예제 한 곳에서 확률을 바꾸면 Codex가 영향을 받는 장표·메모·실습 셀을 찾아 수정안을 준비하고, 새 CPU Kernel에서 다시 계산한 결과까지 보여주게** 하고 싶다. 교육팀장은 그 결과를 보고 학생에게 어떤 예제를 어느 난이도로 가르칠지 결정한다.

[SHAPE 교육 로드맵](https://www.snu-shape.com/roadmap/education) · [OpenAI 쇼케이스 교육 PR #12](https://github.com/shan1343/shape-openai-showcase/pull/12)
