import Link from "next/link";

export function SectionPage({
  title,
  number,
}: {
  title: string;
  number: string;
}) {
  return (
    <main className="section-page">
      <p className="eyebrow">Chapter {number}</p>
      <h1>{title}</h1>
      <Link className="text-link" href="/">
        Back to home <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
