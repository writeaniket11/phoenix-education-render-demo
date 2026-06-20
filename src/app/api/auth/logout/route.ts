import { NextResponse } from "next/server";
import { logout } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { role?: "admin" | "student" };
    await logout(body.role === "student" ? "student" : "admin");
    return NextResponse.json({ message: "Logged out." });
  } catch {
    return NextResponse.json({ message: "Logged out." });
  }
}
