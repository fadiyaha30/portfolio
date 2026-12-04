import { getTranslator, type LocalizedProps } from "../lib/i18n";
import WebsiteLink from "./WebsiteLink";

export default function AcademicResearch({ locale }: LocalizedProps) {
  const t = getTranslator(locale);

  return (
    <>
      <h3 className="project-group-heading academic-heading font-[550] text-[0.9375rem] tracking-[-0.015625rem] mt-[1.875rem] mb-4 text-[color:#536b83] mx-0">{t("Academic projects")}</h3>
      <article className="experience-card glass thesis-card rounded-[1rem] max-w-none px-[1.6875rem] py-6 compact:p-5 phone:p-4" id="thesis" tabIndex={-1}>
        <span className="small-label text-[0.625rem] font-semibold tracking-[0.10625rem] text-[color:var(--accent)]">{t("UNDERGRADUATE THESIS")}</span>
        <h4 className="font-medium text-[1.4375rem] tracking-[-0.03125rem] mt-2 mb-1 leading-[1.35] text-balance compact:text-[1.25rem]">
          {t("Computer Vision-Based Vehicle Detection and Automatic Barrier System")}
        </h4>
        <p className="m-0 text-[0.8125rem] leading-[1.85] text-[color:var(--muted)] compact:text-[0.75rem]">
          {t("Developed a prototype that integrates computer vision and hardware to detect vehicles and automatically control a barrier, using toy cars in a controlled research environment.")}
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

        <div className="tags flex flex-wrap gap-[0.4375rem] mt-3">
          {["Python", "YOLOv5", "Arduino C/C++", "ESP32-CAM"].map((technology) => (
            <span key={technology} className="text-[0.625rem] bg-[#e1e9f273] rounded-[0.3125rem] text-[#536b83] px-2 py-1">{technology}</span>
          ))}
        </div>

        <details className="mt-4 [border-top:0.0625rem_solid_var(--line)]">
          <summary className="list-none flex justify-between items-center gap-3 min-h-[2.2rem] text-[0.6875rem] text-[#536b83] cursor-pointer [&::-webkit-details-marker]:hidden">
            {t("Research methodology")}{" "}<span className="text-[1.0625rem] [transition:transform_.2s] [details[open]_&]:[transform:rotate(45deg)]" aria-hidden="true">+</span>
          </summary>
          <p className="m-0 text-[0.75rem] leading-[1.85] text-[color:var(--muted)]">
            {t("Compared YOLOv5s and YOLOv5l using a dataset of 60 toy cars. YOLOv5l achieved a higher reported accuracy of 78.1% compared with 76.5% and was selected for the prototype.")}
          </p>
        </details>
        <p className="mt-3 mb-0 text-[0.6875rem] text-[color:var(--accent)]">
          <WebsiteLink href="https://etd.repository.ugm.ac.id/penelitian/detail/233753">{t("Read the thesis abstract at UGM")}</WebsiteLink>
        </p>
      </article>
    </>
  );
}
