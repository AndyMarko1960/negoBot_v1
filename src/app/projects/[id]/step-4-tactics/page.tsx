import { getPageData } from "@/lib/db";
import Step4Form from "./Step4Form";

export const dynamic = "force-dynamic";

export default async function Step4Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "step_4_tactics");
  return <Step4Form projectId={id} initialData={data} />;
}
