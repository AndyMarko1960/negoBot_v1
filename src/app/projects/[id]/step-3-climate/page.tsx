import { getPageData } from "@/lib/db";
import Step3Form from "./Step3Form";

export const dynamic = "force-dynamic";

export default async function Step3Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "step_3_climate");
  return <Step3Form projectId={id} initialData={data} />;
}
