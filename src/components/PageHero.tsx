type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  points?: string[];
};

export function PageHero({ eyebrow, title, description, points = [] }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="hero-subtitle">{description}</p>
        </div>
        <div className="hero-note">
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
