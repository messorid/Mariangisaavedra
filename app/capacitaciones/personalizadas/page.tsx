import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import PageHero from "../../components/PageHero";
import CapTabs from "../../components/CapTabs";
import Section, { Eyebrow, SectionTitle } from "../../components/Section";
import Scroller from "../../components/Scroller";
import CtaBanner from "../../components/CtaBanner";
import { ArrowIcon, CheckIcon } from "../../components/Icons";
import { fotos, metricas, vip, waLink } from "../../lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Capacitación personalizada VIP · Oratoria uno a uno",
  description:
    "Oratoria personalizada con Mariangi Saavedra: tres niveles con cuatro módulos cada uno. Reserva el Nivel 1 en modalidad Express o con Acompañamiento.",
  path: "/capacitaciones/personalizadas",
});

export default function PersonalizadasPage() {
  return (
    <>
      <PageHero
        eyebrow={vip.eyebrow}
        titulo={vip.titulo}
        destacado={vip.destacado}
        texto={vip.lead}
        foto={fotos.corporativo}
        acciones={
          <>
            <a
              href={waLink(vip.mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink-2"
            >
              {vip.cta}
              <ArrowIcon className="h-[18px] w-[18px]" />
            </a>
            <a
              href="#niveles"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              Ver los 3 niveles
            </a>
          </>
        }
      />

      <CapTabs actual="personalizadas" />

      {/* Para quién + qué incluye */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <Eyebrow>Para quién es</Eyebrow>
            <p className="mx-auto mt-5 max-w-[55ch] text-2xl leading-snug text-ink lg:mx-0">
              {vip.paraQuien}
            </p>

            <h2 className="eyebrow mt-10 text-ink-3">Encaja especialmente si quieres…</h2>
            <ul className="mt-4 space-y-2.5 text-left">
              {vip.ideal.map((caso) => (
                <li key={caso} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
                  <span className="text-ink">{caso}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-white p-8">
            <h2 className="eyebrow text-ink-3">Estructura del programa · Nivel 1</h2>
            <ul className="mt-5 space-y-3">
              <li className="italic text-brand-deep">{vip.diagnostico}</li>
              {vip.modulosNivelUno.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
                  <span className="font-semibold text-ink">{item}</span>
                </li>
              ))}
              <li className="italic text-brand-deep">{vip.cierreNivelUno}</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Dos formas */}
      <Section tone="tint">
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Dos formas de hacerla</Eyebrow>
          <SectionTitle>¿Algo puntual o un proceso?</SectionTitle>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {vip.formas.map((f, i) => (
            <li
              key={f.nombre}
              className="rounded-3xl border border-line bg-white p-8 md:p-10"
            >
              <span aria-hidden="true" className="display text-4xl text-brand/45">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-4 text-3xl text-ink">{f.nombre}</h3>
              <p className="mt-3 text-ink-3">{f.texto}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Niveles */}
      <section id="niveles" className="fondo fondo-oscuro relative scroll-mt-36 overflow-hidden bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="max-w-3xl text-center md:text-left">
            <p className="eyebrow text-brand-soft">Oratoria personalizada</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">
              Tres niveles: empieza donde estés
            </h2>
            <p className="mx-auto mt-5 max-w-[60ch] text-white/75 md:mx-0">
              Un programa integral de 3 niveles independientes (4 módulos cada uno). Puedes recorrerlos de forma progresiva o entrar directo en el nivel que te corresponde.
            </p>
          </div>

          <Scroller
            as="ol"
            label="Niveles de la capacitación personalizada"
            cols="md:grid-cols-3"
            itemWidth="[&>*]:basis-[86%] sm:[&>*]:basis-[60%] md:[&>*]:basis-auto"
            className="mt-12"
          >
            {vip.niveles.map((nivel) => (
              <li
                key={nivel.n}
                className="flex flex-col rounded-3xl bg-white/5 p-8 ring-1 ring-white/10"
              >
                <p className="eyebrow text-brand-soft">{nivel.n} · 4 módulos</p>
                <h3 className="display mt-3 text-3xl text-white">
                  {nivel.nombre}
                </h3>
                <p className="mt-3 w-fit rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-ink">{nivel.estado}</p>
                <p className="mt-4 text-sm text-white/75">{nivel.para}</p>

                <ul className="my-7 space-y-2.5">
                  {nivel.incluye.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <CheckIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-soft" />
                      <span className="text-white/85">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto border-t border-white/10 pt-6 text-sm text-white">
                  <span className="eyebrow block text-brand-soft">Resultado</span>
                  <span className="mt-2 block">{nivel.resultado}</span>
                </p>
              </li>
            ))}
          </Scroller>
        </div>
      </section>

      <CtaBanner
        tone="ink"
        eyebrow="Cupos limitados · Atención 1 a 1"
        titulo="¿Listo para transformar tu forma de comunicar?"
        texto={`${metricas.nivelUno} profesionales y líderes ya han superado el miedo escénico y elevado su proyección con el Nivel 1. Elige tu modalidad (Express o Con Acompañamiento) y asegura tu cupo.`}
        mensaje={vip.mensaje}
        cta={vip.cta}
      />
    </>
  );
}
