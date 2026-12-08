import { HomeNavigation } from "../components/home-navigation";

export default function Home() {
  return (
    <main className="home-main">
      <section className="home-hero" aria-labelledby="home-title">
        <p className="eyebrow">Software developer portfolio</p>
        <h1 id="home-title">BRV</h1>
        <p className="home-hero__role">Software Developer</p>
        <a className="home-hero__jump" href="#explore-title">
          Explore the portfolio <span aria-hidden="true">↓</span>
        </a>
      </section>

      <HomeNavigation />

      <section className="home-anchor-section" id="about" aria-labelledby="about-title">
        <p className="eyebrow">A little introduction</p>
        <h2 id="about-title">About me</h2>
      </section>

      <section className="home-anchor-section home-anchor-section--contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title">Contact Me</h2>
      </section>
    </main>
  );
}
