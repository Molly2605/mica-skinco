"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
const results = [
  ["https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80", "Tratamiento de hidratación facial"],
  ["https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80", "Ritual de cuidado facial"],
  ["https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80", "Momento de bienestar"],
];
export function Results() { return <section className="bg-cream py-24 sm:py-32"><div className="section-shell"><Reveal><p className="eyebrow">Resultados reales</p><h2 className="section-title">Cambios delicados, pieles más felices.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-mauve">Cada piel es única. Estas imágenes son espacios reservados para mostrar tus propios antes y después con la autorización de cada paciente.</p></Reveal><div className="mt-12 grid gap-4 md:grid-cols-3">{results.map(([src, alt], index) => <Reveal key={src} delay={index * .08}><motion.figure whileHover={{ y: -5 }} className="group relative aspect-[.88] overflow-hidden rounded-4xl bg-petal"><Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 32vw" className="object-cover transition duration-700 group-hover:scale-105" /><figcaption className="absolute inset-x-4 bottom-4 translate-y-2 rounded-2xl bg-white/85 px-4 py-3 text-xs font-bold text-ink opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">Antes y después · próximamente</figcaption></motion.figure></Reveal>)}</div></div></section>; }
