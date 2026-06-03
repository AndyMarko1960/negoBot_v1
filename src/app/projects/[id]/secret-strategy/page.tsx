import { getPageData } from "@/lib/db";
import SecretStrategyForm from "./SecretStrategyForm";

export const dynamic = "force-dynamic";

export default async function SecretStrategyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getPageData(id, "secret_strategy");
  return <SecretStrategyForm projectId={id} initialData={data} />;
}
