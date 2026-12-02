import type { Metadata } from "next";
import { localePath, type Locale } from ".";

export function getMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL("https://faya-portfolio.vercel.app"),
    title: locale === "ja" ? "Faya — ソフトウェアエンジニア" : "Faya — Software Engineer",
    description: locale === "ja"
      ? "インドネシア出身で日本を拠点とするソフトウェアエンジニア、Fadiyah Adiningsihのポートフォリオ。職務経歴、制作実績、使用技術をご紹介します。"
      : "Fadiyah Adiningsih — Indonesian Software Engineer based in Japan. Explore my professional experience, projects, and technical skills.",
    alternates: {
      canonical: localePath(locale),
      languages: { en: "/", ja: "/ja", "x-default": "/" },
    },
  };
}
