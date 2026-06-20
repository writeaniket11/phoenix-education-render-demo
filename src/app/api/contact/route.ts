import { NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { contactSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const contact = contactSchema.parse(body);
    createLead({
      studentName: contact.name,
      mobile: contact.mobile,
      email: contact.email,
      message: contact.message,
      preferredCourse: "MBBS",
      preferredCountry: "Both",
      source: "Contact Page",
    });
    return NextResponse.json({ message: "Thank you. PHOENIX EDUCATION will contact you shortly." });
  } catch {
    return NextResponse.json({ message: "Please enter a valid name, mobile number, and message." }, { status: 400 });
  }
}
