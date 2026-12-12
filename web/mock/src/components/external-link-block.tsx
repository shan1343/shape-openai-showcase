import { ExternalLink } from "lucide-react";
import type { LinkPreview } from "@/lib/types";

export function ExternalLinkBlock({ url, preview }: { url: string; preview?: LinkPreview }) {
  return <a className="external-preview public" href={url} target="_blank" rel="noreferrer">
    <small>{preview?.siteName || "EXTERNAL LINK"}</small>
    <strong>{preview?.title || "원문 보기"}</strong>
    <span>링크 열기 <ExternalLink size={16} /></span>
  </a>;
}
