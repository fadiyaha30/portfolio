import WebsiteLink from "./WebsiteLink";
import { getTranslator, type LocalizedProps, type Message } from "../lib/i18n";

type PersonalProject = {
  title: string;
  subtitle: Message;
  description: Message;
  highlight: Message;
  details: readonly Message[];
  tags: readonly string[];
  liveUrl: string;
  githubUrl: string;
  githubLabel: Message;
  featured?: boolean;
  previewNote?: Message;
};

const personalProjects: readonly PersonalProject[] = [
  {
    title: "Futari · ふたり",
    featured: true,
    subtitle: "Collaborative Japanese Language Learning",
    description: "A collaborative JLPT N3 study app built to make studying together more interactive. A Japanese speaker leads the session while a learner practices on a separate device through three games covering vocabulary, kanji, grammar, and listening.",
    highlight: "Supabase Realtime keeps both devices in sync in a private PIN-based room. The teacher leads each round, and the learner receives only the prompts and choices needed at that stage.",
    details: [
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
    title: "Travel Log",
    subtitle: "Private Travel Diary",
    description: "I’m building a private travel diary to keep daily notes, photos, and food memories together, with the option to share selected trips. It’s also a way to deepen my backend experience with a separate Laravel API.",
    highlight: "The monorepo pairs a Next.js frontend with a Laravel API and PostgreSQL. Next.js proxies API requests under the same origin so Sanctum can use session cookies.",
    details: [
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
    <section id="work" className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex items-center gap-[0.8125rem] mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:#8995a3]">05</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("Projects")}</h2>
      </div>
      <h3 className="project-group-heading font-[550] text-[0.9375rem] tracking-[-0.015625rem] mt-0 mb-4 text-[color:#65778b] mx-0">{t("Personal projects")}</h3>
      <div className="personal-projects grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start gap-[0.875rem] mb-4 compact:grid-cols-1">
        {personalProjects.map((project) => (
          <article key={project.title} className={`glass rounded-[1rem] min-w-0 px-[1.1875rem] py-[1.3125rem] compact:p-5 phone:p-4 ${project.featured ? "bg-white/80" : ""}`}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
              {project.featured && <span className="text-[0.625rem] font-semibold text-[color:var(--accent)]">{t("Featured project")}</span>}
              <span className={`text-[0.625rem] rounded-[1.25rem] px-[0.5625rem] py-[0.1875rem] ${project.featured ? "bg-[#e7f0eb] text-[#53756b]" : "bg-[#e8edf5] text-[#536b83]"}`}>
                {t(project.featured ? "Live" : "In development")}
              </span>
            </div>
            <h4 className={`font-medium leading-[1.35] tracking-[-0.03125rem] m-0 ${project.featured ? "text-[1.625rem]" : "text-[1.3125rem]"}`}>{project.title}</h4>
            <p className="mt-1 mb-3 text-[0.75rem] font-semibold text-[color:var(--accent)]">{t(project.subtitle)}</p>
            <p className="m-0 text-[0.75rem] leading-[1.85] text-[color:var(--muted)]">{t(project.description)}</p>
            <p className="mt-3 mb-0 text-[0.75rem] font-medium leading-[1.75]">{t(project.highlight)}</p>
            <div className="flex flex-wrap gap-[0.3125rem] mt-3">
              {project.tags.map((tag) => <span key={tag} className="text-[0.625rem] bg-[#e1e9f273] rounded-[0.3125rem] text-[#536b83] px-[0.4375rem] py-[0.1875rem]">{tag}</span>)}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[0.6875rem] font-medium text-[color:var(--accent)] [&>a]:inline-flex [&>a]:min-h-[2.2rem] [&>a]:items-center">
              <WebsiteLink href={project.liveUrl}>{t(project.featured ? "Live Application" : "Live Preview")}</WebsiteLink>
              <WebsiteLink href={project.githubUrl}>{t(project.githubLabel)}</WebsiteLink>
            </div>
            {project.previewNote && <p className="mt-0 mb-3 text-[0.625rem] leading-[1.7] text-[color:var(--muted)]">{t(project.previewNote)}</p>}
            <details className="mt-2 [border-top:0.0625rem_solid_var(--line)]">
              <summary className="list-none flex justify-between items-center gap-3 min-h-[2.2rem] text-[0.6875rem] text-[#536b83] cursor-pointer [&::-webkit-details-marker]:hidden">
                {t("Technical details")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span>
              </summary>
              <ul className="mt-1 mb-0 pl-[1.125rem] space-y-1 text-[0.6875rem] leading-[1.8] text-[color:var(--muted)]">
                {project.details.map((detail) => <li key={detail}>{t(detail)}</li>)}
              </ul>
            </details>
          </article>
        ))}
      </div>
      <h3 className="project-group-heading academic-heading font-[550] text-[0.9375rem] tracking-[-0.015625rem] mt-[1.875rem] mb-4 text-[color:#65778b] mx-0">{t("Academic projects")}</h3>
      <article className="experience-card glass thesis-card rounded-[1rem] [scroll-margin-top:7.5rem] max-w-none px-[1.6875rem] py-6 compact:p-5 phone:p-4" id="thesis">
        <span className="small-label text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("UNDERGRADUATE THESIS")}</span>
        <h4 className="font-medium text-[1.4375rem] tracking-[-0.03125rem] mt-2 mb-1 leading-[1.35] text-balance compact:text-[1.25rem]">
          {t("Computer Vision-Based Vehicle Detection and Automatic Barrier System")}
        </h4>
        <p className="m-0 mb-3 text-[0.6875rem] leading-[1.7] text-[color:var(--muted)]">
          {t("Official thesis title")}{" "}
          <cite lang="id" className="not-italic">Simulasi Deteksi Mobil menggunakan Algoritma YOLO</cite>
        </p>
        <p className="m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">
          {t("A proof of concept that used computer vision to control an automatic barrier. I used toy cars in a controlled undergraduate study to explore whether a barrier could respond to what it detects in front of it.")}
        </p>

        <figure className="m-0 mt-4 rounded-[0.75rem] bg-[#edf1f7] p-3">
          <figcaption className="mb-2 text-[0.6875rem] font-semibold text-[color:var(--accent)]">{t("Conceptual system flow")}</figcaption>
          <ol role="list" className="m-0 p-0 list-none flex items-stretch gap-2 phone:flex-col phone:gap-1">
            {([
              "ESP32-CAM image capture",
              "YOLOv5 object detection",
              "Arduino control",
              "Servo-operated barrier",
            ] as const).map((step, index) => (
              <li key={step} className="flex flex-1 min-w-0 items-center gap-2 phone:flex-col phone:gap-1">
                {index > 0 && <span aria-hidden="true" className="text-[color:var(--accent)] phone:rotate-90">→</span>}
                <span className="flex flex-1 w-full self-stretch items-center justify-center rounded-[0.4375rem] bg-white px-2 py-2 text-center text-[0.6875rem] font-medium leading-[1.5]">
                  {t(step)}
                </span>
              </li>
            ))}
          </ol>
        </figure>

        <div className="mt-4">
          <h5 className="m-0 mb-1 text-[0.8125rem] font-semibold">{t("Reported accuracy")}</h5>
          <dl className="m-0 max-w-[28rem] grid gap-2">
            {[
              { model: "YOLOv5s", accuracy: 76.5 },
              { model: "YOLOv5l", accuracy: 78.1 },
            ].map(({ model, accuracy }) => (
              <div key={model} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-3 text-[0.75rem]">
                <dt>{model}</dt>
                <dd className="m-0 grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3">
                  <span aria-hidden="true" className="block h-2 rounded-full bg-[#e7edf4]">
                    <span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: `${accuracy}%` }} />
                  </span>
                  <span className="text-right font-semibold tabular-nums">{accuracy}%</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 mb-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
            {t("In a comparison using a dataset of 60 toy cars, YOLOv5l scored 1.6 percentage points higher and was selected for the prototype.")}
          </p>
        </div>

        <details className="mt-4 [border-top:0.0625rem_solid_var(--line)]">
          <summary className="list-none flex justify-between items-center gap-3 min-h-[2.2rem] text-[0.6875rem] text-[#536b83] cursor-pointer [&::-webkit-details-marker]:hidden">
            {t("Explore the approach")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span>
          </summary>
          <p className="m-0 text-[0.75rem] leading-[1.85] text-[color:var(--muted)]">
            {t("A ticket-operated barrier can open when a button is pressed without recognizing what is in front of it. I connected detection to a physical response: the ESP32-CAM captured images in real time, YOLOv5 detected toy cars, and the result triggered a signal to the Arduino to open or close the barrier with a servo.")}
          </p>
          <div className="tags flex flex-wrap gap-[0.4375rem] mt-3">
            {["Python", "YOLOv5", "Arduino C/C++", "ESP32-CAM"].map((technology) => (
              <span key={technology} className="text-[0.625rem] bg-[#e1e9f273] rounded-[0.3125rem] text-[#536b83] px-2 py-1">{technology}</span>
            ))}
          </div>
        </details>
        <p className="mt-3 mb-0 text-[0.6875rem] text-[color:var(--accent)]">
          <WebsiteLink href="https://etd.repository.ugm.ac.id/penelitian/detail/233753">{t("Read the thesis abstract at UGM")}</WebsiteLink>
        </p>
      </article>
    </section>
  );
}
