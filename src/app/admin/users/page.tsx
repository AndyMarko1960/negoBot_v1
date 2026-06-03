import { requireAdmin } from "@/lib/auth";
import { getAllUsers, initSchema } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import AdminUsersClient from "./AdminUsersClient";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await initSchema();
  try { await requireAdmin(); } catch { redirect("/admin/setup"); }
  const users = await getAllUsers();
  return <AdminUsersClient initialUsers={users as any[]} />;
}
