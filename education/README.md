# 교육 · W4 장표에서 배운 Attention을 같은 숫자로 직접 계산한다

SHAPE 교육팀은 신입 부원이 로봇 팔로 물체를 집는 데 필요한 개념부터 짚고 Codex와 수업 순서를 짰다. 강의에서 쓸 숫자 예제를 정한 뒤, Codex로 장표·발표자 메모·학생용 코드를 만들고 결과를 대조했다. [발표용 PowerPoint · 9–12장](slides/education.pptx)

장별 미리보기　[9장](slides/slide-09.png) · [10장](slides/slide-10.png) · [11장](slides/slide-11.png) · [12장](slides/slide-12.png)

## 9장 · 60분 수업에 쓸 강의를 고르다

교육팀은 W2 로봇 운동학 자료를 고를 때 Codex와 두 용도를 검토했다. 학생에게 관절과 손끝 움직임을 한 회차에 소개할 자료로 UIUC Robotics Review를 골랐고, 강사가 기초부터 더 깊게 공부할 후보로 Stanford CS223A를 검토했다. Jacobian과 Singularity의 설명은 *Modern Robotics*로 대조했다. [UIUC Robotics Review](https://saurabhg.web.illinois.edu/teaching/ece598sg1/sp2025/slides/05-robo.pdf) · [Stanford CS223A](https://see.stanford.edu/Course/CS223A) · [Modern Robotics](https://modernrobotics.northwestern.edu/)

## 10장 · 로봇 팔 실습에서 거꾸로 짠 주차표

W2에서 운동학을 다루고, W3에서는 MIT 6.S191 Lecture 1·3을 참고해 신경망과 CNN을 설명했다. W4는 같은 강의의 Lecture 2로 이어 RNN과 Attention을 다뤘다. W5–W6에는 강화학습, W7–W8에는 시연으로 배우는 모방학습을 배치했다. W9 World Model 수업에서는 블록을 바로 들어 올릴 때와 다시 잡고 들 때의 결과를 비교한다. [SHAPE 교육 로드맵](https://www.snu-shape.com/roadmap/education) · [MIT 6.S191](https://introtodeeplearning.com/)

## 11장 · 장표와 노트북에서 같은 입력으로 계산하기

<img src="assets/w4-attention-20261130.png" width="800" alt="W4 PPT 41~42쪽의 가중치와 출력, 41쪽 발표자 메모, 같은 예제의 노트북 실행 결과">

SHAPE 교육팀이 2026년 11월 30일 공개한 W4 비교 그림. 왼쪽은 강사가 설명한 계산이고, 오른쪽은 학생이 Query를 바꿨을 때의 출력이다.

1. 첫 코드 셀을 실행한다. `BANK_QUERY = 1.0`에서 `money Weight`는 `0.7054`, `bank Output`은 `[0.9649, 0.5892]`다. 소수 셋째 자리로 반올림하면 장표의 `0.705`와 `[0.965, 0.589]`에 일치한다.
2. Key와 Value는 그대로 두고 `BANK_QUERY`만 `2.0`으로 바꿔 같은 셀을 실행한다. `money Weight`가 `0.8789`로 커지고 `bank Output`은 `[0.9978, 0.2422]`가 된다.

[Colab에서 실행](https://colab.research.google.com/github/shan1343/shape-openai-showcase/blob/ad64c0dad386efdc6a41b0650409bf2f14982062/education/w4-attention.ipynb) · [노트북 사본과 기본 출력](w4-attention.ipynb)

## 12장 · 정회원과 준회원이 함께 대회에 출전했다

교육팀 조교는 Codex로 SO-101 강화학습·모방학습 실습 교안을 만들었다. 모방학습 교안은 카메라로 종이컵 집기 시연을 기록하고, 데이터를 확인해 ACT를 학습시키는 과정을 담았다. 교육 담당자는 정회원과 준회원이 마트 환경 기반 휴머노이드 로봇 경진대회에 함께 출전한 사실을 2026년 12월 9일 확인했다. [대회 준비 일정](https://www.snu-shape.com/roadmap/competition) · [웹 담당용 14장 OT 문구](contrib/competition/slide-14-ot.md)

## 수업을 만들 때와 발표를 준비할 때

수업 제작 당시에는 Codex와 강의 후보·주차별 난이도를 검토하고 장표·메모·Colab 예제를 만들었다. W3에서 수정한 Gradient 화살표 설명은 제작 Skill에 남겨 W4에서도 사용했고, 공통 장표 배치는 SHAPE Education 템플릿을 재사용했다.

이번 발표에서는 교육팀이 공개를 승인한 당시 기록을 요약하고, 공개 그림과 노트북을 복사해 두 조건을 로컬에서 다시 계산했다. 발표자 메모 첫 줄에 통합 덱의 장 번호를 표시했다.
