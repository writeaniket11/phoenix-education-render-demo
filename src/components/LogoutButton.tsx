"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function LogoutButton({ role }: { role: "admin" | "student" }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
    router.push(role === "admin" ? "/admin/login" : "/student/login");
    router.refresh();
  }

  return (
    <button className="btn btn-light" type="button" onClick={logout}>
      <LogOut size={18} /> Logout
    </button>
  );
}
