import type { CommentItem, NotificationItem, ReservationItem, SessionUser } from "@/lib/types";
import { comments, initialNotifications, initialReservations, member } from "./fixtures";

export const PREFIX = "shape-demo:";
export const STATE_KEY = PREFIX + "state";

export type DemoState = {
  signedIn: boolean;
  anchor: number;
  profile: SessionUser;
  reservations: ReservationItem[];
  notifications: NotificationItem[];
  comments: Record<string, CommentItem[]>;
};

export function readState(): DemoState {
  const initial: DemoState = {
    signedIn: true, anchor: Date.now(), profile: member, reservations: initialReservations,
    notifications: initialNotifications, comments,
  };
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw) as DemoState;
    window.localStorage.setItem(STATE_KEY, JSON.stringify(initial));
  } catch {
    // Use the fixture state when browser storage is unavailable.
  }
  return initial;
}

export function saveState(state: DemoState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
  // 하단 '사용 시각' 띠가 3분 캐시 때문에 방금 잡은 예약을 놓치지 않게 비운다.
  try { window.sessionStorage.removeItem("shape-demo:reservations-cache"); } catch { /* 저장소가 막힌 곳 */ }
  window.dispatchEvent(new Event("shape-demo:state"));
}

export function resetDemo() {
  for (const storage of [window.localStorage, window.sessionStorage]) {
    for (let index = storage.length - 1; index >= 0; index--) {
      const key = storage.key(index);
      // 예약 안내를 이미 본 표시는 남겨 초기화 뒤 첫 클릭을 막지 않는다.
      if (key?.startsWith(PREFIX) && key !== "shape-demo:booking-guide-seen") storage.removeItem(key);
    }
  }
  window.location.reload();
}
