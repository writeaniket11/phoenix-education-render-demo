import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { updateLead } from "@/lib/db";
import { leadUpdateSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const updates = leadUpdateSchema.parse(body);
    const ok = updateLead(Number(id), updates);
    if (!ok) return NextResponse.json({ message: "Lead not found." }, { status: 404 });
    return NextResponse.json({ message: "Lead updated." });
  } catch {
    return NextResponse.json({ message: "Invalid lead update." }, { status: 400 });
  }
}
