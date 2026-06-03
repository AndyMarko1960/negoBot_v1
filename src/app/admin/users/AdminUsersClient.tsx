"use client";

import { useState } from "react";
import Link from "next/link";

interface User { id: string; email: string; name: string; role: string; created_at: string; }

export default function AdminUsersClient({ initialUsers }: { initialUsers: User[] }) {
  const [users, setUsers] = useState<User[]>(initialUsers);

  async function setRole(userId: string, role: string) {
    await fetch("/api/admin/users/role", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, role }),
    });
    setUsers((p) => p.map((u) => (u.id === userId ? { ...u, role } : u)));
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <header className="bg-white border-b border-[#E5E7EB] px-8 py-4">
        <Link href="/admin" className="text-[10px] text-[#6B7280] hover:text-[#111827]">← Admin</Link>
        <h1 className="text-[14px] font-semibold text-[#111827] mt-1">Users</h1>
      </header>
      <main className="px-8 py-6 max-w-4xl">
        {users.length === 0 && (
          <p className="text-[10px] text-[#9CA3AF]">No users yet. Users appear here after first sign-in.</p>
        )}
        <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
          {users.map((u, i) => (
            <div key={u.id} className={`px-5 py-3 flex items-center justify-between ${i > 0 ? "border-t border-[#E5E7EB]" : ""}`}>
              <div>
                <p className="text-[11px] font-semibold text-[#111827]">{u.name || u.email}</p>
                {u.name && <p className="text-[9px] text-[#9CA3AF]">{u.email}</p>}
                <p className="text-[9px] text-[#9CA3AF]">Joined {u.created_at?.slice(0, 10)}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                  u.role === "admin" ? "bg-[#EFF6FF] text-[#2563EB]" : "bg-[#F3F4F6] text-[#6B7280]"
                }`}>
                  {u.role}
                </span>
                {u.role === "admin" ? (
                  <button onClick={() => setRole(u.id, "user")}
                    className="text-[9px] text-[#9CA3AF] hover:text-[#DC2626]">Revoke admin</button>
                ) : (
                  <button onClick={() => setRole(u.id, "admin")}
                    className="text-[9px] text-[#2563EB] hover:underline">Make admin</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
