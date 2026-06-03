import { getPageData } from "@/lib/db";
import NegotiationIdForm from "./NegotiationIdForm";

export const dynamic = "force-dynamic";

export default async function NegotiationIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getPageData(id, "negotiation_id");
  return <NegotiationIdForm projectId={id} initialData={data} />;
}
