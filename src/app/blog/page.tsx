import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { LeadCaptureBand } from "@/components/LeadCaptureBand";
import { PageHero } from "@/components/PageHero";
import { getBlogs } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "SEO-friendly medical admission guidance articles on NEET, MBBS India, MBBS Russia, documents, and college selection.",
};

export default function BlogPage() {
  const posts = getBlogs();
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Medical admission guidance for students and parents."
        description="Read practical articles on NEET counselling, MBBS admission, documents, college selection, and India vs Russia options."
        points={["NEET counselling guidance", "MBBS admission in India", "MBBS in Russia consultant insights"]}
      />
      <section className="section">
        <div className="container grid-3">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <span className="icon-tile">
                <BookOpen size={22} />
              </span>
              <span className="mini-pill">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="mini-pill">{post.readTime}</span>
            </article>
          ))}
        </div>
      </section>
      <LeadCaptureBand source="Blog Page" />
    </>
  );
}
