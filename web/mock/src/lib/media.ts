import { asset } from "@/lib/base-path";

export function media(url: string, _width?: number, _quality?: string) {
  return url.startsWith("/") && !url.startsWith("//") ? asset(url) : asset("/shape-symbol.png");
}

export const mediaSquare = media;
export function optimizable(_url?: string | null) {
  return false;
}
