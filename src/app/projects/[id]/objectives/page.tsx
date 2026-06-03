import { getPageData } from "@/lib/db";
import ObjectivesForm from "./ObjectivesForm";

export const dynamic = "force-dynamic";

export default async function ObjectivesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "objectives");
  return <ObjectivesForm projectId={id} initialData={data} />;
}
