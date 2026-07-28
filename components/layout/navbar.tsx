"use client";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Brand } from "@/components/ui/brand";
import { Button } from "@/components/ui/button";

const links = [{ href: "#inicio", label: "Inicio" }, { href: "#servicios", label: "Servicios" }, { href: "#tratamientos", label: "Tratamientos" }, { href: "#sobre-mi", label: "Sobre mí" }, { href: "#preguntas", label: "Preguntas frecuentes" }, { href: "#contacto", label: "Contacto" }];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"><nav aria-label="Navegación principal" className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/80 bg-cream/80 px-4 py-2.5 shadow-[0_8px_30px_rgba(138,106,115,.08)] backdrop-blur-xl sm:px-5"><Brand /><div className="hidden items-center gap-5 lg:flex">{links.map((link) => <a key={link.href} href={link.href} className="text-xs font-bold text-mauve transition hover:text-rose">{link.label}</a>)}</div><div className="hidden lg:block"><Button href="https://wa.me/5491100000000?text=Hola%20Micaela%2C%20quiero%20reservar%20un%20turno." className="px-5 py-3">Reservar turno</Button></div><button onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-full text-mauve lg:hidden">{open ? <X size={21} /> : <Menu size={21} />}</button></nav><AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white bg-cream/95 p-5 shadow-soft backdrop-blur-xl lg:hidden"><div className="grid gap-1">{links.map((link) => <a onClick={() => setOpen(false)} key={link.href} href={link.href} className="rounded-xl px-3 py-3 text-sm font-bold text-ink hover:bg-blush/55">{link.label}</a>)}<Button href="https://wa.me/5491100000000?text=Hola%20Micaela%2C%20quiero%20reservar%20un%20turno." onClick={() => setOpen(false)} className="mt-3">Reservar turno</Button></div></motion.div>}</AnimatePresence></header>;
}
