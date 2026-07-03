import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowUpRight, BarChart3, CreditCard, DollarSign, LayoutDashboard,
  Search, Settings, Tag, Users, Wallet,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel Admin · PANDOLFINO BOX" },
      { name: "description", content: "Panel administrativo interno de Pandolfino Box: alumnos, pagos, membresías y estadísticas." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Panel Admin · PANDOLFINO BOX" },
      { property: "og:description", content: "Herramienta interna de gestión de Pandolfino Box." },
    ],
  }),
  component: AdminPage,
});

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "alumnos", label: "Alumnos", icon: Users },
  { id: "pagos", label: "Pagos", icon: CreditCard },
  { id: "membresias", label: "Membresías", icon: Tag },
  { id: "stats", label: "Estadísticas", icon: BarChart3 },
] as const;

type TabId = (typeof TABS)[number]["id"];

const REV_DATA = [
  { m: "Ene", v: 4800000 }, { m: "Feb", v: 5300000 }, { m: "Mar", v: 5800000 },
  { m: "Abr", v: 6100000 }, { m: "May", v: 6800000 }, { m: "Jun", v: 7500000 },
];
const GROWTH = [
  { m: "Ene", v: 160 }, { m: "Feb", v: 172 }, { m: "Mar", v: 185 },
  { m: "Abr", v: 195 }, { m: "May", v: 208 }, { m: "Jun", v: 220 },
];
const PLANES = [
  { name: "Full Pass", value: 95, color: "var(--color-chart-1)" },
  { name: "Gym", value: 78, color: "var(--color-chart-2)" },
  { name: "Funcional", value: 52, color: "var(--color-chart-3)" },
  { name: "Boxeo", value: 47, color: "var(--color-chart-4)" },
];
const ALUMNOS = [
  { n: "Juan Pérez", p: "Full Pass", e: "Activo" },
  { n: "Ana Gómez", p: "Boxeo", e: "Activa" },
  { n: "Pedro Ruiz", p: "Gym", e: "Pendiente" },
  { n: "Lucía Fernández", p: "Full Pass", e: "Activa" },
  { n: "Mateo Silva", p: "Boxeo", e: "Activo" },
  { n: "Camila Torres", p: "Gym", e: "Activa" },
  { n: "Diego Romero", p: "Full Pass", e: "Pendiente" },
];

function AdminPage() {
  const [tab, setTab] = useState<TabId>("dashboard");

  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary">Panel administrativo</div>
            <h1 className="mt-1 font-display text-5xl">Pandolfino Box</h1>
          </div>
          <Button variant="outline" size="sm"><Settings className="mr-2 h-4 w-4" /> Configuración</Button>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold uppercase tracking-wider transition ${active ? "bg-gradient-red text-primary-foreground shadow-red" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            );
          })}
        </div>

        {tab === "dashboard" && <DashboardView />}
        {tab === "alumnos" && <AlumnosView />}
        {tab === "pagos" && <PagosView />}
        {tab === "membresias" && <MembresiasView />}
        {tab === "stats" && <StatsView />}
      </main>
      <SiteFooter />
    </div>
  );
}

function KPI({ icon: Icon, label, value, delta, accent }: any) {
  return (
    <Card className="border-border bg-card p-6">
      <div className="flex items-start justify-between">
        <div className={`grid h-11 w-11 place-items-center rounded-lg ${accent || "bg-primary/15 text-primary"}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
          <ArrowUpRight className="h-3 w-3" /> {delta}
        </span>
      </div>
      <div className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-4xl">{value}</div>
    </Card>
  );
}

function DashboardView() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPI icon={Users} label="Alumnos activos" value="220" delta="+8.4%" />
        <KPI icon={DollarSign} label="Ingresos del mes" value="$7.500.000" delta="+10.3%" accent="bg-emerald-500/15 text-emerald-400" />
        <KPI icon={Wallet} label="Cuotas pendientes" value="30" delta="-2.1%" accent="bg-amber-500/15 text-amber-400" />
        <KPI icon={ArrowUpRight} label="Nuevos alumnos" value="15" delta="+12.0%" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-2xl">Ingresos mensuales</h3>
              <p className="text-sm text-muted-foreground">Últimos 6 meses</p>
            </div>
            <Badge className="bg-primary/15 text-primary border border-primary/30">+56% YoY</Badge>
          </div>
          <ChartArea />
        </Card>

        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-2xl">Membresías</h3>
          <p className="text-sm text-muted-foreground">Distribución de planes</p>
          <ChartPie />
          <div className="mt-2 space-y-2">
            {PLANES.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /> {p.name}</span>
                <span className="font-semibold">{p.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-2xl">Crecimiento de alumnos</h3>
          <Badge className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">+37%</Badge>
        </div>
        <ChartGrowth />
      </Card>
    </div>
  );
}

function ChartArea() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={REV_DATA}>
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="m" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} />
          <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v/1000000).toFixed(1)}M`} />
          <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
          <Area type="monotone" dataKey="v" stroke="var(--color-primary)" strokeWidth={3} fill="url(#g1)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartPie() {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={PLANES} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} stroke="var(--color-card)">
            {PLANES.map((p, i) => (<Cell key={i} fill={p.color} />))}
          </Pie>
          <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartGrowth() {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <BarChart data={GROWTH}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="m" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} />
          <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} cursor={{ fill: "var(--color-muted)" }} />
          <Bar dataKey="v" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function StatusBadge({ s }: { s: string }) {
  const active = s.toLowerCase().startsWith("activ");
  return (
    <Badge className={`border uppercase text-[10px] tracking-widest ${active ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"}`}>
      {s}
    </Badge>
  );
}

function AlumnosView() {
  return (
    <Card className="border-border bg-card p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
        <h3 className="font-display text-2xl">Alumnos</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Buscar alumno..." className="h-10 w-64 bg-background pl-9" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Plan</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ALUMNOS.map((a) => (
              <tr key={a.n} className="border-b border-border/60 transition hover:bg-muted/40">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                      {a.n.split(" ").map((x) => x[0]).join("")}
                    </div>
                    <span className="font-semibold">{a.n}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.p}</td>
                <td className="px-6 py-4"><StatusBadge s={a.e} /></td>
                <td className="px-6 py-4 text-right"><Button variant="ghost" size="sm">Ver</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function PagosView() {
  const pagos = [
    { n: "Juan Pérez", m: "Junio 2026", v: "$53.000", e: "Pagado" },
    { n: "Ana Gómez", m: "Junio 2026", v: "$36.000", e: "Pagado" },
    { n: "Pedro Ruiz", m: "Junio 2026", v: "$45.000", e: "Pendiente" },
    { n: "Lucía Fernández", m: "Junio 2026", v: "$53.000", e: "Pagado" },
    { n: "Mateo Silva", m: "Junio 2026", v: "$45.000", e: "Pagado" },
    { n: "Diego Romero", m: "Junio 2026", v: "$53.000", e: "Pendiente" },
  ];
  return (
    <Card className="border-border bg-card p-0 overflow-hidden">
      <div className="border-b border-border px-6 py-4"><h3 className="font-display text-2xl">Pagos</h3></div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-6 py-3">Alumno</th>
              <th className="px-6 py-3">Período</th>
              <th className="px-6 py-3">Monto</th>
              <th className="px-6 py-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {pagos.map((p, i) => {
              const pagado = p.e === "Pagado";
              return (
                <tr key={i} className="border-b border-border/60">
                  <td className="px-6 py-4 font-semibold">{p.n}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{p.m}</td>
                  <td className="px-6 py-4 font-display text-xl">{p.v}</td>
                  <td className="px-6 py-4">
                    <Badge className={`border uppercase text-[10px] tracking-widest ${pagado ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"}`}>{p.e}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function MembresiasView() {
  const planes = [
    { n: "Plan Gym", precio: "$45.000", activos: 78, featured: false },
    { n: "Plan Boxeo", precio: "$36.000", activos: 47, featured: false },
    { n: "Plan Funcional", precio: "$45.000", activos: 52, featured: false },
    { n: "Plan Full Pass", precio: "$53.000", activos: 95, featured: true },
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {planes.map((p) => (
        <Card
          key={p.n}
          className={`p-6 ${p.featured ? "border-primary bg-gradient-to-br from-primary/20 to-card shadow-red" : "border-border bg-card"}`}
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.n}</div>
          <div className="mt-2 font-display text-4xl">{p.precio}</div>
          <div className="mt-1 text-sm text-muted-foreground">Por mes</div>
          <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Alumnos</div>
              <div className="font-display text-3xl">{p.activos}</div>
            </div>
            <Button variant="outline" size="sm">Editar</Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

function StatsView() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Crecimiento de alumnos</h3>
        <ChartGrowth />
      </Card>
      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Ingresos mensuales</h3>
        <ChartArea />
      </Card>
      <Card className="lg:col-span-2 border-border bg-card p-6">
        <h3 className="font-display text-2xl">Membresías más contratadas</h3>
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer>
            <BarChart data={PLANES} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis type="number" stroke="var(--color-muted-foreground)" />
              <YAxis dataKey="name" type="category" stroke="var(--color-muted-foreground)" width={100} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} cursor={{ fill: "var(--color-muted)" }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {PLANES.map((p, i) => (<Cell key={i} fill={p.color} />))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
