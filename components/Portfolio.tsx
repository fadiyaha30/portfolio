import Header from "./Header";
import Hero from "./Hero";
import Achievements from "./Achievements";
import About from "./About";
import Experience from "./Experience";
import Education from "./Education";
import Certifications from "./Certifications";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import Footer from "./Footer";
import { getTranslator, type LocalizedProps } from "../lib/i18n";

export default function Portfolio({ locale }: LocalizedProps) {
  const t = getTranslator(locale);
  return (
    <>
      <a className="skip fixed -top-20 left-5 z-[10] rounded-lg bg-white p-3 focus:top-[0.625rem]" href="#main">{t("Skip to content")}</a>
      <Header locale={locale} />
      <main className="max-w-225 m-auto inset:mx-[8%] phone:mx-4" id="main" tabIndex={-1}>
        <Hero locale={locale} />
        <Achievements locale={locale} />
        <About locale={locale} />
        <Experience locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Education locale={locale} />
        <Certifications locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
