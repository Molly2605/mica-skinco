import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const milestones = ["Cosmetóloga", "UBA", "Facial y corporal", "Atención personalizada"];

export function About() {
  return <section id="sobre-mi" className="overflow-hidden bg-cream py-24 sm:py-32">
    <div className="section-shell grid items-center gap-14 lg:grid-cols-[.88fr_1.12fr] lg:gap-24">
      <Reveal className="relative mx-auto w-full max-w-md lg:mx-0">
        <div aria-hidden className="absolute -left-6 top-8 h-[82%] w-[82%] rounded-[42%_58%_50%_50%] bg-petal/55" />
        <div className="relative aspect-[.83] overflow-hidden rounded-[30px] shadow-soft"><Image src="https://images.unsplash.com/photo-1556228852-80c2e5e0c2ec?auto=format&fit=crop&w=1000&q=85" alt="Micaela, cosmetóloga" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" /></div>
        <div className="glass absolute -bottom-6 -right-5 rounded-2xl px-5 py-4 shadow-soft sm:-right-5"><p className="text-3xl leading-none text-rose" style={{ fontFamily: "var(--font-signature)" }}>Micaela</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[.16em] text-mauve">Tu piel, mi vocación</p></div>
      </Reveal>
      <div>
        <Reveal><p className="eyebrow">¿Quién soy?</p><h2 className="section-title">Formación, escucha y un ritual de bienestar.</h2></Reveal>
        <Reveal delay={.08}>
          <p className="mt-7 max-w-xl text-base leading-8 text-mauve">Soy Micaela, cosmetóloga y estudiante de la Tecnicatura Universitaria en Cosmetología Facial y Corporal de la Universidad de Buenos Aires (UBA). Mi formación une conocimiento, sensibilidad y cuidado consciente.</p>
          <p className="mt-4 max-w-xl text-base leading-8 text-mauve">Cada consulta comienza escuchando. Mi objetivo es acompañarte con tratamientos delicados, resultados naturales y una rutina que tenga sentido para vos.</p>
        </Reveal>
        <Reveal delay={.14}><ul className="mt-7 grid gap-3 sm:grid-cols-2">{["Evaluación a conciencia", "Seguimiento cercano", "Resultados naturales", "Cuidado profesional"].map((item) => <li key={item} className="flex items-center gap-3 text-sm font-bold text-ink"><span className="grid h-6 w-6 place-items-center rounded-full bg-blush text-rose"><Check size={14} /></span>{item}</li>)}</ul></Reveal>
        <Reveal delay={.2}><div className="mt-11 grid grid-cols-2 gap-x-3 gap-y-5 sm:flex sm:items-center sm:gap-0">{milestones.map((item, i) => <div key={item} className="flex items-center sm:flex-1"><div><p className="text-2xl leading-none text-rose" style={{ fontFamily: "var(--font-signature)" }}>0{i + 1}</p><p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-mauve">{item}</p></div>{i < milestones.length - 1 && <span className="ml-auto hidden h-px flex-1 bg-petal sm:mx-3 sm:block" />}</div>)}</div></Reveal>
      </div>
    </div>
  </section>;
}
