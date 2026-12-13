"use client";

import { FormEvent, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { RaisedButton } from "./raised-button";

gsap.registerPlugin(useGSAP);

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const successPanel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (status !== "success" || !successPanel.current) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(successPanel.current, { autoAlpha: 1, y: 0, scale: 1 });
      });
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          successPanel.current,
          { autoAlpha: 0, y: 24, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, ease: "back.out(1.4)" },
        );
      });

      return () => media.revert();
    },
    { dependencies: [status], revertOnUpdate: true },
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to send your message.");

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Unable to send your message.");
    }
  }

  return (
    <>
      <form className="mt-10 grid max-w-4xl gap-5 rounded-[1.5rem] border border-slate/15 bg-blush-ivory/35 p-5 shadow-[0_1.5rem_3rem_color-mix(in_srgb,var(--navy)_8%,transparent)] backdrop-blur-sm sm:p-7" onSubmit={handleSubmit}>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate" htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            className="min-h-12 rounded-[0.8rem] border border-slate/20 bg-background/75 px-4 font-normal text-navy shadow-sm outline-none transition placeholder:text-slate/55 hover:border-rose/50 focus:border-rose focus:ring-4 focus:ring-rose/15"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate" htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            className="min-h-12 rounded-[0.8rem] border border-slate/20 bg-background/75 px-4 font-normal text-navy shadow-sm outline-none transition placeholder:text-slate/55 hover:border-blue/60 focus:border-blue focus:ring-4 focus:ring-blue/15"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-bold text-slate" htmlFor="contact-message">
        Message
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          className="resize-y rounded-[0.8rem] border border-slate/20 bg-background/75 px-4 py-3 font-normal leading-relaxed text-navy shadow-sm outline-none transition placeholder:text-slate/55 hover:border-rose/50 focus:border-rose focus:ring-4 focus:ring-rose/15"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <RaisedButton type="submit" tone="blue" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </RaisedButton>
        <p className="m-0 text-sm text-slate" aria-live="polite">
          {status === "success" && "Your message is on its way."}
          {status === "error" && errorMessage}
        </p>
      </div>
      </form>

      {status === "success" && (
        <div className="fixed inset-0 z-[300] grid place-items-center bg-navy/45 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="contact-success-title">
          <div ref={successPanel} className="w-full max-w-md rounded-[1.5rem] border border-rose/30 bg-background p-8 text-center shadow-2xl shadow-navy/25">
            <div className="mx-auto grid size-16 place-items-center rounded-full bg-rose text-3xl text-navy" aria-hidden="true">✓</div>
            <h2 id="contact-success-title" className="mt-5 font-heading text-[clamp(2rem,7vw,3rem)] font-semibold leading-none tracking-[-0.05em]">Thank you!</h2>
            <p className="mt-3 leading-relaxed text-slate">Your message has been sent successfully. I’ll get back to you soon.</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 cursor-pointer rounded-full bg-navy px-6 py-3 text-sm font-bold text-blush-ivory transition hover:-translate-y-0.5 hover:bg-slate"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
