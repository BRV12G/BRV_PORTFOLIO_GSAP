import { HomeHero } from "../components/home-hero";
import { HomeAbout } from "../components/home-about";
import { ContactForm } from "../components/contact-form";

export default function Home() {
  return (
    <main className="home-main">
      <div className="relative">
        <div className="sticky top-0 z-0">
          <HomeHero />
        </div>
        <HomeAbout />
      </div>
      <section className="home-anchor-section home-anchor-section--contact" id="contact" aria-labelledby="contact-title">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-rose/30 bg-rose/20 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-slate">
            <span className="size-2 rounded-full bg-rose shadow-[0_0_0_0.3rem_color-mix(in_srgb,var(--rose)_20%,transparent)]" aria-hidden="true" />
            Get in touch
          </div>
          <h2 id="contact-title" className="mt-5 max-w-[10ch] text-[clamp(3.2rem,8vw,6.5rem)]">Contact Me</h2>
          <div className="mt-6 h-1.5 w-28 rounded-full bg-gradient-to-r from-rose via-rose-soft to-blue" aria-hidden="true" />
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
