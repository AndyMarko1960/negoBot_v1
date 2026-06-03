import { getPageData } from "@/lib/db";
import Step2Form from "./Step2Form";

export const dynamic = "force-dynamic";

export default async function Step2Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [data, objectivesData] = await Promise.all([
    getPageData(id, "step_2_style"),
    getPageData(id, "objectives"),
  ]);
  return <Step2Form projectId={id} initialData={data} objectivesData={objectivesData} />;
}
