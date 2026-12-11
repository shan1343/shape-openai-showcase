"use client";

import Link from "@/components/plain-link";
import { useSession } from "@/lib/session";
import type { SessionUser } from "@/lib/types";

export function AuthGate({ children }: { children: (session: SessionUser) => React.ReactNode }) {
  const { session } = useSession();
  if (session === undefined) return <div className="empty-state"><p>회원 정보를 확인하고 있습니다.</p></div>;
  if (!session) return <div className="empty-state">
    <h2>로그인이 필요합니다</h2>
    <Link className="button" href="/login">체험 회원으로 다시 로그인</Link>
  </div>;
  return <>{children(session)}</>;
}
