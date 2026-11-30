"use client";

import type { FormEvent } from "react";
import { WhatsAppIcon } from "../components/Icons";
import { motivosContacto, waLink } from "../lib/content";

const fieldClass =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-ink";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "¡Hola Mariangi! Te escribo desde tu web.",
      "",
      `Nombre: ${String(form.get("nombre")).trim()}`,
      `Empresa o particular: ${String(form.get("perfil")).trim()}`,
      `Servicio: ${String(form.get("servicio"))}`,
      "",
      String(form.get("mensaje")).trim(),
    ].join("\n");

    window.location.assign(waLink(message));
  }

  return (
    <form method="post" className="grid gap-5 rounded-3xl border border-line bg-brand-tint p-6 sm:p-8" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Nombre
          <input className={fieldClass} name="nombre" autoComplete="name" maxLength={120} pattern=".*\S.*" required />
        </label>
        <label className="text-sm font-semibold">
          Empresa o particular
          <input className={fieldClass} name="perfil" maxLength={120} placeholder="Nombre de la empresa o Particular" pattern=".*\S.*" required />
        </label>
      </div>
      <label className="text-sm font-semibold">
        Servicio de interés
        <select className={fieldClass} name="servicio" defaultValue="" required>
          <option value="" disabled>Selecciona un servicio</option>
          {motivosContacto.map((grupo) => (
            <optgroup key={grupo.rama} label={grupo.rama}>
              {grupo.motivos.map((motivo) => (
                <option key={motivo.id} value={motivo.label}>{motivo.label}</option>
              ))}
            </optgroup>
          ))}
          <option>Otro servicio</option>
        </select>
      </label>
      <label className="text-sm font-semibold">
        Mensaje
        <textarea className={fieldClass} name="mensaje" rows={5} maxLength={1500} required />
      </label>
      <button
        type="submit"
        className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-brand-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink"
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        Continuar en WhatsApp
      </button>
    </form>
  );
}
