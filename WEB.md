# 웹 · 기존 SHAPE 활동과 웹 화면 소개

기존 SHAPE 사이트에서 동아리 구성원에게 알려주고 싶은 활동, 운영 기능, 화면 또는 웹을 만든 과정부터 고른다. 누가 보면 좋은지와 무엇을 볼 수 있는지를 바로 공유할 문장으로 쓰고, 첫 링크와 화면에서 볼 위치를 #11에 남긴다. 사이트 화면 자체를 소개해도 되고, 가리킬 교안·결과물·제작 기록이 있으면 이어서 열 수 있게 붙인다. [웹 작업 PR #11](https://github.com/shan1343/shape-openai-showcase/pull/11) · [통합 PR #10](https://github.com/shan1343/shape-openai-showcase/pull/10) · [현재 웹 명세](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/web/WEB.md) · [공통 배경](README.md#원본과-확인-범위)

처음 온 부원의 순서로 화면을 연다. 실제 안내에서 끊긴 링크나 부정확한 설명을 발견하면 해당 작업 브랜치에서 고치고 같은 순서로 다시 연다. 특정 버전의 구현·배포나 운영 연동을 설명할 때는 그 주장에 필요한 자료만 대조한다. #10은 12월 15일 공개 레포에 쓸 장면을 골라 편집하고, 22일 선정 시 발표에서 같은 근거를 연다. [발표자를 고르는 관점](04-integration.md#발표자를-고르는-관점)

## 후보와 사용 동선

| 후보 | 화면에서 보여줄 일 | 기존 결과와 확인할 경계 |
| --- | --- | --- |
| 장비 접근과 운영 승인 | 부원이 보유 장비 → AI Worker·전용 PC 상세 → 예약 양식 순으로 열어 자격과 동시 예약 선택지를 찾는다. 운영진의 승인 역할을 설명한다. [장비 목록](https://www.snu-shape.com/equipment) · [AI Worker](https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b) · [전용 PC](https://www.snu-shape.com/equipment/8d0e1581-2187-4bec-a178-f99a87ea14da) | 11월 29일 화면에서 AI Worker 라이센스, 두 장비의 예약 양식과 로봇·PC 동시 예약 선택지를 확인했다. 공개 스냅숏에 포함된 11월 12일 로컬 영상은 샘플 예약 접수까지 보여준다. 운영 예약 제출·승인·Slack 메시지·캘린더 생성은 별도 근거가 필요하다. [기존 영상과 출처](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/README.md#a-booking-from-selection-to-submission) |
| SHAPE-UP 팀 운영과 결과 공유 | 기획팀의 팀 편성·정기 리뷰에서 로드맵과 결과물 페이지로 이동한다. 기존 화면이 결과물과 공개 코드·영상·발표자료를 연결하도록 설계된 부분을 보여줄 수 있다. [조직도](https://www.snu-shape.com/organization) · [SHAPE-UP 일정](https://www.snu-shape.com/roadmap/shape-up) · [결과물 화면](https://www.snu-shape.com/shape-up) | 조회 시점에 공개 게시물이 없었다. 공개 스냅숏의 결과물 링크 필드는 기능 근거다. 과거 팀의 실제 공유 성과는 공개 가능한 결과물이나 제작 기록을 확보했을 때 설명한다. [공개 구현](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/member.py#L864) |
| 교육 일정과 회원 자료 접근 | 신입 부원이 교육 로드맵에서 회차를 찾고 교육자료 입구로 이동한다. 실습 원본과 다음 행동은 교육 담당자가 승인한 요약으로 연결한다. [교육 로드맵](https://www.snu-shape.com/roadmap/education) · [교육자료 입구](https://www.snu-shape.com/education-materials) · [교육 PR #12](https://github.com/shan1343/shape-openai-showcase/pull/12) | 11월 29일 비로그인 화면은 빈 목록이었고 회원 화면에는 강의 슬라이드·실습 노트북이 표시됐다. W8과 같은 회차의 첨부인지, 후임이 사용했는지는 아직 확인 전이다. |
| 대회 준비와 공개 결과 연결 | 대회 로드맵에서 마트 챌린지 예선·본선을 찾고 서울대 기계공학부 수상 공지로 결과를 확인한다. [대회 일정](https://www.snu-shape.com/roadmap/competition) · [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11088/?mod=document&uid=22492) | 일정과 종합 우승은 각각 공개 자료로 설명할 수 있다. 경기 당일 소프트웨어 버전과 AI 기여는 별도의 제작·실행 기록이 있어야 연결한다. |

팀원이 알릴 장면을 먼저 고른다. 예를 들어 대회 결과는 웹 일정과 학교 공지를 잇고, 만든 과정이 더 잘 남아 있는 화면은 그 과정을 앞에 세운다.

### 구성원에게 바로 공유할 소개 예시

> SHAPE가 참가한 마트 챌린지의 일정과 종합 우승 결과를 함께 볼 수 있습니다. 대회 로드맵에서 마트 챌린지 예선·본선을 찾고, 서울대 기계공학부 공지에서 수상 결과를 확인하세요. [대회 로드맵](https://www.snu-shape.com/roadmap/competition) · [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11088/?mod=document&uid=22492)

링크를 이 순서로 열면 일정과 결과를 볼 수 있다. 제작 과정이나 경기 당일 AI 활용까지 소개하는 경우에는 그 장면의 기록을 찾아 덧붙인다.

## 원본과 권한

- 팀이 11월 27일 안내한 최신 확인 경로는 [snuhumanoid/shape_new_web](https://github.com/snuhumanoid/shape_new_web)이다. 11월 29일 익명 및 당시 작업 계정에서 404였으며 사유는 미확인이다. 특정 구현이나 배포 버전을 인용할 때는 접근 가능한 팀원이 해당 브랜치·커밋·파일과 배포 확인 범위를 살펴보고, #11에 승인된 요약을 남긴다.
- 운영 화면의 안내를 직접 인용하고, 구현을 설명할 때는 그 기능의 공개 스냅숏을 확인한다. `sesepark/shape-new-web`의 확인 기준은 11월 28일 main의 `1302390cb3e0f9f88a256c205c98af9c209a1071`이다. 예약 접수·권한·승인·웹 알림은 이 소스의 구현 근거다. 공개 스냅숏에서 Slack 연동은 확인되지 않았다. 운영 화면에 표시된 예약 스레드·캘린더 문구는 그 화면에서 관찰한 안내로 적고, 실제 전달과 배포 SHA는 확인한 범위만 적는다. [공개 스냅숏](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071) · [예약 접수](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/member.py#L540) · [승인·반려](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/admin.py#L689) · [알림](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/notifications.py)

## 착수에서 통합 인계까지

1. **고른다.** #11의 최신 인계에서 시작해 어떤 부원에게 무엇을 알려줄지 정하고 자료를 직접 연다. 화면 한 곳이나 만드는 과정의 실제 장면만으로도 시작할 수 있다. [세션 시작 방법](AGENTS.md)
2. **바로 공유할 소개를 쓴다.** 화면에서 볼 위치와 다음 행동을 함께 적는다. 당시 제작 과정이 보이는 변경·메모가 있다면 당시 문제와 사람이 한 선택, 확인된 AI 작업을 붙인다. 이번에 AI와 소개를 다듬은 일에는 그 시점을 적는다. 당시 AI 기여는 확인한 만큼만 설명한다.
3. **열고 넘긴다.** 공유할 사람의 권한으로 링크와 내용을 다시 확인한 소개, 여는 순서, 관찰 범위를 #11에 남긴다. 회원 자료는 로그인 위치를 안내하거나 허용된 발췌를 붙인다. #10에서는 채택한 판본을 공개 README와 신청서에 편집한다. [통합 기준](04-integration.md)

## 공개 인계 예시

아래 예시의 기준을 하네스가 출력한 현재 웹 PR HEAD로 바꾸고, 수행·관찰은 실제로 확인한 내용으로 적는다.

~~~text
관찰: 라이센스와 PC 동시 예약 안내를 확인했다. 제작 당시 AI 기여는 미확인이다.
근거: https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b
다음: 장비 이용 안내를 공유할 때 자격을 확인할 위치와 로컬 접수 예시를 함께 안내한다.
기준: (현재 PR 전체 HEAD)
수행: 운영 화면과 공개 스냅숏의 장비 조건을 대조했다.
~~~
