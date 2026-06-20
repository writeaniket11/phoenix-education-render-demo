import type { Metadata } from "next";
import { CollegeFinder } from "@/components/CollegeFinder";
import { LeadCaptureBand } from "@/components/LeadCaptureBand";
import { PageHero } from "@/components/PageHero";
import { getColleges } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "College Finder",
  description: "Filter sample medical college options by course, country, state, budget, NEET score/rank, and preferred location.",
};

export default function CollegeFinderPage() {
  const colleges = getColleges();
  return (
    <>
      <PageHero
        eyebrow="College finder"
        title="Shortlist sample colleges by course, country, budget, and location."
        description="Use filters to compare sample options, then request counsellor guidance for your actual admission chances."
        points={["Course, country, state filters", "Budget and NEET profile fields", "College comparison cards"]}
      />
      <section className="section">
        <div className="container">
          <CollegeFinder colleges={colleges} />
        </div>
      </section>
      <LeadCaptureBand source="College Finder Page" />
    </>
  );
}
