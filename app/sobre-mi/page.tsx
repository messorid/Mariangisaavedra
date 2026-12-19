import type { Metadata } from "next";
import { pageMetadata } from "../lib/metadata";
import Image from "next/image";
import PageHero from "../components/PageHero";
import Section, { Eyebrow, Lead, SectionTitle } from "../components/Section";
import CtaBanner from "../components/CtaBanner";
import Scroller from "../components/Scroller";
import Marquee from "../components/Marquee";
import SoundWave from "../components/SoundWave";
import { CheckIcon } from "../components/Icons";
import {
  facilitacion,
  formacionAcademica,
  fotos,
  habilidades,
  hosting,
  imagenDeMarca,
  perfilProfesional,
  radio,
} from "../lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Sobre mí",
  description:
    "13 años de trayectoria en locución, conducción de eventos y estrategia audiovisual. Facilitadora y coach de oratoria para profesionales y equipos.",
  path: "/sobre-mi",
});

export default function SobreMiPage() {
  return (
    <>
      <PageHero
        eyebrow="Perfil profesional"
        titulo="Mariangi"
        destacado="Saavedra"
        texto={perfilProfesional[0]}
        foto={fotos.retrato}
      />

      {/* Perfil */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <SoundWave className="mx-auto h-8 w-32 text-brand-deep lg:mx-0" />
            <Eyebrow className="mt-6">Quién soy</Eyebrow>
            <SectionTitle>Profesional de la voz</SectionTitle>
          </div>
          <div className="space-y-5 text-center text-ink-3 lg:text-left">
            {perfilProfesional.slice(1).map((p) => (
              <p key={p.slice(0, 40)} className="mx-auto max-w-[65ch] lg:mx-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Radio */}
      <Section tone="tint">
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Trayectoria en radio</Eyebrow>
          <SectionTitle>{radio.titulo}</SectionTitle>
          <Lead>{radio.texto}</Lead>
        </div>

        <Scroller as="ol" label="Emisoras de radio" cols="md:grid-cols-2 lg:grid-cols-4" className="mt-14">
          {radio.emisoras.map((e) => (
            <li
              key={`${e.nombre}-${e.periodo}`}
              className="flex flex-col items-center rounded-2xl border border-line bg-white p-7 text-center"
            >
              <p className="eyebrow text-brand-deep">{e.periodo}</p>
              <div className="flex flex-1 flex-col items-center justify-center pt-4">
                {e.logo && (
                  <div className="relative mb-3 h-12 w-[108px]">
                    <Image src={e.logo} alt="" fill sizes="108px" className="object-contain" />
                  </div>
                )}
                <h3 className="display text-2xl text-ink">{e.nombre}</h3>
                <p className="mt-1 text-sm font-semibold text-ink-3">{e.dial}</p>
              </div>
            </li>
          ))}
        </Scroller>
      </Section>

      {/* Conducción y hosting */}
      <Section tone="ink">
        <div className="max-w-3xl text-center md:text-left">
          <p className="eyebrow text-brand-soft">{hosting.claim}</p>
          <h2 className="display mt-3 text-4xl md:text-5xl lg:text-6xl">
            {hosting.titulo}
          </h2>
          <p className="mx-auto mt-5 max-w-[65ch] text-white/75 md:mx-0">{hosting.texto}</p>
        </div>

        <Scroller label="Eventos conducidos" cols="md:grid-cols-3" className="mt-14">
          {hosting.hitos.map((grupo) => (
            <div key={grupo.grupo}>
              <h3 className="eyebrow text-brand-soft">{grupo.grupo}</h3>
              <ul className="mt-4 space-y-2.5">
                {grupo.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/75"
                  >
                    <CheckIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-soft" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Scroller>
      </Section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {[imagenDeMarca, facilitacion].map(({ titulo, texto }) => (
            <article key={titulo} className="rounded-3xl border border-line bg-white p-7 md:p-10">
              <h2 className="display text-3xl md:text-4xl">{titulo}</h2>
              <Lead>{texto}</Lead>
            </article>
          ))}
        </div>
      </Section>

      {/* Formación y habilidades */}
      <Section tone="tint">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <Eyebrow>Certificaciones</Eyebrow>
            <SectionTitle>Formación académica</SectionTitle>

            <dl className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white">
              {formacionAcademica.map((f) => (
                <div
                  key={f.especialidad}
                  className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="font-semibold text-ink">{f.especialidad}</dt>
                  <dd className="flex flex-col items-center gap-3 text-sm text-ink-3 sm:items-end sm:text-right">
                    <span>{f.institucion}</span>
                    {f.logo && (
                      <div className="relative h-16 w-36">
                        <Image
                          src={`/images/marcas/${f.logo}.webp`}
                          alt=""
                          fill
                          sizes="144px"
                          className="object-contain"
                        />
                      </div>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="text-center lg:text-left">
            <Eyebrow>Qué hago bien</Eyebrow>
            <SectionTitle>Habilidades clave</SectionTitle>

            <ul className="mt-10 space-y-3">
              {habilidades.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-white px-6 py-4"
                >
                  <CheckIcon className="h-5 w-5 shrink-0 text-brand-deep" />
                  <span className="font-semibold text-ink">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Marquee />

      <CtaBanner
        titulo="¿Listos para conectar?"
        texto="Escríbeme y conversamos sobre tu evento, tu campaña o la formación de tu equipo."
      />
    </>
  );
}
