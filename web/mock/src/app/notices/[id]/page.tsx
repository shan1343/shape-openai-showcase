import { NoticeScreen } from "@/components/notice-screen";
import { notices } from "@/lib/mock/fixtures";

export const dynamicParams = false;

export function generateStaticParams() {
  return notices.map(({ id }) => ({ id }));
}

export default async function NoticeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <NoticeScreen id={id} />;
}
