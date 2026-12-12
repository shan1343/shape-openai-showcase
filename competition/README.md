# 대회 · SHAPE가 2026 마트 환경 기반 휴머노이드 로봇 경진대회에서 종합 우승했다

SHAPE 학부생 8명 팀이 11월 13–14일 대구 EXCO에서 열린 제21회 국제로봇콘테스트 '마트 환경 기반 휴머노이드 로봇 경진대회'에서 시뮬레이션과 실물 경기 모두 1위를 해 종합 우승했다. 9월 오리엔테이션부터 본선까지 팀 저장소 한 곳에 PR로 코드를 모았다. 아래는 우승 근거, 코드, 과정, 부문별 결과 순서다.

[장 조각 2·13–15 (PPTX)](slides/competition.pptx) · [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492) · [동아리 대회 로드맵](https://www.snu-shape.com/roadmap/competition)

## 2장 · 우승

<img src="assets/award-podium-20261114.jpg" alt="본선 시상대에 선 SHAPE 팀. 얼굴은 흐리게 처리" width="480">

*본선 시상 장면(대구 EXCO). 팀 발표 틀 v2에 실린 사진이며 얼굴은 흐리게 처리했다.*

[학부 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11326/?mod=document&uid=22492)(2026년 11월 25일)에 따르면 SHAPE는 시뮬레이션과 실물 경기에서 모두 1위를 기록해 금메달과 산업통상부장관상을 받았다. 이 부문은 올해 처음 생겼고 본선에는 6개 팀이 나왔다.

## 13장 · 대회 레포

<img src="assets/team-pr-weekly-20261211.png" alt="대회 팀 저장소의 주별 PR 생성 수 막대그래프" width="800">

*비공개 팀 저장소 `snu-shape/mhc-team-private`의 전체 PR을 생성일(한국 시간) 기준 주별로 센 그래프. 12월 11일 조회.*

| 항목 | 값 | 집계 방법 |
| --- | --- | --- |
| PR 수 | 46개, 그중 40개 병합 | 저장소의 전체 PR 목록(열림·닫힘·병합)을 12월 11일에 셌다 |
| 기간 | 9월 18일 첫 PR – 11월 7일 마지막 PR | 본선(11월 13일) 직전까지 |
| Codex 브랜치 | 2개 (9월 27일 과제 B 실행·채점 기록, 10월 9일 병합 복구) | `codex/`로 시작하는 브랜치에서 연 PR |

저장소가 비공개라 코드와 PR 화면은 싣지 않고 수만 적었다. 과제 세 가지는 주최 측이 공개한 참가자 환경(Apache-2.0)에 있다. 팀 조직에 [fork한 사본](https://github.com/snu-shape/humanoid-challenge-env/tree/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f)에는 팀이 바꾼 커밋이 없고, 팀 코드는 위 비공개 저장소에 있다. 과제 A는 [진열대로 바구니 옮기기](https://github.com/snu-shape/humanoid-challenge-env/blob/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f/docs/task_a.md), B는 [상품 진열](https://github.com/snu-shape/humanoid-challenge-env/blob/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f/docs/task_b.md), C는 [인식 및 계산](https://github.com/snu-shape/humanoid-challenge-env/blob/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f/docs/task_c.md)이다.

## 14장 · 오리엔테이션에서 본선까지

| 날짜 | 장면 | 출처 |
| --- | --- | --- |
| 9월 14일 | 대회 오리엔테이션(OT) | 로드맵(표기 '기술지원'), 교육 담당 확인 |
| 10월 1일– | 예선 · 시뮬레이션 제출 | 동아리 대회 로드맵 |
| 11월 13–14일 | 본선 · 대구 EXCO | 로드맵, 학부 공지 |

<img src="assets/roadmap-competition-20261211.png" alt="동아리 웹 대회 로드맵의 9–11월 달력" width="800">

*동아리 웹 [대회 로드맵](https://www.snu-shape.com/roadmap/competition)의 9–11월 부분(12월 11일 비로그인 캡처).*

<img src="assets/challenge-env-taskc-20261211.jpg" alt="참가자 환경 과제 C의 시작 장면. 계산대 위 상품과 스캐너" width="480">

*공개 참가자 환경의 과제 C 예시 시작 장면(머리 카메라). [원본 파일](https://github.com/snu-shape/humanoid-challenge-env/blob/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f/scripts/taskC/demos/pringles_original_small_0/initial_cam_head.jpg), Apache-2.0.*

학부 공지에 따르면 준비는 9월부터 두 달 넘게 이어졌다. 매주 정기회의에서 과제별 전략을 나눴고, 대회장 리허설에서 시뮬레이션과 실제 로봇의 동작 차이를 점검했다. 9월 14일 일정은 로드맵에 '챌린지 기술지원'으로 올라 있다. 교육 담당은 12월 9일 이 일정이 대회 OT였고 따로 만든 수업 자료는 없다고 확인했다([인계 문구](https://github.com/shan1343/shape-openai-showcase/blob/42a30ee662c943e39bb968a9f741e6fe676c3e80/education/contrib/competition/slide-14-ot.md)).

## 15장 · 부문별 결과

| 부문 | 결과 | 출처 |
| --- | --- | --- |
| 시뮬레이션 경기 | 300점 만점에 293.8점, 1위 (배송 100 · 진열 96.7 · 계산 97.1) | 학부 공지 |
| 실물 경기 | 1위 | 학부 공지 |
| 종합 | 우승, 금메달·산업통상부장관상 | 학부 공지 |

공지에는 가장 어려운 과제로 상품 진열이 꼽혔다. 11종 상품마다 집고 놓는 방법이 달랐고, 앞면이 보이게 간격을 맞춰야 했다.

## 도구 기록

- **당시(9–11월):** 팀 저장소 PR 46개 중 2개가 Codex 브랜치에서 왔다. 경기 기간의 ChatGPT 질문과 GitHub MCP 호출 기록은 찾지 못해 적지 않았다.
- **이번 발표 편집(12월 11일):** 웹 담당이 학부 공지·로드맵·공개 참가자 환경을 대조하고, 비공개 저장소는 PR 목록의 수와 날짜만 세어 그래프로 만들었다.
