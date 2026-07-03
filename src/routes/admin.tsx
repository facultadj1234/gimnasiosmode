import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { SiteFooter } from "@/components/site-footer";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import {
  ArrowUpRight, BarChart3, Bell, CalendarClock, CreditCard, DollarSign,
  LayoutDashboard, MessageSquare, Package, Search, Send, Settings,
  Tag, UserPlus, Users, Wallet, Check, Copy, LogOut,
} from "lucide-react";
import pbLogo from "@/assets/pb-logo.png.asset.json";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel Admin · PANDOLFINO BOX" },
      { name: "description", content: "Sistema integral de gestión de Pandolfino Box: alumnos, cuotas, pagos, vencimientos y membresías." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Panel Admin · PANDOLFINO BOX" },
      { property: "og:description", content: "Sistema integral de gestión de Pandolfino Box." },
    ],
  }),
  component: AdminPage,
});

// ─────────────────────────── Types & mock ───────────────────────────
type Estado = "Activo" | "Inactivo";
type Actividad = "Boxeo" | "Gimnasio" | "Funcional" | "Full Pass";
interface Alumno {
  id: string; nombre: string; apellido: string; dni: string;
  email: string; telefono: string; actividad: Actividad; estado: Estado;
  inicio: string; vencimiento: string; monto: number;
}

const PRECIOS: Record<Actividad | "Clase de Prueba", number> = {
  Boxeo: 36000, Gimnasio: 45000, Funcional: 45000, "Full Pass": 53000, "Clase de Prueba": 0,
};

const INITIAL_ALUMNOS: Alumno[] = [
  { id: "a1", nombre: "Joaquin", apellido: "Oviedo", dni: "47725121", email: "oviedojoaquin962@gmail.com", telefono: "2615722072", actividad: "Full Pass", estado: "Activo", inicio: "2024-03-01", vencimiento: "2026-07-15", monto: 53000 },
  { id: "a2", nombre: "Ana", apellido: "Gómez", dni: "38112547", email: "ana.gomez@mail.com", telefono: "2615550111", actividad: "Boxeo", estado: "Activo", inicio: "2025-01-10", vencimiento: "2026-07-05", monto: 36000 },
  { id: "a3", nombre: "Pedro", apellido: "Ruiz", dni: "40221876", email: "pedro.ruiz@mail.com", telefono: "2615550222", actividad: "Gimnasio", estado: "Inactivo", inicio: "2024-08-15", vencimiento: "2026-06-30", monto: 45000 },
  { id: "a4", nombre: "Lucía", apellido: "Fernández", dni: "42558931", email: "lucia.f@mail.com", telefono: "2615550333", actividad: "Full Pass", estado: "Activo", inicio: "2024-11-20", vencimiento: "2026-07-04", monto: 53000 },
  { id: "a5", nombre: "Mateo", apellido: "Silva", dni: "44112009", email: "mateo.silva@mail.com", telefono: "2615550444", actividad: "Boxeo", estado: "Activo", inicio: "2025-04-01", vencimiento: "2026-07-10", monto: 36000 },
  { id: "a6", nombre: "Camila", apellido: "Torres", dni: "45889221", email: "cami.torres@mail.com", telefono: "2615550555", actividad: "Funcional", estado: "Activo", inicio: "2025-05-11", vencimiento: "2026-07-20", monto: 45000 },
  { id: "a7", nombre: "Diego", apellido: "Romero", dni: "39774102", email: "diego.romero@mail.com", telefono: "2615550666", actividad: "Full Pass", estado: "Activo", inicio: "2024-06-05", vencimiento: "2026-07-03", monto: 53000 },
];

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "alumnos", label: "Alumnos", icon: Users },
  { id: "nuevo", label: "Nuevo Alumno", icon: UserPlus },
  { id: "cuotas", label: "Cuotas", icon: CreditCard },
  { id: "pagos", label: "Pagos", icon: DollarSign },
  { id: "vencimientos", label: "Vencimientos", icon: CalendarClock },
  { id: "membresias", label: "Membresías", icon: Package },
  { id: "mensajes", label: "Mensajes", icon: MessageSquare },
  { id: "config", label: "Configuración", icon: Settings },
] as const;
type NavId = (typeof NAV)[number]["id"];

const WHATSAPP_BASE = "https://wa.me/";
const cleanPhone = (t: string) => t.replace(/\D/g, "").replace(/^0+/, "");
const waLink = (tel: string, msg: string) =>
  `${WHATSAPP_BASE}54${cleanPhone(tel)}?text=${encodeURIComponent(msg)}`;
const money = (n: number) => "$" + n.toLocaleString("es-AR");

// Días hasta vencimiento (positivo = futuro, negativo = vencido)
function daysUntil(iso: string): number {
  const d = new Date(iso + "T00:00:00");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

// ─────────────────────────── Root ───────────────────────────
function AdminPage() {
  const [tab, setTab] = useState<NavId>("dashboard");
  const [alumnos, setAlumnos] = useState<Alumno[]>(INITIAL_ALUMNOS);

  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <Sidebar tab={tab} setTab={setTab} />
        <div className="flex min-h-screen flex-col">
          <Topbar tab={tab} />
          <main className="flex-1 px-4 py-6 sm:px-8">
            {tab === "dashboard" && <DashboardView alumnos={alumnos} />}
            {tab === "alumnos" && <AlumnosView alumnos={alumnos} setAlumnos={setAlumnos} />}
            {tab === "nuevo" && <NuevoAlumnoView onCreate={(a) => { setAlumnos((prev) => [a, ...prev]); setTab("alumnos"); }} />}
            {tab === "cuotas" && <CuotasView alumnos={alumnos} setAlumnos={setAlumnos} />}
            {tab === "pagos" && <PagosView alumnos={alumnos} />}
            {tab === "vencimientos" && <VencimientosView alumnos={alumnos} />}
            {tab === "membresias" && <MembresiasView />}
            {tab === "mensajes" && <MensajesView alumnos={alumnos} />}
            {tab === "config" && <ConfigView />}
          </main>
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────── Chrome ───────────────────────────
function Sidebar({ tab, setTab }: { tab: NavId; setTab: (t: NavId) => void }) {
  return (
    <aside className="sticky top-0 z-20 flex h-16 w-full items-center gap-2 overflow-x-auto border-b border-border bg-card/95 px-3 backdrop-blur lg:h-screen lg:w-[260px] lg:flex-col lg:items-stretch lg:gap-1 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
      <div className="hidden items-center gap-3 border-b border-border pb-5 lg:flex">
        <img src={pbLogo.url} alt="Pandolfino Box" className="h-10 w-10 object-contain" />
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Admin</div>
          <div className="truncate font-display text-lg leading-tight">Pandolfino Box</div>
        </div>
      </div>

      <nav className="flex items-center gap-1 lg:mt-4 lg:flex-col lg:items-stretch">
        {NAV.map((n) => {
          const active = tab === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              className={`group flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition lg:w-full ${
                active
                  ? "bg-gradient-red text-primary-foreground shadow-red"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <n.icon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">{n.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="ml-auto hidden lg:mt-auto lg:block">
        <Button variant="outline" size="sm" className="w-full">
          <LogOut className="mr-2 h-4 w-4" /> Salir
        </Button>
      </div>
    </aside>
  );
}

function Topbar({ tab }: { tab: NavId }) {
  const label = NAV.find((n) => n.id === tab)?.label ?? "";
  return (
    <header className="sticky top-16 z-10 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/80 px-4 backdrop-blur sm:px-8 lg:top-0">
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Panel administrativo</div>
        <h1 className="truncate font-display text-2xl leading-tight sm:text-3xl">{label}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button aria-label="Notificaciones" className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition hover:text-foreground">
          <Bell className="h-4 w-4" />
        </button>
        <div className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 sm:flex">
          <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">PB</div>
          <div className="text-xs leading-tight">
            <div className="font-semibold">Administrador</div>
            <div className="text-muted-foreground">Pandolfino Box</div>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────── Dashboard ───────────────────────────
const REV_DATA = [
  { m: "Ene", v: 4800000 }, { m: "Feb", v: 5300000 }, { m: "Mar", v: 5800000 },
  { m: "Abr", v: 6100000 }, { m: "May", v: 6800000 }, { m: "Jun", v: 7500000 },
];
const GROWTH = [
  { m: "Ene", v: 160 }, { m: "Feb", v: 172 }, { m: "Mar", v: 185 },
  { m: "Abr", v: 195 }, { m: "May", v: 208 }, { m: "Jun", v: 220 },
];

function DashboardView({ alumnos }: { alumnos: Alumno[] }) {
  const activos = alumnos.filter((a) => a.estado === "Activo").length;
  const pendientes = alumnos.filter((a) => daysUntil(a.vencimiento) <= 5 && a.estado === "Activo").length;
  const hoy = alumnos.filter((a) => daysUntil(a.vencimiento) === 0).length;
  const recaudacion = alumnos.filter((a) => a.estado === "Activo").reduce((s, a) => s + a.monto, 0);
  const nuevos = 15;

  const planes = (["Boxeo", "Gimnasio", "Funcional", "Full Pass"] as Actividad[]).map((k, i) => ({
    name: k,
    value: alumnos.filter((a) => a.actividad === k).length,
    color: `var(--color-chart-${i + 1})`,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <KPI icon={Users} label="Alumnos activos" value={String(activos)} delta="+8.4%" />
        <KPI icon={DollarSign} label="Recaudación del mes" value={money(recaudacion)} delta="+10.3%" accent="bg-emerald-500/15 text-emerald-400" />
        <KPI icon={Wallet} label="Cuotas pendientes" value={String(pendientes)} delta="-2.1%" accent="bg-amber-500/15 text-amber-400" />
        <KPI icon={CalendarClock} label="Vencen hoy" value={String(hoy)} delta="Hoy" accent="bg-primary/15 text-primary" />
        <KPI icon={UserPlus} label="Nuevos del mes" value={String(nuevos)} delta="+12%" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-2xl">Ingresos mensuales</h3>
              <p className="text-sm text-muted-foreground">Últimos 6 meses</p>
            </div>
            <Badge className="border border-primary/30 bg-primary/15 text-primary">+56% YoY</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={REV_DATA}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                <Area type="monotone" dataKey="v" stroke="var(--color-primary)" strokeWidth={3} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-2xl">Distribución de planes</h3>
          <p className="text-sm text-muted-foreground">Alumnos por actividad</p>
          <div className="h-56">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={planes} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} stroke="var(--color-card)">
                  {planes.map((p, i) => (<Cell key={i} fill={p.color} />))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2">
            {planes.map((p) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /> {p.name}
                </span>
                <span className="font-semibold">{p.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-2xl">Crecimiento de alumnos</h3>
          <Badge className="border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">+37%</Badge>
        </div>
        <div className="h-64">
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
      </Card>
    </div>
  );
}

function KPI({ icon: Icon, label, value, delta, accent }: { icon: any; label: string; value: string; delta: string; accent?: string }) {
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
      <div className="mt-1 font-display text-3xl">{value}</div>
    </Card>
  );
}

// ─────────────────────────── Alumnos ───────────────────────────
type Filtro = "todos" | "activos" | "inactivos" | Actividad;

function AlumnosView({ alumnos, setAlumnos }: { alumnos: Alumno[]; setAlumnos: (a: Alumno[]) => void }) {
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return alumnos.filter((a) => {
      const matchQ = !t || a.dni.includes(t) || a.nombre.toLowerCase().includes(t) || a.apellido.toLowerCase().includes(t);
      const matchF =
        filtro === "todos" ? true :
        filtro === "activos" ? a.estado === "Activo" :
        filtro === "inactivos" ? a.estado === "Inactivo" :
        a.actividad === filtro;
      return matchQ && matchF;
    });
  }, [alumnos, q, filtro]);

  const toggleEstado = (id: string) => {
    setAlumnos(alumnos.map((a) => a.id === id ? { ...a, estado: a.estado === "Activo" ? "Inactivo" : "Activo" } : a));
  };

  const FILTROS: { id: Filtro; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "activos", label: "Activos" },
    { id: "inactivos", label: "Inactivos" },
    { id: "Boxeo", label: "Boxeo" },
    { id: "Gimnasio", label: "Gimnasio" },
    { id: "Funcional", label: "Funcional" },
    { id: "Full Pass", label: "Full Pass" },
  ];

  return (
    <Card className="overflow-hidden border-border bg-card p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por DNI, nombre o apellido..." className="h-10 bg-background pl-9" />
        </div>
        <div className="flex flex-wrap gap-1">
          {FILTROS.map((f) => {
            const active = filtro === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFiltro(f.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-widest transition ${
                  active ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-6 py-3">Alumno</th>
              <th className="px-6 py-3">DNI</th>
              <th className="px-6 py-3">Actividad</th>
              <th className="px-6 py-3">Vencimiento</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => {
              const nombreCompleto = `${a.nombre} ${a.apellido}`;
              return (
                <tr key={a.id} className="border-b border-border/60 transition hover:bg-muted/40">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                        {(a.nombre[0] || "") + (a.apellido[0] || "")}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{nombreCompleto}</div>
                        <div className="truncate text-xs text-muted-foreground">{a.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm">{a.dni}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{a.actividad}</td>
                  <td className="px-6 py-4 text-sm">{a.vencimiento}</td>
                  <td className="px-6 py-4"><EstadoBadge s={a.estado} /></td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" onClick={() => toggleEstado(a.id)}>
                      {a.estado === "Activo" ? "Desactivar" : "Reactivar"}
                    </Button>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-6 py-12 text-center text-sm text-muted-foreground">No hay alumnos que coincidan con la búsqueda.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function EstadoBadge({ s }: { s: Estado }) {
  const active = s === "Activo";
  return (
    <Badge className={`border uppercase text-[10px] tracking-widest ${active ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400" : "border-amber-500/30 bg-amber-500/15 text-amber-400"}`}>
      {s}
    </Badge>
  );
}

// ─────────────────────────── Nuevo Alumno ───────────────────────────
function NuevoAlumnoView({ onCreate }: { onCreate: (a: Alumno) => void }) {
  const [form, setForm] = useState({
    nombre: "", apellido: "", dni: "", email: "", telefono: "", nacimiento: "",
    actividad: "Full Pass" as Actividad, inicio: new Date().toISOString().slice(0, 10),
    vencimiento: "", estado: "Activo" as Estado,
  });
  const [creado, setCreado] = useState<null | { email: string; pass: string }>(null);
  const [copiado, setCopiado] = useState(false);

  const setF = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm({ ...form, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const pass = "PB" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const nuevo: Alumno = {
      id: "a" + Date.now(),
      nombre: form.nombre, apellido: form.apellido, dni: form.dni,
      email: form.email, telefono: form.telefono, actividad: form.actividad,
      estado: form.estado, inicio: form.inicio,
      vencimiento: form.vencimiento || form.inicio,
      monto: PRECIOS[form.actividad],
    };
    setCreado({ email: form.email, pass });
    setTimeout(() => onCreate(nuevo), 4000);
  };

  if (creado) {
    return (
      <div className="mx-auto max-w-xl">
        <Card className="border-emerald-500/30 bg-card p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
            <Check className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-3xl">Cuenta creada</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Se envió automáticamente un correo de bienvenida con las credenciales.
            El alumno deberá cambiar su contraseña al iniciar sesión por primera vez.
          </p>
          <div className="mt-6 space-y-3 rounded-xl border border-border bg-background/40 p-4 text-left">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Usuario</div>
              <div className="font-mono text-sm">{creado.email}</div>
            </div>
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Contraseña temporal</div>
                <div className="truncate font-mono text-sm">{creado.pass}</div>
              </div>
              <Button
                size="sm" variant="outline"
                onClick={() => { navigator.clipboard?.writeText(creado.pass); setCopiado(true); setTimeout(() => setCopiado(false), 1500); }}
              >
                <Copy className="mr-2 h-3.5 w-3.5" /> {copiado ? "Copiado" : "Copiar"}
              </Button>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Redirigiendo al listado de alumnos...</p>
        </Card>
      </div>
    );
  }

  return (
    <Card className="mx-auto max-w-4xl border-border bg-card p-6 sm:p-8">
      <h2 className="font-display text-3xl">Registrar Nuevo Alumno</h2>
      <p className="mt-1 text-sm text-muted-foreground">Completá los datos. Se generará automáticamente su cuenta.</p>

      <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}>
        <Field label="Nombre"><Input required value={form.nombre} onChange={(e) => setF("nombre", e.target.value)} /></Field>
        <Field label="Apellido"><Input required value={form.apellido} onChange={(e) => setF("apellido", e.target.value)} /></Field>
        <Field label="DNI"><Input required inputMode="numeric" value={form.dni} onChange={(e) => setF("dni", e.target.value)} /></Field>
        <Field label="Correo electrónico"><Input required type="email" value={form.email} onChange={(e) => setF("email", e.target.value)} /></Field>
        <Field label="Teléfono"><Input required value={form.telefono} onChange={(e) => setF("telefono", e.target.value)} /></Field>
        <Field label="Fecha de nacimiento (opcional)"><Input type="date" value={form.nacimiento} onChange={(e) => setF("nacimiento", e.target.value)} /></Field>

        <Field label="Actividad">
          <Select value={form.actividad} onValueChange={(v) => setF("actividad", v as Actividad)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Boxeo">Boxeo</SelectItem>
              <SelectItem value="Gimnasio">Gimnasio</SelectItem>
              <SelectItem value="Funcional">Funcional</SelectItem>
              <SelectItem value="Full Pass">Full Pass</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Tipo de Membresía">
          <Select value={form.actividad} onValueChange={(v) => setF("actividad", v as Actividad)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Boxeo">Boxeo — {money(PRECIOS.Boxeo)}</SelectItem>
              <SelectItem value="Gimnasio">Gimnasio — {money(PRECIOS.Gimnasio)}</SelectItem>
              <SelectItem value="Funcional">Funcional — {money(PRECIOS.Funcional)}</SelectItem>
              <SelectItem value="Full Pass">Full Pass — {money(PRECIOS["Full Pass"])}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Fecha de inicio"><Input type="date" required value={form.inicio} onChange={(e) => setF("inicio", e.target.value)} /></Field>
        <Field label="Fecha de vencimiento"><Input type="date" required value={form.vencimiento} onChange={(e) => setF("vencimiento", e.target.value)} /></Field>

        <Field label="Estado">
          <Select value={form.estado} onValueChange={(v) => setF("estado", v as Estado)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Activo">Activo</SelectItem>
              <SelectItem value="Inactivo">Inactivo</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <div className="sm:col-span-2 pt-2">
          <Button type="submit" className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
            <UserPlus className="mr-2 h-4 w-4" /> Crear Cuenta
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Se creará el usuario con el correo indicado, se generará una contraseña temporal y se simulará el envío del email de bienvenida.
          </p>
        </div>
      </form>
    </Card>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

// ─────────────────────────── Cuotas ───────────────────────────
type PagoRow = { id: string; alumnoId: string; nombre: string; dni: string; membresia: Actividad; monto: number; vencimiento: string; pagado: boolean; fecha: string };

function CuotasView({ alumnos, setAlumnos }: { alumnos: Alumno[]; setAlumnos: (a: Alumno[]) => void }) {
  const [pagadas, setPagadas] = useState<Record<string, boolean>>({});

  const marcarPagada = (id: string) => setPagadas((p) => ({ ...p, [id]: true }));

  return (
    <Card className="overflow-hidden border-border bg-card p-0">
      <div className="border-b border-border px-6 py-4">
        <h2 className="font-display text-2xl">Cuotas del período</h2>
        <p className="text-sm text-muted-foreground">Marcá una cuota como pagada para actualizar el estado del alumno.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
              <th className="px-6 py-3">Alumno</th>
              <th className="px-6 py-3">DNI</th>
              <th className="px-6 py-3">Membresía</th>
              <th className="px-6 py-3">Monto</th>
              <th className="px-6 py-3">Vencimiento</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((a) => {
              const isPagada = pagadas[a.id];
              return (
                <tr key={a.id} className="border-b border-border/60">
                  <td className="px-6 py-4 font-semibold">{a.nombre} {a.apellido}</td>
                  <td className="px-6 py-4 font-mono text-sm">{a.dni}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{a.actividad}</td>
                  <td className="px-6 py-4 font-display text-lg">{money(a.monto)}</td>
                  <td className="px-6 py-4 text-sm">{a.vencimiento}</td>
                  <td className="px-6 py-4">
                    <Badge className={`border uppercase text-[10px] tracking-widest ${isPagada ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400" : "border-amber-500/30 bg-amber-500/15 text-amber-400"}`}>
                      {isPagada ? "Pagada" : "Pendiente"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {!isPagada && (
                      <Button size="sm" onClick={() => marcarPagada(a.id)}>
                        <Check className="mr-2 h-3.5 w-3.5" /> Marcar pagada
                      </Button>
                    )}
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

// ─────────────────────────── Pagos ───────────────────────────
function PagosView({ alumnos }: { alumnos: Alumno[] }) {
  const totalMes = alumnos.filter((a) => a.estado === "Activo").reduce((s, a) => s + a.monto, 0);
  const PERIODOS = [
    { label: "Pagos de hoy", monto: 265000, cant: 5 },
    { label: "Pagos de ayer", monto: 371000, cant: 7 },
    { label: "Últimos 7 días", monto: 1985000, cant: 42 },
    { label: "Este mes", monto: totalMes, cant: alumnos.filter((a) => a.estado === "Activo").length },
    { label: "Mes pasado", monto: 6800000, cant: 208 },
    { label: "Este año", monto: 36300000, cant: 1150 },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PERIODOS.map((p) => (
        <Card key={p.label} className="border-border bg-card p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.label}</div>
          <div className="mt-2 font-display text-4xl">{money(p.monto)}</div>
          <div className="mt-1 text-sm text-muted-foreground">{p.cant} operaciones</div>
        </Card>
      ))}
    </div>
  );
}

// ─────────────────────────── Vencimientos ───────────────────────────
function VencimientosView({ alumnos }: { alumnos: Alumno[] }) {
  const grupos = [
    { titulo: "Vencen hoy", filtro: (d: number) => d === 0, color: "border-primary/40" },
    { titulo: "Vencen mañana", filtro: (d: number) => d === 1, color: "border-amber-500/30" },
    { titulo: "Vencen esta semana", filtro: (d: number) => d > 1 && d <= 7, color: "border-emerald-500/30" },
    { titulo: "Vencidos", filtro: (d: number) => d < 0, color: "border-destructive/40" },
  ];

  return (
    <div className="space-y-8">
      {grupos.map((g) => {
        const rows = alumnos.filter((a) => g.filtro(daysUntil(a.vencimiento)));
        return (
          <Card key={g.titulo} className={`border-l-4 ${g.color} bg-card p-0 overflow-hidden`}>
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h3 className="font-display text-xl">{g.titulo}</h3>
              <Badge variant="outline">{rows.length}</Badge>
            </div>
            {rows.length === 0 ? (
              <div className="px-6 py-6 text-sm text-muted-foreground">Sin registros.</div>
            ) : (
              <ul className="divide-y divide-border">
                {rows.map((a) => {
                  const msg = `Hola ${a.nombre}. Tu membresía en Pandolfino Box vence el ${a.vencimiento}. Te esperamos en el box.`;
                  return (
                    <li key={a.id} className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-4">
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{a.nombre} {a.apellido}</div>
                        <div className="truncate text-xs text-muted-foreground">DNI {a.dni} · {a.actividad} · Vence {a.vencimiento}</div>
                      </div>
                      <a
                        href={waLink(a.telefono, msg)}
                        target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-emerald-500/15 px-3 py-2 text-xs font-semibold uppercase tracking-widest text-emerald-400 transition hover:bg-emerald-500/25"
                      >
                        <Send className="h-3.5 w-3.5" /> WhatsApp
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        );
      })}
    </div>
  );
}

// ─────────────────────────── Membresías ───────────────────────────
function MembresiasView() {
  const [planes, setPlanes] = useState([
    { n: "Plan Boxeo", precio: PRECIOS.Boxeo, activos: 47 },
    { n: "Plan Gimnasio", precio: PRECIOS.Gimnasio, activos: 78 },
    { n: "Plan Funcional", precio: PRECIOS.Funcional, activos: 52 },
    { n: "Plan Full Pass", precio: PRECIOS["Full Pass"], activos: 95, featured: true as boolean | undefined },
    { n: "Clase de Prueba", precio: 0, activos: 0 },
  ]);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [draft, setDraft] = useState<number>(0);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {planes.map((p, i) => (
        <Card
          key={p.n}
          className={`p-6 ${p.featured ? "border-primary bg-gradient-to-br from-primary/20 to-card shadow-red" : "border-border bg-card"}`}
        >
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{p.n}</div>
          {editingIdx === i ? (
            <div className="mt-2 space-y-2">
              <Input type="number" value={draft} onChange={(e) => setDraft(Number(e.target.value))} className="h-12 text-2xl" />
              <div className="flex gap-2">
                <Button size="sm" onClick={() => { setPlanes((arr) => arr.map((x, idx) => idx === i ? { ...x, precio: draft } : x)); setEditingIdx(null); }}>Guardar</Button>
                <Button size="sm" variant="outline" onClick={() => setEditingIdx(null)}>Cancelar</Button>
              </div>
            </div>
          ) : (
            <>
              <div className="mt-2 font-display text-4xl">{money(p.precio)}</div>
              <div className="mt-1 text-sm text-muted-foreground">Por mes</div>
              <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Alumnos</div>
                  <div className="font-display text-3xl">{p.activos}</div>
                </div>
                <Button variant="outline" size="sm" onClick={() => { setDraft(p.precio); setEditingIdx(i); }}>Editar</Button>
              </div>
            </>
          )}
        </Card>
      ))}
    </div>
  );
}

// ─────────────────────────── Mensajes ───────────────────────────
function MensajesView({ alumnos }: { alumnos: Alumno[] }) {
  const [selectedId, setSelectedId] = useState<string>(alumnos[0]?.id ?? "");
  const selected = alumnos.find((a) => a.id === selectedId) ?? alumnos[0];
  const defaultMsg = selected
    ? `Hola ${selected.nombre}. Tu membresía vence el ${selected.vencimiento}. Te esperamos en Pandolfino Box.`
    : "";
  const [msg, setMsg] = useState(defaultMsg);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Enviar recordatorio</h3>
        <p className="text-sm text-muted-foreground">Redactá el mensaje y enviálo por WhatsApp al alumno.</p>

        <div className="mt-6 space-y-4">
          <Field label="Alumno">
            <Select
              value={selectedId}
              onValueChange={(v) => {
                setSelectedId(v);
                const a = alumnos.find((x) => x.id === v);
                if (a) setMsg(`Hola ${a.nombre}. Tu membresía vence el ${a.vencimiento}. Te esperamos en Pandolfino Box.`);
              }}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {alumnos.map((a) => (
                  <SelectItem key={a.id} value={a.id}>{a.nombre} {a.apellido} — {a.telefono}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label="Mensaje">
            <Textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={6} />
          </Field>

          {selected && (
            <a
              href={waLink(selected.telefono, msg)}
              target="_blank" rel="noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-emerald-500 font-bold uppercase tracking-widest text-white transition hover:bg-emerald-600"
            >
              <Send className="h-4 w-4" /> Enviar por WhatsApp
            </a>
          )}
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Plantillas rápidas</h3>
        <p className="text-sm text-muted-foreground">Tocá una para cargarla en el mensaje.</p>
        <ul className="mt-4 space-y-3">
          {[
            "Hola {nombre}. Tu membresía vence mañana. Te esperamos en Pandolfino Box.",
            "Hola {nombre}. Registramos tu pago. ¡Gracias por seguir entrenando con nosotros!",
            "Hola {nombre}. Esta semana sumamos horarios nuevos de boxeo. Consultanos por WhatsApp.",
            "Hola {nombre}. Notamos que hace un tiempo no venís al box. ¿Todo bien? Te esperamos.",
          ].map((t, i) => (
            <li key={i}>
              <button
                onClick={() => setMsg(selected ? t.replace("{nombre}", selected.nombre) : t)}
                className="w-full rounded-lg border border-border bg-background/40 p-4 text-left text-sm transition hover:border-primary/40 hover:bg-primary/5"
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// ─────────────────────────── Config ───────────────────────────
function ConfigView() {
  const [config, setConfig] = useState({
    nombre: "Pandolfino Box",
    whatsapp: "+54 9 261 555-0123",
    correo: "info@pandolfinobox.com",
    direccion: "San Miguel 543, Las Heras, Mendoza",
    instagram: "@pandolfinobox",
    facebook: "PandolfinoBox",
    precioBoxeo: PRECIOS.Boxeo,
    precioGimnasio: PRECIOS.Gimnasio,
    precioFuncional: PRECIOS.Funcional,
    precioFull: PRECIOS["Full Pass"],
  });
  const [saved, setSaved] = useState(false);

  const set = <K extends keyof typeof config>(k: K, v: (typeof config)[K]) => setConfig({ ...config, [k]: v });

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2500); }}
      className="grid gap-6 lg:grid-cols-2"
    >
      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Datos del gimnasio</h3>
        <div className="mt-6 grid gap-5">
          <Field label="Nombre"><Input value={config.nombre} onChange={(e) => set("nombre", e.target.value)} /></Field>
          <Field label="Dirección"><Input value={config.direccion} onChange={(e) => set("direccion", e.target.value)} /></Field>
          <Field label="WhatsApp"><Input value={config.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} /></Field>
          <Field label="Correo"><Input type="email" value={config.correo} onChange={(e) => set("correo", e.target.value)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Instagram"><Input value={config.instagram} onChange={(e) => set("instagram", e.target.value)} /></Field>
            <Field label="Facebook"><Input value={config.facebook} onChange={(e) => set("facebook", e.target.value)} /></Field>
          </div>
          <Field label="Logo">
            <div className="flex items-center gap-4 rounded-lg border border-dashed border-border bg-background/40 p-4">
              <img src={pbLogo.url} alt="Logo" className="h-12 w-12 object-contain" />
              <Button type="button" variant="outline" size="sm">Cambiar logo</Button>
            </div>
          </Field>
        </div>
      </Card>

      <Card className="border-border bg-card p-6">
        <h3 className="font-display text-2xl">Precios de membresías</h3>
        <p className="text-sm text-muted-foreground">Modificá los precios sin tocar código.</p>
        <div className="mt-6 grid gap-5">
          <Field label="Boxeo"><Input type="number" value={config.precioBoxeo} onChange={(e) => set("precioBoxeo", Number(e.target.value))} /></Field>
          <Field label="Gimnasio"><Input type="number" value={config.precioGimnasio} onChange={(e) => set("precioGimnasio", Number(e.target.value))} /></Field>
          <Field label="Funcional"><Input type="number" value={config.precioFuncional} onChange={(e) => set("precioFuncional", Number(e.target.value))} /></Field>
          <Field label="Full Pass"><Input type="number" value={config.precioFull} onChange={(e) => set("precioFull", Number(e.target.value))} /></Field>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          {saved ? (
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400">
              <Check className="h-4 w-4" /> Cambios guardados
            </span>
          ) : <span />}
          <Button type="submit" className="bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
            Guardar cambios
          </Button>
        </div>
      </Card>
    </form>
  );
}
