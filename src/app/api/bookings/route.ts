import { NextResponse } from "next/server";
import { createBooking, createLead } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const booking = bookingSchema.parse(body);
    const id = createBooking(booking);
    createLead({
      studentName: booking.studentName,
      parentName: booking.parentName,
      mobile: booking.mobile,
      whatsapp: booking.whatsapp,
      email: booking.email,
      preferredCourse: "MBBS",
      preferredCountry: "Both",
      message: `Booking request: ${booking.sessionType} on ${booking.appointmentDate} at ${booking.appointmentTime}. ${booking.notes}`,
      source: "Counselling Booking",
    });
    return NextResponse.json({
      id,
      message: "Counselling booking received. Our team will confirm your appointment shortly.",
    });
  } catch {
    return NextResponse.json({ message: "Please provide valid booking details." }, { status: 400 });
  }
}
