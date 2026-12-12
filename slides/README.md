# SHAPE의 한 학기, Codex와 함께한 네 가지 일

**[발표 시작](https://shan1343.github.io/shape-openai-showcase/talk/)**　·　[팀 미리보기](https://shan1343.github.io/shape-openai-showcase/talk/preview.mp4)　·　[원고와 시간 배분](script.md)

무대에서는 발표를 열고 **F**를 누릅니다. 화면 오른쪽을 누르거나 리모컨의 다음 키를 누를 때마다 한 장씩 넘어갑니다. 각 장의 움직임은 저절로 시작합니다. 총 22장에 9분 20초를 배정해 전환과 호흡에 40초를 남겼습니다.

**인터넷 없이 발표하려면** 발표 화면에서 **? → 발표 파일 저장**을 선택하거나 [SHAPE.html](SHAPE.html)의 다운로드 버튼을 누릅니다. 파일 하나를 Chrome 또는 Edge에서 열면 됩니다. 글꼴, 그림, 실험 영상과 3D 데이터가 파일 안에 있습니다. QR로 연결한 외부 자료를 보려면 인터넷이 필요합니다.

| 조작 | 할 수 있는 일 |
| --- | --- |
| ← → · 스페이스 · 화면 좌우 누르기 | 이전 장과 다음 장으로 이동 |
| R · F | 현재 장면 재생 · 전체 화면 전환 |
| M · Home · End | 목차 · 첫 장 · QR 세 개가 있는 마지막 장 |
| N · Esc | 원고 열기 · 닫기. 원고는 관객에게도 보이므로 연습할 때 엽니다. |
| 5장 | 오른쪽에서 항목을 고르면 체험판의 해당 화면에 멈춥니다. |
| 11장 | 1.0과 2.0을 눌러 단어의 비중을 다시 계산합니다. |
| 17·18장 | 실험 기록의 12초를 반복해서 봅니다. 18장에서는 좌우로 드래그해 3D 모델을 돌립니다. WebGL을 쓸 수 없으면 정지 화면을 표시합니다. |

<img src="contact.jpg" width="794" alt="발표 순서대로 모은 22개 화면">

## 자료 출처와 이용 범위

운영과 수업, 대회, 연구의 출처는 [웹](../web/README.md), [교육](../education/README.md), [대회](../competition/README.md), [G1](../g1/README.md)에 정리했습니다. 체험판 화면에는 가상 데이터를 썼습니다. 실험 기록은 로봇에 보낸 목표 자세를 보여 줍니다.

- SHAPE의 사진·마크·교육 자료와 수상 공지 사진은 각 권리자에게 권리가 있습니다. 발표본에서의 사용과 별개로 재배포 범위를 확인하세요. 13장 계산대는 [공개 참가자 환경](https://github.com/snu-shape/humanoid-challenge-env/tree/4a7beb5169482944d2a2a88d9c1ee5d16c5f377f)의 과제 C 화면입니다. [Apache 2.0 원문](source/task-c-LICENSE.txt)을 함께 제공합니다.
- [Sanghyun An, Jae Wook Kang, Sehwan Park, Hand-Held Smartphone Teleoperation of a G1 Humanoid Upper Body](https://github.com/sesepark/smartphone-g1-teleop/tree/c2c770f51b36f4cdc7c6670154961b2e55365657), KRoC 2027 투고. 7번째 실행 데이터와 파생 그래프·움직임은 CC BY-NC 4.0에 따라 비상업적으로 사용합니다. 기존 재생기의 화면 구성을 바꾸고 카메라 시점과 재생 구간을 조정했습니다.
- 발표 코드와 연구팀 WebGL 재생 코드는 GPL-3.0, Unitree 모델은 BSD-3-Clause, Pretendard 글꼴은 OFL입니다. 발표 파일의 **? → 라이선스 원문**에서 전문을 읽을 수 있습니다. 팀 미리보기에도 같은 자료가 쓰였습니다.

## 이어서 편집할 때

[편집용 소스](source/)에서 글과 장면은 `show.js`, 모션과 조작은 `engine.js`, 말할 내용은 `notes.json`에 있습니다. 미디어는 발표 파일 한 곳에만 보관합니다. Python 3으로 `python slides/source/rebuild.py`를 실행하면 기존 HTML 안의 미디어를 유지한 채 소스와 원고를 갱신합니다. [점검 스크립트](source/qa.cjs)는 로컬 Chrome과 Playwright가 있는 환경에서 `node slides/source/qa.cjs --fast`로 실행합니다.
