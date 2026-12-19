import type { Metadata } from "next";
import { pageMetadata } from "../../../lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section, { Eyebrow } from "../../../components/Section";
import Scroller from "../../../components/Scroller";
import CtaBanner from "../../../components/CtaBanner";
import CapTabs from "../../../components/CapTabs";
import Monogram from "../../../components/Monogram";
import { ArrowIcon, CheckIcon } from "../../../components/Icons";
import { atencionAlCliente, getTema, temas, temasDestacados, waLink } from "../../../lib/content";

export function generateStaticParams() {
  return temas.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/capacitaciones/in-company/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tema = getTema(slug);

  if (!tema) return {};

  return pageMetadata({
    title: `${tema.nombre} · Capacitación In Company`,
    description: tema.objetivo,
    path: `/capacitaciones/in-company/${tema.slug}`,
  });
}

/** Ficha de un tema de capacitación para empresas y grupos. */
export default async function TemaPage({
  params,
}: PageProps<"/capacitaciones/in-company/[slug]">) {
  const { slug } = await params;
  const tema = getTema(slug);

  if (!tema) notFound();

  const esAtencionAlCliente =
    slug === atencionAlCliente.presencial || slug === atencionAlCliente.telefonica;
  const temaDestacado = esAtencionAlCliente ? atencionAlCliente.presencial : slug;
  const otros = temasDestacados.filter((t) => t.slug !== temaDestacado);
  const mensaje = `¡Hola Mariangi! Me interesa la capacitación de ${tema.nombre} para mi empresa o grupo. ¿Me cuentas formatos e inversión?`;

  return (
    <>
      {/* Cabecera */}
      <section className="relative overflow-hidden bg-ink pt-20 text-white">
        <Monogram
          className="pointer-events-none absolute -right-16 top-0 h-[440px] w-auto text-white/[0.06]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-14 text-center md:px-10 md:py-20 md:text-left">
          <nav aria-label="Ruta de navegación" className="text-sm">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-white/60 md:justify-start">
              <li>
                <Link
                  href="/capacitaciones"
                  className="cursor-pointer transition-colors duration-200 hover:text-brand-soft"
                >
                  Capacitaciones
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/capacitaciones/in-company"
                  className="cursor-pointer transition-colors duration-200 hover:text-brand-soft"
                >
                  In Company y grupales
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white">{esAtencionAlCliente ? atencionAlCliente.nombre : tema.nombre}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <p className="eyebrow text-brand-soft">
                Tema de capacitación · {tema.eje}
              </p>
              <h1 className="display mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4rem)]">
                {esAtencionAlCliente ? atencionAlCliente.nombre : tema.nombre}
              </h1>
              <p className="mx-auto mt-6 max-w-[60ch] text-white/75 md:mx-0">{tema.texto}</p>

              <a
                href={waLink(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 mx-auto flex w-fit cursor-pointer items-center gap-2 rounded-full bg-brand-deep md:mx-0 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink-2"
              >
                Consultar este tema
                <ArrowIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink-2">
              <Image
                src={tema.foto.src}
                alt={tema.foto.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 45vw, 540px"
                style={{ objectPosition: tema.foto.pos }}
                className="object-cover"
                preload
              />
            </div>
          </div>
        </div>
      </section>

      <CapTabs actual="in-company" />

      {/* Objetivo y público */}
      <Section>
        {esAtencionAlCliente && (
          <nav
            id="modalidades"
            aria-label="Modalidades de atención al cliente"
            className="mb-10 grid scroll-mt-36 grid-cols-2 gap-2 sm:w-fit"
          >
            {[
              { slug: atencionAlCliente.presencial, label: "Atención Presencial" },
              { slug: atencionAlCliente.telefonica, label: "Call Center y Telefónica" },
            ].map((modalidad) => (
              <Link
                key={modalidad.slug}
                href={`/capacitaciones/in-company/${modalidad.slug}#modalidades`}
                aria-current={slug === modalidad.slug ? "page" : undefined}
                className={`flex items-center justify-center rounded-full border px-3 py-3 text-center text-sm font-semibold transition-colors sm:px-5 ${
                  slug === modalidad.slug
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink hover:border-brand"
                }`}
              >
                {modalidad.label}
              </Link>
            ))}
          </nav>
        )}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <Eyebrow>Objetivo</Eyebrow>
            <p className="mx-auto mt-5 max-w-[60ch] text-2xl leading-snug text-ink lg:mx-0">
              {tema.objetivo}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-8">
            <h2 className="eyebrow text-ink-3">Para quién</h2>
            <p className="mt-4 text-ink">{tema.publico}</p>

            <h2 className="eyebrow mt-8 text-ink-3">Formatos disponibles</h2>
            <p className="mt-3 text-ink">
              In Company para empresas, grupo reducido o taller abierto.
            </p>
          </div>
        </div>
      </Section>

      {/* Beneficios */}
      <Section tone="tint">
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Qué se lleva el participante</Eyebrow>
          <h2 className="display mt-3 text-4xl md:text-5xl">Beneficios</h2>
        </div>

        <Scroller
          as="ul"
          label={`Beneficios de ${tema.nombre}`}
          cols="md:grid-cols-2 xl:grid-cols-4"
          className="mt-12"
        >
          {tema.beneficios.map((b) => (
            <li key={b} className="rounded-2xl border border-line bg-white p-7">
              <CheckIcon className="h-6 w-6 text-brand-deep" />
              <p className="mt-4 font-semibold text-ink">{b}</p>
            </li>
          ))}
        </Scroller>
      </Section>

      {/* Otros temas: lista compacta, sin tarjetas grandes */}
      <Section tone="tint">
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Seguir explorando</Eyebrow>
          <h2 className="display mt-3 text-3xl md:text-4xl">Otros temas</h2>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-2.5 md:justify-start">
          {otros.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/capacitaciones/in-company/${t.slug}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:border-brand hover:text-brand-deep"
              >
                {t.nombre}
                <ArrowIcon className="h-4 w-4 text-brand-deep" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        titulo={`Hablemos de ${tema.nombre}`}
        texto="Te cuento formatos, duración e inversión según lo que necesite tu equipo."
        mensaje={mensaje}
        cta="Consultar este tema"
      />
    </>
  );
}
