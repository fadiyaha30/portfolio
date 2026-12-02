import { getTranslator, type LocalizedProps } from "../lib/i18n";
import WebsiteLink from "./WebsiteLink";

const email = "fayadin.work@gmail.com";
const emailHref = `mailto:${email}`;
const actionClass = "inline-flex min-h-[2.2rem] max-w-full items-center text-[color:var(--accent)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-current focus-visible:decoration-current";

export default function Contact({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  const resumeRequest = `${emailHref}?subject=${encodeURIComponent(t("Résumé request"))}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" tabIndex={-1} className="section py-8 compact:py-[1.375rem]">
      <div className="glass rounded-[1rem] px-[1.6875rem] py-6 compact:p-5 phone:p-4">
        <p className="m-0 mb-1 text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("Get in touch")}</p>
        <h2 id="contact-heading" className="m-0 text-[1.375rem] font-[550] leading-[1.4] tracking-[-0.0375rem] text-balance compact:text-[1.25rem]">
          {t("Let's build something meaningful.")}
        </h2>
        <p className="mt-3 mb-0 max-w-[40rem] text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">
          {t("I'm always interested in connecting with people who share a curiosity for technology and its possibilities. Whether it's an engineering opportunity, collaboration, or simply an interesting conversation, I'd love to hear from you.")}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 text-[0.75rem] phone:grid-cols-1">
          <div className="min-w-0 pt-3 [border-top:0.0625rem_solid_var(--line)]">
            <h3 className="m-0 text-[0.8125rem] font-semibold">{t("Email")}</h3>
            <a className={`${actionClass} [overflow-wrap:anywhere]`} href={emailHref}>{email}</a>
          </div>
          <div className="min-w-0 pt-3 [border-top:0.0625rem_solid_var(--line)]">
            <h3 className="m-0 text-[0.8125rem] font-semibold">{t("Profiles")}</h3>
            <div className="flex flex-wrap items-center gap-x-4 text-[color:var(--accent)] [&>a]:inline-flex [&>a]:min-h-[2.2rem] [&>a]:items-center">
              <WebsiteLink href="https://github.com/fadiyaha30">GitHub</WebsiteLink>
              <WebsiteLink href="https://www.wantedly.com/id/faya">Wantedly</WebsiteLink>
            </div>
          </div>
          <div className="min-w-0 col-span-full pt-3 [border-top:0.0625rem_solid_var(--line)]">
            <h3 className="m-0 text-[0.8125rem] font-semibold">{t("Résumé / CV")}</h3>
            <p className="mt-1 mb-0 text-[color:var(--muted)]">{t("Available in English and Japanese upon request.")}</p>
            <a className={actionClass} href={resumeRequest}>{t("Request my résumé by email")}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
