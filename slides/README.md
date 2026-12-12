# SHAPE의 한 학기, Codex와 함께한 네 가지 일

**이 브랜치의 수정안은 [SHAPE.html](SHAPE.html)을 내려받아 확인하세요.** 아래 무대 링크와 영상은 기존 공개본입니다. 표지의 G1과 18장의 3D 모델은 실험에서 보낸 목표 자세를 재생합니다. 5장은 한 화면에 4.2초씩, 마지막은 예약 화면에서 멈춥니다.

**[발표 시작](https://shan1343.github.io/shape-openai-showcase/talk/)**　·　[팀 미리보기](https://shan1343.github.io/shape-openai-showcase/talk/preview.mp4)　·　[원고와 시간 배분](script.md)

무대에서는 발표를 열고 **F**를 누릅니다. 화면 오른쪽을 누르거나 리모컨의 다음 키를 누를 때마다 한 장씩 넘어갑니다. 각 장의 움직임은 저절로 시작합니다. 총 22장에 9분 20초를 배정해 전환과 호흡에 40초를 남겼습니다.

**인터넷 없이 발표하려면** 발표 화면에서 **? → 발표 파일 저장**을 선택하거나 [SHAPE.html](SHAPE.html)의 다운로드 버튼을 누릅니다. 파일 하나를 Chrome 또는 Edge에서 열면 됩니다. 글꼴, 그림, 실험 영상과 3D 데이터가 파일 안에 있습니다. QR로 연결한 외부 자료를 보려면 인터넷이 필요합니다.

| 조작 | 할 수 있는 일 |
| --- | --- |
| ← → · 스페이스 · 화면 좌우 누르기 | 이전 장과 다음 장으로 이동 |
| R · F | 현재 장면 재생 · 전체 화면 전환. 전체 화면에서는 아래 조작 버튼과 진행 막대가 숨겨집니다. |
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

[팀 공통 지침](../AGENTS.md)과 [장별 화면·의견](review.md)을 먼저 본다. 저장소를 통째로 받은 뒤 자신의 작업 브랜치에서 편집한다. HTML만 내려받으면 발표는 할 수 있지만 편집 소스가 빠진다.

| 바꿀 내용 | 먼저 고칠 파일 |
| --- | --- |
| 화면에 보이는 문구, 배치, 사진, 장면 순서 | [show.js](source/show.js)에서 제목으로 해당 장을 찾는다. |
| 글꼴 크기, 색상, 여백 등 공통 스타일 | [theme.css](source/theme.css) |
| 등장 순서, 상호작용, 재생 시간, 단축키 | [engine.js](source/engine.js) |
| 발표자 원고, 근거, 시간 | [notes.json](source/notes.json) |
| 화면 바깥의 메뉴와 공통 HTML | [frame.html](source/frame.html) |

### 1. 기준본을 남기고 수정하기

`slides/SHAPE.html`에는 사진·글꼴·영상·3D 데이터가 들어 있고 재생성할 때도 이 파일을 읽는다. **지우거나 빈 파일로 바꾸지 않는다.** 화면 문구와 원고를 함께 확인한다. 생성된 HTML이나 `script.md`만 고치면 다음 재생성 때 수정이 사라진다.

현재 빌드는 22장과 원고 배정 560초를 확인한다. 장을 추가하거나 순서를 바꾸면 목차·재생·검사·영상 내보내기의 장 번호와 시간 기준까지 맞춘다. 새 사진은 파일을 폴더에 복사하는 것만으로 반영되지 않는다. 기존 자료의 키를 재사용하거나, 공개 가능한 파일을 포함하도록 [rebuild.py](source/rebuild.py)의 미디어 처리를 함께 수정하고 오프라인 재생을 검증한다.

### 2. 재생성하고 실제로 보기

저장소 루트에서 Python 3.10 이상으로 실행한다.

```sh
python slides/source/rebuild.py
git diff --stat
```

브라우저에서 `slides/SHAPE.html`을 열고 바꾼 장의 첫 화면·동작 중간·마지막 상태를 확인한다. M으로 이동하고 R로 다시 재생한다. 원고는 N으로 확인한다. 수정 전후를 같은 크기로 비교한다.

로컬에 Node.js, Playwright와 Chrome이 있다면 아래 검사를 실행한다. Playwright는 Node에서 `require('playwright')`로 불러올 수 있어야 한다. 설치 파일과 검사 결과 폴더는 커밋하지 않는다.

```sh
node slides/source/qa.cjs --fast --out ../shape-review
git diff --check
```

검사 결과와 장별 PNG는 지정한 폴더에 생긴다. 자동 검사는 QR 링크를 검사하므로 QR을 교체했다면 이미지도 직접 스캔한다. 5장 웹 메뉴, 11장 숫자 변경, 17장 동영상, 18장 3D, 22장 QR을 실제로 눌러 본다.

### 3. 서로의 작업을 잃지 않고 합치기

소스 변경과 재생성한 HTML·원고를 같은 PR에 담는다. 두 PR에서 큰 HTML 파일이 충돌하면 각 수정본을 커밋으로 보존하고 소스 변경부터 합친다. 양쪽의 추가 미디어를 확인한 뒤 손상되지 않은 HTML을 바탕으로 다시 생성한다. 이전에 작성한 후보를 덮어쓰지 않는다.

[미리보기 영상](preview.mp4)과 [장별 비교 화면](review.md)은 별도 파일이다. HTML을 빌드해도 함께 바뀌지 않는다. 초안 PR에서는 고친 장의 캡처를 올리고, 채택할 때는 달라진 장의 영상과 [전체 미리보기](contact.jpg)를 확인한다. 영상 렌더는 [export.cjs](source/export.cjs)와 FFmpeg를 사용한다. 메뉴나 전체 구조를 바꿨다면 모든 장을 다시 본다.
