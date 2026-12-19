import type { Metadata } from "next";
import { pageMetadata } from "../../lib/metadata";
import Image from "next/image";
import PageHero from "../../components/PageHero";
import CapTabs from "../../components/CapTabs";
import Section, { Eyebrow, Lead, SectionTitle } from "../../components/Section";
import CtaBanner from "../../components/CtaBanner";
import { ArrowIcon, CheckIcon } from "../../components/Icons";
import { conferencias, fotos, fotosPortafolio, waLink } from "../../lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Conferencias",
  description:
    "Conferencias de Mariangi Saavedra para eventos corporativos, institucionales y encuentros abiertos: autorreconocimiento, liderazgo y ética.",
  path: "/capacitaciones/conferencias",
});

const mensaje =
  "¡Hola Mariangi! Quiero consultar tu disponibilidad para reservar una conferencia para mi evento.";

const cta = "Reservar fecha para mi evento";

const tiposDeEvento = [
  "Eventos corporativos y convenciones",
  "Actos institucionales y educativos",
  "Encuentros abiertos al público",
];

export default function ConferenciasPage() {
  return (
    <>
      <PageHero
        eyebrow="Speaker desde 2021"
        titulo="Conferencias"
        destacado="para tu evento"
        texto="Experiencias que inspiran y dejan herramientas concretas para eventos corporativos, institucionales y encuentros abiertos."
        foto={fotos.gala}
        acciones={
          <a
            href={waLink(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink-2"
          >
            {cta}
            <ArrowIcon className="h-[18px] w-[18px]" />
          </a>
        }
      />

      <CapTabs actual="conferencias" />

      <Section>
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Catálogo · Las más solicitadas</Eyebrow>
          <SectionTitle>Mis conferencias</SectionTitle>
          <Lead>El Top 3 de experiencias en escenario más solicitadas por empresas, instituciones y eventos.</Lead>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl">
            <Image
              src={fotosPortafolio.conferencias.src}
              alt={fotosPortafolio.conferencias.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <ul className="grid gap-4">
            {conferencias.map((conferencia) => (
              <li key={conferencia.titulo} className="rounded-2xl border border-line bg-white p-6">
                <p className="eyebrow text-brand-deep">{conferencia.linea}</p>
                <h3 className="display mt-2 text-2xl text-ink">{conferencia.titulo}</h3>
                <p className="mt-3 text-sm text-ink-3">{conferencia.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-ink-3">
          ¿Buscas otra temática?{" "}
          <a
            href={waLink("¡Hola Mariangi! Quiero consultar el catálogo completo de conferencias o diseñar una para mi evento.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-deep underline underline-offset-4 hover:text-ink"
          >
            Contáctame
          </a>{" "}
          y te envío la lista completa de conferencias impartidas o diseñamos una desde cero para ti.
        </p>
      </Section>

      {/* Para qué eventos */}
      <Section tone="tint">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="text-center lg:text-left">
            <SectionTitle>Para qué eventos</SectionTitle>
          </div>

          <ul className="space-y-3">
            {tiposDeEvento.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-6 py-4"
              >
                <CheckIcon className="h-5 w-5 shrink-0 text-brand-deep" />
                <span className="font-semibold text-ink">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBanner
        titulo="Llevemos una conferencia a tu evento"
        texto="Hablemos de tu audiencia y del impacto que quieres generar. Juntos diseñaremos una experiencia en vivo que transforme la energía de tu evento y deje huella."
        mensaje={mensaje}
        cta={cta}
      />
    </>
  );
}
