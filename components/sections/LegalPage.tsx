import { PageHeader } from "./PageHeader";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  label,
  title,
  intro,
  sections,
}: {
  label: string;
  title: string[];
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader label={label} lines={title} intro={intro} />
      <section className="py-20 lg:py-28">
        <div className="shell">
          <div className="mb-12 border border-line bg-ink-2 p-6 text-[15px] leading-[1.7] text-muted">
            Placeholder text. This page needs to be reviewed and replaced by
            your legal counsel before the site goes live.
          </div>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
            <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
              <ul className="space-y-3">
                {sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${slug(s.heading)}`}
                      className="ulink text-[15px] text-muted hover:text-paper"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-12">
              {sections.map((s) => (
                <section key={s.heading} id={slug(s.heading)} className="scroll-mt-28">
                  <h2 className="font-display text-[26px] font-light tracking-[-0.025em] text-paper">
                    {s.heading}
                  </h2>
                  {s.body.map((p, i) => (
                    <p key={i} className="measure mt-4 text-[16px] leading-[1.75] text-muted">
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
