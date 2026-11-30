import Image from "next/image";
import { marcas, metricas } from "@/app/lib/content";

export default function Marquee() {
  // Duplicamos la lista: la animación recorre -50% y el bucle queda continuo.
  const items = [...marcas, ...marcas];

  return (
    <div className="border-y border-line bg-white py-7">
      <p className="eyebrow mb-6 px-5 text-center text-ink-3 md:px-10">
        {metricas.marcas} marcas impulsadas
      </p>
      <div className="mask-fade-x overflow-hidden">
        <ul
          className="flex w-max animate-marquee items-center"
          aria-label="Marcas con las que ha trabajado Mariangi Saavedra"
        >
          {items.map((marca, i) => (
            <li
              key={`${marca.logo}-${i}`}
              aria-hidden={i >= marcas.length}
              className="shrink-0 px-5 md:px-7"
            >
              <Image
                src={`/images/marcas/${marca.logo}.webp`}
                alt={marca.nombre}
                width={132}
                height={52}
                sizes="132px"
                className="h-12 w-28 object-contain grayscale md:w-32"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
