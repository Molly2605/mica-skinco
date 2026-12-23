import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function Cta() {
  return <section className="bg-white px-3 py-3 sm:px-5 sm:py-5"><Reveal><div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-5xl bg-rose px-6 py-20 text-center text-white sm:px-12 sm:py-24"><div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 rounded-full border-[22px] border-white/15" /><div aria-hidden className="absolute -bottom-24 -right-12 h-72 w-72 rounded-[45%_55%_58%_42%] bg-petal/30 blur-xl" /><div className="relative"><h2 className="mx-auto max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-.05em] sm:text-6xl">¿Lista para comenzar a cuidar tu piel?</h2><p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/80">Reservá tu turno y armemos juntas un momento de cuidado que tu piel va a agradecer.</p><Button href="https://wa.me/5491100000000?text=Hola%20Micaela%2C%20quiero%20reservar%20un%20turno." variant="light" className="mt-9 px-7 py-4">Reservar turno por WhatsApp <MessageCircle size={18} /><ArrowUpRight size={15} /></Button></div></div></Reveal></section>;
}
