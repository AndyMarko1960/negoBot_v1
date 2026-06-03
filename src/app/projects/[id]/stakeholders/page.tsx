import { getPageData } from "@/lib/db";
import StakeholdersForm from "./StakeholdersForm";

export const dynamic = "force-dynamic";

export default async function StakeholdersPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getPageData(id, "stakeholders");
  return <StakeholdersForm projectId={id} initialData={data} />;
}
