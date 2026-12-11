"use client";

import Link from "@/components/plain-link";
import { ArrowLeft, Pin } from "lucide-react";
import { useEffect, useState } from "react";
import { NoticeComments } from "@/components/notice-comments";
import { board } from "@/lib/board";
import { date } from "@/lib/format";
import type { NoticeDetail } from "@/lib/types";
import { MathContent } from "@/components/math-content";

export function NoticeDetailView({ noticeId }: { noticeId: string }) {
  const [item, setItem] = useState<NoticeDetail | null | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    void board(`/notices/${noticeId}`, { signal: controller.signal })
      .then(async (response) => setItem(response.ok ? ((await response.json()) as NoticeDetail) : null))
      .catch(() => setItem(null));
    return () => controller.abort();
  }, [noticeId]);

  if (item === undefined) return <p className="form-note">글을 불러오고 있습니다.</p>;
  if (item === null)
    return (
      <div className="empty-state">
        <h2>글을 찾을 수 없습니다</h2>
        <p>삭제되었거나 주소가 잘못되었습니다.</p>
        <Link className="button" href="/notices">게시판으로 돌아가기</Link>
      </div>
    );

  return (
    <div className="board-detail">
      <Link className="detail-back" href="/notices"><ArrowLeft size={16} /> 게시판</Link>
      <header className="board-detail-head">
        <span className={`board-category ${item.category}`}>
          {item.isPinned && <Pin size={11} />}
          {item.category}
        </span>
        <h2>{item.title}</h2>
        {/* 글쓴이·날짜는 왼쪽, 수정·삭제는 오른쪽에 둡니다. 넷을 모두 왼쪽에
            쌓으면 한쪽만 빽빽하고 오른쪽이 비어 보입니다. */}
        <div className="board-detail-meta">
          <p>
            {item.authorName}
            <time>{date(item.publishedAt)}</time>
          </p>
        </div>
      </header>
      <article className="rich-content board-body" dangerouslySetInnerHTML={{ __html: item.contentHtml }} />
      <MathContent html={item.contentHtml} />
      <NoticeComments noticeId={item.id} />
    </div>
  );
}
