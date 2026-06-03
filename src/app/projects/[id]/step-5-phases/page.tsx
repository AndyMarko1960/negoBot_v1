import { getPageData } from "@/lib/db";
import Step5Form from "./Step5Form";

export const dynamic = "force-dynamic";

export default async function Step5Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "step_5_phases");
  return <Step5Form projectId={id} initialData={data} />;
}
