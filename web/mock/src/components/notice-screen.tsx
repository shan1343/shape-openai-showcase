"use client";

import { AuthGate } from "@/components/auth-gate";
import { NoticeDetailView } from "@/components/notice-detail";
import { PageShell } from "@/components/page-shell";

export function NoticeScreen({ id }: { id: string }) {
  return <PageShell eyebrow="MEMBER BOARD" title="소식" contentTitle="게시판">
    <AuthGate>{() => <NoticeDetailView noticeId={id} />}</AuthGate>
  </PageShell>;
}
