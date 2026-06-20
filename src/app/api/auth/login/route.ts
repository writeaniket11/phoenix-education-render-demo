import { NextResponse } from "next/server";
import { loginUser } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const credentials = loginSchema.parse(body);
    const user = await loginUser(credentials.email, credentials.password, credentials.role);
    if (!user) {
      return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    }
    return NextResponse.json({ message: "Logged in successfully." });
  } catch {
    return NextResponse.json({ message: "Invalid login request." }, { status: 400 });
  }
}
