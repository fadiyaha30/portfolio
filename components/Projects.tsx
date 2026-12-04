import WebsiteLink from "./WebsiteLink";
import { getTranslator, type LocalizedProps, type Message } from "../lib/i18n";

type PersonalProject = {
  title: string;
  subtitle: Message;
  description: Message;
  details: readonly Message[];
  tags: readonly string[];
  liveUrl: string;
  githubUrl: string;
  githubLabel: Message;
  status: "Live" | "In development";
  previewNote?: Message;
};

const personalProjects: readonly PersonalProject[] = [
  {
    title: "Futari · ふたり",
    status: "Live",
    subtitle: "Collaborative Japanese Learning",
    description: "An interactive JLPT N3 study app for two people, with synchronized learning activities across separate devices.",
    details: [
      "Supabase Realtime synchronizes both devices in a private PIN-based room. The teacher leads the rounds, and the learner responds on a separate device. Three games cover vocabulary, kanji, grammar, and listening.",
      "Session state and study content are saved in Supabase. The room can recover after a reload or reconnect, and outdated or duplicate actions are rejected.",
      "Database policies restrict room access. The app sends a learner-specific view that withholds unrevealed answers and teacher examples.",
      "GitHub Actions runs Vitest, application checks, and database tests. Study content is validated before import. Two-phone acceptance testing is still pending.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Vitest"],
    liveUrl: "https://futari-benkyoukai-n3.vercel.app",
    githubUrl: "https://github.com/fadiyaha30/futari",
    githubLabel: "Futari on GitHub",
  },
  {
    title: "JP-Dict",
    status: "Live",
    subtitle: "Japanese Dictionary & Learning App",
    description: "A Japanese learning app combining dictionary search, grammar lessons, quizzes, and personalized study tools.",
    details: [
      "JMdict search can recover the base form of an inflected verb. Kuroshiro adds furigana, and kana-to-romaji conversion supports readings and search alongside kana practice tools.",
      "The source includes registration and sign-in, with favorites, study history, and personal notes stored per account in SQLite.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Mantine", "NextAuth.js", "SQLite"],
    liveUrl: "https://jp-dict-five.vercel.app/",
    githubUrl: "https://github.com/fadiyaha30/jp-dict",
    githubLabel: "JP-Dict on GitHub",
  },
  {
    title: "Travel Log",
    status: "In development",
    subtitle: "Private Travel Diary",
    description: "A private travel diary designed to keep notes, photos, and food memories together, with selective trip sharing.",
    details: [
      "The monorepo pairs a Next.js frontend with a Laravel API and PostgreSQL. Next.js proxies API requests under the same origin so Sanctum can use session cookies.",
      "Registration, email verification, and an account-gated trips page are implemented in the repository. Diary entries, photos, food logs, offline drafts, maps, and sharing are planned.",
      "The documented deployment uses Vercel for the frontend, a Dockerized API on Render, and PostgreSQL on Neon. GitHub Actions runs Pest API tests against PostgreSQL and checks the Docker build.",
    ],
    tags: ["Next.js", "TypeScript", "Laravel", "Sanctum", "PostgreSQL", "Docker", "Pest"],
    liveUrl: "https://travel-log-lake-omega.vercel.app",
    githubUrl: "https://github.com/fadiyaha30/travel-log",
    githubLabel: "Travel Log on GitHub",
    previewNote: "The preview API may take longer on the first request after inactivity.",
  },
];

export default function Projects({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <section id="work" tabIndex={-1} className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex items-center gap-[0.8125rem] mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:var(--muted)]" aria-hidden="true">03</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("Personal projects")}</h2>
      </div>
      <div className="personal-projects grid grid-cols-3 items-stretch gap-[0.875rem] mb-4 menu:grid-cols-1 has-[details[open]]:items-start">
        {personalProjects.map((project) => (
          <article key={project.title} className="glass flex min-w-0 flex-col rounded-[1rem] px-[1.1875rem] py-[1.3125rem] compact:p-5 phone:p-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
              <span className={`text-[0.625rem] rounded-[1.25rem] px-[0.5625rem] py-[0.1875rem] ${project.status === "Live" ? "bg-[#e7f0eb] text-[#486b61]" : "bg-[#e8edf5] text-[#536b83]"}`}>
                {t(project.status)}
              </span>
            </div>
            <h3 className="m-0 text-[1.3125rem] font-medium leading-[1.35] tracking-[-0.03125rem]">{project.title}</h3>
            <p className="mt-1 mb-3 text-[0.75rem] font-semibold text-[color:var(--accent)]">{t(project.subtitle)}</p>
            <p className="m-0 text-[0.8125rem] leading-[1.85] compact:text-[0.75rem] text-[color:var(--muted)]">{t(project.description)}</p>
            <div className="flex flex-wrap gap-[0.3125rem] mt-3">
              {project.tags.map((tag) => <span key={tag} className="text-[0.625rem] bg-[#e1e9f273] rounded-[0.3125rem] text-[#536b83] px-[0.4375rem] py-[0.1875rem]">{tag}</span>)}
            </div>
            <details className="mt-2 [border-top:0.0625rem_solid_var(--line)]">
              <summary className="list-none flex justify-between items-center gap-3 min-h-[2.2rem] text-[0.6875rem] text-[#536b83] cursor-pointer [&::-webkit-details-marker]:hidden">
                {t("Technical details")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span>
              </summary>
              <ul className="mt-1 mb-0 pl-[1.125rem] space-y-1 text-[0.6875rem] leading-[1.8] text-[color:var(--muted)]">
                {project.details.map((detail) => <li key={detail}>{t(detail)}</li>)}
              </ul>
            </details>
            <div className="mt-auto pt-2">
              {project.previewNote && <p className="mt-1 mb-1 text-[0.625rem] leading-[1.7] text-[color:var(--muted)]">{t(project.previewNote)}</p>}
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.6875rem] font-medium text-[color:var(--accent)] [&>a]:inline-flex [&>a]:min-h-[2.2rem] [&>a]:items-center">
                <WebsiteLink href={project.liveUrl}>{t(project.status === "Live" ? "Live app" : "Preview")}</WebsiteLink>
                <WebsiteLink href={project.githubUrl}>{t(project.githubLabel)}</WebsiteLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
