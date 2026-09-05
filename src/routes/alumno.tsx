import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getUltimaInscripcion, onDemoUpdate, type DemoInscripcion } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  CalendarDays, Check, CreditCard, Crown, Download, Mail,
  Phone, User, IdCard, Lock, LogOut, ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/alumno")({
  head: () => ({
    meta: [
      { title: "Mi Cuenta · GIMNASIOS" },
      { name: "description", content: "Portal privado de alumnos: membresía, pagos y datos personales." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Mi Cuenta · GIMNASIOS" },
      { property: "og:description", content: "Portal privado de alumnos del gimnasio." },
    ],
  }),
  component: AlumnoPage,
});

const PAGOS = [
  { mes: "Junio 2026", monto: "$53.000", estado: "Pagado" },
  { mes: "Mayo 2026", monto: "$53.000", estado: "Pagado" },
  { mes: "Abril 2026", monto: "$53.000", estado: "Pagado" },
  { mes: "Marzo 2026", monto: "$53.000", estado: "Pagado" },
];

const DATOS = [
  { icon: User, label: "Nombre y Apellido", value: "ALEX MARTINEZ" },
  { icon: IdCard, label: "DNI", value: "35123456" },
  { icon: Mail, label: "Correo", value: "alex.martinez@email.com" },
  { icon: Phone, label: "Teléfono", value: "+54 9 000 000-0000" },
];

function AlumnoPage() {
  const [logged, setLogged] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      {logged ? <Perfil onLogout={() => setLogged(false)} /> : <LoginScreen onLogin={() => setLogged(true)} />}
      <SiteFooter />
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <main className="relative mx-auto flex min-h-[calc(100vh-160px)] max-w-md items-center px-4 pb-20 pt-28 sm:px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-32 -z-10 mx-auto h-72 w-72 rounded-full bg-primary/20 blur-3xl"
      />
      <Card className="w-full border-border/70 bg-card/80 p-8 shadow-card backdrop-blur">
        <div className="flex flex-col items-center text-center">
          <div className="grid h-16 w-16 place-items-center rounded-xl bg-gradient-red font-display text-2xl text-primary-foreground">G</div>
          <div className="mt-4 text-[10px] uppercase tracking-[0.35em] text-primary">Portal de Alumnos</div>
          <h1 className="mt-1 font-display text-4xl">Iniciar Sesión</h1>
          <p className="mt-2 text-sm text-muted-foreground">Ingresá con tu correo y contraseña.</p>
        </div>

        <form
          className="mt-8 space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            onLogin();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="login-email" className="text-xs uppercase tracking-widest text-muted-foreground">Correo electrónico</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="login-email" type="email" required autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="tunombre@email.com"
                className="h-12 bg-background/60 pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-pass" className="text-xs uppercase tracking-widest text-muted-foreground">Contraseña</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="login-pass" type="password" required autoComplete="current-password"
                value={pass} onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                className="h-12 bg-background/60 pl-10"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110"
          >
            Ingresar
          </Button>

          <div className="flex items-center justify-between text-xs">
            <button type="button" className="text-muted-foreground transition hover:text-primary">
              ¿Olvidaste tu contraseña?
            </button>
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Conexión segura
            </span>
          </div>
        </form>
      </Card>
    </main>
  );
}

function Perfil({ onLogout }: { onLogout: () => void }) {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Hola, Alex</div>
          <h1 className="mt-1 font-display text-5xl">Perfil de Alumno</h1>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 text-xs uppercase tracking-widest">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Membresía activa
          </Badge>
          <Button variant="outline" size="sm" onClick={onLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Cerrar sesión
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-2 border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-6 shadow-red">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
                <Crown className="h-3.5 w-3.5" /> Plan Full Pass
              </div>
              <div className="mt-2 font-display text-4xl">ALEX MARTINEZ</div>
              <div className="mt-1 text-sm text-muted-foreground">Socio desde Marzo 2024 · DNI 35.123.456</div>
            </div>
            <div className="hidden h-16 w-16 place-items-center rounded-xl bg-background/50 grid">
              <User className="h-7 w-7 text-primary" />
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-6">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
              <CalendarDays className="h-3 w-3" /> Próximo vencimiento
            </div>
            <div className="mt-1 font-display text-3xl">15/07/2026</div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between border-border bg-card p-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Saldo del mes</div>
            <div className="mt-2 font-display text-5xl">$53.000</div>
            <div className="mt-1 text-sm text-muted-foreground">Vence en 24 días</div>
          </div>
          <Button className="mt-6 h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
            <CreditCard className="mr-2 h-4 w-4" /> Pagar Membresía
          </Button>
        </Card>
      </div>

      <Card className="mt-8 border-border bg-card p-0 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div>
            <h2 className="font-display text-2xl">Historial de Pagos</h2>
            <p className="text-sm text-muted-foreground">Últimos movimientos de tu cuenta</p>
          </div>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            <Download className="mr-2 h-4 w-4" /> Exportar
          </Button>
        </div>
        <div className="divide-y divide-border">
          {PAGOS.map((p) => (
            <div key={p.mes} className="grid grid-cols-[1fr_auto_auto] items-center gap-4 px-6 py-4">
              <div>
                <div className="font-semibold">{p.mes}</div>
                <div className="text-xs text-muted-foreground">Plan Full Pass</div>
              </div>
              <div className="font-display text-xl">{p.monto}</div>
              <Badge className="border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 uppercase text-[10px] tracking-widest">
                <Check className="mr-1 h-3 w-3" /> {p.estado}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-8 border-border bg-card p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl">Datos Personales</h2>
            <p className="text-sm text-muted-foreground">Información de contacto del socio</p>
          </div>
          <Button variant="outline" size="sm">Editar</Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {DATOS.map((d) => (
            <div key={d.label} className="flex items-center gap-4 rounded-xl border border-border bg-background/40 p-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                <d.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{d.label}</div>
                <div className="truncate font-semibold">{d.value}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </main>
  );
}
