import { NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { leadSchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = leadSchema.parse(body);
    const id = createLead(lead);
    return NextResponse.json({
      id,
      message: "Thank you. Our counsellor will analyze your profile and contact you shortly.",
      whatsappUrl: buildWhatsAppUrl({ name: lead.studentName, neetScore: lead.neetScore, preferredCountry: lead.preferredCountry }),
    });
  } catch {
    return NextResponse.json({ message: "Please provide valid student name and mobile number." }, { status: 400 });
  }
}
