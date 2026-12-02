import AcademicResearch from "./AcademicResearch";
import { getTranslator, type LocalizedProps } from "../lib/i18n";

export default function Education({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <section id="education" tabIndex={-1} className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex items-center gap-[0.8125rem] mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:var(--muted)]" aria-hidden="true">05</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("Education")}</h2>
      </div>
      <article className="
        education-card glass flex items-center gap-[1.1875rem] rounded-[1rem] px-[1.6875rem] py-6
        compact:grid compact:grid-cols-[auto_minmax(0,1fr)] compact:items-start compact:gap-3 compact:p-5 phone:p-4
        ">
        <div className="education-mark flex h-[2.4375rem] w-[2.4375rem] shrink-0 items-center justify-center self-start rounded-[0.6875rem] bg-[#17365d] p-[0.35rem]" aria-hidden="true">
          <img src="/assets/ugm-logo.webp" alt="" width="68" height="70" loading="lazy" decoding="async" className="block h-full w-full object-contain" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-[1rem] tracking-[-0.015625rem] m-0 compact:text-[0.875rem]">{t("Universitas Gadjah Mada")}</h3>
          <p className="degree text-[0.8125rem] text-[color:#536b83] mx-0 my-1">{t("Bachelor of Science — Electronics and Instrumentation")}</p>
          <p className="education-location text-[0.6875rem] text-[color:var(--muted)] m-0">{t("Yogyakarta, Indonesia")}</p>
          <p className="mt-2 mb-0 text-[0.75rem] leading-[1.8] text-[color:var(--muted)]">
            {t("Studying electronics, instrumentation, and programming taught me to connect software with physical systems. That background still shapes how I approach software engineering.")}
          </p>
          <a className="thesis-link inline-flex min-h-[1.4rem] items-center text-[0.6875rem] text-[color:#536b83] mt-[0.8125rem] hover:underline" href="#thesis">{t("Explore my undergraduate thesis ↓")}</a>
        </div>
        <span className="date ml-auto self-start text-[0.6875rem] text-[color:var(--muted)] whitespace-nowrap compact:col-start-2 compact:ml-0 compact:whitespace-normal">{t("July 2019 – February 2024")}</span>
      </article>
      <AcademicResearch locale={locale} />
    </section>
  );
}
