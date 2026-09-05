import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { getInscripciones, onDemoUpdate } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import {
  Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis, Legend,
} from "recharts";
import {
  AlertTriangle, ArrowUpRight, Bell, CalendarClock, CreditCard, DollarSign,
  Eye, KeyRound, LayoutDashboard, Mail, MessageSquare, Package, Pencil,
  Search, Send, Settings, UserCog, UserPlus, Users, Wallet, Check, Copy,
  LogOut,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Panel Admin · GIMNASIOS" },
      { name: "description", content: "Sistema integral de gestión: alumnos, cuotas, pagos, vencimientos y membresías." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Panel Admin · GIMNASIOS" },
      { property: "og:description", content: "Sistema integral de gestión del gimnasio." },
    ],
  }),
  component: AdminPage,
});

// ─────────────────────────── Types & mock ───────────────────────────
type Estado = "Activo" | "Pendiente" | "Inactivo";
type Actividad = "Boxeo" | "Gimnasio" | "Funcional" | "Full Pass";
type MetodoPago = "Mercado Pago" | "Efectivo";
type EstadoCuota = "Pagada" | "Pendiente" | "Vencida";

interface Pago {
  id: string;
  fecha: string; // ISO
  metodo: MetodoPago;
  monto: number;
  concepto: string;
}
interface EventoHistorial {
  id: string;
  fecha: string;
  tipo: "Alta" | "Pago" | "Membresía" | "Estado" | "Observación";
  detalle: string;
}
interface Alumno {
  id: string; nombre: string; apellido: string; dni: string;
  email: string; telefono: string; actividad: Actividad; estado: Estado;
  inicio: string; vencimiento: string; monto: number;
  cuotaPagada: boolean;
  pagos: Pago[];
  historial: EventoHistorial[];
  observaciones?: string;
}

const PRECIOS: Record<Actividad | "Clase de Prueba", number> = {
  Boxeo: 36000, Gimnasio: 45000, Funcional: 45000, "Full Pass": 53000, "Clase de Prueba": 0,
};

const TEMP_PASSWORD = "Gimnasios2026";

const ACTIVIDAD_COLORS: Record<Actividad, string> = {
  Boxeo: "#ef4444",
  Gimnasio: "#3b82f6",
  Funcional: "#10b981",
  "Full Pass": "#f59e0b",
};

const INITIAL_ALUMNOS: Alumno[] = [
  {
    id: "a1", nombre: "Joaquin", apellido: "Oviedo", dni: "47725121",
    email: "oviedojoaquin962@gmail.com", telefono: "2615722072",
    actividad: "Full Pass", estado: "Activo", inicio: "2024-03-01",
    vencimiento: "2026-07-15", monto: 53000, cuotaPagada: true,
    pagos: [
      { id: "p1", fecha: "2026-06-15", metodo: "Mercado Pago", monto: 53000, concepto: "Cuota Julio" },
      { id: "p2", fecha: "2026-05-14", metodo: "Efectivo", monto: 53000, concepto: "Cuota Junio" },
      { id: "p3", fecha: "2026-04-15", metodo: "Mercado Pago", monto: 51000, concepto: "Cuota Mayo" },
    ],
    historial: [
      { id: "h1", fecha: "2024-03-01", tipo: "Alta", detalle: "Ingresó al sistema — Plan Full Pass" },
      { id: "h2", fecha: "2026-06-15", tipo: "Pago", detalle: "Cuota Julio abonada por Mercado Pago" },
      { id: "h3", fecha: "2026-05-14", tipo: "Pago", detalle: "Cuota Junio abonada en efectivo" },
    ],
  },
  {
    id: "a2", nombre: "Ana", apellido: "Gómez", dni: "38112547",
    email: "ana.gomez@mail.com", telefono: "2615550111",
    actividad: "Boxeo", estado: "Activo", inicio: "2025-01-10",
    vencimiento: "2026-07-05", monto: 36000, cuotaPagada: true,
    pagos: [
      { id: "p1", fecha: "2026-06-05", metodo: "Mercado Pago", monto: 36000, concepto: "Cuota Julio" },
    ],
    historial: [
      { id: "h1", fecha: "2025-01-10", tipo: "Alta", detalle: "Ingresó al sistema — Plan Boxeo" },
    ],
  },
  {
    id: "a3", nombre: "Pedro", apellido: "Ruiz", dni: "40221876",
    email: "pedro.ruiz@mail.com", telefono: "2615550222",
    actividad: "Gimnasio", estado: "Inactivo", inicio: "2024-08-15",
    vencimiento: "2026-04-30", monto: 45000, cuotaPagada: false,
    pagos: [
      { id: "p1", fecha: "2026-03-30", metodo: "Efectivo", monto: 45000, concepto: "Cuota Abril" },
    ],
    historial: [
      { id: "h1", fecha: "2024-08-15", tipo: "Alta", detalle: "Ingresó al sistema" },
      { id: "h2", fecha: "2026-06-01", tipo: "Estado", detalle: "Cambio de estado a Inactivo (confirmado por admin)" },
    ],
  },
  {
    id: "a4", nombre: "Lucía", apellido: "Fernández", dni: "42558931",
    email: "lucia.f@mail.com", telefono: "2615550333",
    actividad: "Full Pass", estado: "Activo", inicio: "2024-11-20",
    vencimiento: "2026-07-04", monto: 53000, cuotaPagada: true,
    pagos: [
      { id: "p1", fecha: "2026-06-04", metodo: "Mercado Pago", monto: 53000, concepto: "Cuota Julio" },
    ],
    historial: [{ id: "h1", fecha: "2024-11-20", tipo: "Alta", detalle: "Ingresó al sistema — Full Pass" }],
  },
  {
    id: "a5", nombre: "Mateo", apellido: "Silva", dni: "44112009",
    email: "mateo.silva@mail.com", telefono: "2615550444",
    actividad: "Boxeo", estado: "Activo", inicio: "2025-04-01",
    vencimiento: "2026-07-10", monto: 36000, cuotaPagada: false,
    pagos: [],
    historial: [{ id: "h1", fecha: "2025-04-01", tipo: "Alta", detalle: "Ingresó al sistema — Plan Boxeo" }],
  },
  {
    id: "a6", nombre: "Camila", apellido: "Torres", dni: "45889221",
    email: "cami.torres@mail.com", telefono: "2615550555",
    actividad: "Funcional", estado: "Pendiente", inicio: "2025-05-11",
    vencimiento: "2026-05-20", monto: 45000, cuotaPagada: false,
    pagos: [
      { id: "p1", fecha: "2026-04-20", metodo: "Mercado Pago", monto: 45000, concepto: "Cuota Mayo" },
    ],
    historial: [{ id: "h1", fecha: "2025-05-11", tipo: "Alta", detalle: "Ingresó al sistema" }],
  },
  {
    id: "a7", nombre: "Diego", apellido: "Romero", dni: "39774102",
    email: "diego.romero@mail.com", telefono: "2615550666",
    actividad: "Full Pass", estado: "Activo", inicio: "2024-06-05",
    vencimiento: "2026-07-03", monto: 53000, cuotaPagada: true,
    pagos: [
      { id: "p1", fecha: "2026-06-03", metodo: "Efectivo", monto: 53000, concepto: "Cuota Julio" },
    ],
    historial: [{ id: "h1", fecha: "2024-06-05", tipo: "Alta", detalle: "Ingresó al sistema — Full Pass" }],
  },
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
const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });

function daysUntil(iso: string): number {
  const d = new Date(iso + "T00:00:00");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - today.getTime()) / 86400000);
}

// ─────────────────────────── Root ───────────────────────────
function AdminPage() {
  const [tab, setTab] = useState<NavId>("dashboard");
  const [alumnos, setAlumnos] = useState<Alumno[]>(INITIAL_ALUMNOS);

  // Inscripciones generadas por el flujo online (demo, en el navegador)
  useEffect(() => {
    const sync = () => {
      const demo = getInscripciones().map<Alumno>((i) => ({
        id: i.id,
        nombre: i.nombre,
        apellido: i.apellido,
        dni: i.dni,
        email: i.email,
        telefono: i.telefono,
        actividad: (i.actividad as Actividad) ?? "Gimnasio",
        estado: i.estadoPago === "Aprobado" ? "Activo" : "Pendiente",
        inicio: i.fechaInscripcion,
        vencimiento: i.fechaVencimiento,
        monto: i.precio,
        cuotaPagada: i.estadoPago === "Aprobado",
        pagos: i.estadoPago === "Aprobado"
          ? [{ id: `${i.id}-p1`, fecha: i.fechaInscripcion, metodo: "Mercado Pago", monto: i.total, concepto: "Inscripción + primera cuota" }]
          : [],
        historial: [
          { id: `${i.id}-h1`, fecha: i.fechaInscripcion, tipo: "Alta", detalle: `Inscripción online — ${i.planName}` },
        ],
      }));
      setAlumnos((prev) => {
        const manuales = prev.filter((a) => !a.id.startsWith("SOC-"));
        return [...demo, ...manuales];
      });
    };
    sync();
    return onDemoUpdate(sync);
  }, []);


  const [fichaId, setFichaId] = useState<string | null>(null);

  const openFicha = (id: string) => setFichaId(id);
  const ficha = alumnos.find((a) => a.id === fichaId) || null;

  const updateAlumno = (id: string, patch: Partial<Alumno>) => {
    setAlumnos((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <Sidebar tab={tab} setTab={setTab} />
        <div className="flex min-h-screen flex-col">
          <Topbar tab={tab} />
          <main className="flex-1 px-4 py-6 sm:px-8">
            {tab === "dashboard" && <DashboardView alumnos={alumnos} onVer={openFicha} onGoTab={setTab} />}
            {tab === "alumnos" && <AlumnosView alumnos={alumnos} onVer={openFicha} />}
            {tab === "nuevo" && (
              <NuevoAlumnoView
                onCreate={(a) => { setAlumnos((prev) => [a, ...prev]); setTab("alumnos"); }}
              />
            )}
            {tab === "cuotas" && <CuotasView alumnos={alumnos} setAlumnos={setAlumnos} />}
            {tab === "pagos" && <PagosView alumnos={alumnos} />}
            {tab === "vencimientos" && <VencimientosView alumnos={alumnos} />}
            {tab === "membresias" && <MembresiasView />}
            {tab === "mensajes" && <MensajesView alumnos={alumnos} />}
            {tab === "config" && <ConfigView />}
          </main>
        </div>
      </div>

      <FichaAlumnoDialog
        alumno={ficha}
        onClose={() => setFichaId(null)}
        onUpdate={updateAlumno}
      />
    </div>
  );
}

// ─────────────────────────── Chrome ───────────────────────────
function Sidebar({ tab, setTab }: { tab: NavId; setTab: (t: NavId) => void }) {
  return (
    <aside className="sticky top-0 z-20 flex h-16 w-full items-center gap-2 overflow-x-auto border-b border-border bg-card/95 px-3 backdrop-blur lg:h-screen lg:w-[260px] lg:flex-col lg:items-stretch lg:gap-1 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-4 lg:py-6">
      <div className="hidden items-center gap-3 border-b border-border pb-5 lg:flex">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-red font-display text-lg text-primary-foreground">G</div>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Admin</div>
          <div className="truncate font-display text-lg leading-tight">GIMNASIOS</div>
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
            <div className="text-muted-foreground">GIMNASIOS</div>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────── Dashboard ───────────────────────────
const REV_12M = [
  { m: "Ago", v: 3900000 }, { m: "Sep", v: 4200000 }, { m: "Oct", v: 4600000 },
  { m: "Nov", v: 4800000 }, { m: "Dic", v: 5200000 }, { m: "Ene", v: 4800000 },
  { m: "Feb", v: 5300000 }, { m: "Mar", v: 5800000 }, { m: "Abr", v: 6100000 },
  { m: "May", v: 6800000 }, { m: "Jun", v: 7100000 }, { m: "Jul", v: 7500000 },
];

function DashboardView({
  alumnos, onVer, onGoTab,
}: { alumnos: Alumno[]; onVer: (id: string) => void; onGoTab: (t: NavId) => void }) {
  const activos = alumnos.filter((a) => a.estado === "Activo").length;
  const pendientesCuota = alumnos.filter((a) => !a.cuotaPagada && a.estado !== "Inactivo").length;
  const hoy = alumnos.filter((a) => daysUntil(a.vencimiento) === 0).length;
  const recaudacion = alumnos.reduce(
    (s, a) => s + a.pagos.filter((p) => sameMonth(p.fecha, new Date())).reduce((x, p) => x + p.monto, 0), 0,
  );
  const nuevos = 15;
  const paraRevisar = alumnos.filter((a) => a.estado === "Pendiente" || daysUntil(a.vencimiento) < -30);

  const planes = (["Boxeo", "Gimnasio", "Funcional", "Full Pass"] as Actividad[]).map((k) => ({
    name: k,
    value: alumnos.filter((a) => a.actividad === k).length,
    color: ACTIVIDAD_COLORS[k],
  }));

  const cuotasStats = [
    {
      name: "Pagadas", value: alumnos.filter((a) => a.cuotaPagada).length, color: "#10b981",
    },
    {
      name: "Pendientes",
      value: alumnos.filter((a) => !a.cuotaPagada && daysUntil(a.vencimiento) >= 0).length,
      color: "#f59e0b",
    },
    {
      name: "Vencidas",
      value: alumnos.filter((a) => !a.cuotaPagada && daysUntil(a.vencimiento) < 0).length,
      color: "#ef4444",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <KPI icon={Users} label="Alumnos activos" value={String(activos)} delta="+8.4%" />
        <KPI icon={DollarSign} label="Recaudación del mes" value={money(recaudacion)} delta="+10.3%" accent="bg-emerald-500/15 text-emerald-400" />
        <KPI icon={Wallet} label="Cuotas pendientes" value={String(pendientesCuota)} delta="Al día de hoy" accent="bg-amber-500/15 text-amber-400" />
        <KPI icon={CalendarClock} label="Vencen hoy" value={String(hoy)} delta="Hoy" accent="bg-primary/15 text-primary" />
        <KPI icon={UserPlus} label="Nuevos del mes" value={String(nuevos)} delta="+12%" />
      </div>

      {/* Alumnos para Revisar */}
      <Card className="border-amber-500/30 bg-card p-0 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-amber-500/15 text-amber-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl leading-tight">Alumnos para revisar</h3>
              <p className="text-xs text-muted-foreground">Cuotas vencidas hace más de 30 días — contactalos para confirmar continuidad.</p>
            </div>
          </div>
          <Badge className="border border-amber-500/30 bg-amber-500/15 text-amber-400">{paraRevisar.length}</Badge>
        </div>
        {paraRevisar.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-muted-foreground">Ningún alumno requiere revisión.</div>
        ) : (
          <ul className="divide-y divide-border">
            {paraRevisar.map((a) => (
              <li key={a.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-6 py-4">
                <div className="min-w-0">
                  <div className="truncate font-semibold">{a.nombre} {a.apellido}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    DNI {a.dni} · {a.actividad} · Vencía {fmtDate(a.vencimiento)} ({Math.abs(daysUntil(a.vencimiento))} días)
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => onVer(a.id)}>
                  <Eye className="mr-2 h-3.5 w-3.5" /> Ver ficha
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-2xl">Ingresos mensuales</h3>
              <p className="text-sm text-muted-foreground">Últimos 12 meses</p>
            </div>
            <Badge className="border border-primary/30 bg-primary/15 text-primary">+56% YoY</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={REV_12M}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="m" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} />
                <YAxis stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000000).toFixed(1)}M`} />
                <Tooltip
                  contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }}
                  cursor={{ fill: "var(--color-muted)" }}
                  formatter={(v: number) => money(v)}
                />
                <Bar dataKey="v" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <h3 className="font-display text-2xl">Alumnos por actividad</h3>
          <p className="text-sm text-muted-foreground">Distribución actual</p>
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
          <div>
            <h3 className="font-display text-2xl">Estado de las cuotas</h3>
            <p className="text-sm text-muted-foreground">Pagadas · Pendientes · Vencidas</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => onGoTab("cuotas")}>Ver cuotas</Button>
        </div>
        <div className="h-64">
          <ResponsiveContainer>
            <BarChart data={cuotasStats} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
              <XAxis type="number" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" stroke="var(--color-muted-foreground)" tick={{ fontSize: 12 }} width={90} />
              <Tooltip
                contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }}
                cursor={{ fill: "var(--color-muted)" }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="value" name="Cuotas" radius={[0, 6, 6, 0]}>
                {cuotasStats.map((c, i) => (<Cell key={i} fill={c.color} />))}
              </Bar>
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

function sameMonth(iso: string, d: Date) {
  const x = new Date(iso + "T00:00:00");
  return x.getMonth() === d.getMonth() && x.getFullYear() === d.getFullYear();
}

// ─────────────────────────── Alumnos ───────────────────────────
type Filtro = "todos" | "Activo" | "Pendiente" | "Inactivo" | Actividad;

function AlumnosView({ alumnos, onVer }: { alumnos: Alumno[]; onVer: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return alumnos.filter((a) => {
      const matchQ = !t || a.dni.includes(t) || a.nombre.toLowerCase().includes(t) || a.apellido.toLowerCase().includes(t);
      const matchF =
        filtro === "todos" ? true :
        (filtro === "Activo" || filtro === "Pendiente" || filtro === "Inactivo") ? a.estado === filtro :
        a.actividad === filtro;
      return matchQ && matchF;
    });
  }, [alumnos, q, filtro]);

  const FILTROS: { id: Filtro; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "Activo", label: "Activos" },
    { id: "Pendiente", label: "Pendientes" },
    { id: "Inactivo", label: "Inactivos" },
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
            {filtered.map((a) => (
              <tr key={a.id} className="border-b border-border/60 transition hover:bg-muted/40">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                      {(a.nombre[0] || "") + (a.apellido[0] || "")}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{a.nombre} {a.apellido}</div>
                      <div className="truncate text-xs text-muted-foreground">{a.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-sm">{a.dni}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{a.actividad}</td>
                <td className="px-6 py-4 text-sm">{fmtDate(a.vencimiento)}</td>
                <td className="px-6 py-4"><EstadoBadge s={a.estado} /></td>
                <td className="px-6 py-4 text-right">
                  <Button variant="outline" size="sm" onClick={() => onVer(a.id)}>
                    <Eye className="mr-2 h-3.5 w-3.5" /> Ver
                  </Button>
                </td>
              </tr>
            ))}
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
  const cls =
    s === "Activo" ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
    : s === "Pendiente" ? "border-amber-500/30 bg-amber-500/15 text-amber-400"
    : "border-destructive/30 bg-destructive/15 text-destructive";
  return (
    <Badge className={`border uppercase text-[10px] tracking-widest ${cls}`}>{s}</Badge>
  );
}

// ─────────────────────── Ficha Alumno (Dialog) ───────────────────────
function FichaAlumnoDialog({
  alumno, onClose, onUpdate,
}: {
  alumno: Alumno | null;
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Alumno>) => void;
}) {
  const open = !!alumno;
  const [editando, setEditando] = useState(false);
  const [form, setForm] = useState<Alumno | null>(null);

  const startEdit = () => { if (alumno) { setForm({ ...alumno }); setEditando(true); } };
  const saveEdit = () => {
    if (form && alumno) {
      onUpdate(alumno.id, {
        nombre: form.nombre, apellido: form.apellido, dni: form.dni,
        email: form.email, telefono: form.telefono, actividad: form.actividad,
        inicio: form.inicio, vencimiento: form.vencimiento,
        observaciones: form.observaciones,
      });
      setEditando(false);
    }
  };

  const registrarEfectivo = () => {
    if (!alumno) return;
    const nuevoPago: Pago = {
      id: "p" + Date.now(),
      fecha: new Date().toISOString().slice(0, 10),
      metodo: "Efectivo", monto: alumno.monto,
      concepto: "Cuota — pago en efectivo",
    };
    const evento: EventoHistorial = {
      id: "h" + Date.now(),
      fecha: nuevoPago.fecha,
      tipo: "Pago",
      detalle: `Pago en efectivo por ${money(alumno.monto)} registrado por admin`,
    };
    onUpdate(alumno.id, {
      cuotaPagada: true,
      pagos: [nuevoPago, ...alumno.pagos],
      historial: [evento, ...alumno.historial],
    });
  };

  const cambiarEstado = (nuevo: Estado) => {
    if (!alumno) return;
    const evento: EventoHistorial = {
      id: "h" + Date.now(),
      fecha: new Date().toISOString().slice(0, 10),
      tipo: "Estado",
      detalle: `Estado cambiado a ${nuevo}`,
    };
    onUpdate(alumno.id, { estado: nuevo, historial: [evento, ...alumno.historial] });
  };

  const resetPass = () => {
    if (!alumno) return;
    const evento: EventoHistorial = {
      id: "h" + Date.now(),
      fecha: new Date().toISOString().slice(0, 10),
      tipo: "Observación",
      detalle: `Contraseña restablecida a temporal (${TEMP_PASSWORD})`,
    };
    onUpdate(alumno.id, { historial: [evento, ...alumno.historial] });
    alert(`Contraseña temporal enviada al alumno: ${TEMP_PASSWORD}`);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) { setEditando(false); onClose(); } }}>
      <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto bg-card">
        {alumno && (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {(alumno.nombre[0] || "") + (alumno.apellido[0] || "")}
                </div>
                <div className="min-w-0">
                  <DialogTitle className="font-display text-2xl">{alumno.nombre} {alumno.apellido}</DialogTitle>
                  <DialogDescription>DNI {alumno.dni} · {alumno.actividad}</DialogDescription>
                </div>
                <div className="ml-auto"><EstadoBadge s={alumno.estado} /></div>
              </div>
            </DialogHeader>

            {/* Acciones */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-4">
              {!editando ? (
                <Button size="sm" variant="outline" onClick={startEdit}><Pencil className="mr-1.5 h-3.5 w-3.5" /> Editar</Button>
              ) : (
                <>
                  <Button size="sm" onClick={saveEdit}><Check className="mr-1.5 h-3.5 w-3.5" /> Guardar</Button>
                  <Button size="sm" variant="outline" onClick={() => setEditando(false)}>Cancelar</Button>
                </>
              )}
              {!alumno.cuotaPagada && (
                <Button size="sm" variant="outline" onClick={registrarEfectivo}>
                  <DollarSign className="mr-1.5 h-3.5 w-3.5" /> Registrar pago en efectivo
                </Button>
              )}
              <Select value={alumno.estado} onValueChange={(v) => cambiarEstado(v as Estado)}>
                <SelectTrigger className="h-8 w-auto min-w-[170px] text-xs">
                  <UserCog className="mr-1.5 h-3.5 w-3.5" />
                  <SelectValue placeholder="Cambiar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="Inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
              <Button size="sm" variant="outline" onClick={resetPass}>
                <KeyRound className="mr-1.5 h-3.5 w-3.5" /> Restablecer contraseña
              </Button>
              <a
                href={waLink(alumno.telefono, `Hola ${alumno.nombre}. Te escribimos desde GIMNASIOS.`)}
                target="_blank" rel="noreferrer"
                className="inline-flex h-8 items-center rounded-md bg-emerald-500/15 px-3 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/25"
              >
                <Send className="mr-1.5 h-3.5 w-3.5" /> WhatsApp
              </a>
              <a
                href={`mailto:${alumno.email}`}
                className="inline-flex h-8 items-center rounded-md border border-border px-3 text-xs font-semibold transition hover:bg-muted"
              >
                <Mail className="mr-1.5 h-3.5 w-3.5" /> Correo
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Datos personales */}
              <section>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Datos personales</h3>
                {editando && form ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <MiniField label="Nombre"><Input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} /></MiniField>
                    <MiniField label="Apellido"><Input value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} /></MiniField>
                    <MiniField label="DNI"><Input value={form.dni} onChange={(e) => setForm({ ...form, dni: e.target.value })} /></MiniField>
                    <MiniField label="Teléfono"><Input value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} /></MiniField>
                    <MiniField label="Correo" className="sm:col-span-2"><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></MiniField>
                  </div>
                ) : (
                  <dl className="space-y-2 text-sm">
                    <Row k="Nombre" v={alumno.nombre} />
                    <Row k="Apellido" v={alumno.apellido} />
                    <Row k="DNI" v={alumno.dni} />
                    <Row k="Correo" v={alumno.email} />
                    <Row k="Teléfono" v={alumno.telefono} />
                  </dl>
                )}
              </section>

              {/* Membresía */}
              <section>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Membresía</h3>
                {editando && form ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <MiniField label="Actividad">
                      <Select value={form.actividad} onValueChange={(v) => setForm({ ...form, actividad: v as Actividad, monto: PRECIOS[v as Actividad] })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Boxeo">Boxeo</SelectItem>
                          <SelectItem value="Gimnasio">Gimnasio</SelectItem>
                          <SelectItem value="Funcional">Funcional</SelectItem>
                          <SelectItem value="Full Pass">Full Pass</SelectItem>
                        </SelectContent>
                      </Select>
                    </MiniField>
                    <MiniField label="Monto"><Input value={money(form.monto)} disabled /></MiniField>
                    <MiniField label="Inicio"><Input type="date" value={form.inicio} onChange={(e) => setForm({ ...form, inicio: e.target.value })} /></MiniField>
                    <MiniField label="Vencimiento"><Input type="date" value={form.vencimiento} onChange={(e) => setForm({ ...form, vencimiento: e.target.value })} /></MiniField>
                  </div>
                ) : (
                  <dl className="space-y-2 text-sm">
                    <Row k="Actividad" v={alumno.actividad} />
                    <Row k="Tipo de membresía" v={`${alumno.actividad} — ${money(alumno.monto)}/mes`} />
                    <Row k="Inicio" v={fmtDate(alumno.inicio)} />
                    <Row k="Próximo vencimiento" v={fmtDate(alumno.vencimiento)} />
                    <Row k="Cuota actual" v={alumno.cuotaPagada ? "Pagada" : "Pendiente"} />
                  </dl>
                )}
              </section>
            </div>

            {/* Historial de pagos */}
            <section>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Historial de pagos</h3>
              {alumno.pagos.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">Sin pagos registrados.</div>
              ) : (
                <div className="overflow-x-auto rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/40">
                      <tr className="text-left text-[10px] uppercase tracking-widest text-muted-foreground">
                        <th className="px-3 py-2">Fecha</th>
                        <th className="px-3 py-2">Concepto</th>
                        <th className="px-3 py-2">Método</th>
                        <th className="px-3 py-2 text-right">Monto</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alumno.pagos.map((p) => (
                        <tr key={p.id} className="border-t border-border/60">
                          <td className="px-3 py-2">{fmtDate(p.fecha)}</td>
                          <td className="px-3 py-2">{p.concepto}</td>
                          <td className="px-3 py-2">
                            <Badge variant="outline" className="text-[10px]">{p.metodo}</Badge>
                          </td>
                          <td className="px-3 py-2 text-right font-semibold">{money(p.monto)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Historial del alumno */}
            <section>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Historial del alumno</h3>
              <ol className="space-y-3">
                {alumno.historial.map((h) => (
                  <li key={h.id} className="flex gap-3 rounded-lg border border-border bg-background/40 p-3 text-sm">
                    <span className="grid h-8 w-16 shrink-0 place-items-center rounded-md bg-primary/10 text-[10px] font-bold uppercase tracking-widest text-primary">
                      {h.tipo}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-muted-foreground">{fmtDate(h.fecha)}</div>
                      <div>{h.detalle}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-2 border-b border-border/40 py-1.5">
      <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
      <dd className="text-sm font-medium">{v}</dd>
    </div>
  );
}

function MiniField({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`space-y-1.5 ${className || ""}`}>
      <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}

// ─────────────────────────── Nuevo Alumno ───────────────────────────
function NuevoAlumnoView({ onCreate }: { onCreate: (a: Alumno) => void }) {
  const [form, setForm] = useState({
    nombre: "", apellido: "", dni: "", email: "", telefono: "",
    actividad: "Full Pass" as Actividad,
    inicio: new Date().toISOString().slice(0, 10),
    vencimiento: "",
  });
  const [creado, setCreado] = useState<null | { email: string; pass: string }>(null);
  const [copiado, setCopiado] = useState(false);

  const setF = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm({ ...form, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const hoy = new Date().toISOString().slice(0, 10);
    const nuevo: Alumno = {
      id: "a" + Date.now(),
      nombre: form.nombre, apellido: form.apellido, dni: form.dni,
      email: form.email, telefono: form.telefono, actividad: form.actividad,
      estado: "Activo", inicio: form.inicio,
      vencimiento: form.vencimiento || form.inicio,
      monto: PRECIOS[form.actividad], cuotaPagada: false,
      pagos: [],
      historial: [
        { id: "h" + Date.now(), fecha: hoy, tipo: "Alta", detalle: `Ingresó al sistema — Plan ${form.actividad}` },
      ],
    };
    setCreado({ email: form.email, pass: TEMP_PASSWORD });
    setTimeout(() => onCreate(nuevo), 4500);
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
            <div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Enlace de acceso</div>
              <div className="truncate font-mono text-xs text-primary">/alumno</div>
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
      <p className="mt-1 text-sm text-muted-foreground">
        Se generará automáticamente la cuenta con contraseña temporal <span className="font-mono font-semibold text-foreground">{TEMP_PASSWORD}</span>. El alumno deberá cambiarla al iniciar sesión.
      </p>

      <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={submit}>
        <Field label="Nombre"><Input required value={form.nombre} onChange={(e) => setF("nombre", e.target.value)} /></Field>
        <Field label="Apellido"><Input required value={form.apellido} onChange={(e) => setF("apellido", e.target.value)} /></Field>
        <Field label="DNI"><Input required inputMode="numeric" value={form.dni} onChange={(e) => setF("dni", e.target.value)} /></Field>
        <Field label="Correo electrónico"><Input required type="email" value={form.email} onChange={(e) => setF("email", e.target.value)} /></Field>
        <Field label="Teléfono"><Input required value={form.telefono} onChange={(e) => setF("telefono", e.target.value)} /></Field>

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

        <div className="sm:col-span-2 pt-2">
          <Button type="submit" className="h-12 w-full bg-gradient-red font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
            <UserPlus className="mr-2 h-4 w-4" /> Crear Cuenta
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Se creará el usuario con el correo indicado y se simulará el envío del email de bienvenida con la contraseña temporal.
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
function CuotasView({ alumnos, setAlumnos }: { alumnos: Alumno[]; setAlumnos: (a: Alumno[]) => void }) {
  const marcarPagada = (id: string, metodo: MetodoPago) => {
    setAlumnos(alumnos.map((a) => {
      if (a.id !== id) return a;
      const pago: Pago = {
        id: "p" + Date.now(),
        fecha: new Date().toISOString().slice(0, 10),
        metodo, monto: a.monto,
        concepto: metodo === "Mercado Pago" ? "Cuota — Mercado Pago" : "Cuota — pago en efectivo",
      };
      const evento: EventoHistorial = {
        id: "h" + Date.now(),
        fecha: pago.fecha,
        tipo: "Pago",
        detalle: `Pago registrado (${metodo}) por ${money(a.monto)}`,
      };
      return { ...a, cuotaPagada: true, pagos: [pago, ...a.pagos], historial: [evento, ...a.historial] };
    }));
  };

  const getEstadoCuota = (a: Alumno): EstadoCuota => {
    if (a.cuotaPagada) return "Pagada";
    return daysUntil(a.vencimiento) < 0 ? "Vencida" : "Pendiente";
  };

  const estadoColor = (e: EstadoCuota) =>
    e === "Pagada" ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
    : e === "Pendiente" ? "border-amber-500/30 bg-amber-500/15 text-amber-400"
    : "border-destructive/30 bg-destructive/15 text-destructive";

  return (
    <Card className="overflow-hidden border-border bg-card p-0">
      <div className="border-b border-border px-6 py-4">
        <h2 className="font-display text-2xl">Cuotas del período</h2>
        <p className="text-sm text-muted-foreground">
          Los pagos por Mercado Pago se marcan automáticamente. Registrá manualmente los pagos en efectivo.
        </p>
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
              const est = getEstadoCuota(a);
              return (
                <tr key={a.id} className="border-b border-border/60">
                  <td className="px-6 py-4 font-semibold">{a.nombre} {a.apellido}</td>
                  <td className="px-6 py-4 font-mono text-sm">{a.dni}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{a.actividad}</td>
                  <td className="px-6 py-4 font-display text-lg">{money(a.monto)}</td>
                  <td className="px-6 py-4 text-sm">{fmtDate(a.vencimiento)}</td>
                  <td className="px-6 py-4">
                    <Badge className={`border uppercase text-[10px] tracking-widest ${estadoColor(est)}`}>{est}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {est !== "Pagada" && (
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" onClick={() => marcarPagada(a.id, "Mercado Pago")} title="Simular pago Mercado Pago">
                          <CreditCard className="mr-1.5 h-3.5 w-3.5" /> MP
                        </Button>
                        <Button size="sm" onClick={() => marcarPagada(a.id, "Efectivo")}>
                          <DollarSign className="mr-1.5 h-3.5 w-3.5" /> Efectivo
                        </Button>
                      </div>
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
  // Aggregate pagos across alumnos
  const rows = useMemo(() => {
    const list: Array<Pago & { alumno: string; dni: string }> = [];
    for (const a of alumnos) {
      for (const p of a.pagos) list.push({ ...p, alumno: `${a.nombre} ${a.apellido}`, dni: a.dni });
    }
    return list.sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  }, [alumnos]);

  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7)); // lunes
  startOfWeek.setHours(0, 0, 0, 0);
  const todayISO = now.toISOString().slice(0, 10);

  const hoy = rows.filter((p) => p.fecha === todayISO);
  const semana = rows.filter((p) => new Date(p.fecha + "T00:00:00") >= startOfWeek);
  const mes = rows.filter((p) => sameMonth(p.fecha, now));
  const anio = rows.filter((p) => new Date(p.fecha + "T00:00:00").getFullYear() === now.getFullYear());

  const sum = (arr: Pago[]) => arr.reduce((s, p) => s + p.monto, 0);

  const TARJETAS = [
    { label: "Pagos de hoy", monto: sum(hoy), cant: hoy.length },
    { label: "Pagos de esta semana", monto: sum(semana), cant: semana.length },
    { label: "Pagos de este mes", monto: sum(mes), cant: mes.length },
    { label: "Pagos de este año", monto: sum(anio), cant: anio.length },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TARJETAS.map((t) => (
          <Card key={t.label} className="border-border bg-card p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{t.label}</div>
            <div className="mt-2 font-display text-3xl">{money(t.monto)}</div>
            <div className="mt-1 text-sm text-muted-foreground">{t.cant} operaciones</div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden border-border bg-card p-0">
        <div className="border-b border-border px-6 py-4">
          <h2 className="font-display text-2xl">Movimientos de pagos</h2>
          <p className="text-sm text-muted-foreground">Historial completo ordenado por fecha.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-[10px] uppercase tracking-widest text-muted-foreground">
                <th className="px-6 py-3">Fecha</th>
                <th className="px-6 py-3">Alumno</th>
                <th className="px-6 py-3">DNI</th>
                <th className="px-6 py-3">Método</th>
                <th className="px-6 py-3">Concepto</th>
                <th className="px-6 py-3 text-right">Monto</th>
                <th className="px-6 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.alumno + p.id} className="border-b border-border/60">
                  <td className="px-6 py-3 text-sm">{fmtDate(p.fecha)}</td>
                  <td className="px-6 py-3 font-semibold">{p.alumno}</td>
                  <td className="px-6 py-3 font-mono text-sm">{p.dni}</td>
                  <td className="px-6 py-3">
                    <Badge variant="outline" className="text-[10px]">{p.metodo}</Badge>
                  </td>
                  <td className="px-6 py-3 text-sm text-muted-foreground">{p.concepto}</td>
                  <td className="px-6 py-3 text-right font-semibold">{money(p.monto)}</td>
                  <td className="px-6 py-3">
                    <Badge className="border border-emerald-500/30 bg-emerald-500/15 text-[10px] uppercase tracking-widest text-emerald-400">Confirmado</Badge>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-sm text-muted-foreground">Sin pagos registrados aún.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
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
                  const msg = `Hola ${a.nombre}. Tu membresía en GIMNASIOS vence el ${fmtDate(a.vencimiento)}. Te esperamos en el gimnasio.`;
                  return (
                    <li key={a.id} className="grid grid-cols-[1fr_auto] items-center gap-4 px-6 py-4">
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{a.nombre} {a.apellido}</div>
                        <div className="truncate text-xs text-muted-foreground">DNI {a.dni} · {a.actividad} · Vence {fmtDate(a.vencimiento)}</div>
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
    ? `Hola ${selected.nombre}. Tu membresía vence el ${fmtDate(selected.vencimiento)}. Te esperamos en GIMNASIOS.`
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
                if (a) setMsg(`Hola ${a.nombre}. Tu membresía vence el ${fmtDate(a.vencimiento)}. Te esperamos en GIMNASIOS.`);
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
            "Hola {nombre}. Tu membresía vence mañana. Te esperamos en GIMNASIOS.",
            "Hola {nombre}. Registramos tu pago. ¡Gracias por seguir entrenando con nosotros!",
            "Hola {nombre}. Esta semana sumamos horarios nuevos de boxeo. Consultanos por WhatsApp.",
            "Hola {nombre}. Notamos que hace un tiempo no venís al gimnasio. ¿Todo bien? Te esperamos.",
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
    nombre: "GIMNASIOS",
    whatsapp: "+54 9 000 000-0000",
    correo: "info@gimnasios.com",
    direccion: "Av. Principal 1000, Ciudad",
    instagram: "@gimnasios",
    facebook: "gimnasios",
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
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-red font-display text-xl text-primary-foreground">G</div>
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
