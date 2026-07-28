import { Droplets, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/types";

const services: Service[] = [
  {
    title: "Limpieza facial profunda",
    description: "Ideal para desobstruir poros, retirar impurezas y renovar la piel.",
    duration: "60 min",
    benefit: "Poros purificados",
    icon: Sparkles,
    includes: ["Higiene", "Exfoliación", "Extracciones", "Descongestión", "Mascarilla", "Hidratación", "Protección solar"],
  },
  {
    title: "Hidratación facial intensiva",
    description: "Ideal para piel deshidratada, opaca o con sensación de tirantez.",
    duration: "75 min",
    benefit: "Confort y luminosidad",
    icon: Droplets,
    includes: ["Higiene", "Exfoliación suave", "Extracciones si la piel lo necesita", "Descongestión", "Mascarilla hidratante", "Masaje humectante y nutritivo", "Sérum", "Protección solar"],
  },
];

export function Services() {
  return (
    <section id="servicios" className="bg-white py-24 sm:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow">Servicios</p>
            <h2 className="section-title">Dos rituales, el cuidado que tu piel necesita.</h2>
          </Reveal>
          <Reveal delay={.1}>
            <p className="max-w-sm text-sm leading-7 text-mauve">Elegimos el tratamiento según el objetivo de tu piel: purificarla en profundidad o devolverle hidratación y confort.</p>
          </Reveal>
        </div>
        <div id="tratamientos" className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * .05}>
                <article className="group h-full rounded-4xl border border-petal/55 bg-cream p-6 transition duration-500 hover:-translate-y-1 hover:border-rose/40 hover:bg-blush/45 hover:shadow-soft sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-rose shadow-sm transition duration-500 group-hover:scale-110 group-hover:bg-rose group-hover:text-white"><Icon size={21} strokeWidth={1.7} /></span>
                    <span className="rounded-full border border-petal bg-white/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-mauve">{service.duration}</span>
                  </div>
                  <h3 className="mt-7 text-xl font-bold tracking-[-.03em] text-ink">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-mauve">{service.description}</p>
                  <div className="mt-6 border-t border-petal/70 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose">Incluye</p>
                    <ul className="mt-3 grid gap-2 text-sm leading-5 text-mauve sm:grid-cols-2">
                      {service.includes.map((item) => <li key={item} className="flex gap-2 before:mt-2 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-rose">{item}</li>)}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-petal/70 pt-4 text-xs font-bold text-rose">Beneficio: {service.benefit}</div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
