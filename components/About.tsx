import { getTranslator, type LocalizedProps } from "../lib/i18n";

export default function About({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <section id="about" tabIndex={-1} className="section py-8 px-0 compact:py-[1.375rem]">
      <div className="section-heading flex items-center gap-[0.8125rem] mb-[1.375rem]">
        <span className="number text-[0.625rem] text-[color:var(--muted)]" aria-hidden="true">04</span>
        <h2 className="font-[550] text-[1.375rem] tracking-[-0.0375rem] m-0 compact:text-[1.25rem]">{t("About me")}</h2>
      </div>
      <div className="about-grid grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-[3.125rem] items-start compact:grid-cols-1 compact:gap-[1.375rem]">
        <div>
          <p className="lead text-[1.4375rem] leading-[1.4] tracking-[-0.03125rem] mt-0 mb-[0.9375rem] mx-0 text-balance compact:text-[1.3125rem]">{t("Curiosity brought me here. It keeps me moving forward.")}</p>
          <div className="about-story grid gap-[0.9375rem]">
            <p className="body-copy m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">{t("I grew up watching Doraemon, fascinated by its futuristic gadgets and the possibilities of technology. That fascination sparked my interest in both technology and Japan, eventually leading me to study Electronics and Instrumentation at Universitas Gadjah Mada in Indonesia. There, I discovered how rewarding it was to turn ideas into reality through code, combining computer vision and hardware to build an automatic barrier prototype for my undergraduate thesis.")}</p>
            <p className="body-copy m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">{t("That same desire to create is at the heart of my work today as a software engineer in Japan. Developing and maintaining production applications across the frontend and backend has taught me that engineering is about more than making things work. It's about understanding people's needs, collaborating with others, and turning ideas into solutions that make a meaningful difference.")}</p>
            <p className="body-copy m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">
              {t("AI has made me rethink how far we can take those ideas.")}{locale === "en" ? " " : ""}
              <strong className="font-semibold text-[color:var(--text)]">{t("What excites me most about AI is not simply how much faster we can work, but how much more we can create.")}</strong>{locale === "en" ? " " : ""}
              {t("By incorporating AI into my engineering workflow, I can explore unfamiliar technologies, experiment with ambitious ideas, and tackle problems that once seemed beyond my individual capabilities. To me, AI is a powerful way to extend human creativity and curiosity, supported by sound engineering judgment.")}
            </p>
            <p className="body-copy m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">{t("That's why I see web development as my current foundation, not the boundary of what I can build. Whether it's creating AI-powered products, exploring emerging technologies, or reconnecting with the intersection of software and hardware, I want to keep challenging myself and discovering what is possible.")}</p>
            <p className="body-copy m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]"><strong className="font-semibold text-[color:var(--text)]">{t("The possibilities that fascinated me as a child feel closer than ever, and I'm excited to see what I can build next.")}</strong></p>
          </div>
        </div>
        <aside className="about-journey grid gap-[0.875rem] min-w-0" aria-label={t("My professional journey")}>
          <div className="journey glass rounded-[1rem] mt-1 px-[1.6875rem] py-6 compact:max-w-none compact:p-5 phone:p-4">
            <span className="small-label text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("MY JOURNEY")}</span>
            <div className="journey-path flex items-center justify-between gap-[0.9375rem] mt-5">
              <div>
                <span className="country inline-flex w-8 h-8 rounded-[0.625rem] items-center justify-center bg-[#edf1f7] text-[color:#536b83] text-[0.625rem] font-semibold">ID</span>
                <h3 className="font-semibold text-[0.9375rem] tracking-[-0.015625rem] mt-[0.625rem] mb-0 mx-0">{t("Indonesia")}</h3>
                <p className="text-[0.6875rem] mt-[0.0625rem] mb-0 text-[color:var(--muted)] mx-0">{t("Where I’m from")}</p>
              </div>
              <span className="journey-arrow text-[color:#9daebe]" aria-hidden="true">→</span>
              <div>
                <span className="country inline-flex w-8 h-8 rounded-[0.625rem] items-center justify-center bg-[#edf1f7] text-[color:#536b83] text-[0.625rem] font-semibold">JP</span>
                <h3 className="font-semibold text-[0.9375rem] tracking-[-0.015625rem] mt-[0.625rem] mb-0 mx-0">{t("Japan")}</h3>
                <p className="text-[0.6875rem] mt-[0.0625rem] mb-0 text-[color:var(--muted)] mx-0">{t("Where I work")}</p>
              </div>
            </div>
          </div>
          <div className="journey-timeline glass rounded-[1rem] px-[1.6875rem] py-6 compact:p-5 phone:p-4">
            <span className="small-label text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("PROFESSIONAL MILESTONES")}</span>
            <ol className="list-none mt-6 mb-0 p-0 mx-0">
              <li className="
                relative pt-0 pr-0 pb-[1.5625rem] pl-[1.5625rem] ml-1 [border-left:0.0625rem_solid_#cbd6e2] last:pb-0
                last:[border-left-color:transparent] before:content-[''] before:absolute before:left-[-0.3125rem]
                before:top-1 before:w-[0.5625rem] before:h-[0.5625rem] before:bg-[#829bb3]
                before:[border:0.125rem_solid_#f8fafd] before:rounded-full before:shadow-[0_0_0_0.0625rem_#cbd6e2]
                last:before:bg-[#668a7b]
                ">
                <span className="milestone-time block text-[0.625rem] text-[color:#536b83] leading-[1.5] mb-[0.3125rem]">{t("May — Jul 2022 · Internship")}</span>
                <h3 className="font-[550] text-[0.8125rem] tracking-[-0.015625rem] mt-0 mb-[0.3125rem] mx-0">{t("Cloud Developer Intern")}</h3>
                <p className="text-[0.6875rem] leading-[1.8] text-[color:var(--muted)] m-0">{t("Supported research, testing, and development with Python and AWS at PT Ruang Cipta Teknologi.")}</p>
              </li>
              <li className="
                relative pt-0 pr-0 pb-[1.5625rem] pl-[1.5625rem] ml-1 [border-left:0.0625rem_solid_#cbd6e2] last:pb-0
                last:[border-left-color:transparent] before:content-[''] before:absolute before:left-[-0.3125rem]
                before:top-1 before:w-[0.5625rem] before:h-[0.5625rem] before:bg-[#829bb3]
                before:[border:0.125rem_solid_#f8fafd] before:rounded-full before:shadow-[0_0_0_0.0625rem_#cbd6e2]
                last:before:bg-[#668a7b]
                ">
                <span className="milestone-time block text-[0.625rem] text-[color:#536b83] leading-[1.5] mb-[0.3125rem]">{t("February 2024 · Graduation")}</span>
                <h3 className="font-[550] text-[0.8125rem] tracking-[-0.015625rem] mt-0 mb-[0.3125rem] mx-0">{t("Electronics and Instrumentation")}</h3>
                <p className="text-[0.6875rem] leading-[1.8] text-[color:var(--muted)] m-0">{t("Graduated from Universitas Gadjah Mada in Indonesia with a Bachelor of Science degree in Electronics and Instrumentation.")}</p>
              </li>
              <li className="
                relative pt-0 pr-0 pb-[1.5625rem] pl-[1.5625rem] ml-1 [border-left:0.0625rem_solid_#cbd6e2] last:pb-0
                last:[border-left-color:transparent] before:content-[''] before:absolute before:left-[-0.3125rem]
                before:top-1 before:w-[0.5625rem] before:h-[0.5625rem] before:bg-[#829bb3]
                before:[border:0.125rem_solid_#f8fafd] before:rounded-full before:shadow-[0_0_0_0.0625rem_#cbd6e2]
                last:before:bg-[#668a7b]
                ">
                <span className="milestone-time block text-[0.625rem] text-[color:#536b83] leading-[1.5] mb-[0.3125rem]">{t("April 2024 · Japan")}</span>
                <h3 className="font-[550] text-[0.8125rem] tracking-[-0.015625rem] mt-0 mb-[0.3125rem] mx-0">{t("Full Stack Developer at PIARY")}</h3>
                <p className="text-[0.6875rem] leading-[1.8] text-[color:var(--muted)] m-0">{t("Started developing and maintaining web applications across frontend and backend at PIARY in Japan.")}</p>
              </li>
              <li className="
                relative pt-0 pr-0 pb-[1.5625rem] pl-[1.5625rem] ml-1 [border-left:0.0625rem_solid_#cbd6e2] last:pb-0
                last:[border-left-color:transparent] before:content-[''] before:absolute before:left-[-0.3125rem]
                before:top-1 before:w-[0.5625rem] before:h-[0.5625rem] before:bg-[#829bb3]
                before:[border:0.125rem_solid_#f8fafd] before:rounded-full before:shadow-[0_0_0_0.0625rem_#cbd6e2]
                last:before:bg-[#668a7b]
                ">
                <span className="milestone-time block text-[0.625rem] text-[color:#536b83] leading-[1.5] mb-[0.3125rem]">{t("Today")}</span>
                <h3 className="font-[550] text-[0.8125rem] tracking-[-0.015625rem] mt-0 mb-[0.3125rem] mx-0">{t("Building beyond boundaries")}</h3>
                <p className="text-[0.6875rem] leading-[1.8] text-[color:var(--muted)] m-0">{t("Developing production software while leveraging AI to explore new technologies and expand my engineering capabilities.")}</p>
              </li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
