"use client";

import Link from "@/components/plain-link";
import { Download, ExternalLink, Link2, Lock } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { board } from "@/lib/board";
import { useSession } from "@/lib/session";
import type { ResourceCategory, ResourceItem } from "@/lib/types";

const categories: ResourceCategory[] = ["양식", "교육 자료", "장비 매뉴얼", "발표 자료", "기타"];
const filters = ["전체", ...categories] as const;
const listDate = new Intl.DateTimeFormat("ko-KR", { year: "2-digit", month: "short", day: "numeric" });
/** 서버가 한 번에 보내 주는 자료 수. 백엔드의 RESOURCE_PAGE 와 같아야 합니다. */
const PAGE = 40;

function readableSize(bytes: number) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function extensionOf(item: ResourceItem) {
  if (item.linkUrl && !item.fileUrl) return "LINK";
  return (item.fileName?.split(".").pop() ?? "FILE").toUpperCase();
}

export function ResourceLibrary({ initialFilter = "전체" }: { initialFilter?: (typeof filters)[number] } = {}) {
  const { session } = useSession();
  const [items, setItems] = useState<ResourceItem[] | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>(initialFilter);
  // 자료실은 기수가 쌓일수록 늘기만 합니다. 게시판과 같이 한 번에 40개만 받고,
  // 더 오래된 자료는 눌러서 이어 받습니다.
  const [more, setMore] = useState(false);
  const [loading, setLoading] = useState(false);

  const reload = useCallback(async () => {
    if (session === undefined) return;
    const response = await board("/resources");
    const rows = response.ok ? ((await response.json()) as ResourceItem[]) : [];
    setItems(rows);
    setMore(rows.length >= PAGE);
  }, [session]);

  async function loadOlder() {
    const oldest = items?.[items.length - 1]?.createdAt;
    if (!oldest) return;
    setLoading(true);
    const response = await board(`/resources?before=${encodeURIComponent(oldest)}`).catch(() => null);
    setLoading(false);
    if (!response?.ok) return;
    const rows = (await response.json()) as ResourceItem[];
    setMore(rows.length >= PAGE);
    setItems((current) => {
      const seen = new Set((current ?? []).map((item) => item.id));
      return [...(current ?? []), ...rows.filter((item) => !seen.has(item.id))];
    });
  }

  useEffect(() => {
    const load = async () => { await reload(); };
    void load();
  }, [reload]);

  const visible = (items ?? []).filter((item) => filter === "전체" || item.category === filter);

  return (
    <div className="resource-library">
      <div className="board-head">
        <div className="board-filter" aria-label="자료 분류 필터">
          {filters.map((item) => (
            <button type="button" key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
        <span className="read-only-note">공개 활동 자료와 체험용 예시 첨부</span>
      </div>
      {items === null ? (
        <p className="form-note">자료를 불러오고 있습니다.</p>
      ) : visible.length ? (
        <ul className="resource-list">
          {visible.map((item) => {
            const href = item.fileUrl ?? item.linkUrl ?? "#";
            return (
              <li key={item.id}>
                <span className="resource-type" aria-hidden="true">{extensionOf(item)}</span>
                <div className="resource-copy">
                  <strong>
                    {item.title}
                    {!item.isPublic && <b className="resource-locked"><Lock size={11} /> 회원 전용</b>}
                  </strong>
                  {item.description && <p>{item.description}</p>}
                  <span className="resource-meta">
                    {item.category}
                    <i>·</i>
                    {item.authorName}
                    <i>·</i>
                    <time>{listDate.format(new Date(item.createdAt))}</time>
                    {item.fileSize > 0 && <><i>·</i>{readableSize(item.fileSize)}</>}
                  </span>
                </div>
                <div className="resource-actions">
                  <a className="button secondary small" href={href} target="_blank" rel="noreferrer" download={item.fileName ?? undefined}>
                    {item.fileUrl ? <><Download size={14} /> 내려받기</> : <><ExternalLink size={14} /> 열기</>}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="empty-state">
          <Link2 aria-hidden="true" />
          <h2>{filter === "전체" ? "등록된 자료가 없습니다" : `${filter} 자료가 없습니다`}</h2>
          <p>분류를 바꿔 다른 예시 첨부를 찾아보세요.</p>
        </div>
      )}
      {more && visible.length > 0 && (
        <button type="button" className="button secondary board-more" disabled={loading} onClick={() => void loadOlder()}>
          {loading ? "불러오는 중…" : "이전 자료 더 보기"}
        </button>
      )}
    </div>
  );
}
