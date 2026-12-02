import { getTranslator, type LocalizedProps } from "../lib/i18n";

export default function Footer({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <footer className="
      max-w-225 mt-6 flex items-center gap-[1.5625rem] justify-between
      [border-top:0.0625rem_solid_var(--line)] px-0 py-8 mx-auto inset:mx-[8%] compact:gap-3 compact:flex-wrap phone:mx-4
      "><a className="brand text-[1.1875rem] font-[650] tracking-[-0.0625rem]" href="#home">Faya<span className="text-[color:#7a97b1]">.</span></a><span className="text-[0.625rem] text-[color:var(--muted)] compact:text-[0.5625rem] phone:order-3 phone:basis-full phone:text-center">© {new Date().getFullYear()} Fadiyah Adiningsih</span><a className="inline-flex min-h-[1.4rem] items-center text-[0.625rem] text-[color:var(--muted)] hover:underline" href="#home">{t("Back to top ↑")}</a></footer>
  );
}
