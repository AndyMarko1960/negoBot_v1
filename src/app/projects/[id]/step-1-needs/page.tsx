import { getPageData } from "@/lib/db";
import Step1Form from "./Step1Form";

export const dynamic = "force-dynamic";

export default async function Step1Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [data, stakeholderData] = await Promise.all([
    getPageData(id, "step_1_needs"),
    getPageData(id, "stakeholders"),
  ]);
  return <Step1Form projectId={id} initialData={data} stakeholderData={stakeholderData} />;
}
