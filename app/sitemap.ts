import type { MetadataRoute } from "next";

const baseUrl = "https://mrnaderi.org";

const routes = [
  "",
  "/philosophy",
  "/philosophy/persian",
  "/philosophy/persian/terms",
  "/philosophy/persian/prometheus",
  "/writing",
  "/writing/what-is-a-truth",
  "/publications",
  "/teaching",
  "/about",
  "/about/persian",
  "/cv",
  "/teaching/meaning-structure-determination",
  "/teaching/adventures-french-structuralism-course-notes",
  "/teaching/reading-deleuze-structuralism",
  "/teaching/unconscious-materialism-hegel",
  "/teaching/dark-enlightenment-from-acceleration-to-control",
  "/teaching/dark-enlightenment-collapse-of-transition",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route.startsWith("/teaching/") ? "monthly" : "weekly",
  }));
}
