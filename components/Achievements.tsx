import { getTranslator, type LocalizedProps, type Message } from "../lib/i18n";

const achievements = [
  {
    category: "Product Impact",
    highlight: "#1",
    project: "Aeta",
    target: "experience-aeta",
    description: "Developed a pregnancy weight calculator that reached #1 in Aeta's monthly page-view ranking.",
  },
  {
    category: "Technical Complexity",
    highlight: "SaaS",
    project: "360° Employee Evaluation SaaS",
    target: "experience-360-evaluation",
    description: "Built the Operator Admin area for a multi-tenant SaaS, covering organization management, administrator invitations, role-based access, and proxy login using temporary sessions.",
  },
  {
    category: "Engineering Ownership",
    highlight: "End-to-End",
    project: "PIARY FAQ",
    target: "experience-piary-faq",
    description: "Independently designed, built, tested, and released the production FAQ site and its content management panel.",
  },
] as const satisfies ReadonlyArray<{
  category: Message;
  highlight: Message;
  project: Message;
  target: string;
  description: Message;
}>;

export default function Achievements({ locale }: LocalizedProps) {
  const t = getTranslator(locale);

  return (
    <section id="achievements" tabIndex={-1} aria-labelledby="achievements-heading" className="py-8 compact:py-[1.375rem]">
      <p className="mx-0 mt-0 mb-1 text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">
        {t("Selected Achievements")}
      </p>
      <h2 id="achievements-heading" className="mx-0 mt-0 mb-[1.375rem] text-[1.375rem] font-[550] leading-[1.4] tracking-[-0.0375rem] compact:text-[1.25rem]">
        {t("Engineering with real-world impact.")}
      </h2>
      <div className="grid grid-cols-3 gap-[0.875rem] compact:grid-cols-1">
        {achievements.map(({ category, highlight, project, target, description }) => (
          <article key={target} className="glass flex min-w-0 flex-col rounded-[1rem] px-5 py-4 phone:px-4">
            <p className="m-0 text-[0.6875rem] font-medium text-[color:var(--muted)]">{t(category)}</p>
            <p className="mx-0 mt-1 mb-3 text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.04rem] text-[color:var(--accent)]">
              {t(highlight)}
            </p>
            <h3 className="mx-0 mt-0 mb-2 text-[0.875rem] font-semibold leading-[1.5]">
              <a href={`#${target}`} className="inline-flex min-h-[1.6rem] items-center gap-1 hover:underline [text-underline-offset:0.15em]">
                {t(project)}{" "}<span aria-hidden="true" className="text-[color:var(--accent)]">↓</span>
              </a>
            </h3>
            <p className="m-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">{t(description)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
