import { getPageData } from "@/lib/db";
import PostAuditForm from "./PostAuditForm";

export const dynamic = "force-dynamic";

export default async function PostAuditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "post_audit");
  return <PostAuditForm projectId={id} initialData={data} />;
}
