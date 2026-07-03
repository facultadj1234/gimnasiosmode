import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { CalendarDays, Check, CreditCard, Crown, Download, Flame, Mail, MapPin, Phone, Trophy, User } from "lucide-react";

export const Route = createFileRoute("/alumno")({
  head: () => ({
    meta: [
      { title: "Mi Cuenta · PANDOLFINO BOX" },
      { name: "description", content: "Portal privado de alumnos de Pandolfino Box: membresía, pagos y datos personales." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Mi Cuenta · PANDOLFINO BOX" },
      { property: "og:description", content: "Portal privado de alumnos de Pandolfino Box." },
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
  { icon: User, label: "Nombre", value: "Juan Pérez" },
  { icon: Mail, label: "Email", value: "juan.perez@email.com" },
  { icon: Phone, label: "Teléfono", value: "+54 9 261 555-0123" },
  { icon: MapPin, label: "Dirección", value: "San Martín 1450, Mendoza" },
];

function AlumnoPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Hola, Juan</div>
            <h1 className="mt-1 font-display text-5xl">Perfil de Alumno</h1>
          </div>
          <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 text-xs uppercase tracking-widest">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Membresía activa
          </Badge>
        </div>

        {/* Top summary */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2 border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-6 shadow-red">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary">
                  <Crown className="h-3.5 w-3.5" /> Plan Full Pass
                </div>
                <div className="mt-2 font-display text-4xl">Juan Pérez</div>
                <div className="mt-1 text-sm text-muted-foreground">Socio desde Marzo 2024 · ID #PB-00214</div>
              </div>
              <div className="hidden h-16 w-16 place-items-center rounded-xl bg-background/50 grid">
                <User className="h-7 w-7 text-primary" />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <Stat icon={CalendarDays} label="Próximo vencimiento" value="15/07/2026" />
              <Stat icon={Flame} label="Asistencias" value="18 / mes" />
              <Stat icon={Trophy} label="Racha" value="6 semanas" />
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

        {/* Pagos */}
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

        {/* Datos Personales */}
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
                  <div className="font-semibold">{d.value}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div className="mt-1 font-display text-2xl">{value}</div>
    </div>
  );
}
