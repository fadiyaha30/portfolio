import type { MetadataRoute } from "next";
import { portfolioOrigin } from "../lib/i18n/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const en = `${portfolioOrigin}/`;
  const ja = `${portfolioOrigin}/ja`;

  return [en, ja].map((url) => ({
    url,
    alternates: { languages: { en, ja, "x-default": en } },
  }));
}
