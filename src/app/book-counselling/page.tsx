import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Book Counselling",
  description: "Book free counselling, paid detailed counselling, or parent-student medical admission counselling sessions.",
};

export default function BookCounsellingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book counselling"
        title="Schedule a free call or detailed parent-student counselling session."
        description="Choose a counselling option, pick a date and time slot, and share your NEET/admission concerns."
        points={["Free counselling call form", "Paid detailed counselling option", "Calendar-style appointment UI"]}
      />
      <section className="section">
        <div className="container">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
