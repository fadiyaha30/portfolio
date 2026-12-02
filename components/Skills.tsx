"use client";

import { useState } from "react";
import { formatSkillCount, getTranslator, type LocalizedProps, type Message } from "../lib/i18n";
import Phrases from "./Phrases";

const coreTechnologies = ["TypeScript", "JavaScript", "React", "Next.js"];

const skills = [
  {
    category: "Languages",
    technologies: "PHP · Python · SQL · HTML · CSS",
  },
  {
    category: "Frontend",
    technologies: "Tailwind CSS · Inertia.js",
  },
  {
    category: "Backend & data",
    technologies: "Laravel · Next.js API Routes · NextAuth.js · GraphQL · Supabase (Realtime) · Prisma · Strapi · MySQL · PostgreSQL · SQLite · Laravel Sanctum · Laravel Reverb",
  },
  {
    category: "Infrastructure & delivery",
    technologies: "AWS (EC2, S3) · Vercel · Coolify · Cloudinary · Heroku · Docker · GitHub Actions · Render · Neon · LocalStack",
  },
  {
    category: "Testing & tools",
    technologies: "Git · Playwright · Vitest · Pest",
    note: "I use Vitest in Futari and Pest in Travel Log.",
  },
  {
    category: "Analytics & integrations",
    technologies: "GA4 · Looker Studio · SEO · Stripe",
  },
  {
    category: "Academic engineering",
    technologies: "YOLOv5 · Arduino C/C++ · ESP32-CAM",
    note: "Used in my undergraduate vehicle detection and automatic barrier prototype.",
  },
] as const satisfies ReadonlyArray<{ category: Message; technologies: string; note?: Message }>;

type SkillFilter = "All" | (typeof skills)[number]["category"];
const filters: readonly SkillFilter[] = ["All", ...skills.map(({ category }) => category)];

const workflow = [
  { title: "Explore", description: "Research ideas, learn unfamiliar technologies, and understand the codebase." },
  { title: "Design", description: "Clarify requirements, compare technical trade-offs, and plan the architecture and implementation." },
  { title: "Build", description: "Implement, experiment, debug, and refactor with AI assistance." },
  { title: "Challenge", description: "Consider alternatives, question assumptions, and review the implementation critically." },
  { title: "Validate", description: "Test functionality and edge cases, and review correctness and security." },
  { title: "Iterate", description: "Refine the solution, deliver improvements, and apply what I learned." },
] as const satisfies ReadonlyArray<{ title: Message; description: Message }>;

export default function Skills({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  const [selected, setSelected] = useState<SkillFilter | null>(null);
  const activeFilter = selected ?? "All";
  const visibleSkills = activeFilter === "All" ? skills : skills.filter(({ category }) => activeFilter === category);

  return (
    <section id="skills" tabIndex={-1} className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex items-center gap-[0.8125rem] mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:var(--muted)]" aria-hidden="true">03</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("Tools & technologies")}</h2>
      </div>
      <div className="glass rounded-[1rem] mb-5 px-6 py-5 compact:p-5 phone:p-4">
        <h3 className="m-0 text-[1.125rem] font-semibold leading-[1.4]">{t("My current engineering foundation.")}</h3>
        <p className="mt-2 mb-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
          {t("Professional experience building full-stack applications, from user interfaces and business logic to authentication, data management, and production delivery.")}
        </p>
        <ul role="list" className="m-0 mt-3 p-0 list-none flex flex-wrap gap-2">
          {coreTechnologies.map((technology) => (
            <li key={technology} className="rounded-[0.375rem] bg-[#e7edf4] px-2 py-1 text-[0.6875rem] font-semibold text-[#465e77]">{technology}</li>
          ))}
        </ul>
      </div>

      <h3 className="m-0 mb-1 text-[0.9375rem] font-semibold">{t("Broader engineering experience")}</h3>
      <p className="m-0 mb-3 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
        {t("Additional technologies I’ve used in production, personal projects, and academic work.")}
      </p>
      <div className="filters flex flex-wrap gap-[0.375rem] mb-[1.125rem]" role="group" aria-label={t("Filter skills")}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className="min-h-[2.2rem] max-w-full [border:0.0625rem_solid_var(--line)] bg-transparent rounded-[0.5rem] text-[0.6875rem] text-[color:var(--muted)] cursor-pointer px-3 py-[0.4375rem] aria-pressed:bg-[#e7edf4] aria-pressed:text-[#465e77] aria-pressed:border-[#dce4ed] hover:bg-[#edf1f7]"
            aria-controls="skills-grid"
            aria-pressed={activeFilter === filter}
            onClick={() => setSelected(filter)}
          >
            {t(filter)}
          </button>
        ))}
      </div>
      <div id="skills-grid" className="skills-grid grid grid-cols-2 gap-[0.875rem] items-start compact:grid-cols-1">
        {visibleSkills.map((skill) => (
          <div key={skill.category} className="skill-card glass min-w-0 rounded-[1rem] [transition:transform_.2s,box-shadow_.2s] px-6 py-[1.375rem] compact:p-5 phone:p-4 hover:[transform:translateY(-0.1875rem)] hover:shadow-[0_0.5rem_1.5625rem_#2a3e5510]">
            <h4 className="font-semibold text-[0.9375rem] tracking-[-0.015625rem] m-0 mb-2">{t(skill.category)}</h4>
            <p className="text-[0.75rem] leading-[1.9] text-[color:var(--muted)] m-0"><Phrases text={skill.technologies} /></p>
            {"note" in skill && <p className="mt-2 mb-0 text-[0.6875rem] leading-[1.7] text-[color:var(--muted)]">{t(skill.note)}</p>}
          </div>
        ))}
      </div>
      <p id="filter-status" className="sr-only" role="status" aria-atomic="true">
        {selected === null ? "" : formatSkillCount(locale, visibleSkills.length)}
      </p>

      <section aria-labelledby="ai-engineering-heading" className="glass mt-6 rounded-[1rem] px-6 py-5 compact:p-5 phone:p-4">
        <p className="m-0 mb-1 text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("AI-Assisted Engineering")}</p>
        <h3 id="ai-engineering-heading" className="m-0 text-[1.125rem] font-semibold leading-[1.4] text-balance">{t("From ideas to possibilities.")}</h3>
        <p className="mt-2 mb-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
          {t("I use AI as a collaborative engineering partner throughout the development lifecycle, from exploring ideas and unfamiliar technologies to designing, implementing, and validating solutions.")}
        </p>
        <ul role="list" className="list-none m-0 mt-4 p-0 grid grid-cols-3 gap-px rounded-[0.75rem] overflow-hidden bg-[var(--line)] compact:grid-cols-2 phone:grid-cols-1">
          {workflow.map(({ title, description }) => (
            <li key={title} className="min-w-0 bg-[#f7f8fb] px-3 py-2">
              <h4 className="m-0 text-[0.75rem] font-semibold text-[color:var(--accent)]">{t(title)}</h4>
              <p className="mt-1 mb-0 text-[0.6875rem] leading-[1.7] text-[color:var(--muted)]">{t(description)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 mb-0 text-[0.6875rem] text-[color:var(--muted)]">{t("I move between these activities as questions or new evidence come up.")}</p>
        <h4 className="mt-4 mb-1 text-[0.8125rem] font-semibold">{t("Tool selection and cross-review")}</h4>
        <p className="m-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
          {t("I use tools such as Claude Code and Codex for implementation, codebase exploration, and cross-review, alongside ChatGPT, Claude, and Cursor for research, planning, experimentation, and development. Depending on the task, I may use one agent to implement a solution and another to challenge or review it. That second perspective helps me spot weaknesses and refine the implementation.")}
        </p>
        <p className="mt-4 mb-0 pt-3 [border-top:0.0625rem_solid_var(--line)] text-[0.75rem] leading-[1.8] font-semibold">
          {t("AI helps me explore beyond my existing expertise, while I remain responsible for technical decisions, code quality, and the final outcome.")}
        </p>
      </section>
    </section>
  );
}
