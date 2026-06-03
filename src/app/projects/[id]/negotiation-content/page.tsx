import { getPageData } from "@/lib/db";
import NegotiationContentForm from "./NegotiationContentForm";

export const dynamic = "force-dynamic";

export default async function NegotiationContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getPageData(id, "negotiation_content");
  return <NegotiationContentForm projectId={id} initialData={data} />;
}
