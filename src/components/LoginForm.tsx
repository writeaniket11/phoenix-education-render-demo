"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

export function LoginForm({ role }: { role: "admin" | "student" }) {
  const router = useRouter();
  const [state, setState] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setState(null);

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(form.get("email") ?? ""),
        password: String(form.get("password") ?? ""),
        role,
      }),
    });
    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setState(result.message || "Login failed.");
      return;
    }

    router.push(role === "admin" ? "/admin" : "/student");
    router.refresh();
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required defaultValue={role === "admin" ? "admin@phoenixeducation.in" : "student@example.com"} />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required defaultValue={role === "admin" ? "Phoenix@123" : "Student@123"} />
      </div>
      <button className="btn btn-primary" type="submit" disabled={loading}>
        <LogIn size={18} /> {loading ? "Signing in..." : "Sign In"}
      </button>
      {state ? <div className="form-status form-error">{state}</div> : null}
    </form>
  );
}
