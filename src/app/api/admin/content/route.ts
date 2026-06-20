import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { addContent } from "@/lib/db";
import { contentSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const content = contentSchema.parse(body);
    addContent(content);
    return NextResponse.json({ message: "Content saved. Refresh the relevant page to view it." });
  } catch {
    return NextResponse.json({ message: "Please provide valid content details." }, { status: 400 });
  }
}
