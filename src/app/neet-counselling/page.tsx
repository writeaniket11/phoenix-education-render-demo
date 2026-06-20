import type { Metadata } from "next";
import { LeadCaptureBand } from "@/components/LeadCaptureBand";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "NEET Counselling Guidance",
  description: "NEET profile analysis, score/rank guidance, category, state, budget suggestions, choice filling, and round tracking.",
};

export default function NeetCounsellingPage() {
  return (
    <>
      <PageHero
        eyebrow="NEET counselling"
        title="Score, rank, category, state, and budget-based NEET guidance."
        description="Get profile analysis, realistic college suggestions, choice filling support, and round-wise counselling tracking."
        points={["Analyze My NEET Profile", "Category/state/budget-based suggestions", "Round-wise counselling tracking"]}
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Counselling support"
            title="Avoid costly mistakes during registration, preference filling, and reporting."
            description="A structured NEET counselling plan keeps deadlines, documents, seat matrix updates, and parent decisions aligned."
          />
          <div className="grid-3">
            {[
              ["NEET profile analysis", "We read score, rank, category, state, budget, and course goals together."],
              ["Choice filling support", "Build a preference order using realistic admission chances and fee comfort."],
              ["Round-wise tracking", "Track registration, allotment, payment, document verification, and reporting steps."],
            ].map(([title, description]) => (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <LeadCaptureBand source="NEET Counselling Page" />
    </>
  );
}
