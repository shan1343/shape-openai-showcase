import { placeholder } from "@/lib/mock/fixtures";

export type UploadPurpose = "equipment" | "news" | "notice" | "members" | "profile" | "reservation";

export async function uploadImage(file: File, _purpose: UploadPurpose): Promise<{ url?: string; error?: string }> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return { error: "JPG, PNG, WebP 파일을 선택해 주세요." };
  if (file.size > 10 * 1024 * 1024) return { error: "10MB 이하의 파일을 선택해 주세요." };
  return { url: placeholder };
}
