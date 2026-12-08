import Link from "next/link";

const destinations = [
  { number: "01", title: "Projects", href: "/projects", tone: "rose" },
  { number: "02", title: "Experience", href: "/experience", tone: "blue" },
  { number: "03", title: "Certifications", href: "/certifications", tone: "pink" },
  { number: "04", title: "Education", href: "/education", tone: "blue" },
  {
    number: "05",
    title: "Co-curricular activities",
    href: "/activities",
    tone: "rose",
  },
];

export function HomeNavigation() {
  return (
    <section className="home-navigation" aria-labelledby="explore-title">
      <div className="section-heading">
        <p className="eyebrow">Explore</p>
        <h2 id="explore-title">Choose a chapter</h2>
      </div>
      <div className="home-nav-grid">
        {destinations.map((destination) => (
          <Link
            className={`home-nav-card home-nav-card--${destination.tone}`}
            href={destination.href}
            key={destination.href}
          >
            <span className="home-nav-card__number">{destination.number}</span>
            <span className="home-nav-card__title">{destination.title}</span>
            <span className="home-nav-card__circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
