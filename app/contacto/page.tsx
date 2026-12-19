import type { Metadata } from "next";
import { pageMetadata } from "../lib/metadata";
import Section, { Eyebrow, SectionTitle } from "../components/Section";
import Monogram from "../components/Monogram";
import ContactForm from "./ContactForm";
import {
  ArrowIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "../components/Icons";
import { contactoIntro, motivosContacto, site, waLink } from "../lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    `Contacta a Mariangi Saavedra para publicidad, oratoria o eventos en ${site.activeCountries.join(", ")}. Proyectos internacionales y formación online.`,
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-20 text-white">
        <Monogram
          className="pointer-events-none absolute -right-16 -top-10 h-[460px] w-auto text-white/[0.06]"
        />
        <div className="relative mx-auto max-w-7xl px-5 py-16 text-center md:px-10 md:py-24 md:text-left">
          <p className="eyebrow text-brand-soft">Contacto</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.5rem,7vw,4.5rem)]">
            {contactoIntro.titulo}
          </h1>
          <p className="mx-auto mt-6 max-w-[60ch] text-white/75 md:mx-0">
            {contactoIntro.texto}
          </p>
          <p className="mx-auto mt-4 max-w-[65ch] text-sm text-brand-soft md:mx-0">
            Plazas activas: {site.activeCountries.join(" · ")} · Disponible para proyectos internacionales y modalidad online global.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.45fr] lg:items-start lg:gap-14">
          <div>
            <SectionTitle>Cuéntame sobre tu proyecto</SectionTitle>
            <p className="mt-5 max-w-[48ch] text-ink-3">
              Completa el formulario para preparar tu mensaje y enviarlo desde WhatsApp.
            </p>
          </div>
          <ContactForm />
        </div>
      </Section>

      {/* Motivos: cada uno precarga un mensaje distinto en WhatsApp */}
      <Section tone="tint">
        <div className="max-w-3xl text-center md:text-left">
          <Eyebrow>Empecemos por lo más rápido</Eyebrow>
          <SectionTitle>¿Sobre qué me escribes?</SectionTitle>
          <p className="mx-auto mt-5 max-w-[65ch] text-ink-3 md:mx-0">
            Elige el motivo y se abre WhatsApp con el mensaje ya escrito. Solo
            tienes que enviarlo.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {motivosContacto.map((grupo) => (
            <div key={grupo.rama}>
              <h3 className="eyebrow border-b-2 border-brand pb-3 text-center text-brand-deep md:text-left">
                {grupo.rama}
              </h3>
              <ul className="mt-5 space-y-3">
                {grupo.motivos.map((m) => (
                  <li key={m.id}>
                    <a
                      href={waLink(m.mensaje)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 transition-colors duration-200 hover:border-brand hover:bg-brand-tint"
                    >
                      <span className="font-semibold text-ink">{m.label}</span>
                      <ArrowIcon className="h-5 w-5 shrink-0 text-brand-deep transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Datos directos */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-brand"
          >
            <WhatsAppIcon className="h-6 w-6 text-brand-deep" />
            <h2 className="eyebrow mt-5 text-ink-3">WhatsApp</h2>
            <p className="mt-2 font-semibold text-ink">
              {site.whatsappDisplay}
            </p>
          </a>

          <a
            href={`tel:+${site.whatsappNumber}`}
            className="cursor-pointer rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-brand"
          >
            <PhoneIcon className="h-6 w-6 text-brand-deep" />
            <h2 className="eyebrow mt-5 text-ink-3">Teléfono</h2>
            <p className="mt-2 font-semibold text-ink">
              {site.whatsappDisplay}
            </p>
          </a>

          <a
            href={`mailto:${site.email}`}
            className="cursor-pointer rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-brand"
          >
            <MailIcon className="h-6 w-6 text-brand-deep" />
            <h2 className="eyebrow mt-5 text-ink-3">Correo</h2>
            <p className="mt-2 break-all font-semibold text-ink">
              {site.email}
            </p>
          </a>

          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer rounded-2xl border border-line bg-white p-7 transition-colors duration-200 hover:border-brand"
          >
            <InstagramIcon className="h-6 w-6 text-brand-deep" />
            <h2 className="eyebrow mt-5 text-ink-3">Instagram</h2>
            <p className="mt-2 font-semibold text-ink">
              {site.instagramHandle}
            </p>
          </a>
        </div>

        <p className="mt-10 flex items-center justify-center gap-2.5 text-ink-3 md:justify-start">
          <PinIcon className="h-5 w-5 shrink-0 text-brand-deep" />
          {site.location} · Disponible para proyectos internacionales y formación online.
        </p>
      </Section>
    </>
  );
}
