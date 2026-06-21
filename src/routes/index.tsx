import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  ArrowRight, Check, Crown, Dumbbell, Flame, MapPin,
  MessageCircle, Send, Shield, Star, Target, Trophy, Users, Zap,
} from "lucide-react";

import heroBoxer from "@/assets/hero-boxer.jpg";
import aboutTraining from "@/assets/about-training.jpg";
import personalizado from "@/assets/personalizado.jpg";
import boxeoImg from "@/assets/boxeo.png.asset.json";
import funcionalImg from "@/assets/funcional.png.asset.json";
import pesasImg from "@/assets/pesas.png.asset.json";
import gimnasioImg from "@/assets/gimnasio.png.asset.json";
import ringImg from "@/assets/ring.png.asset.json";
import gymTrainingImg from "@/assets/gym-training.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PANDOLFINO BOX — Entrená como un campeón" },
      { name: "description", content: "Gimnasio de alto rendimiento en Mendoza. Boxeo, musculación, funcional y entrenamiento personalizado con entrenadores profesionales." },
    ],
  }),
  component: Home,
});

const STATS = [
  { value: "+200", label: "Alumnos activos", icon: Users },
  { value: "12", label: "Entrenadores especializados", icon: Shield },
  { value: "1.500m²", label: "Instalaciones profesionales", icon: Trophy },
  { value: "24/7", label: "Comunidad deportiva", icon: Flame },
];

const ACTIVIDADES = [
  {
    name: "Boxeo", img: boxeoImg.url,
    desc: "Técnica, potencia y resistencia con coaches con experiencia competitiva.",
    benefits: ["Resistencia cardiovascular", "Defensa personal", "Coordinación y reflejos"],
  },
  {
    name: "Musculación", img: pesasImg.url,
    desc: "Sala equipada con máquinas de última generación y peso libre.",
    benefits: ["Hipertrofia y fuerza", "Planes personalizados", "Asesoramiento permanente"],
  },
  {
    name: "Funcional", img: funcionalImg.url,
    desc: "Clases dinámicas de alta intensidad con metodología profesional.",
    benefits: ["Quema de grasa", "Movilidad y core", "Energía explosiva"],
  },
  {
    name: "Entrenamiento Personalizado", img: personalizado,
    desc: "1-a-1 con un coach dedicado para resultados garantizados.",
    benefits: ["Plan a medida", "Seguimiento semanal", "Nutrición incluida"],
  },
];

const PLANES = [
  {
    name: "Plan Boxeo", price: "$25.000",
    features: ["Acceso a clases de boxeo", "Uso del ring", "2 evaluaciones técnicas", "Vestuarios y duchas"],
  },
  {
    name: "Plan Full Pass", price: "$45.000", featured: true,
    features: ["Acceso TOTAL al gimnasio", "Boxeo + Gym + Funcional", "Entrenador personal mensual", "Plan nutricional", "Invitados gratis x2 al mes"],
  },
  {
    name: "Plan Gym", price: "$30.000",
    features: ["Sala de musculación 24h", "Asesoramiento de coaches", "Cardio + funcional", "Vestuarios y duchas"],
  },
];

const GALERIA = [
  gymTrainingImg.url, ringImg.url, funcionalImg.url,
  pesasImg.url, boxeoImg.url, gimnasioImg.url,
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16">
        <img src={heroBoxer} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" width={1920} height={1280} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 -z-10 noise-overlay opacity-40" />
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center px-6 py-24 lg:py-32">
          <div className="max-w-3xl animate-slide-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary">
              <Flame className="h-3.5 w-3.5" /> Mendoza · Argentina
            </div>
            <h1 className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] tracking-tight">
              PANDOLFINO<br />
              <span className="text-primary">BOX</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              Entrená como un campeón. <span className="text-foreground">Superá tus límites.</span>
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="h-14 bg-gradient-red px-8 text-base font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                Inscribirme <ArrowRight className="ml-1 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 border-foreground/30 bg-transparent px-8 text-base font-bold uppercase tracking-widest hover:bg-foreground/10">
                Conocer actividades
              </Button>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div className="relative border-y border-border bg-card/50 backdrop-blur">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
            {STATS.map((s) => (
              <div key={s.label} className="flex items-center gap-4 px-6 py-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-3xl leading-none">{s.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="relative py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img src={aboutTraining} alt="Entrenamiento" loading="lazy" width={1280} height={1280} className="rounded-2xl object-cover shadow-card" />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-primary/30 bg-card p-6 shadow-red sm:block">
              <div className="font-display text-5xl text-primary">15+</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Años formando atletas</div>
            </div>
          </div>
          <div>
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Sobre Nosotros</div>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">
              Disciplina.<br />Superación.<br /><span className="text-primary">Resultados.</span>
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground">
              En Pandolfino Box transformamos atletas. Combinamos boxeo profesional, fuerza y acondicionamiento físico en un espacio diseñado para quienes no se conforman.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Target, t: "Disciplina", d: "Metodología profesional" },
                { icon: Zap, t: "Superación", d: "Superá tu mejor versión" },
                { icon: Shield, t: "Profesionalismo", d: "Coaches certificados" },
                { icon: Users, t: "Comunidad", d: "Una familia deportiva" },
              ].map((b) => (
                <div key={b.t} className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/50">
                  <b.icon className="mb-3 h-6 w-6 text-primary" />
                  <div className="font-display text-xl">{b.t}</div>
                  <div className="text-sm text-muted-foreground">{b.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVIDADES */}
      <section id="actividades" className="relative border-y border-border bg-card/40 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Nuestras disciplinas</div>
              <h2 className="font-display text-5xl leading-none sm:text-6xl">Actividades</h2>
            </div>
            <p className="hidden max-w-sm text-muted-foreground md:block">
              Cada disciplina, dictada por profesionales con trayectoria. Elegí tu camino.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {ACTIVIDADES.map((a) => (
              <Card key={a.name} className="group relative overflow-hidden border-border bg-card p-0 transition hover:border-primary/60 hover:shadow-red">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={a.img} alt={a.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  <div className="absolute bottom-0 p-6">
                    <h3 className="font-display text-3xl tracking-wide">{a.name.toUpperCase()}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground">{a.desc}</p>
                  <ul className="my-5 space-y-2">
                    {a.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
                      </li>
                    ))}
                  </ul>
                  <Button variant="ghost" className="-mx-2 text-primary hover:bg-primary/10 hover:text-primary">
                    Más información <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBRESÍAS */}
      <section id="membresias" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Planes</div>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">Elegí tu Membresía</h2>
            <p className="mt-4 text-muted-foreground">Pagá una vez, entrená todo el mes. Sin matrícula.</p>
          </div>
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {PLANES.map((p) => (
              <Card key={p.name} className={`relative flex flex-col p-8 ${p.featured ? "border-primary bg-gradient-to-b from-primary/15 to-card shadow-red lg:scale-105" : "border-border bg-card"}`}>
                {p.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-red px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground shadow-red">
                    <Crown className="mr-1 inline h-3 w-3" /> Recomendado
                  </div>
                )}
                <div className="mb-6">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.name}</div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-6xl">{p.price}</span>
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
                  Inscribirme
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section id="galeria" className="border-y border-border bg-card/40 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Galería</div>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">El box por dentro</h2>
          </div>
          <div className="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
            {GALERIA.map((src, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:row-span-2" : ""}`}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Contacto</div>
            <h2 className="font-display text-5xl leading-none sm:text-6xl">Sumate al box</h2>
            <p className="mt-4 max-w-md text-muted-foreground">Escribinos y te asesoramos para empezar tu entrenamiento.</p>

            <div className="mt-10 space-y-4">
              {[
                { icon: MessageCircle, t: "WhatsApp", d: "+54 9 261 555-0123" },
                { icon: MapPin, t: "Dirección", d: "San Martín 1450, Mendoza" },
                { icon: Star, t: "Horarios", d: "Lun-Vie 06–23h · Sáb 09–18h" },
              ].map((c) => (
                <div key={c.t} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-primary/50">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.t}</div>
                    <div className="font-semibold">{c.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="https://wa.me/5492615550123" target="_blank" rel="noreferrer" className="mt-8 inline-flex h-14 items-center gap-3 rounded-lg bg-gradient-red px-8 text-base font-bold uppercase tracking-widest text-primary-foreground shadow-red transition hover:brightness-110">
              <MessageCircle className="h-5 w-5" /> Escribinos por WhatsApp
            </a>
          </div>

          <Card className="border-border bg-card p-8">
            <h3 className="font-display text-2xl">Mandanos un mensaje</h3>
            <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Nombre</label>
                  <Input className="mt-1 h-12 bg-background" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Teléfono</label>
                  <Input className="mt-1 h-12 bg-background" placeholder="+54 9 ..." />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                <Input className="mt-1 h-12 bg-background" type="email" placeholder="tu@email.com" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Mensaje</label>
                <Textarea className="mt-1 min-h-32 bg-background" placeholder="Contanos en qué te podemos ayudar..." />
              </div>
              <Button type="submit" className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                Enviar mensaje <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
