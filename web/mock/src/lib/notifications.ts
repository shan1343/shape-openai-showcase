"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

export function useUnreadCount(session: SessionUser | null | undefined) {
  const [unread, setUnread] = useState(0);
  const signedIn = Boolean(session);

  useEffect(() => {
    if (!signedIn) return;
    const controller = new AbortController();
    async function read() {
      const response = await fetch(`${API_URL}/notifications/unread`, { signal: controller.signal }).catch(() => null);
      if (response?.ok && !controller.signal.aborted) {
        const data = await response.json() as { unread: number };
        setUnread(data.unread);
      }
    }
    void read();
    window.addEventListener("shape-demo:state", read);
    window.addEventListener("storage", read);
    return () => {
      controller.abort();
      window.removeEventListener("shape-demo:state", read);
      window.removeEventListener("storage", read);
    };
  }, [signedIn]);

  return signedIn ? unread : 0;
}
