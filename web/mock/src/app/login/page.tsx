"use client";

import Link from "@/components/plain-link";
import { PageShell } from "@/components/page-shell";
import { API_URL } from "@/lib/api";
import { route } from "@/lib/base-path";
import { useSession } from "@/lib/session";

export default function LoginPage() {
  const { session } = useSession();

  async function signIn() {
    const response = await fetch(`${API_URL}/auth/login`, { method: "POST" });
    if (response.ok) window.location.assign(route("/"));
  }

  return <PageShell eyebrow="SHAPE DEMO" title="체험 회원" contentTitle="로그인">
    <p className="lead">첫 방문에는 가상 계정 ‘체험 회원’으로 자동 로그인됩니다.</p>
    <div className="hero-actions">
      {session === null && <button type="button" className="button" onClick={signIn}>체험 회원으로 다시 로그인</button>}
      <Link className="button secondary" href="/">홈으로</Link>
    </div>
  </PageShell>;
}
