import { getPageData } from "@/lib/db";
import RehearsalForm from "./RehearsalForm";

export const dynamic = "force-dynamic";

export default async function RehearsalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "rehearsal");
  return <RehearsalForm projectId={id} initialData={data} />;
}
