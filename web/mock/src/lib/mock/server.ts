import { at, slotLabels } from "@/lib/booking";
import type { CommentItem, EquipmentItem, ReservationItem, ReservationPurpose, ReservationUrgency } from "@/lib/types";
import {
  bookingExamples, equipment, links, member, news, notices, pages, people,
  placeholder, policy, profiles, projects, resources, roadmap,
} from "./fixtures";
import { readState, saveState, type DemoState } from "./store";

const ok = (json: unknown, status = 200) => ({ status, json });
const error = (status: number, detail: string) => ({ status, json: { detail } });
const missing = () => error(404, "체험용 항목을 찾을 수 없습니다.");
const DAY = 86_400_000;
const MINUTE = 60_000;
const field = (value: unknown) => typeof value === "string" ? value.trim() : "";
const seoulIso = (time: number) => new Date(time + 9 * 60 * MINUTE).toISOString().slice(0, 19) + "+09:00";
const units = equipment.flatMap((item) => Array.from({ length: item.availableUnits }, (_, index) => ({
  equipment: item, id: `${item.id}-${index + 1}`, label: `${index + 1}호기`,
})));
const timeClash = (row: ReservationItem, start: number, end: number) =>
  row.status !== "CANCELLED" && Date.parse(row.startsAt) < end && Date.parse(row.endsAt) > start;

function examples(anchor: number) {
  return bookingExamples.map((example): ReservationItem => {
    const item = equipment.find(({ id }) => id === example.equipmentId)!;
    const day = seoulIso(anchor + example.dayOffset * DAY).slice(0, 10);
    return {
      id: `fixture-${item.id}-${example.unit}-${day}`, equipmentUnitId: `${item.id}-${example.unit}`,
      userId: example.user.id, equipmentName: item.name, unitLabel: `${example.unit}호기`, purposeCategory: "EDUCATION",
      startsAt: seoulIso(at(day, example.from)), endsAt: seoulIso(at(day, example.to)), status: "APPROVED",
    };
  });
}

function equipmentPermission(item: EquipmentItem) {
  const missingLicenses = item.requiredLicenses.filter((name) => !member.licenses.includes(name));
  return {
    equipmentId: item.id, name: item.name, status: item.status, requiredLicenses: item.requiredLicenses,
    missingLicenses, licensed: !missingLicenses.length, eligible: item.status === "ACTIVE" && !missingLicenses.length,
  };
}

function availability(item: EquipmentItem, day: string, reservations: ReservationItem[]) {
  const labels = slotLabels(item.reservationUnitMinutes);
  return {
    equipmentId: item.id, reservationUnitMinutes: item.reservationUnitMinutes, openHour: item.openHour, closeHour: item.closeHour,
    units: units.filter((unit) => unit.equipment.id === item.id).map(({ id, label }) => ({
      id, label,
      reservedStarts: labels.flatMap((time) => {
        const start = at(day, time);
        return reservations.some((row) => row.equipmentUnitId === id && timeClash(row, start, start + item.reservationUnitMinutes * MINUTE))
          ? [seoulIso(start)] : [];
      }),
      blockedStarts: item.status === "ACTIVE" ? [] : labels.map((time) => seoulIso(at(day, time))),
    })),
    blockedReasons: item.status === "MAINTENANCE" ? ["체험용 장비 점검"] : [],
  };
}

function notify(state: DemoState, row: ReservationItem, action: string) {
  state.notifications = [{
    id: crypto.randomUUID(), title: `예약이 ${action}되었습니다 · ${row.equipmentName} ${row.unitLabel}`,
    isRead: false, url: "/mypage", createdAt: new Date().toISOString(),
  }, ...state.notifications];
}

function createReservation(state: DemoState, body: Record<string, unknown>) {
  const unit = units.find((entry) => entry.id === body.equipmentUnitId);
  if (!unit) return missing();
  const permission = equipmentPermission(unit.equipment);
  if (!permission.licensed) return error(403, `필수 라이선스가 없습니다. ${permission.missingLicenses.join(", ")}`);
  if (!permission.eligible) return error(409, "점검 중인 장비는 예약할 수 없습니다.");
  const start = Date.parse(field(body.startsAt));
  const end = Date.parse(field(body.endsAt));
  const now = Date.now();
  const step = unit.equipment.reservationUnitMinutes * MINUTE;
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= now || end <= start || start % step || end % step) {
    return error(422, "예약 날짜와 시간을 다시 선택해 주세요.");
  }
  const day = seoulIso(start).slice(0, 10);
  const today = seoulIso(now).slice(0, 10);
  if (day < today || day > seoulIso(now + policy.bookingWindowDays * DAY).slice(0, 10)
      || start < at(day, `${String(unit.equipment.openHour).padStart(2, "0")}:00`)
      || end > at(day, `${unit.equipment.closeHour}:00`) || end - start > policy.maxHours * 60 * MINUTE) {
    return error(422, "장비 운영 시간 또는 예약 한도를 확인해 주세요.");
  }
  if ([...examples(state.anchor), ...state.reservations].some((row) => row.equipmentUnitId === unit.id && timeClash(row, start, end))) {
    return error(409, "이미 확정된 예약과 시간이 겹칩니다. 다른 시간을 선택해 주세요.");
  }
  const purpose = field(body.purposeCategory);
  if (!["CONTEST", "SHAPE_UP", "EDUCATION", "OTHER"].includes(purpose)) return error(422, "사용 목적을 선택해 주세요.");
  const urgency = field(body.urgency);
  const companionIds: unknown[] = Array.isArray(body.companionIds) ? body.companionIds : [];
  const row: ReservationItem = {
    id: crypto.randomUUID(), userId: member.id,
    equipmentUnitId: unit.id, equipmentName: unit.equipment.name, unitLabel: unit.label,
    startsAt: seoulIso(start), endsAt: seoulIso(end), status: "APPROVED", autoDecidedAt: new Date(now).toISOString(),
    purposeCategory: purpose as ReservationPurpose, urgency: (["HIGH", "NORMAL", "LOW"].includes(urgency) ? urgency : "NORMAL") as ReservationUrgency,
    note: field(body.note).slice(0, 1000),
    companions: people.filter((person) => person.id !== member.id && companionIds.includes(person.id)).map((person) => person.name),
  };
  state.reservations = [row, ...state.reservations];
  notify(state, row, "확정");
  saveState(state);
  return ok(row, 201);
}

function changeReservation(state: DemoState, id: string, action: string, body: Record<string, unknown>) {
  const row = state.reservations.find((item) => item.id === id);
  if (!row) return missing();
  let next: ReservationItem;
  if (action === "cancel" && row.status === "APPROVED") {
    next = { ...row, status: "CANCELLED" };
    notify(state, row, "취소");
  } else if (action === "before" && row.status === "APPROVED") {
    next = { ...row, status: "IN_USE", beforePhotoUrl: placeholder };
  } else if (action === "after" && row.status === "IN_USE") {
    const unit = units.find((entry) => entry.id === row.equipmentUnitId);
    const step = (unit?.equipment.reservationUnitMinutes ?? 30) * MINUTE;
    const firstFree = Math.max(Date.parse(row.startsAt) + step, Math.ceil(Date.now() / step) * step);
    const endsAt = body.releaseRemaining === true && firstFree < Date.parse(row.endsAt) ? seoulIso(firstFree) : row.endsAt;
    next = { ...row, status: "COMPLETED", afterPhotoUrl: placeholder, endsAt };
  } else {
    return error(409, "현재 상태에서는 이 작업을 할 수 없습니다.");
  }
  state.reservations = state.reservations.map((item) => item.id === id ? next : item);
  saveState(state);
  return ok(next);
}

function summary(reservations: ReservationItem[]) {
  const active = reservations.filter((row) => row.status !== "CANCELLED");
  const hours = (row: ReservationItem) => (Date.parse(row.endsAt) - Date.parse(row.startsAt)) / (60 * MINUTE);
  function group(label: (row: ReservationItem) => string) {
    const counts = new Map<string, { label: string; count: number; hours: number }>();
    for (const row of active) {
      const key = label(row);
      const entry = counts.get(key) ?? { label: key, count: 0, hours: 0 };
      entry.count++;
      entry.hours += hours(row);
      counts.set(key, entry);
    }
    return [...counts.values()];
  }
  const purposes = { CONTEST: "대회", SHAPE_UP: "SHAPE-UP", EDUCATION: "교육", OTHER: "기타" };
  return {
    totalCount: active.length, totalHours: active.reduce((total, row) => total + hours(row), 0),
    completedCount: active.filter((row) => row.status === "COMPLETED").length,
    upcomingCount: active.filter((row) => row.status === "APPROVED").length,
    missingPhotoCount: active.filter((row) => row.status === "COMPLETED" && (!row.beforePhotoUrl || !row.afterPhotoUrl)).length,
    equipment: group((row) => row.equipmentName), purposes: group((row) => purposes[row.purposeCategory ?? "OTHER"]),
  };
}

export function handle(method: string, path: string, query = new URLSearchParams(), body: Record<string, unknown> = {}) {
  const [, area, id, action] = path.split("/");
  const state = readState();
  const before = query.get("before");
  if (method === "GET") {
    switch (path) {
      case "/news":
        return ok(news.filter((row) => (!query.has("category") || row.category === query.get("category"))
          && row.category !== query.get("exclude")).slice(0, Number(query.get("limit") ?? 50)));
      case "/shape-up": return ok(projects.filter((row) => !before || row.createdAt < before).slice(0, 60));
      case "/equipment": return ok(equipment);
      case "/equipment/blackouts": return ok([]);
      case "/links": return ok(links);
      case "/member-profiles": return ok(profiles);
      case "/roadmap": return ok(roadmap);
      case "/reservation-policy": return ok(policy);
      case "/resources": return ok(resources.filter((row) => (row.isPublic || state.signedIn) && (!before || row.createdAt < before)));
    }
    if (id && area === "pages") return Object.hasOwn(pages, id) ? ok(pages[id]) : missing();
    if (id && (area === "news" || area === "shape-up")) {
      const item = (area === "news" ? news : projects).find((row) => row.id === id);
      return item ? ok(item) : missing();
    }
    if (area === "equipment" && action === "availability") {
      const item = equipment.find((row) => row.id === id);
      const day = query.get("date") ?? "";
      if (!item) return missing();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(at(day, "00:00"))) return error(422, "날짜를 다시 선택해 주세요.");
      return ok(availability(item, day, [...examples(state.anchor), ...state.reservations]));
    }
  }
  if (method === "POST" && (path === "/auth/login" || path === "/auth/logout")) {
    saveState({ ...state, signedIn: path === "/auth/login" });
    return ok({ success: true });
  }
  if (method === "POST" && path === "/contact") return ok({ success: true });
  if (!state.signedIn) return error(401, "체험 회원으로 로그인해 주세요.");

  if (method === "GET") {
    switch (path) {
      case "/auth/me": return ok(state.profile);
      case "/equipment-permissions": return ok(equipment.map(equipmentPermission));
      case "/members/directory": return ok(people.filter((person) => person.id !== member.id).map(({ id, name }) => ({ id, name })));
      case "/roadmap/me": return ok(roadmap.filter((item) => item.category === "교육"));
      case "/reservations/me": return ok(state.reservations);
      case "/reservations/summary": return ok(summary(state.reservations));
      case "/reservations/calendar": return ok([...state.reservations, ...examples(state.anchor)]
        .filter((row) => seoulIso(Date.parse(row.startsAt)).startsWith(query.get("month") ?? "") && row.status !== "CANCELLED")
        .map(({ note: _note, ...row }) => ({ ...row, userName: row.userId === member.id
          ? state.profile.name : people.find((person) => person.id === row.userId)?.name })));
      case "/notifications": return ok(state.notifications.filter((row) =>
        !before || row.createdAt < before || (row.createdAt === before && row.id < (query.get("beforeId") ?? ""))).slice(0, 50));
      case "/notifications/unread": return ok({ unread: state.notifications.filter((row) => !row.isRead).length });
      case "/notices": return ok(notices.filter((row) => (!before || row.publishedAt < before)
        && (!query.has("category") || row.category === query.get("category"))
        && row.title.includes(query.get("q") ?? "")).map((row) => ({
          ...row, commentCount: state.comments[row.id]?.filter((comment) => !comment.isDeleted).length ?? 0,
        })));
    }
  }

  if (area === "notices" && id && notices.some((row) => row.id === id)) {
    const rows = state.comments[id] ?? [];
    if (method === "GET") return ok(action === "comments" ? rows : notices.find((row) => row.id === id));
    if (method === "POST" && action === "comments") {
      const content = field(body.body);
      if (!content) return error(422, "댓글을 입력해 주세요.");
      const comment: CommentItem = {
        id: crypto.randomUUID(), body: content.slice(0, 2000),
        parentId: rows.find((row) => row.id === body.parentId)?.id ?? null,
        authorId: member.id, authorName: state.profile.name, createdAt: new Date().toISOString(), isDeleted: false, canDelete: true,
      };
      saveState({ ...state, comments: { ...state.comments, [id]: [...rows, comment] } });
      return ok(comment, 201);
    }
  }
  if (area === "comments" && method === "DELETE") {
    const entry = Object.entries(state.comments).find(([, rows]) => rows.some((row) => row.id === id && row.authorId === member.id));
    if (!entry) return missing();
    const [noticeId, rows] = entry;
    const next = rows.map((row) => row.id === id ? { ...row, body: "", isDeleted: true, canDelete: false } : row);
    saveState({ ...state, comments: { ...state.comments, [noticeId]: next } });
    return ok({ success: true });
  }

  if (method === "POST" && path === "/notifications/read") {
    saveState({ ...state, notifications: state.notifications.map((row) => ({ ...row, isRead: true })) });
    return ok({ success: true });
  }
  if (method === "POST" && path === "/reservations") return createReservation(state, body);
  if (method === "POST" && area === "reservations" && id && action) return changeReservation(state, id, action, body);
  if (method === "PATCH" && path === "/auth/me") {
    const profile = { ...state.profile, name: field(body.name).slice(0, 80) || member.name,
      introduction: field(body.introduction).slice(0, 1000), imageUrl: body.imageUrl ? placeholder : null };
    saveState({ ...state, profile });
    return ok(profile);
  }
  return missing();
}
