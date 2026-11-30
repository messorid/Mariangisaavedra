import Image from "next/image";
import Link from "next/link";
import { nav, site, waLink } from "@/app/lib/content";
import { InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-[#251d2b] bg-linear-to-br from-ink to-[#3b2b40] text-white">
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-brand-soft">¿Listos para conectar?</p>
            {/* Logo oficial sin el eslogan: a este tamaño el del logo es
                ilegible, así que va debajo como texto real. */}
            <Image
              src="/images/marca/logo-mariangi.png"
              alt={site.name}
              width={1200}
              height={353}
              sizes="320px"
              className="mt-5 h-auto w-[280px] md:w-[320px]"
            />
            <p
              className="mt-4 max-w-sm text-white/75"
              style={{ fontFamily: "var(--font-accent)" }}
            >
              {site.tagline}
            </p>

            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink-2"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Escríbeme por WhatsApp
            </a>
          </div>

          <nav aria-label="Pie de página">
            <p className="eyebrow text-white/50">Navegación</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="cursor-pointer font-semibold text-white/85 transition-colors duration-200 hover:text-brand-soft"
                  >
                    {item.label}
                  </Link>
                  {item.sub ? (
                    <ul className="mt-2.5 space-y-2 border-l border-white/15 pl-4">
                      {item.sub.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            className="cursor-pointer text-white/70 transition-colors duration-200 hover:text-brand-soft"
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-white/50">Contacto</p>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:+${site.whatsappNumber}`}
                  className="flex cursor-pointer items-center gap-2.5 text-white/75 transition-colors duration-200 hover:text-brand-soft"
                >
                  <PhoneIcon className="h-[18px] w-[18px] shrink-0" />
                  {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex cursor-pointer items-center gap-2.5 break-all text-white/75 transition-colors duration-200 hover:text-brand-soft"
                >
                  <MailIcon className="h-[18px] w-[18px] shrink-0" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex cursor-pointer items-center gap-2.5 text-white/75 transition-colors duration-200 hover:text-brand-soft"
                >
                  <InstagramIcon className="h-[18px] w-[18px] shrink-0" />
                  {site.instagramHandle}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-white/50">{site.location}</p>
            <p className="mt-2 text-sm text-white/75">
              Plazas activas · {site.activeCountries.join(" · ")}
            </p>
            <p className="mt-2 text-sm text-white/65">
              Proyectos internacionales y formación online
            </p>
          </div>
        </div>

        <p className="mt-14 border-t border-white/10 pt-6 text-xs text-white/60">
          © {new Date().getFullYear()} {site.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
