import { auth, currentUser } from "@clerk/nextjs/server";
import { upsertUser, getUser, isAdmin as dbIsAdmin } from "@/lib/db";

// Get the current Clerk user and ensure they exist in our DB
export async function getOrCreateUser() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email = clerkUser.emailAddresses[0]?.emailAddress ?? "";
  const name = `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim();

  await upsertUser({ id: clerkUser.id, email, name });
  return await getUser(clerkUser.id);
}

// Get current user ID without DB sync (fast path for API routes)
export async function getUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

// Check admin status
export async function requireAdmin(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthenticated");
  const admin = await dbIsAdmin(userId);
  if (!admin) throw new Error("Forbidden — admin only");
  return userId;
}

export { isAdmin } from "@/lib/db";
