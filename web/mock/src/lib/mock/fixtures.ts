import { asset } from "@/lib/base-path";
import type { ShapeMember } from "@/lib/members";
import type {
  CommentItem, ContentPage, EquipmentItem, MemberProfile, NewsDetail, NoticeDetail,
  NotificationItem, PublicReservationPolicy, RelatedLink, ReservationItem, ResourceItem,
  RoadmapItem, SessionUser, ShapeUpDetail,
} from "@/lib/types";

const stamp = "2026-12-01T10:00:00+09:00";
export const placeholder = asset("/shape-symbol.png");
export const people: ShapeMember[] = [
  { id: "virtual", name: "김가상", role: "운영팀", affiliation: "서울대학교 기계공학부", membership: "정회원" },
  { id: "example", name: "이예시", role: "교육팀", affiliation: "서울대학교 기계공학부", membership: "정회원" },
  { id: "sample", name: "박샘플", role: "SHAPE-UP", affiliation: "서울대학교 기계공학부", membership: "준회원" },
  { id: "demo-member", name: "체험 회원", role: "교육 실습", affiliation: "체험판", membership: "정회원" },
];

export const member: SessionUser = {
  id: "demo-member",
  name: "체험 회원",
  email: "member@example.invalid",
  status: "APPROVED",
  isOwner: false,
  permissions: [],
  licenses: ["OMY 실습", "SO-ARM101 실습", "AI Sapiens 실습", "GPU 사용 교육"],
};
export const profiles: MemberProfile[] = people.map(({ id, name, role }) => ({
  id, name, introduction: `${role}에 참여하는 체험용 부원입니다.`, projects: [],
}));

export const pages: Record<string, ContentPage> = Object.fromEntries([
  ["home", "SHAPE", "", {}],
  ["greeting", "SHAPE에 오신 것을 환영합니다", "", {}],
  ["members", "부원", "", { members: people }],
  ["organization", "조직도", "", {
    advisor: "지도교수", leadership: "회장단",
    operationTeams: [
      { name: "운영팀", role: "장비 및 공간 운영", work: ["예약 규칙과 실습 환경 관리"], memberIds: ["virtual"] },
      { name: "교육팀", role: "스터디 및 장비 교육", work: ["기초 실습 진행과 기록 공유"], memberIds: ["example", "demo-member"] },
      { name: "연구팀", role: "팀 프로젝트", work: ["센서 데이터 수집과 시연"], memberIds: ["sample"] },
      { name: "대외협력팀", role: "행사 및 협업", work: ["발표회 준비와 소식 공유"] },
    ],
  }],
  ["club-introduction", "동아리 소개",
    "<p>SHAPE는 서울대학교 기계공학부에서 시작한 휴머노이드 및 Physical AI 동아리입니다. 교육, 팀 프로젝트, 대회 준비를 통해 센서와 로봇 제어를 익힙니다.</p><p>이 사이트에서는 장비를 살펴보고 장비 예약과 사용 기록을 체험할 수 있습니다.</p>",
    { facts: [{ value: "2026", label: "창설 연도" }, { value: "4명", label: "체험용 부원 카드" }, { value: "3개", label: "활동 트랙" }] }],
].map(([slug, title, contentHtml, contentJson]) => [slug, { slug, title, contentHtml, contentJson, updatedAt: stamp }]));

export const news: NewsDetail[] = [
  { id: "demo-day-preview", title: "SHAPE-UP 발표회 준비 소식", category: "행사", publishedAt: "2026-12-08",
    summary: "실물 로봇을 시연할 순서와 팀별 준비 사항을 정리했습니다.",
    contentHtml: "<p>체험용 예시입니다. 참가 팀은 로봇 시연 동선과 비상정지 절차를 점검하고, 성공한 동작과 실패한 조건을 함께 발표합니다.</p>" },
  { id: "robot-arm-workshop", title: "로봇 팔 기초 실습 기록", category: "교육", publishedAt: "2026-11-19",
    summary: "SO-ARM101으로 영점을 잡고 같은 위치를 반복해서 집는 과정을 실습했습니다.",
    contentHtml: "<p>체험용 예시입니다. 실습에서는 관절별 영점과 이동 범위를 확인하고, 세 번 반복한 뒤 물체가 놓인 위치의 차이를 기록했습니다.</p>" },
  { id: "equipment-orientation", title: "가을 학기 장비 교육 안내", category: "공지", publishedAt: "2026-09-10",
    summary: "새 장비를 처음 쓰는 부원을 위해 안전 점검과 예약 흐름을 소개합니다.",
    contentHtml: "<p>체험용 예시입니다. 장비별 교육과 라이선스를 확인하고 예약한 뒤, 사용 전후 기록을 남기는 순서로 진행합니다.</p>" },
  { id: "campus-robotics-press", title: "학생 로봇 실습을 다룬 교내 보도", category: "언론보도", publishedAt: "2026-11-25",
    summary: "학생들이 센서와 로봇 팔을 다루는 활동을 소개한 체험용 예시 기사입니다.",
    contentHtml: "<p>가상 기사입니다. 교내 취재 형식을 빌려 로봇의 관절 위치를 기록하고 목표 지점으로 이동시키는 교육 활동을 소개합니다.</p>" },
];

export const equipment: EquipmentItem[] = [
  { id: "ai-worker", name: "AI Worker", category: "양팔 매니퓰레이터", description: "양팔 협응과 원격 조작 실습용 플랫폼입니다.", status: "ACTIVE", requiredLicenses: ["AI Worker 실습"], availableUnits: 1 },
  { id: "omy", name: "OMY", category: "매니퓰레이터", description: "관절 제어와 물체 집기 실습용 로봇 팔입니다. 1호기와 2호기 중에서 선택할 수 있습니다.", status: "ACTIVE", requiredLicenses: ["OMY 실습"], availableUnits: 2 },
  { id: "so-arm101", name: "SO-ARM101", category: "매니퓰레이터", description: "모방학습용 시연 데이터를 수집하는 소형 로봇 팔입니다.", status: "ACTIVE", requiredLicenses: ["SO-ARM101 실습"], availableUnits: 1 },
  { id: "ai-sapiens", name: "AI Sapiens", category: "휴머노이드", description: "균형 제어와 자세 추정 실습에 쓰는 휴머노이드입니다. 체험용 점검 상태입니다.", status: "MAINTENANCE", requiredLicenses: ["AI Sapiens 실습"], availableUnits: 1 },
  { id: "gpu-workstation", name: "GPU 워크스테이션 RTX PRO 6000", category: "연산 장비", description: "로봇 학습 실험과 시뮬레이션을 실행하는 워크스테이션입니다.", status: "ACTIVE", requiredLicenses: ["GPU 사용 교육"], availableUnits: 1 },
].map((item): EquipmentItem => ({
  ...item, status: item.status as EquipmentItem["status"], imageUrl: placeholder,
  reservationUnitMinutes: 30, openHour: 0, closeHour: 24,
}));

export const roadmap: RoadmapItem[] = [
  { id: "orientation", category: "기타", title: "2학기 오리엔테이션", startsAt: "2026-09-05", description: "동아리 공간과 장비 사용 규칙을 소개합니다." },
  { id: "robotics-basics", category: "교육", title: "로봇 제어 기초 실습", startsAt: "2026-09-10", endsAt: "2026-10-29", description: "센서 읽기, 좌표계 변환, 관절 제어를 순서대로 실습합니다." },
  { id: "data-workshop", category: "교육", title: "시연 데이터 수집 실습", startsAt: "2026-11-12", endsAt: "2026-12-03", description: "원격 조작으로 데이터를 수집하고 재생합니다." },
  { id: "challenge-prep", category: "대회", title: "마트 환경 로봇 대회 준비", startsAt: "2026-09-23", endsAt: "2026-11-14", description: "선반 앞에서 물체를 인식하고 안전하게 집는 동작을 시험합니다." },
  { id: "team-project", category: "SHAPE-UP", title: "센서 기반 분류 프로젝트", startsAt: "2026-10-06", endsAt: "2027-01-21", description: "팀별로 문제를 정하고 분류 동작을 실물 로봇에서 검증합니다." },
  { id: "demo-day", category: "SHAPE-UP", title: "Demo Day", startsAt: "2027-01-30", description: "팀별 시연과 결과 발표를 진행하는 체험용 일정입니다." },
  { id: "lab-cleanup", category: "기타", title: "학기 마무리 장비 점검", startsAt: "2027-01-12", description: "케이블과 공구를 정리하고 점검 기록을 남깁니다." },
];

export const notices: NoticeDetail[] = [
  { id: "lab-rules", title: "장비 사용 전후 확인 사항", category: "공지", isPinned: true, publishedAt: stamp,
    authorName: "김가상", canEdit: false, commentCount: 1,
    contentHtml: "<p>체험용 예시입니다. 예약한 호기를 확인하고 사용 전후 상태를 기록해 주세요. 실습을 마치면 케이블과 공구를 제자리에 둡니다.</p>" },
  { id: "omy-question", title: "OMY 실습은 어느 호기에서 하나요?", category: "질문", isPinned: false, publishedAt: "2026-11-26T12:00:00+09:00",
    authorName: "박샘플", canEdit: false, commentCount: 1,
    contentHtml: "<p>첫 실습에서 두 호기 중 어떤 쪽을 골라도 되는지 궁금합니다.</p>" },
  { id: "session-notes", title: "로봇 팔 실습 체크리스트 공유", category: "정보", isPinned: false, publishedAt: "2026-11-19T12:00:00+09:00",
    authorName: "이예시", canEdit: false, commentCount: 0,
    contentHtml: "<p>자료실에 체험용 체크리스트가 있습니다. 영점과 비상 정지 위치부터 확인해 주세요.</p>" },
];
export const comments: Record<string, CommentItem[]> = {
  "lab-rules": [{ id: "rules-reply", body: "처음 사용하면 체크리스트를 같이 확인해요.", authorName: "이예시", createdAt: stamp, isDeleted: false, canDelete: false }],
  "omy-question": [{ id: "omy-reply", body: "둘 다 가능합니다. 예약 가능한 호기를 선택해 주세요.", authorName: "김가상", createdAt: stamp, isDeleted: false, canDelete: false }],
};

export const resources: ResourceItem[] = [
  { id: "checklist", title: "로봇 팔 실습 체크리스트", category: "장비 매뉴얼", description: "가동 전후에 확인할 항목을 모은 체험판 예시 첨부입니다.", fileName: "robot-checklist.txt", isPublic: true, authorName: "이예시" },
  { id: "learning", title: "관절 제어 실습 기록지", category: "교육 자료", description: "목표 각도와 측정 각도를 비교할 때 쓰는 체험판 예시 첨부입니다.", fileName: "joint-log.txt", isPublic: true, authorName: "박샘플" },
  { id: "template", title: "SHAPE-UP 제안서 양식", category: "양식", description: "문제와 검증 방법을 작성하는 체험판 예시 첨부입니다.", fileName: "project-template.txt", isPublic: false, authorName: "김가상" },
].map((item) => ({ ...item, category: item.category as ResourceItem["category"], fileUrl: asset(`/demo/${item.fileName}`), createdAt: stamp, fileSize: 0, canEdit: false }));

export const projects: ShapeUpDetail[] = [
  { id: "sorting-arm", title: "색을 구분하는 분류 로봇 팔", summary: "카메라와 로봇 팔로 색이 다른 블록을 지정 위치에 분류했습니다.", teamName: "분류 실험팀",
    problem: "<p>조명이 변해도 책상 위 블록을 안정적으로 구분하고 옮길 수 있을까요?</p>",
    methodBlocks: [{ caption: "카메라 좌표를 작업대 좌표로 변환하고, 블록 중심점을 기준으로 경로를 계산했습니다." }],
    resultBlocks: [{ caption: "체험용 결과입니다. 조명이 일정한 조건에서는 분류 동작을 끝까지 수행했습니다." }] },
  { id: "teleop-lab", title: "원격 조작 시연 기록 도구", summary: "로봇 팔을 원격으로 조작하면서 관절 상태를 시간순으로 기록했습니다.", teamName: "시연 기록팀",
    problem: "<p>조작 기록과 카메라 프레임을 같은 시간 기준으로 비교할 방법을 찾았습니다.</p>",
    methodBlocks: [{ caption: "관절 목표와 실제 각도를 같은 시계로 기록했습니다." }],
    resultBlocks: [{ caption: "체험용 기록을 재생하여 놓친 프레임을 표시했습니다." }] },
].map((item, i) => ({
  ...item, cohort: "2026-2", teamMembers: [people[i].name, people[i + 1].name],
  authorName: people[i].name, createdAt: stamp, canEdit: false,
  abstract: `<p>${item.summary} 체험용 예시입니다.</p>`,
  limitations: "<p>다음 실습에서는 조명과 물체 위치를 바꿔 같은 절차를 반복합니다.</p>",
}));

export const links: RelatedLink[] = [
  { id: "club-code", title: "SHAPE GitHub", description: "동아리 공개 저장소", url: "https://github.com/snu-shape", visibility: "PUBLIC" },
  { id: "club-social", title: "SHAPE Instagram", description: "동아리 공개 소식", url: "https://www.instagram.com/snu_shape/", visibility: "PUBLIC" },
  { id: "manuals", title: "SHAPE 자료실", description: "실습 체크리스트와 기록지", url: "/resources", visibility: "PUBLIC" },
];

export const initialNotifications: NotificationItem[] = [
  // 처음 열 때의 시각으로 둬서 체험 시점에 오래된 알림처럼 보이지 않게 한다.
  { id: "welcome", title: "체험 회원님, 장비 사용 전후 확인 사항을 읽어 보세요.", isRead: false, url: "/notices/lab-rules", createdAt: new Date().toISOString() },
];
export const initialReservations: ReservationItem[] = [
  { id: "practice-record", userId: member.id, equipmentUnitId: "so-arm101-1", equipmentName: "SO-ARM101", unitLabel: "1호기",
    startsAt: "2026-11-19T13:00:00+09:00", endsAt: "2026-11-19T14:00:00+09:00", status: "COMPLETED",
    purposeCategory: "EDUCATION", beforePhotoUrl: placeholder, afterPhotoUrl: placeholder, note: "체험용 실습 기록" },
];
export const bookingExamples = [
  { equipmentId: "omy", unit: 1, from: "11:00", to: "12:00", user: people[0], dayOffset: 0 },
  { equipmentId: "omy", unit: 2, from: "15:00", to: "16:30", user: people[1], dayOffset: 1 },
  { equipmentId: "so-arm101", unit: 1, from: "13:30", to: "14:30", user: people[2], dayOffset: 2 },
];
export const policy: PublicReservationPolicy = { autoApproveMinutes: 0, startGraceMinutes: 30, maxHours: 4, bookingWindowDays: 30 };
