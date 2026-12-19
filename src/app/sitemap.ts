import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { buildAlternates } from "@/lib/metadata";
import { migrationPath, migrationCasePath } from "@/lib/migration";

export const dynamic = "force-static";

const paths = [
  "/",
  "/about/",
  "/contact/",
  "/blog/",
  "/blog/how-we-built-an-offline-first-pos-system/",
  "/privacy/",
  "/terms/",
  "/services/mobile-app-development/",
  "/services/business-app-development/",
  "/services/web-app-development/",
  "/services/saas-development/",
  "/custom-business-tools/",
  "/custom-business-tools/spreadsheet-replacement/",
  migrationPath,
  migrationCasePath,
  "/work/",
  "/work/vendrex-pos/",
  "/work/tally-cart/",
  "/work/receet-pro/",
  "/work/solar-align/",
  "/work/boyomart/",
  "/work/next-up/",
  "/work/gqrly/",
  "/work/solar-merge/",
  "/industries/retail/",
  "/industries/small-business/",
  "/industries/solar-energy/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    routing.locales.map((locale) => {
      const { alternates } = buildAlternates(path, locale);
      return {
        url: alternates.canonical,
        alternates: { languages: alternates.languages },
      };
    }),
  );
}
