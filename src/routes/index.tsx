import type * as React from "react";
import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  ArrowRight, Award, Calendar, Check, Clock, Crown, Dumbbell, Flame, MapPin,
  ChevronLeft, ChevronRight, MessageCircle, Navigation, Send, Shield, ShowerHead, Sparkles, Target, Trophy, Users, Zap,
} from "lucide-react";

import heroTurco from "@/assets/pandolfino-fachada.png.asset.json";
import boxeoImg from "@/assets/boxeo.jpg.asset.json";
import funcionalImg from "@/assets/funcional.jpg.asset.json";
import pesasImg from "@/assets/pesas.jpg.asset.json";
import gimnasioImg from "@/assets/gimnasio.jpg.asset.json";
import ringImg from "@/assets/ring.jpg.asset.json";
import equipoImg from "@/assets/equipo.jpg.asset.json";
import personalizadoImg from "@/assets/personalizado.jpg.asset.json";
import aboutImg from "@/assets/about.jpg.asset.json";

// Datos de contacto oficiales
const WHATSAPP_NUMBER = "5492615550123"; // sin signos ni espacios — formato internacional
const WHATSAPP_DISPLAY = "+54 9 261 555-0123";
const WHATSAPP_MSG = encodeURIComponent("Hola! Quiero info sobre Pandolfino Box.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
const ADDRESS = "San Miguel 543, Las Heras, Mendoza, Argentina";
const ADDRESS_QUERY = encodeURIComponent(ADDRESS);
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PANDOLFINO BOX — Boxeo, fuerza y comunidad en Mendoza" },
      { name: "description", content: "Boxeo, musculación y entrenamiento funcional en Mendoza. Coaches con trayectoria competitiva y un espacio pensado para entrenar en serio." },
      { property: "og:title", content: "PANDOLFINO BOX — Boxeo, fuerza y comunidad en Mendoza" },
      { property: "og:description", content: "Boxeo, musculación y funcional en Mendoza. Comunidad real y coaches con trayectoria competitiva." },
      { property: "og:url", content: "https://pandolfino-peak-performance.lovable.app/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "https://pandolfino-peak-performance.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Pandolfino Box",
          image: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/5832141a-260a-41ba-bcbc-3ebaf97a68bf/id-preview-521b2164--7843f265-9065-4b90-8e1d-c2cb8d51e28a.lovable.app-1782923378272.png",
          url: "https://pandolfino-peak-performance.lovable.app/",
          telephone: "+54 9 261 555-0123",
          address: {
            "@type": "PostalAddress",
            streetAddress: "San Miguel 543",
            addressLocality: "Las Heras",
            addressRegion: "Mendoza",
            addressCountry: "AR",
          },
          openingHours: "Mo-Fr 07:00-22:00, Sa 09:00-14:00",
        }),
      },
    ],
  }),
  component: Home,
});

const STATS = [
  { value: "+200", label: "Atletas en el box", icon: Users },
  { value: "10", label: "Años de trayectoria", icon: Trophy },
  { value: "4", label: "Disciplinas en sala", icon: Dumbbell },
  { value: "7", label: "Coaches certificados", icon: Shield },
];

const INSTALACIONES = [
  { name: "Ring Profesional", desc: "Ring reglamentario de 5x5 m para sparring controlado y trabajo técnico.", img: ringImg.url, icon: Target },
  { name: "Sala de Musculación", desc: "Peso libre, racks olímpicos y máquinas seleccionadas pieza por pieza.", img: pesasImg.url, icon: Dumbbell },
  { name: "Área Funcional", desc: "Pista de 20 m, kettlebells, sleds y rig para clases grupales.", img: funcionalImg.url, icon: Zap },
  { name: "Vestuarios y Comodidades", desc: "Vestuarios separados, duchas calientes y lockers con llave.", img: gimnasioImg.url, icon: ShowerHead },
];

const BoxingGlove = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 10c0-2.8 2.2-5 5-5h1a4 4 0 0 1 4 4v3a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" />
    <path d="M7 13v3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3" />
    <path d="M9 19v2h6v-2" />
    <path d="M17 9h.5a1.5 1.5 0 0 1 0 3H17" />
  </svg>
);

const ACTIVIDADES = [
  {
    name: "Boxeo", icon: BoxingGlove,
    desc: "Entrenamiento técnico, físico y deportivo para todos los niveles. Footwork, combinaciones y sparring supervisado.",
    points: ["Iniciación, intermedio y avanzado", "Sparring supervisado", "Coaches con trayectoria en el ring"],
  },
  {
    name: "Gimnasio", icon: Dumbbell,
    desc: "Musculación, fuerza y acondicionamiento físico en una sala completa, con planificación mensual y seguimiento de cargas.",
    points: ["Rutinas armadas por coach", "Revisión cada 4 semanas", "Peso libre y máquinas"],
  },
  {
    name: "Funcional", icon: Flame,
    desc: "Entrenamientos dinámicos orientados al rendimiento general. Fuerza, metabólico y movilidad en 50 minutos.",
    points: ["Clases de 50 minutos", "Bloques de fuerza y metcon", "Movilidad al cierre"],
  },
  {
    name: "Full Pass", icon: Crown,
    desc: "Acceso completo a todas las actividades del box. La forma integral de entrenar con nosotros.",
    points: ["Boxeo + Gimnasio + Funcional", "Acceso sin restricciones", "Beneficios exclusivos"],
  },
];

const PLANES = [
  { name: "Plan Gym", price: "$45.000", features: ["Sala de musculación", "Cardio + zona funcional", "Asesoramiento de coaches", "Vestuarios y duchas"] },
  { name: "Plan Boxeo", price: "$36.000", features: ["Acceso a clases de boxeo", "Uso del ring", "Evaluaciones técnicas", "Vestuarios y duchas"] },
  { name: "Plan Funcional", price: "$45.000", features: ["Clases funcionales ilimitadas", "Coach especializado", "Plan de movilidad", "Vestuarios y duchas"] },
  { name: "Plan Full Pass", price: "$53.000", featured: true, features: ["Acceso TOTAL al gimnasio", "Boxeo + Gym + Funcional", "Entrenador personal mensual", "Plan nutricional", "Invitados gratis x2 al mes"] },
];

const GALERIA: { src: string; alt: string }[] = [
  { src: equipoImg.url, alt: "Equipo entrenando en Pandolfino Box" },
  { src: ringImg.url, alt: "Ring profesional del box" },
  { src: funcionalImg.url, alt: "Clase de funcional en acción" },
  { src: pesasImg.url, alt: "Sala de musculación con peso libre" },
  { src: boxeoImg.url, alt: "Entrenamiento de boxeo técnico" },
  { src: gimnasioImg.url, alt: "Área de gimnasio del box" },
];

function GaleriaCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-gallery-item]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.6;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <>
      <div className="relative">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALERIA.map((item, i) => (
            <button
              key={i}
              type="button"
              data-gallery-item
              onClick={() => setOpen(i)}
              className="group relative aspect-[4/5] w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:border-primary/60 hover:shadow-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-[55%] md:w-[40%] lg:w-[30%] xl:w-[23%]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-[900ms] ease-out will-change-transform group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <div className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-primary/40 transition duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <span className="text-left text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/95">{item.alt}</span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-background/50 text-primary opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-card/80 to-transparent sm:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-card/80 to-transparent sm:block" />

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Anterior"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Siguiente"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-5xl border-border bg-background p-0 sm:rounded-2xl">
          {open !== null && (
            <div className="relative">
              <img
                src={GALERIA[open].src}
                alt={GALERIA[open].alt}
                className="max-h-[85vh] w-full rounded-2xl object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-b-2xl bg-gradient-to-t from-background/90 to-transparent p-5">
                <span className="text-sm uppercase tracking-[0.25em] text-foreground/90">{GALERIA[open].alt}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Anterior"
                    onClick={() => setOpen((v) => (v === null ? v : (v - 1 + GALERIA.length) % GALERIA.length))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Siguiente"
                    onClick={() => setOpen((v) => (v === null ? v : (v + 1) % GALERIA.length))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}



function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16">
        <img
          src={heroTurco.url}
          alt="Fachada de Pandolfino Box en Mendoza"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-55 sm:opacity-65"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/40 sm:hidden" />
        <div className="absolute inset-0 -z-10 noise-overlay opacity-40" />
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center px-5 py-16 sm:px-6 sm:py-24 lg:py-32">
          <div className="max-w-3xl animate-slide-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-primary sm:text-xs">
              <Flame className="h-3.5 w-3.5" /> Mendoza · Desde 2015
            </div>
            <h1 className="font-display leading-[0.85] tracking-tight text-[clamp(3rem,12vw,8rem)]">
              PANDOLFINO<br />
              <span className="text-primary">BOX</span>
              <span className="sr-only"> — Boxeo y Fuerza en Mendoza</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:mt-6 sm:text-xl">
              Un espacio donde el <span className="text-foreground">boxeo</span> y la <span className="text-foreground">preparación física</span> se combinan para crear una comunidad comprometida con el entrenamiento, el esfuerzo y la mejora constante.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button asChild size="lg" className="h-14 w-full bg-gradient-red px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110 sm:w-auto sm:text-base">
                <a href="#actividades">Ver actividades <ArrowRight className="ml-1 h-5 w-5" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 w-full border-foreground/30 bg-transparent px-8 text-sm font-bold uppercase tracking-widest hover:bg-foreground/10 sm:w-auto sm:text-base">
                <a href="#contacto">Contactanos</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative border-y border-border bg-card/60 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="group flex items-center gap-3 px-4 py-6 transition hover:bg-primary/5 animate-slide-up sm:gap-4 sm:px-6 sm:py-8"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition group-hover:scale-110 group-hover:shadow-red sm:h-14 sm:w-14">
                <s.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl leading-none sm:text-4xl">{s.value}</div>
                <div className="mt-1.5 text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACTIVIDADES */}
      <section id="actividades" className="relative py-20 sm:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 noise-overlay opacity-20" />
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between md:gap-6">
            <div>
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Actividades</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">Boxeo y fuerza,<br />el corazón del box</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              El boxeo es nuestra actividad principal y el gimnasio el segundo pilar. Funcional y Full Pass completan la experiencia.
            </p>
          </div>

          {/* Grid unificado */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACTIVIDADES.map((a, i) => (
              <Card
                key={a.name}
                className="group relative flex h-full flex-col overflow-hidden border-border bg-card p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-red animate-slide-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl opacity-0 transition group-hover:opacity-100" />

                <div className="relative flex flex-1 flex-col">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <a.icon className="h-8 w-8" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-display text-3xl leading-none tracking-wide">{a.name.toUpperCase()}</h3>
                  <p className="mt-4 text-sm text-muted-foreground">{a.desc}</p>

                  <ul className="mt-6 flex flex-1 flex-col gap-2">
                    {a.points.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* INSTALACIONES */}
      <section id="instalaciones" className="relative border-y border-border bg-card/40 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 text-center sm:mb-14">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">El espacio</div>
            <h2 className="font-display text-4xl leading-none sm:text-6xl">Un box, cuatro mundos</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Más de 600 m² distribuidos en ring, sala de musculación, zona funcional y vestuarios. Cada rincón pensado para entrenar bien.
            </p>
          </div>

          <div className="grid auto-rows-[260px] gap-4 sm:auto-rows-[320px] md:grid-cols-2">
            {INSTALACIONES.map((it, i) => (
              <div
                key={it.name}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card animate-slide-up"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <img src={it.img} alt={it.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <it.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl tracking-wide sm:text-3xl">
                    {it.name}
                  </h3>
                  <p className="mt-2 max-w-md text-xs text-muted-foreground sm:text-sm">{it.desc}</p>
                </div>
                <div className="absolute inset-0 ring-0 ring-primary/0 transition group-hover:ring-2 group-hover:ring-primary/60" />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* MEMBRESÍAS */}
      <section id="membresias" className="border-y border-border bg-card/40 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 text-center sm:mb-14">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Planes</div>
            <h2 className="font-display text-4xl leading-none sm:text-6xl">Elegí tu Membresía</h2>
            <p className="mt-4 text-muted-foreground">Pagá una vez, entrená todo el mes. Sin matrícula.</p>
          </div>
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANES.map((p) => (
              <Card key={p.name} className={`relative flex flex-col p-6 transition hover:-translate-y-1 sm:p-7 ${p.featured ? "border-primary bg-gradient-to-b from-primary/20 to-card shadow-red lg:scale-105" : "border-border bg-card hover:border-primary/40"}`}>
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-red px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground shadow-red">
                    <Crown className="mr-1 inline h-3 w-3" /> Recomendado
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.name}</div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl sm:text-5xl">{p.price}</span>
                    <span className="text-sm text-muted-foreground">/mes</span>
                  </div>
                </div>
                <ul className="mb-8 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <Button className={`h-12 w-full font-bold uppercase tracking-widest ${p.featured ? "bg-gradient-red text-primary-foreground shadow-red hover:brightness-110" : "bg-foreground text-background hover:bg-foreground/90"}`}>
                  Quiero Inscribirme
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CLASE DE PRUEBA */}
      <section id="prueba" className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="absolute inset-0 -z-10 noise-overlay opacity-30" />
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Card className="relative overflow-hidden border-primary/40 bg-card/80 p-8 shadow-red backdrop-blur sm:p-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-primary sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5" /> Oportunidad especial
                </div>
                <h2 className="font-display text-4xl leading-none sm:text-6xl">
                  Probá una <span className="text-primary">Clase</span>
                </h2>
                <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                  Realizá una clase de prueba por <span className="font-bold text-foreground">$12.000</span>. Si decidís continuar,
                  ese valor se descuenta del costo de tu primera membresía.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 lg:items-end">
                <div className="rounded-2xl border border-border bg-background/60 p-5 text-center">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Costo de prueba</div>
                  <div className="font-display text-4xl text-primary sm:text-5xl">$12.000</div>
                </div>
                <Button size="lg" className="h-14 w-full bg-gradient-red px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110 sm:w-auto sm:text-base">
                  <Calendar className="mr-2 h-5 w-5" /> Reservar Clase de Prueba
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* VIVÍ PANDOLFINO BOX */}
      <section id="galeria" className="border-y border-border bg-card/40 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Experiencia</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">
                Viví <span className="text-primary">Pandolfino Box</span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground sm:text-base">
              Entrenamientos, boxeo, comunidad y el ambiente que se vive día a día en el box. Deslizá para recorrer, tocá una imagen para verla en grande.
            </p>
          </div>
          <GaleriaCarousel />
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 text-center sm:mb-14">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Contacto</div>
            <h2 className="font-display text-4xl leading-none sm:text-6xl">Sumate al box</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Escribinos, visitanos o reservá una clase. Estamos para ayudarte a empezar.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
              <div className="mt-1 font-display text-2xl">{WHATSAPP_DISPLAY}</div>
              <p className="mt-2 text-sm text-muted-foreground">Respondemos al instante.</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
                Chatear ahora <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </a>

            {/* Dirección */}
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Dirección</div>
              <div className="mt-1 font-display text-2xl leading-tight">San Miguel 543</div>
              <p className="mt-2 text-sm text-muted-foreground">Las Heras, Mendoza, Argentina</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
                <Navigation className="h-4 w-4" /> Cómo llegar
              </div>
            </a>

            {/* Horarios */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Horarios</div>
              <div className="mt-1 font-display text-2xl">Atención</div>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                <li className="flex justify-between gap-4"><span>Lunes a Viernes</span><span className="text-foreground">06–23h</span></li>
                <li className="flex justify-between gap-4"><span>Sábados</span><span className="text-foreground">09–18h</span></li>
                <li className="flex justify-between gap-4"><span>Domingos</span><span className="text-foreground">Cerrado</span></li>
              </ul>
            </div>
          </div>

          {/* Mapa + formulario */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <iframe
                title="Ubicación de Pandolfino Box"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[420px] w-full grayscale-[40%] contrast-110 transition hover:grayscale-0 lg:h-full"
              />
            </div>

            <Card className="border-border bg-card p-6 sm:p-8">
              <h3 className="font-display text-2xl">Mandanos un mensaje</h3>
              <p className="mt-1 text-sm text-muted-foreground">Te respondemos en menos de 24 hs.</p>
              <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-nombre" className="text-xs uppercase tracking-widest text-muted-foreground">Nombre</label>
                    <Input id="contact-nombre" name="nombre" className="mt-1 h-12 bg-background" placeholder="Tu nombre" />
                  </div>
                  <div>
                    <label htmlFor="contact-telefono" className="text-xs uppercase tracking-widest text-muted-foreground">Teléfono</label>
                    <Input id="contact-telefono" name="telefono" className="mt-1 h-12 bg-background" placeholder="+54 9 ..." />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                  <Input id="contact-email" name="email" className="mt-1 h-12 bg-background" type="email" placeholder="tu@email.com" />
                </div>
                <div>
                  <label htmlFor="contact-mensaje" className="text-xs uppercase tracking-widest text-muted-foreground">Mensaje</label>
                  <Textarea id="contact-mensaje" name="mensaje" className="mt-1 min-h-32 bg-background" placeholder="Contanos en qué te podemos ayudar..." />
                </div>
                <Button type="submit" className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                  Enviar mensaje <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* WhatsApp flotante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chatear por WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-red text-primary-foreground shadow-red transition hover:scale-110 sm:bottom-8 sm:right-8"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40" />
      </a>

      <SiteFooter />
    </div>
  );
}
