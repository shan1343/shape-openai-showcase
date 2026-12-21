import { PREFIX } from "@/lib/mock/store";

const key = PREFIX + "push";

export function currentSubscription() {
  return Promise.resolve(localStorage.getItem(key) === "on" ? { endpoint: "demo" } : null);
}

export function subscribeToNotices() {
  localStorage.setItem(key, "on");
  return Promise.resolve("체험용 설정을 켰습니다.");
}

export function unsubscribeFromNotices() {
  localStorage.removeItem(key);
  return Promise.resolve("체험용 설정을 껐습니다.");
}
