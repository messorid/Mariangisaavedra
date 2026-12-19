import type { MetadataRoute } from "next";
import { temas } from "./lib/content";
import { siteUrl } from "./lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/publicidad",
    "/sobre-mi",
    "/contacto",
    "/capacitaciones",
    "/capacitaciones/personalizadas",
    "/capacitaciones/conferencias",
    "/capacitaciones/in-company",
    ...temas.map((tema) => `/capacitaciones/in-company/${tema.slug}`),
  ];

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
