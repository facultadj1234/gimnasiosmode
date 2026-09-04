import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Reveal, useScrollProgress } from "@/components/scroll-fx";
import { InscriptionFlow } from "@/components/inscription-flow";
import { PLANES, money, type Plan } from "@/lib/gym-config";

import {
  ArrowRight, Activity, Calendar, Check, Clock, Crown, Dumbbell, Flame, HeartPulse,
  ChevronLeft, ChevronRight, MapPin, MessageCircle, Navigation, Send, Shield,
  ShowerHead, Sparkles, Target, Timer, Trophy, Users, Zap,
} from "lucide-react";

import heroImg from "@/assets/g-hero-gym.jpg.asset.json";
import fuerzaImg from "@/assets/g-fuerza.jpg.asset.json";
import movimientoImg from "@/assets/g-movimiento.jpg.asset.json";
import cardioImg from "@/assets/g-cardio.jpg.asset.json";
import comunidadImg from "@/assets/g-comunidad.jpg.asset.json";
import movilidadImg from "@/assets/g-movilidad.jpg.asset.json";
import personalImg from "@/assets/g-personal.jpg.asset.json";
import salaImg from "@/assets/g-sala-musculacion.jpg.asset.json";
import funcionalImg from "@/assets/g-zona-funcional.jpg.asset.json";
import vestuariosImg from "@/assets/g-vestuarios.jpg.asset.json";

const WHATSAPP_NUMBER = "5490000000000";
const WHATSAPP_DISPLAY = "+54 9 000 000-0000";
const WHATSAPP_MSG = encodeURIComponent("Hola! Quiero info sobre las membresías del gimnasio.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;
const ADDRESS = "Av. Principal 1000, Ciudad";
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GIMNASIO — Superá tus límites" },
      { name: "description", content: "Musculación, cardio, funcional, fuerza, movilidad y entrenamiento personalizado. Una experiencia de entrenamiento premium diseñada para llevarte más lejos." },
      { property: "og:title", content: "GIMNASIO — Superá tus límites" },
      { property: "og:description", content: "Musculación, cardio, funcional, fuerza, movilidad y entrenamiento personalizado en un espacio premium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GIMNASIO — Superá tus límites" },
      { name: "twitter:description", content: "Entrenamiento premium: musculación, cardio, funcional, fuerza, movilidad y personalizado." },
    ],
  }),
  component: Home,
});

const HERO_PHRASES = ["SUPERÁ TUS LÍMITES", "ENTRENÁ CON PROPÓSITO", "TU MEJOR VERSIÓN EMPIEZA HOY"];

const SCROLL_SCENES = [
  { word: "FUERZA", img: fuerzaImg.url, text: "Cargas progresivas, técnica supervisada y planificación real." },
  { word: "MOVIMIENTO", img: movimientoImg.url, text: "Patrones funcionales que se traducen en tu vida diaria." },
  { word: "ENERGÍA", img: cardioImg.url, text: "Sesiones de alta intensidad que despiertan todo tu sistema." },
  { word: "COMUNIDAD", img: comunidadImg.url, text: "Entrenás solo, pero nunca estás solo." },
  { word: "RESULTADOS", img: personalImg.url, text: "Métricas, seguimiento y progreso que se ve." },
];

const STATS = [
  { value: "+2.500", label: "Socios activos", icon: Users },
  { value: "1.200 m²", label: "De instalaciones", icon: Trophy },
  { value: "6", label: "Disciplinas", icon: Dumbbell },
  { value: "24/7", label: "Acceso a sala", icon: Shield },
];

const ACTIVIDADES = [
  { name: "Musculación", icon: Dumbbell, desc: "Sala completa de peso libre, racks y máquinas de última generación.", img: fuerzaImg.url },
  { name: "Cardio", icon: HeartPulse, desc: "Cintas, remos, bicis y escaladoras con seguimiento de métricas.", img: cardioImg.url },
  { name: "Funcional", icon: Flame, desc: "Circuitos dinámicos de alta intensidad en 50 minutos.", img: movimientoImg.url },
  { name: "Fuerza", icon: Zap, desc: "Programas de powerlifting y fuerza estructurada por bloques.", img: comunidadImg.url },
  { name: "Movilidad", icon: Activity, desc: "Trabajo articular, flexibilidad y recuperación activa.", img: movilidadImg.url },
  { name: "Personalizado", icon: Target, desc: "Un coach dedicado, un plan hecho a medida de tus objetivos.", img: personalImg.url },
];

const INSTALACIONES = [
  { name: "Sala de Musculación", desc: "Racks olímpicos, peso libre y máquinas seleccionadas pieza por pieza.", img: salaImg.url, icon: Dumbbell },
  { name: "Zona Funcional", desc: "Pista de 20 m, rig completo, kettlebells, sleds y trineos.", img: funcionalImg.url, icon: Zap },
  { name: "Área de Cardio", desc: "Equipamiento conectado con métricas en tiempo real.", img: cardioImg.url, icon: Timer },
  { name: "Vestuarios Premium", desc: "Lockers con llave, duchas calientes y espacios amplios.", img: vestuariosImg.url, icon: ShowerHead },
];

/* Los planes provienen de la configuración genérica (src/lib/gym-config.ts) */


const GALERIA = [
  { src: comunidadImg.url, alt: "Clase grupal entrenando" },
  { src: salaImg.url, alt: "Sala de musculación" },
  { src: movimientoImg.url, alt: "Entrenamiento funcional" },
  { src: cardioImg.url, alt: "Zona de cardio" },
  { src: fuerzaImg.url, alt: "Trabajo de fuerza" },
  { src: vestuariosImg.url, alt: "Vestuarios premium" },
];

/* ---------------- HERO ---------------- */

function Hero() {
  const [phrase, setPhrase] = useState(0);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setPhrase((p) => (p + 1) % HERO_PHRASES.length), 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setOffset(window.scrollY);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const fade = Math.max(0, 1 - offset / 600);

  return (
    <section className="relative isolate h-[100svh] min-h-[620px] overflow-hidden">
      <div
        className="absolute inset-0 -z-20"
        style={{ transform: `translate3d(0, ${offset * 0.35}px, 0) scale(${1 + offset * 0.00012})`, willChange: "transform" }}
      >
        <img
          src={heroImg.url}
          alt="Atleta entrenando con barra en el gimnasio"
          width={1920}
          height={1280}
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/85 via-background/20 to-transparent" />
      <div className="absolute inset-0 -z-10 noise-overlay opacity-30" />

      <div className="mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-20 sm:px-6 sm:pb-24">
        <div style={{ opacity: fade, transform: `translate3d(0, ${offset * -0.08}px, 0)` }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-primary sm:text-xs">
            <Flame className="h-3.5 w-3.5" /> Entrenamiento de alto rendimiento
          </div>

          <h1 className="font-display leading-[0.82] tracking-tight text-[clamp(3.5rem,14vw,11rem)]">
            GIMNASIO
            <span className="sr-only"> — Superá tus límites</span>
          </h1>

          <div className="relative mt-4 h-[2.6rem] overflow-hidden sm:h-[3.4rem]">
            {HERO_PHRASES.map((p, i) => (
              <div
                key={p}
                className="absolute inset-0 flex items-center font-display text-2xl tracking-[0.2em] text-primary sm:text-4xl"
                style={{
                  opacity: phrase === i ? 1 : 0,
                  transform: `translate3d(0, ${phrase === i ? 0 : 24}px, 0)`,
                  transition: "opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {p}
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Un espacio pensado para que cada sesión cuente: equipamiento de primer nivel,
            coaches que te acompañan y una comunidad que empuja para adelante.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button asChild size="lg" className="h-14 w-full bg-gradient-red px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110 sm:w-auto">
              <a href="#planes">Comenzá ahora <ArrowRight className="ml-1 h-5 w-5" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-14 w-full border-foreground/30 bg-transparent px-8 text-sm font-bold uppercase tracking-widest hover:bg-foreground/10 sm:w-auto">
              <a href="#experiencia">Conocé el espacio</a>
            </Button>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
        style={{ opacity: fade }}
      >
        Scroll
      </div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */

function Marquee({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const shift = (progress - 0.5) * (reverse ? 600 : -600);

  return (
    <div ref={ref} className="overflow-hidden border-y border-border bg-card/30 py-6 sm:py-10">
      <div
        className="flex w-max items-center gap-10 whitespace-nowrap sm:gap-16"
        style={{ transform: `translate3d(${shift}px,0,0)`, willChange: "transform" }}
      >
        {[...words, ...words, ...words].map((w, i) => (
          <span key={`${w}-${i}`} className="flex items-center gap-10 font-display text-4xl tracking-[0.12em] sm:gap-16 sm:text-7xl">
            <span className={i % 2 === 0 ? "text-foreground/90" : "text-stroke"}>{w}</span>
            <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- SCROLL STORY (sticky) ---------------- */

function ScrollStory() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const count = SCROLL_SCENES.length;
  const active = Math.min(count - 1, Math.floor(progress * count * 0.999));

  return (
    <section id="experiencia" ref={ref} className="relative" style={{ height: `${count * 90}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {SCROLL_SCENES.map((s, i) => (
          <img
            key={s.word}
            src={s.img}
            alt={s.word}
            loading="lazy"
            width={1600}
            height={1200}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: active === i ? 1 : 0,
              transform: `scale(${active === i ? 1.04 : 1.14})`,
              transition: "opacity 900ms ease, transform 1600ms cubic-bezier(0.16,1,0.3,1)",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="absolute inset-0 noise-overlay opacity-25" />

        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6">
          <div className="mb-4 text-xs uppercase tracking-[0.4em] text-primary">
            0{active + 1} / 0{count}
          </div>
          <div className="relative h-[7rem] sm:h-[11rem]">
            {SCROLL_SCENES.map((s, i) => (
              <h2
                key={s.word}
                className="absolute inset-0 font-display leading-[0.85] tracking-tight text-[clamp(3rem,13vw,10rem)]"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: `translate3d(0, ${active === i ? 0 : 40}px, 0)`,
                  transition: "opacity 600ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {s.word}
              </h2>
            ))}
          </div>
          <div className="relative mt-4 h-16 max-w-lg">
            {SCROLL_SCENES.map((s, i) => (
              <p
                key={s.word}
                className="absolute inset-0 text-base text-muted-foreground sm:text-lg"
                style={{
                  opacity: active === i ? 1 : 0,
                  transform: `translate3d(0, ${active === i ? 0 : 20}px, 0)`,
                  transition: "opacity 600ms ease 100ms, transform 700ms cubic-bezier(0.16,1,0.3,1) 100ms",
                }}
              >
                {s.text}
              </p>
            ))}
          </div>

          <div className="mt-10 flex gap-2">
            {SCROLL_SCENES.map((s, i) => (
              <span
                key={s.word}
                className="h-0.5 flex-1 max-w-24 overflow-hidden rounded-full bg-foreground/15"
              >
                <span
                  className="block h-full bg-primary transition-all duration-500"
                  style={{ width: active >= i ? "100%" : "0%" }}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALERÍA ---------------- */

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
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <span className="text-left text-[11px] font-medium uppercase tracking-[0.28em] text-foreground/95">{item.alt}</span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-background/50 text-primary opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Anterior" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Siguiente" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-5xl border-border bg-background p-0 sm:rounded-2xl">
          {open !== null && (
            <div className="relative">
              <img src={GALERIA[open].src} alt={GALERIA[open].alt} className="max-h-[85vh] w-full rounded-2xl object-contain" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-b-2xl bg-gradient-to-t from-background/90 to-transparent p-5">
                <span className="text-sm uppercase tracking-[0.25em] text-foreground/90">{GALERIA[open].alt}</span>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Anterior" onClick={() => setOpen((v) => (v === null ? v : (v - 1 + GALERIA.length) % GALERIA.length))} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground">
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" aria-label="Siguiente" onClick={() => setOpen((v) => (v === null ? v : (v + 1) % GALERIA.length))} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:border-primary/60 hover:bg-primary hover:text-primary-foreground">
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

/* ---------------- PAGE ---------------- */

function Home() {
  const [planSel, setPlanSel] = useState<Plan | null>(null);
  const [reservaOpen, setReservaOpen] = useState(false);
  const onInscribirme = (p: Plan) => setPlanSel(p);
  const onReservar = () => setReservaOpen(true);

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <InscriptionFlow plan={planSel} onClose={() => setPlanSel(null)} />
      <ReservaClaseGratis open={reservaOpen} onClose={() => setReservaOpen(false)} />


      <Hero />

      {/* STATS */}
      <section className="relative border-y border-border bg-card/60 backdrop-blur">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="group flex items-center gap-3 px-4 py-6 transition hover:bg-primary/5 sm:gap-4 sm:px-6 sm:py-8">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary transition group-hover:scale-110 sm:h-14 sm:w-14">
                  <s.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-2xl leading-none sm:text-4xl">{s.value}</div>
                  <div className="mt-1.5 text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">{s.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee words={["FUERZA", "DISCIPLINA", "ENERGÍA", "PROGRESO", "COMUNIDAD"]} />

      <ScrollStory />

      {/* ACTIVIDADES */}
      <section id="actividades" className="relative py-24 sm:py-36">
        <div className="pointer-events-none absolute inset-0 -z-10 noise-overlay opacity-20" />
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Actividades</div>
                <h2 className="font-display text-4xl leading-none sm:text-6xl">Elegí cómo<br />querés entrenar</h2>
              </div>
              <p className="max-w-sm text-muted-foreground">
                Seis disciplinas, un mismo estándar: equipamiento profesional y coaches que corrigen, planifican y acompañan.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ACTIVIDADES.map((a, i) => (
              <Reveal key={a.name} delay={(i % 3) * 90}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card transition duration-500 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-red">
                  <div className="relative h-52 overflow-hidden">
                    <img src={a.img} alt={a.name} loading="lazy" width={1600} height={1200} className="h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  </div>
                  <div className="relative -mt-10 p-7">
                    <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/40 bg-background/80 text-primary backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <a.icon className="h-7 w-7" strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display text-3xl leading-none tracking-wide">{a.name.toUpperCase()}</h3>
                    <p className="mt-3 text-sm text-muted-foreground">{a.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INSTALACIONES */}
      <section id="instalaciones" className="relative border-y border-border bg-card/40 py-24 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">El espacio</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">Instalaciones de primer nivel</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                1.200 m² divididos en zonas específicas para que nunca esperes por un equipo.
              </p>
            </div>
          </Reveal>

          <div className="grid auto-rows-[280px] gap-4 sm:auto-rows-[340px] md:grid-cols-2">
            {INSTALACIONES.map((it, i) => (
              <Reveal key={it.name} delay={(i % 2) * 100} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card">
                  <img src={it.img} alt={it.name} loading="lazy" width={1600} height={1104} className="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                      <it.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-2xl tracking-wide sm:text-3xl">{it.name}</h3>
                    <p className="mt-2 max-w-md text-xs text-muted-foreground sm:text-sm">{it.desc}</p>
                  </div>
                  <div className="absolute inset-0 ring-0 ring-primary/0 transition group-hover:ring-2 group-hover:ring-primary/60" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee words={["MUSCULACIÓN", "CARDIO", "FUNCIONAL", "MOVILIDAD", "PERSONALIZADO"]} reverse />

      {/* PLANES */}
      <section id="planes" className="py-24 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Planes</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">Elegí tu membresía</h2>
              <p className="mt-4 text-muted-foreground">Pagá una vez, entrená todo el mes. Sin matrícula.</p>
            </div>
          </Reveal>
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANES.map((p, i) => (
              <Reveal key={p.name} delay={i * 80} className="h-full">
                <Card className={`relative flex h-full flex-col p-6 transition hover:-translate-y-1.5 sm:p-7 ${p.featured ? "border-primary bg-gradient-to-b from-primary/20 to-card shadow-red" : "border-border bg-card hover:border-primary/40"}`}>
                  {p.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-red px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground shadow-red">
                      <Crown className="mr-1 inline h-3 w-3" /> Recomendado
                    </div>
                  )}
                  <div className="mb-5">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.name}</div>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-display text-4xl sm:text-5xl">{money(p.price)}</span>
                      <span className="text-sm text-muted-foreground">/mes</span>
                    </div>
                  </div>
                  <div className="mb-6 rounded-lg border border-border bg-background/50 px-3 py-2.5">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Inscripción</div>
                    <div className="text-sm font-semibold">{money(p.inscripcion)} <span className="font-normal text-muted-foreground">— pago único</span></div>
                  </div>
                  <ul className="mb-8 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => onInscribirme(p)}
                    className={`h-12 w-full font-bold uppercase tracking-widest ${p.featured ? "bg-gradient-red text-primary-foreground shadow-red hover:brightness-110" : "bg-foreground text-background hover:bg-foreground/90"}`}
                  >
                    Inscribirme
                  </Button>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLASE DE PRUEBA GRATIS */}
      <section id="prueba" className="relative overflow-hidden border-y border-border py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 via-background to-background" />
        <div className="absolute inset-0 -z-10 noise-overlay opacity-30" />
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Reveal>
            <Card className="relative overflow-hidden border-primary/40 bg-card/80 p-8 shadow-red backdrop-blur sm:p-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-primary sm:text-xs">
                    <Sparkles className="h-3.5 w-3.5" /> Primera vez
                  </div>
                  <h2 className="font-display text-4xl leading-none sm:text-6xl">
                    Probá una clase <span className="text-primary">gratis</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
                    Elegí la actividad, el día y el horario que te queden cómodos. Sin costo y sin compromiso.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-4 lg:items-end">
                  <Button
                    size="lg"
                    onClick={onReservar}
                    className="h-14 w-full bg-gradient-red px-8 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110 sm:w-auto"
                  >
                    <Calendar className="mr-2 h-5 w-5" /> Reservar clase gratis
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>

      </section>

      {/* GALERÍA */}
      <section id="galeria" className="bg-card/40 py-24 sm:py-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Galería</div>
                <h2 className="font-display text-4xl leading-none sm:text-6xl">Viví el <span className="text-primary">gimnasio</span></h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                Deslizá para recorrer el espacio. Tocá una imagen para verla en grande.
              </p>
            </div>
          </Reveal>
          <GaleriaCarousel />
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative isolate overflow-hidden py-28 sm:py-40">
        <img src={comunidadImg.url} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 to-background" />
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display leading-[0.85] tracking-tight text-[clamp(2.75rem,10vw,7rem)]">
              EMPEZÁ HOY.<br /><span className="text-primary">SIN EXCUSAS.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              Tu primera sesión define el resto. Reservá tu lugar y entrená con el estándar que merecés.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg" className="h-14 bg-gradient-red px-10 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                <a href="#planes">Ver membresías</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 border-foreground/30 bg-transparent px-10 text-sm font-bold uppercase tracking-widest hover:bg-foreground/10">
                <a href="#contacto">Hablar con el equipo</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <div className="mb-14 text-center">
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Contacto</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">Sumate al gimnasio</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Escribinos, visitanos o reservá una clase. Estamos para ayudarte a empezar.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red">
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

            <a href={MAPS_LINK} target="_blank" rel="noreferrer" className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Dirección</div>
              <div className="mt-1 font-display text-2xl leading-tight">Av. Principal 1000</div>
              <p className="mt-2 text-sm text-muted-foreground">Ciudad</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary">
                <Navigation className="h-4 w-4" /> Cómo llegar
              </div>
            </a>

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

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <iframe
                title="Ubicación del gimnasio"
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

/* ---------------- RESERVA DE CLASE GRATIS (sin pago) ---------------- */

const DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const HORARIOS = ["08:00", "10:00", "12:00", "16:00", "18:00", "20:00"];

function ReservaClaseGratis({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [actividad, setActividad] = useState(ACTIVIDADES[0].name);
  const [dia, setDia] = useState(DIAS[0]);
  const [hora, setHora] = useState(HORARIOS[0]);
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function close() {
    onClose();
    window.setTimeout(() => { setDone(false); setError(""); }, 200);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return setError("Ingresá tu nombre.");
    if (!/^[\d\s+()-]{8,20}$/.test(telefono.trim())) return setError("Ingresá un teléfono válido.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setError("Ingresá un correo válido.");
    setError("");
    setDone(true);
  }

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-2 text-xs font-semibold uppercase tracking-widest transition ${
      active ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
    }`;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-xl overflow-y-auto p-5 sm:w-full sm:p-8">
        {done ? (
          <div className="space-y-5 py-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
              <Check className="h-8 w-8" />
            </div>
            <div>
              <h2 className="font-display text-3xl leading-none">¡Reserva confirmada!</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Te esperamos el {dia} a las {hora} para tu clase de {actividad.toLowerCase()}. Sin costo.
              </p>
            </div>
            <Button onClick={close} className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground">Listo</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-6">
            <div>
              <h2 className="font-display text-3xl leading-none">Reservá tu clase gratis</h2>
              <p className="mt-2 text-sm text-muted-foreground">Elegí actividad, día y horario. No se solicita ningún pago.</p>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Actividad</div>
              <div className="flex flex-wrap gap-2">
                {ACTIVIDADES.map((a) => (
                  <button type="button" key={a.name} onClick={() => setActividad(a.name)} className={chip(actividad === a.name)}>{a.name}</button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Día</div>
              <div className="flex flex-wrap gap-2">
                {DIAS.map((d) => (
                  <button type="button" key={d} onClick={() => setDia(d)} className={chip(dia === d)}>{d}</button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Horario</div>
              <div className="flex flex-wrap gap-2">
                {HORARIOS.map((h) => (
                  <button type="button" key={h} onClick={() => setHora(h)} className={chip(hora === h)}>{h}</button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre y apellido" aria-label="Nombre y apellido" className="h-12 bg-background/60 sm:col-span-2" />
              <Input value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Teléfono / WhatsApp" aria-label="Teléfono" inputMode="tel" className="h-12 bg-background/60" />
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo electrónico" aria-label="Correo electrónico" type="email" className="h-12 bg-background/60" />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" className="h-13 w-full bg-gradient-red py-4 font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
              Confirmar reserva
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
