# 웹 · 기존 SHAPE 운영 사례 제작 명세

웹 담당은 기존 웹에서 원본까지의 경로와 AI 기여를 확인하고, 통합 담당은 교육·G1 결과를 연결한다. [현재 웹 명세](https://github.com/shan1343/shape-openai-showcase/blob/refs/heads/work/web/WEB.md)에서 Slack·캘린더 등의 확인 범위와 후속 작업을 읽을 수 있다.

웹 담당은 레포의 파일 구조와 네 PR에서 발표 목표와 역할 간 인계를 먼저 파악한다. 기존 SHAPE 웹의 로드맵·자료 입구·회원 화면·외부 원본 중 부원이 지나갈 구간을 실제로 따라간다. 안내가 끊기거나 앞뒤 지침이 다르면 작업 브랜치에서 링크·설명·인계 위치를 고친다. 처음 온 사람의 순서로 다시 열고, 통과한 경로로 웹 사례를 시작한다. 이후 새로 발견한 막힘도 같은 방식으로 개선하고 #11에 바뀐 점과 확인 결과를 함께 남긴다.

12월 15일 공개 레포에 실을 **기존 웹 기능 대표 사례 한 건**을 완성한다. 심사자가 공개 링크만으로 부원이 하던 일, 제작 당시 팀과 AI가 맡은 부분, 실제로 확인된 결과를 따라갈 수 있게 한다. 선정되면 22일 발표자가 같은 경로와 근거를 화면에서 설명한다. 이번 제작물은 기존 화면·기록을 연결한 사례와 발표 동선이다. [웹 작업 PR #11](https://github.com/shan1343/shape-openai-showcase/pull/11) · [통합 PR #10](https://github.com/shan1343/shape-openai-showcase/pull/10) · [공통 배경](README.md#원본과-확인-범위)

웹 사례를 고를 때는 그 기능으로 누가 무엇을 새롭게 해냈고 누구에게 도움이 됐는지부터 확인한다. [발표자 선정 관점](04-integration.md#발표자를-고르는-관점)에 맞는 제작 경험이 다른 화면에서 더 선명하면 후보를 바꾼다.

## 후보와 사용 동선

| 후보 | 화면에서 보여줄 일 | 기존 결과와 확인할 경계 |
| --- | --- | --- |
| 장비 접근과 운영 승인 | 부원이 보유 장비 → AI Worker·전용 PC 상세 → 예약 양식 순으로 열어 자격과 동시 예약 선택지를 찾는다. 운영진의 승인 역할을 설명한다. [장비 목록](https://www.snu-shape.com/equipment) · [AI Worker](https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b) · [전용 PC](https://www.snu-shape.com/equipment/8d0e1581-2187-4bec-a178-f99a87ea14da) | 11월 29일 화면에서 AI Worker 라이센스, 두 장비의 예약 양식과 로봇·PC 동시 예약 선택지를 확인했다. 공개 스냅숏에 포함된 11월 12일 로컬 영상은 샘플 예약 접수까지 보여준다. 운영 예약 제출·승인·Slack 메시지·캘린더 생성은 별도 근거가 필요하다. [기존 영상과 출처](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/README.md#a-booking-from-selection-to-submission) |
| SHAPE-UP 팀 운영과 결과 공유 | 기획팀의 팀 편성·정기 리뷰에서 로드맵과 결과물 페이지로 이동한다. 기존 화면이 결과물과 공개 코드·영상·발표자료를 연결하도록 설계된 부분을 보여줄 수 있다. [조직도](https://www.snu-shape.com/organization) · [SHAPE-UP 일정](https://www.snu-shape.com/roadmap/shape-up) · [결과물 화면](https://www.snu-shape.com/shape-up) | 조회 시점에 공개 게시물이 없었다. 공개 스냅숏의 결과물 링크 필드는 기능 근거다. 과거 팀의 실제 공유 성과는 공개 가능한 결과물이나 제작 기록을 확보했을 때 설명한다. [공개 구현](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/member.py#L864) |
| 교육 일정과 회원 자료 접근 | 신입 부원이 교육 로드맵에서 회차를 찾고 교육자료 입구로 이동한다. 실습 원본과 다음 행동은 교육 담당자가 승인한 요약으로 연결한다. [교육 로드맵](https://www.snu-shape.com/roadmap/education) · [교육자료 입구](https://www.snu-shape.com/education-materials) · [교육 PR #12](https://github.com/shan1343/shape-openai-showcase/pull/12) | 11월 29일 비로그인 화면은 빈 목록이었고 회원 화면에는 강의 슬라이드·실습 노트북이 표시됐다. W8과 같은 회차의 첨부인지, 후임이 사용했는지는 아직 확인 전이다. |
| 대회 준비와 공개 결과 연결 | 대회 로드맵에서 마트 챌린지 예선·본선을 찾고 서울대 기계공학부 수상 공지로 결과를 확인한다. [대회 일정](https://www.snu-shape.com/roadmap/competition) · [서울대 기계공학부 수상 공지](https://me.snu.ac.kr/%ED%95%99%EB%B6%80%EB%89%B4%EC%8A%A4/document/11088/?mod=document&uid=22492) | 일정과 종합 우승은 각각 공개 자료로 설명할 수 있다. 경기 당일 소프트웨어 버전과 AI 기여는 별도의 제작·실행 기록이 있어야 연결한다. |

장비 예약부터 제작 근거를 찾고, 다른 업무에 더 구체적인 당시 기록이 있다면 그 업무를 대표로 채택한다. 나머지는 기존 웹에서 출발할 수 있는 동아리 업무로 소개한다.

## 원본과 권한

- 팀이 11월 27일 안내한 최신 확인 경로는 [snuhumanoid/shape_new_web](https://github.com/snuhumanoid/shape_new_web)이다. 11월 29일 익명 및 당시 작업 계정에서 404였으며 사유는 미확인이다. 접근 가능한 팀원은 자기 계정으로 기본 브랜치와 전체 SHA, 대상 변경 파일, 운영 배포 버전의 확인 여부를 확인하고 공개 승인된 요약과 링크를 PR #11에 제공한다.
- 공개 경로는 운영 화면과 정제된 공개 스냅숏을 함께 쓴다. `sesepark/shape-new-web`의 확인 기준은 11월 28일 main의 `1302390cb3e0f9f88a256c205c98af9c209a1071`이다. 예약 접수·권한·승인·웹 알림은 이 소스의 구현 근거다. 공개 스냅숏에서 Slack 연동은 확인되지 않았다. 운영 화면에 표시된 예약 스레드·캘린더 문구는 그 화면에서 관찰한 안내로 적고, 실제 전달과 배포 SHA는 확인한 범위만 적는다. [공개 스냅숏](https://github.com/sesepark/shape-new-web/tree/1302390cb3e0f9f88a256c205c98af9c209a1071) · [예약 접수](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/member.py#L540) · [승인·반려](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/routers/admin.py#L689) · [알림](https://github.com/sesepark/shape-new-web/blob/1302390cb3e0f9f88a256c205c98af9c209a1071/backend/app/services/notifications.py)

## 착수에서 통합 인계까지

1. **착수** · PR #11의 상단 요약·최신 댓글·HEAD를 읽고 담당자가 후보와 완성할 발표 장면을 고른다. 공개 화면에서는 방문자가 할 수 있는 행동을 기록하고, 회원·운영진 화면은 권한이 있는 담당자의 기존 확인 자료에서 가져온다. [세션 시작 방법](AGENTS.md)
2. **제작 기록 확인** · 당시 변경 PR·커밋, 제작 메모 또는 작성자가 공개를 허락한 설명을 확보한다. 작업마다 **당시 문제 / 사람의 결정·검토 / 실제 사용한 도구와 작업 / 반영된 변경·관찰 결과**를 대응시킨다. ChatGPT에 질문한 기록과 Codex가 편집·검사한 기록은 각각 확인한 경우에만 쓴다. Claude 등 다른 도구가 확인되면 해당 이름을 쓰고, 문서의 도구 이름이나 이번 정리 작업은 당시 AI 기여의 증거에서 뺀다. 근거가 없으면 ‘제작 당시 AI 기여 미확인’으로 남긴다.
3. **사례 편집** · 제목 아래 부원의 질문, 기존 화면 2–3단계, 사람이 맡은 판단과 AI가 실제로 한 일, 확인된 결과를 짧게 쓴다. 공개 화면 링크와 고정 커밋 또는 공개 승인된 제작자 설명을 붙인다. 화면이 권한에 막히면 기존 공개 영상·이미지로 이어가고 영상의 로컬 샘플 조건을 표시한다.
4. **수락 및 인계** · 검토자가 비로그인 상태로 공개 동선과 핵심 근거를 열고, 당시 문제와 팀·AI 기여, 결과를 사례 문구에서 찾을 수 있으면 대표 사례로 수락한다. 인계물은 PR #11의 사례 본문 또는 댓글 링크, 통합 README에 넣을 문단 하나, 발표자가 열 순서대로 적은 공개 링크다. AI 근거가 끝내 확보되지 않으면 운영 배경으로 인계하고, 통합 담당은 확인된 다른 사례를 #10에 제안하고 총괄이 최종 결정한다. 기존 자료를 사용하며 실예약·새 모의 실험·사이트 개편은 제출 절차에 포함하지 않는다. [통합 기준](04-integration.md)

## 공개 인계 예시

아래 예시의 기준을 하네스가 출력한 현재 웹 PR HEAD로 바꾸고, 수행·관찰은 실제로 확인한 내용으로 적는다.

~~~text
관찰: 라이센스와 PC 동시 예약 안내를 확인했다. 제작 당시 AI 기여는 미확인이다.
근거: https://www.snu-shape.com/equipment/b1e438bc-e9e0-4870-b673-f683f7dade4b
다음: 제작자가 공개할 수 있는 당시 작업 설명을 통합 PR에 넘긴다.
기준: (현재 PR 전체 HEAD)
수행: 운영 화면과 공개 스냅숏의 장비 조건을 대조했다.
~~~
