import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  ArrowRight, Award, Calendar, Check, Clock, Crown, Dumbbell, Flame, MapPin,
  MessageCircle, Navigation, Send, Shield, ShowerHead, Sparkles, Target, Trophy, Users, Zap,
} from "lucide-react";

import heroTurco from "@/assets/hero-turco.png.asset.json";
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
const ADDRESS = "San Martín 1450, Mendoza, Argentina";
const ADDRESS_QUERY = encodeURIComponent(ADDRESS);
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${ADDRESS_QUERY}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${ADDRESS_QUERY}&output=embed`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PANDOLFINO BOX — Boxeo, fuerza y comunidad en Mendoza" },
      { name: "description", content: "Casa de boxeo, musculación y entrenamiento funcional en Mendoza. Una comunidad real, entrenadores con trayectoria competitiva y un espacio pensado para entrenar en serio." },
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

const ACTIVIDADES_PRINCIPALES = [
  {
    name: "Boxeo", emoji: "🥊", img: boxeoImg.url,
    desc: "Nuestra disciplina madre. Técnica, footwork, combinaciones y sparring supervisado, en grupos por nivel y con coaches con ring.",
    benefits: ["Iniciación, intermedio y avanzado", "Sparring supervisado", "Coaches con trayectoria competitiva"],
  },
  {
    name: "Gimnasio", emoji: "🏋️", img: pesasImg.url,
    desc: "Sala completa para trabajar fuerza y composición corporal con planificación mensual y seguimiento real de cargas.",
    benefits: ["Rutinas armadas por coach", "Revisión cada 4 semanas", "Apoyo permanente en técnica"],
  },
];

const ACTIVIDADES_COMPLEMENTARIAS = [
  {
    name: "Funcional", emoji: "🔥", img: funcionalImg.url,
    desc: "Clases de 50 minutos con bloque de fuerza, metabólico y movilidad. Cupos reducidos, tres niveles de carga.",
  },
  {
    name: "Full Pass", emoji: "⭐", img: equipoImg.url,
    desc: "Acceso total: boxeo, gimnasio y funcional sin límites. La forma completa de vivir el box.",
  },
];

const PLANES = [
  { name: "Plan Gym", price: "$45.000", features: ["Sala de musculación", "Cardio + zona funcional", "Asesoramiento de coaches", "Vestuarios y duchas"] },
  { name: "Plan Boxeo", price: "$36.000", features: ["Acceso a clases de boxeo", "Uso del ring", "Evaluaciones técnicas", "Vestuarios y duchas"] },
  { name: "Plan Funcional", price: "$45.000", features: ["Clases funcionales ilimitadas", "Coach especializado", "Plan de movilidad", "Vestuarios y duchas"] },
  { name: "Plan Full Pass", price: "$53.000", featured: true, features: ["Acceso TOTAL al gimnasio", "Boxeo + Gym + Funcional", "Entrenador personal mensual", "Plan nutricional", "Invitados gratis x2 al mes"] },
];

const GALERIA = [equipoImg.url, ringImg.url, funcionalImg.url, pesasImg.url, boxeoImg.url, gimnasioImg.url];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pt-16">
        <img
          src={heroTurco.url}
          alt="Pandolfino Box — boxeador profesional"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center] opacity-50 sm:object-center sm:opacity-60"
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

      {/* HISTORIA */}
      <section id="historia" className="relative py-20 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-card">
              <img src={aboutImg.url} alt="Sesión de boxeo en Pandolfino Box" loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-primary/30 bg-card p-6 shadow-red sm:block">
              <div className="font-display text-5xl text-primary">2015</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Año de fundación</div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">La historia</div>
            <h2 className="font-display text-4xl leading-[0.95] sm:text-6xl">
              Un box nacido<br /> entre <span className="text-primary">guantes</span><br /> y barras.
            </h2>
            <div className="mt-7 space-y-4 text-muted-foreground">
              <p>
                Pandolfino Box abrió sus puertas en 2015 con una idea simple: un lugar donde el boxeo se entrene en serio, sin perder el espíritu de barrio que nos formó. Lo que empezó con un ring, dos bolsas y un grupo de amigos, hoy es un espacio de más de 600 m² en el centro de Mendoza.
              </p>
              <p>
                Detrás del proyecto está la familia Pandolfino y un equipo de coaches con paso por categorías amateur y profesional. Acá nadie es un número: se entrena con plan, con seguimiento y con la exigencia justa para cada nivel.
              </p>
              <p className="text-foreground/80">
                Sumamos sala de musculación y funcional sin perder el ADN. Seguimos siendo, antes que nada, un box.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {[
                { icon: Target, t: "Método", d: "Planes por nivel y seguimiento real" },
                { icon: Users, t: "Comunidad", d: "Grupos chicos, trato uno a uno" },
                { icon: Shield, t: "Coaches con ring", d: "Trayectoria amateur y profesional" },
                { icon: Zap, t: "Disciplina", d: "Cultura de trabajo y constancia" },
              ].map((b) => (
                <div key={b.t} className="rounded-xl border border-border bg-card p-4 transition hover:border-primary/50 sm:p-5">
                  <b.icon className="mb-3 h-6 w-6 text-primary" />
                  <div className="font-display text-lg sm:text-xl">{b.t}</div>
                  <div className="text-xs text-muted-foreground sm:text-sm">{b.d}</div>
                </div>
              ))}
            </div>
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

          <div className="grid auto-rows-[240px] gap-4 sm:auto-rows-[280px] md:grid-cols-3 md:grid-rows-2">
            {INSTALACIONES.map((it, i) => (
              <div
                key={it.name}
                className={`group relative overflow-hidden rounded-2xl border border-border bg-card animate-slide-up ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : ""
                }`}
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <img src={it.img} alt={it.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <it.icon className="h-5 w-5" />
                  </div>
                  <h3 className={`font-display tracking-wide ${i === 0 ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"}`}>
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

      {/* ACTIVIDADES */}
      <section id="actividades" className="relative py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between md:gap-6">
            <div>
              <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Actividades</div>
              <h2 className="font-display text-4xl leading-none sm:text-6xl">Boxeo y fuerza,<br />el corazón del box</h2>
            </div>
            <p className="max-w-sm text-muted-foreground">
              El boxeo es nuestra disciplina principal y el gimnasio nuestro segundo pilar. Funcional y Full Pass complementan la experiencia.
            </p>
          </div>

          {/* Principales: Boxeo + Gimnasio (grandes) */}
          <div className="grid gap-6 lg:grid-cols-2">
            {ACTIVIDADES_PRINCIPALES.map((a, i) => (
              <Card
                key={a.name}
                className="group relative overflow-hidden border-border bg-card p-0 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={a.img} alt={a.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/60 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary backdrop-blur">
                    Principal
                  </div>
                  <div className="absolute bottom-0 p-6 sm:p-8">
                    <div className="mb-2 text-4xl">{a.emoji}</div>
                    <h3 className="font-display text-4xl tracking-wide sm:text-6xl">{a.name.toUpperCase()}</h3>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-base text-muted-foreground">{a.desc}</p>
                  <ul className="my-6 grid gap-2 sm:grid-cols-2">
                    {a.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>

          {/* Complementarias: Funcional + Full Pass (pequeñas) */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {ACTIVIDADES_COMPLEMENTARIAS.map((a, i) => (
              <Card
                key={a.name}
                className="group relative flex items-stretch overflow-hidden border-border bg-card p-0 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-red animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="relative w-32 shrink-0 overflow-hidden sm:w-44">
                  <img src={a.img} alt={a.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/70" />
                </div>
                <div className="flex-1 p-5 sm:p-6">
                  <div className="mb-1 text-2xl">{a.emoji}</div>
                  <h3 className="font-display text-2xl tracking-wide sm:text-3xl">{a.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
                </div>
              </Card>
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

      {/* GALERÍA */}
      <section id="galeria" className="border-y border-border bg-card/40 py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-10 sm:mb-12">
            <div className="mb-3 text-xs uppercase tracking-[0.3em] text-primary">Galería</div>
            <h2 className="font-display text-4xl leading-none sm:text-6xl">El box por dentro</h2>
          </div>
          <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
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
              <div className="mt-1 font-display text-2xl leading-tight">San Martín 1450</div>
              <p className="mt-2 text-sm text-muted-foreground">Mendoza, Argentina</p>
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
