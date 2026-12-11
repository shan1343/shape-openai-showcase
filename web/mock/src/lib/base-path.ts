export const BASE = "/shape-openai-showcase";

export function asset(path: string) {
  return path === BASE || path.startsWith(BASE + "/")
    ? path
    : BASE + (path.startsWith("/") ? path : "/" + path);
}

export function route(href: string) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#|\?)/i.test(href) || !href) return href;
  const boundary = href.search(/[?#]/);
  const path = boundary === -1 ? href : href.slice(0, boundary);
  const tail = href.slice(path.length);
  return asset(path + (path.endsWith("/") ? "" : "/")) + tail;
}
