import { LOCALE } from "./locale";

/** Canonical site URL — set VITE_SITE_URL in production. */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL as string | undefined
)?.replace(/\/$/, "") || "https://somaliska.medborgarskaptr.se";

export const SITE_NAME = LOCALE.siteName;

export const DEFAULT_DESCRIPTION = LOCALE.defaultDescription;

export function canonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "" : normalized}`;
}

export function seoLinks(path = "/") {
  return [{ rel: "canonical" as const, href: canonicalUrl(path) }];
}

export const OG_IMAGE_URL = canonicalUrl("/og-image.jpg");

/** Public routes for sitemap (path only). */
export const SITEMAP_PATHS = [
  "/",
  "/nasil-calisir",
  "/paketler",
  "/sss",
  "/rehber",
  "/rehber/2026-kurallari",
  "/rehber/kimler-muaf",
  "/rehber/sverige-i-fokus",
  "/rehber/sinav-tarihleri",
  "/rehber/en-cok-cikan-konular",
  "/ucretsiz-dene",
  "/giris",
  "/kayit",
  "/bolum/demokrati",
  "/bolum/historia",
  "/bolum/kultur",
  "/bolum/valfard",
  "/bolum/arbete",
  "/bolum/klimat",
  "/bolum/rattigheter",
  "/bolum/religion",
  "/bolum/media",
  "/bolum/geografi",
  "/bolum/eu",
  "/bolum/vardag",
  "/bolum/lagar",
  "/kosullar",
  "/gizlilik",
] as const;
