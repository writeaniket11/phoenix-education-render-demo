"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import type { College } from "@/lib/db";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function CollegeFinder({ colleges }: { colleges: College[] }) {
  const [course, setCourse] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [budget, setBudget] = useState("");
  const [score, setScore] = useState("");
  const [location, setLocation] = useState("");

  const filtered = useMemo(() => {
    const budgetValue = Number(budget || 0);
    const scoreValue = Number(score || 0);
    return colleges.filter((college) => {
      const byCourse = !course || college.course.toLowerCase().includes(course.toLowerCase());
      const byCountry = !country || college.country === country;
      const byState = !state || college.state.toLowerCase().includes(state.toLowerCase());
      const byLocation = !location || college.location.toLowerCase().includes(location.toLowerCase());
      const byBudget = !budgetValue || college.budgetMin <= budgetValue || college.budgetMin === 0;
      const byScore = !scoreValue || college.neetHint.toLowerCase().includes("qualified") || scoreValue >= 350;
      return byCourse && byCountry && byState && byLocation && byBudget && byScore;
    });
  }, [budget, colleges, country, course, location, score, state]);

  return (
    <div>
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="filter-panel">
          <div className="field">
            <label htmlFor="course">Course</label>
            <select id="course" value={course} onChange={(event) => setCourse(event.target.value)}>
              <option value="">All courses</option>
              <option>MBBS</option>
              <option>BDS</option>
              <option>Allied Medical</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="country">Country</label>
            <select id="country" value={country} onChange={(event) => setCountry(event.target.value)}>
              <option value="">All countries</option>
              <option>India</option>
              <option>Russia</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="state">State</label>
            <input id="state" value={state} onChange={(event) => setState(event.target.value)} placeholder="Maharashtra, Karnataka..." />
          </div>
          <div className="field">
            <label htmlFor="budget">Budget Range</label>
            <select id="budget" value={budget} onChange={(event) => setBudget(event.target.value)}>
              <option value="">Any budget</option>
              <option value="2500000">Up to Rs. 25L</option>
              <option value="5000000">Up to Rs. 50L</option>
              <option value="10000000">Up to Rs. 1Cr</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="score">NEET Score / Rank</label>
            <input id="score" value={score} onChange={(event) => setScore(event.target.value)} inputMode="numeric" placeholder="Score or rank" />
          </div>
          <div className="field">
            <label htmlFor="location">Preferred Location</label>
            <input id="location" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City, state, country" />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", color: "var(--muted)", fontWeight: 800 }}>
          <Search size={18} /> Showing {filtered.length} sample college option{filtered.length === 1 ? "" : "s"}
        </div>
      </div>
      <div className="grid-2">
        {filtered.map((college) => (
          <article className="card college-card" key={college.id}>
            <div>
              <h3>{college.name}</h3>
              <p style={{ marginBottom: 0 }}>{college.features}</p>
            </div>
            <div className="college-meta">
              <span className="mini-pill">{college.location}</span>
              <span className="mini-pill">{college.course}</span>
              <span className="mini-pill">{college.feeRange}</span>
              <span className="mini-pill">{college.admissionType}</span>
              <span className="mini-pill">{college.neetHint}</span>
            </div>
            <a
              className="btn btn-blue"
              href={buildWhatsAppUrl({ preferredCountry: college.country })}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} /> Get Guidance
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
