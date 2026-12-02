import type { Metadata } from "next";
import { localePath, type Locale } from ".";

export const portfolioOrigin = "https://faya-portfolio.vercel.app";

export function getMetadata(locale: Locale): Metadata {
  const title = locale === "ja"
    ? "Fadiyah Adiningsih (Faya) — ソフトウェアエンジニア"
    : "Fadiyah Adiningsih (Faya) — Software Engineer";
  const description = locale === "ja"
    ? "インドネシア出身で日本を拠点とするソフトウェアエンジニア、Fadiyah Adiningsihのポートフォリオ。職務経歴、制作実績、使用技術をご紹介します。"
    : "Fadiyah Adiningsih — Indonesian Software Engineer based in Japan. Explore my professional experience, projects, and technical skills.";
  const canonical = localePath(locale);
  const image = {
    url: "/assets/social-card.jpg",
    width: 1200,
    height: 630,
    alt: locale === "ja" ? "Fadiyah Adiningsih（Faya）のポートフォリオ" : "Fadiyah Adiningsih (Faya) portfolio",
  };

  return {
    metadataBase: new URL(portfolioOrigin),
    title,
    description,
    alternates: {
      canonical,
      languages: { en: "/", ja: "/ja", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: "Faya Portfolio",
      locale: locale === "ja" ? "ja_JP" : "en_US",
      alternateLocale: locale === "ja" ? ["en_US"] : ["ja_JP"],
      url: canonical,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
