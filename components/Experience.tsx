import WebsiteLink from "./WebsiteLink";
import Phrases from "./Phrases";
import { getTranslator, type LocalizedProps, type Message } from "../lib/i18n";

type CompanyProject = {
  title: Message;
  id?: string;
  href?: string;
  context: Message;
  role: Message;
  period: Message;
  team?: Message;
  featureLink?: { href: string; label: Message };
  detailsLabel?: Message;
  summary: Message;
  items: Message[];
  tags: string[];
};

const piaryProjects: CompanyProject[] = [
  {
    title: "Aeta — Pregnancy & Healthcare Information",
    id: "experience-aeta",
    href: "https://www.aeta-baby.jp/",
    context: "A service providing pregnancy, childbirth, and medical facility information.",
    role: "Primary Developer",
    period: "Apr 2024 — Present",
    team: "Team of 2",
    summary: "Planned, built, and launched a pregnancy weight calculator that reached #1 in Aeta's monthly page-view ranking.",
    featureLink: { href: "https://www.aeta-baby.jp/weight-calculation", label: "Open the pregnancy weight calculator" },
    items: [
      "Lead frontend and backend development, working with the sales team to clarify requirements and shape new features and fixes.",
      "Developed and improved Strapi-based management for articles and medical supervisor profiles.",
      "Improved article cards, related-article display, and content previews.",
      "Fixed bugs, improved the UI, and handled ongoing maintenance.",
      "Handled deployments with Vercel for the frontend and Heroku for the backend.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Strapi", "GA4", "Vercel", "Heroku"],
  },
  {
    title: "360° Employee Evaluation SaaS",
    id: "experience-360-evaluation",
    context: "A multi-tenant SaaS for self, peer, and manager evaluations, with results that HR can compare over time.",
    role: "Primary Developer",
    period: "Dec 2025 — Present",
    team: "Team of 3",
    summary: "Joined the multi-tenant SaaS project mid-development and became its primary developer. Independently designed and implemented the Operator Admin area.",
    items: [
      "Implemented organization creation and management, and invitations for initial administrators.",
      "Implemented access control based on user roles.",
      "Implemented and tested proxy login using temporary sessions.",
      "Improved existing features and handled maintenance.",
      "Handled deployments with Coolify, following the standard release procedure.",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "Coolify"],
  },
  {
    title: "PIARY FAQ — Help Site",
    id: "experience-piary-faq",
    href: "https://help.piary.jp/",
    context: "A customer help site for finding answers to common questions.",
    role: "Sole Developer",
    period: "Dec 2024 — Present",
    summary: "Independently designed, built, tested, and released the production FAQ site and its content management panel.",
    items: [
      "Integrated the database with Prisma to support FAQ display and content management.",
      "Implemented authentication with NextAuth.js.",
      "Implemented access control based on user roles.",
      "Handled deployments with Coolify, following the standard release procedure.",
      "Improved existing features, fixed bugs, and handled maintenance.",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "NextAuth.js", "Coolify"],
  },
  {
    title: "Web Invitation — Digital Invitation Service",
    href: "https://inv.piary.jp/",
    context: "A service for creating online invitations, managing guest check-in, and handling payments.",
    role: "Development Team Member (frontend focus)",
    period: "Jun 2026 — Present",
    team: "Team of 2",
    summary: "Helped migrate PHP-based screens to React, improved guest check-in, and restored the development and release workflow.",
    items: [
      "Updated the UI and fixed bugs in manual and QR-code guest check-in.",
      "Contributed to development and verification of existing Stripe payment and Laravel Reverb real-time communication features.",
      "Resolved deployment issues and fixed inconsistencies between Git branches.",
      "Handled deployments with Coolify, following the standard release procedure.",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Inertia.js", "Laravel", "Coolify"],
  },
  {
    title: "Rakuraku Enkai — Internal Management System",
    context: "An internal system for managing business operations.",
    role: "Developer responsible for the management system",
    period: "Nov 2026 — Present",
    summary: "Taking ownership of the existing management system.",
    detailsLabel: "Current responsibilities",
    items: [
      "Reviewing the existing codebase and learning the business workflows it supports.",
      "Coordinating requirements with the relevant stakeholders.",
    ],
    tags: ["React", "TypeScript", "PHP", "LocalStack"],
  },
];

const tagClass = "text-[0.625rem] bg-[rgba(225,233,242,.45)] rounded-[0.3125rem] text-[color:#536b83] px-[0.5625rem] py-[0.1875rem]";

export default function Experience({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <section id="experience" tabIndex={-1} className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex flex-wrap items-baseline gap-x-[0.8125rem] gap-y-1 mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:var(--muted)]" aria-hidden="true">01</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("Professional Experience")}</h2>
        <p className="section-aside m-0 ml-auto text-[0.6875rem] text-[color:var(--muted)] compact:ml-0 compact:basis-full">{t("Building, improving, and delivering production software.")}</p>
      </div>
      <div className="experience-list grid gap-[0.875rem]">
        <article className="experience-card glass rounded-[1rem] px-[1.6875rem] py-6 compact:p-5 phone:px-3 phone:py-4">
          <div className="entry-head flex gap-[0.875rem] items-center mb-4 compact:flex-wrap compact:gap-3">
            <div className="
              company-icon bg-white w-[2.4375rem] h-[2.4375rem] flex items-center
              justify-center rounded-[0.6875rem] p-[0.25rem] shrink-0
              " aria-hidden="true">
              <img src="/assets/piary-logo.svg" alt="" width="120" height="27" loading="lazy" decoding="async" className="block h-full w-full object-contain" />
            </div>
            <div className="entry-title compact:flex-1">
              <h3 className="font-semibold text-[1rem] tracking-[-0.015625rem] m-0 compact:text-[0.875rem]">{t("Full Stack Developer")}</h3>
              <p className="text-[0.6875rem] mt-[0.1875rem] mb-0 text-[color:#53677b] mx-0 compact:text-[0.625rem]"><WebsiteLink href="https://www.piary.jp/">{t("PIARY")}</WebsiteLink>{"\u00a0"}<span className="text-[color:var(--muted)]"><Phrases text={t("· System Department · Japan · Full-time")} /></span></p>
            </div>
            <span className="date ml-auto text-[0.6875rem] text-[color:var(--muted)] whitespace-nowrap compact:ml-[3.1875rem] compact:basis-full">{t("Apr 2024 — Present")}</span>
          </div>
          <p className="body-copy text-[0.8125rem] text-[color:var(--muted)] leading-[1.85] m-0 compact:text-[0.75rem]">{t("At PIARY, a wedding e-commerce and web services company, I develop and maintain production applications across frontend and backend in the System Department. I work with stakeholders to clarify requirements and carry changes through design, implementation, testing, deployment, and ongoing maintenance.")}</p>
          <div className="tags flex flex-wrap gap-[0.4375rem] mt-[0.9375rem]">
            {["Next.js", "React", "TypeScript", "PHP", "Laravel"].map((tag) => <span key={tag} className={tagClass}>{tag}</span>)}
          </div>
          <div className="company-projects mt-[1.4375rem] pt-5 [border-top:0.0625rem_solid_var(--line)]">
            <span className="small-label text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("PROJECT CONTRIBUTIONS")}</span>
            {piaryProjects.map((project, index) => (
              <article key={project.title} id={project.id} tabIndex={project.id ? -1 : undefined} className={`nested-project ${index === 0 ? "mt-[0.9375rem]" : "mt-[0.875rem]"} bg-[rgba(239,243,249,.45)] [border:0.0625rem_solid_rgba(107,129,154,.1)] rounded-[0.75rem] p-5 compact:p-4 phone:p-3 phone:-mx-1`}>
                <h4 className="text-[0.9375rem] leading-[1.5] font-semibold mt-0 mb-2 tracking-[-0.0125rem] mx-0 compact:text-[0.875rem]">
                  {project.href ? <WebsiteLink href={project.href}>{t(project.title)}</WebsiteLink> : t(project.title)}
                </h4>
                <p className="project-context text-[0.75rem] text-[color:var(--muted)] leading-[1.8] mt-0 mb-[0.8125rem] mx-0">{t(project.context)}</p>
                <p className="project-role text-[0.6875rem] font-semibold text-[color:#536b83] mt-0 mb-1 mx-0">
                  {t(project.role)}
                  <span className="font-normal text-[color:var(--muted)]">{"\u00a0· "}<Phrases text={[t(project.period), ...(project.team ? [t(project.team)] : [])].join(" · ")} /></span>
                </p>
                <p className="body-copy text-[0.8125rem] font-medium leading-[1.7] mx-0 mt-3 mb-0 compact:text-[0.75rem]">{t(project.summary)}</p>
                {project.featureLink && (
                  <p className="mx-0 mt-2 mb-0 text-[0.6875rem] text-[color:var(--accent)]">
                    <WebsiteLink href={project.featureLink.href}>{t(project.featureLink.label)}</WebsiteLink>
                  </p>
                )}
                <div className="tags flex flex-wrap gap-[0.4375rem] mt-3">
                  {project.tags.map((tag) => <span key={tag} className={tagClass}>{tag}</span>)}
                </div>
                <details className="mt-[0.9375rem] [border-top:0.0625rem_solid_var(--line)]">
                  <summary className="
                    list-none flex justify-between items-center min-h-[2.2rem] pt-2 text-[0.6875rem] text-[color:#536b83]
                    cursor-pointer px-0 [&::-webkit-details-marker]:hidden
                    ">{t(project.detailsLabel ?? "My contributions")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span></summary>
                  <ul className="pl-[1.125rem] mt-3 mb-0 text-[0.75rem] text-[color:var(--muted)] leading-[1.9] mx-0">
                    {project.items.map((item) => <li key={item}>{t(item)}</li>)}
                  </ul>
                </details>
              </article>
            ))}
          </div>
        </article>
        <article className="experience-card glass rounded-[1rem] px-[1.6875rem] py-6 compact:p-5 phone:px-3 phone:py-4">
          <div className="entry-head flex gap-[0.875rem] items-center mb-4 compact:flex-wrap compact:gap-3">
            <div className="
              company-icon secondary-icon bg-[#e8efec] text-[color:#6e8e81] w-[2.4375rem] h-[2.4375rem] flex
              items-center justify-center rounded-[0.6875rem] text-[1rem] font-semibold shrink-0
              " aria-hidden="true">R</div>
            <div className="entry-title compact:flex-1">
              <h3 className="font-semibold text-[1rem] tracking-[-0.015625rem] m-0 compact:text-[0.875rem]">{t("Cloud Developer Intern")}</h3>
              <p className="text-[0.6875rem] mt-[0.1875rem] mb-0 text-[color:#53677b] mx-0 compact:text-[0.625rem]">PT Ruang Cipta Teknologi <span className="text-[color:var(--muted)]">{t("· Indonesia")}</span></p>
            </div>
            <span className="date ml-auto text-[0.6875rem] text-[color:var(--muted)] whitespace-nowrap compact:ml-[3.1875rem] compact:basis-full">{t("May — Jul 2022")}</span>
          </div>
          <p className="body-copy text-[0.8125rem] text-[color:var(--muted)] leading-[1.85] m-0 compact:text-[0.75rem]">{t("I supported technical research, testing, and development using Python and AWS.")}</p>
          <div className="tags flex flex-wrap gap-[0.4375rem] mt-[0.9375rem]"><span className={tagClass}>Python</span><span className={tagClass}>AWS</span></div>
          <details className="mt-[1.125rem] [border-top:0.0625rem_solid_var(--line)]">
            <summary className="
              list-none flex justify-between items-center min-h-[2.2rem] pt-2 text-[0.6875rem] text-[color:#536b83]
              cursor-pointer px-0 [&::-webkit-details-marker]:hidden
              ">{t("More about the internship")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span></summary>
            <p className="body-copy text-[0.75rem] text-[color:var(--muted)] leading-[1.85] mt-3 mb-0 mx-0">{t("I assisted with investigating and testing facial recognition technology as part of research and development support.")}</p>
          </details>
        </article>
      </div>
    </section>
  );
}
