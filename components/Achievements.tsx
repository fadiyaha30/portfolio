import { getTranslator, type LocalizedProps, type Message } from "../lib/i18n";

const achievements = [
  {
    category: "Product Impact",
    highlight: "#1",
    title: "Monthly Page Views",
    project: "Aeta",
    target: "experience-aeta",
    description: "Planned, developed, and launched an interactive web tool that reached #1 in the platform's monthly page-view ranking.",
  },
  {
    category: "System Development",
    highlight: "Multi-tenant",
    title: "SaaS Administration",
    project: "360° Employee Evaluation SaaS",
    target: "experience-360-evaluation",
    description: "Built an administration system for managing organizations, administrators, and access permissions.",
  },
  {
    category: "Engineering Ownership",
    highlight: "End-to-End",
    title: "Independent Development",
    project: "PIARY FAQ",
    target: "experience-piary-faq",
    description: "Independently designed, developed, tested, and launched a production FAQ platform and its content management system.",
  },
] as const satisfies ReadonlyArray<{
  category: Message;
  highlight: Message;
  title: Message;
  project: Message;
  target: string;
  description: Message;
}>;

export default function Achievements({ locale }: LocalizedProps) {
  const t = getTranslator(locale);

  return (
    <section id="achievements" tabIndex={-1} aria-labelledby="achievements-heading" className="py-8 compact:py-[1.375rem]">
      <h2 id="achievements-heading" className="mx-0 mt-0 mb-[1.375rem] text-[1.375rem] font-[550] leading-[1.4] tracking-[-0.0375rem] compact:text-[1.25rem]">
        {t("Selected Achievements")}
      </h2>
      <div className="grid grid-cols-3 gap-[0.875rem] compact:grid-cols-1">
        {achievements.map(({ category, highlight, title, project, target, description }) => (
          <article key={target} className="glass flex min-w-0 flex-col rounded-[1rem] px-5 py-4 phone:px-4">
            <p className="m-0 text-[0.6875rem] font-medium text-[color:var(--muted)]">{t(category)}</p>
            <p className="mx-0 mt-1 mb-2 text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.03rem] text-[color:var(--accent)]">
              {t(highlight)}
            </p>
            <h3 className="mx-0 mt-0 mb-1 text-[0.875rem] font-semibold leading-[1.5]">{t(title)}</h3>
            <p className="m-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">{t(description)}</p>
            <div className="mt-auto pt-2">
              <a href={`#${target}`} className="inline-flex min-h-[1.6rem] items-center gap-1 text-[0.6875rem] font-medium text-[color:var(--accent)] underline-offset-4 hover:underline focus-visible:underline">
                {t("View project")}<span className="sr-only">{` — ${t(project)}`}</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
