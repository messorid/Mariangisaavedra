import type { NextConfig } from "next";
import { siteUrl } from "./app/lib/site-url";

const nextConfig: NextConfig = {
  /**
   * URLs de la estructura anterior (marca personal / formación / trabajos).
   * Permanentes para que buscadores y enlaces compartidos lleguen a la página
   * nueva equivalente.
   */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mariangisaavedra\\.(?:com|vercel\\.app)" }],
        destination: `${siteUrl}/:path*`,
        permanent: true,
      },
      { source: "/marcas", destination: "/publicidad", permanent: true },
      { source: "/trabajos", destination: "/publicidad", permanent: true },
      { source: "/formacion", destination: "/capacitaciones", permanent: true },
      {
        source: "/formacion/modalidad/personalizada",
        destination: "/capacitaciones/personalizadas",
        permanent: true,
      },
      {
        source: "/formacion/modalidad/:slug",
        destination: "/capacitaciones/in-company",
        permanent: true,
      },
      {
        source: "/formacion/:slug",
        destination: "/capacitaciones/in-company/:slug",
        permanent: true,
      },
      {
        source: "/capacitaciones/in-company/:slug(oratoria-en-ventas|oratoria-para-equipos)",
        destination: "/capacitaciones/in-company/habilidades-blandas",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
