"use client";

import { useEffect, useRef } from "react";
import { resetDemo } from "@/lib/mock/store";

export function DemoBanner() {
  const banner = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = banner.current;
    if (!element) return;
    const syncHeight = () => document.body.style.setProperty("--demo-banner-height", `${Math.ceil(element.getBoundingClientRect().height)}px`);
    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <aside ref={banner} className="demo-banner" aria-label="체험판 안내">
    <span>체험판 · 가상 데이터로 동작합니다. 실제 예약·알림은 보내지 않습니다.</span>
    <button type="button" onClick={resetDemo}>처음 상태로</button>
  </aside>;
}
