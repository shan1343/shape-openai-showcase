import type {
  ContentPage,
  EquipmentAvailability,
  EquipmentItem,
  NewsDetail,
  MemberProfile,
  NewsItem,
  RelatedLink,
  RoadmapItem,
  ShapeUpDetail,
  ShapeUpItem,
} from "@/lib/types";

import { handle } from "@/lib/mock/server";

const API_URL = "https://demo.invalid/api/v1";
const interceptFlag = Symbol.for("shape-demo:fetch");

if (typeof window !== "undefined" && !Reflect.get(window, interceptFlag)) {
  const original = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const href = input instanceof Request ? input.url : String(input);
    if (href !== API_URL && !href.startsWith(API_URL + "/") && !href.startsWith(API_URL + "?")) {
      return original(input, init);
    }
    const request = new Request(input, init);
    request.signal.throwIfAborted();
    const url = new URL(href);
    const path = new URL(href.slice(API_URL.length) || "/", API_URL).pathname;
    const body = request.body ? await request.json().catch(() => ({})) : {};
    const answer = () => {
      request.signal.throwIfAborted();
      const { status, json } = handle(request.method, path, url.searchParams, body ?? {});
      return Response.json(json, { status });
    };
    const locks = window.navigator?.locks;
    if (request.method !== "GET" && locks) return locks.request("shape-demo:write", answer);
    return answer();
  };
  Reflect.set(window, interceptFlag, true);
}

async function getJson<T>(path: string): Promise<T> {
  const { pathname, searchParams } = new URL(path, API_URL);
  const { status, json } = handle("GET", pathname, searchParams);
  if (status >= 400) throw new Error(`API request failed: ${status}`);
  return json as T;
}

/** 언론보도 분류 이름. 소식 탭은 이 분류를 빼고, 언론보도 탭은 이 분류만 부른다. */
export const PRESS_CATEGORY = "언론보도";

export const api = {
  page: (slug: string) => getJson<ContentPage>(`/pages/${slug}`),
  /**
   * 소식 목록. `exclude` 로 한 분류를 빼고 받을 수 있다. 소식 탭이 언론보도를
   * 빼고 부르는 데 쓴다. 화면에서 걸러내면 `limit` 만큼 받은 뒤 버리게 되어
   * 언론보도가 많아지는 만큼 소식이 목록에서 밀려 사라진다.
   */
  news: (category?: string, exclude?: string) =>
    getJson<NewsItem[]>(
      `/news?limit=50${category ? `&category=${encodeURIComponent(category)}` : ""}${exclude ? `&exclude=${encodeURIComponent(exclude)}` : ""}`,
    ),
  newsDetail: (id: string) => getJson<NewsDetail>(`/news/${id}`),
  equipment: () => getJson<EquipmentItem[]>("/equipment"),
  roadmap: () => getJson<RoadmapItem[]>("/roadmap"),
  links: () => getJson<RelatedLink[]>("/links"),
  memberProfiles: () => getJson<MemberProfile[]>("/member-profiles"),
  shapeUp: (before?: string) =>
    getJson<ShapeUpItem[]>(`/shape-up${before ? `?before=${encodeURIComponent(before)}` : ""}`),
  shapeUpDetail: (id: string) => getJson<ShapeUpDetail>(`/shape-up/${id}`),
  availability: (equipmentId: string, day: string) =>
    getJson<EquipmentAvailability>(
      `/equipment/${equipmentId}/availability?date=${encodeURIComponent(day)}`,
    ),
};

/**
 * 공개 목록을 읽어 온다. API 가 잠시 응답하지 않으면 빈 목록으로 그려서
 * 각 페이지의 안내용 빈 상태 화면이 뜨게 한다. 예시 데이터로 채우지 않는다.
 */
export async function listOrEmpty<T>(request: Promise<T[]>): Promise<T[]> {
  try {
    return await request;
  } catch {
    return [];
  }
}

export async function itemOrNull<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch {
    return null;
  }
}

export { API_URL };


/** 서버가 한 쪽에 담아 주는 SHAPE-UP 결과물 수. 백엔드 `SHAPE_UP_PAGE` 와 같아야 합니다. */
const SHAPE_UP_PAGE = 60;
/**
 * 몇 쪽까지 이어 받을지. 60 × 5 = 300편이면 학기당 열 편으로 열다섯 해입니다.
 *
 * 상한을 두는 이유는 창구가 이상하게 답할 때 무한히 도는 것을 막기 위해서입니다.
 */
const SHAPE_UP_MAX_PAGES = 5;

/**
 * SHAPE-UP 결과물 **전부**.
 *
 * 창구는 한 번에 60편까지만 주는데 목록 화면은 이어받기를 쓰지 않고 있었습니다.
 * 학기당 열 편이면 **3년째에 옛 결과물이 목록에서 소리 없이 사라집니다** —
 * "다음 기수의 자산으로 축적한다"는 목적이 정확히 그 시점에 깨집니다.
 *
 * 화면이 아니라 여기서 이어받는 이유는, 목록이 서버에서 그려져야 검색 엔진이
 * 지난 기수의 결과물까지 읽어 가기 때문입니다. 한 시간에 한 번 도는 재검증
 * 때만 부르므로 쪽이 몇 개든 값이 거의 들지 않습니다.
 */
export async function allShapeUp(): Promise<ShapeUpItem[]> {
  const out: ShapeUpItem[] = [];
  let before: string | undefined;
  for (let page = 0; page < SHAPE_UP_MAX_PAGES; page += 1) {
    const rows = await listOrEmpty(api.shapeUp(before));
    out.push(...rows);
    if (rows.length < SHAPE_UP_PAGE) break;
    before = rows[rows.length - 1]?.createdAt;
    if (!before) break;
  }
  return out;
}
