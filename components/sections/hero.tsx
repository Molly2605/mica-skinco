"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return <section id="inicio" className="relative isolate min-h-[780px] overflow-hidden bg-blush pb-16 pt-36 sm:min-h-[760px] sm:pt-40 lg:flex lg:items-center lg:py-28">
    <div aria-hidden className="absolute -left-24 top-28 h-64 w-64 rounded-full border border-white/60" />
    <div aria-hidden className="absolute right-[3%] top-24 h-24 w-24 rounded-full bg-white/45 blur-[1px]" />
    <div aria-hidden className="absolute bottom-10 left-[42%] h-56 w-72 rotate-[-20deg] rounded-[50%] bg-petal/55 blur-2xl" />
    <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-8">
      <div className="relative z-10">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .08 }} className="max-w-xl text-5xl font-medium leading-[1.02] tracking-[-.06em] text-ink sm:text-6xl md:text-7xl">Tu piel merece un <span className="relative inline-block"><span className="relative z-10">cuidado</span><span className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-full bg-white/75" /></span> profesional.</motion.h1>
        <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .18 }} className="mt-7 max-w-lg text-base leading-8 text-mauve sm:text-lg">Una mirada personalizada, protocolos seguros y pequeños rituales que acompañan a tu piel a sentirse luminosa y saludable.</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .28 }} className="mt-9 flex flex-wrap gap-3"><Button href="https://wa.me/5491100000000?text=Hola%20Micaela%2C%20quiero%20reservar%20un%20turno.">Reservar turno <ArrowRight size={16} /></Button><Button href="#servicios" variant="secondary">Ver servicios <ArrowDownRight size={16} /></Button></motion.div>
      </div>
      <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .1 }} className="relative mx-auto w-full max-w-[570px] lg:mr-0">
        <div aria-hidden className="absolute -right-3 -top-5 h-36 w-36 rounded-full border border-white/80" />
        <div aria-hidden className="absolute -bottom-5 -left-6 h-24 w-24 rounded-[38%_62%_55%_45%] bg-white/55 animate-drift" />
        <div className="relative aspect-[.86] overflow-hidden rounded-[42%_42%_28px_28px] border-[10px] border-white/55 shadow-float"><Image src="https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=1100&q=85" alt="Mujer con piel saludable y luminosa" fill priority sizes="(max-width: 1024px) 90vw, 48vw" className="object-cover object-center" /></div>
        <div className="glass absolute -bottom-4 -left-2 rounded-2xl px-4 py-3 shadow-soft sm:-left-12"><p className="text-2xl leading-none text-rose" style={{ fontFamily: "var(--font-signature)" }}>Tu momento</p><p className="mt-1 text-[9px] font-bold uppercase tracking-[.16em] text-mauve">Empieza acá</p></div>
      </motion.div>
    </div>
  </section>;
}
