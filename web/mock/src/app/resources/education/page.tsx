import { PageShell } from "@/components/page-shell";
import { ResourceLibrary } from "@/components/resource-library";

// 운영 사이트의 바로가기 › 교육 자료에 해당하는 쪽. 체험판은 같은 자료실을 '교육 자료' 분류로 열어 보여 준다.
export const metadata = { title: "교육 자료", description: "교육 트랙 실습에 쓰는 자료를 내려받습니다." };

export default function EducationResourcesPage() {
  return (
    <PageShell eyebrow="EDUCATION RESOURCES" title="바로가기" contentTitle="교육 자료">
      <ResourceLibrary initialFilter="교육 자료" />
    </PageShell>
  );
}
