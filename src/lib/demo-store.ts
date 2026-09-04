/**
 * Almacén DEMO en el navegador.
 * Guarda las inscripciones y pagos simulados para que se reflejen
 * en el panel administrativo y en el portal del alumno.
 * No hay backend ni pagos reales.
 */

export type EstadoMembresia = "Activa" | "Por vencer" | "Vencida" | "Cancelada";
export type EstadoPago = "Pendiente" | "Aprobado" | "Rechazado";

export interface DemoInscripcion {
  id: string;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
  nacimiento: string;
  planId: string;
  planName: string;
  actividad: string;
  precio: number;
  inscripcion: number;
  total: number;
  fechaInscripcion: string;
  fechaVencimiento: string;
  estadoMembresia: EstadoMembresia;
  estadoPago: EstadoPago;
}

const KEY = "gimnasios:demo-inscripciones";

const isBrowser = () => typeof window !== "undefined";

export function getInscripciones(): DemoInscripcion[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoInscripcion[]) : [];
  } catch {
    return [];
  }
}

function save(list: DemoInscripcion[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent("gimnasios:demo-updated"));
}

export function addInscripcion(data: Omit<DemoInscripcion, "id">): DemoInscripcion {
  const record: DemoInscripcion = { ...data, id: `SOC-${Date.now().toString().slice(-6)}` };
  save([record, ...getInscripciones()]);
  return record;
}

export function existsDniOrEmail(dni: string, email: string): "dni" | "email" | null {
  const list = getInscripciones();
  if (list.some((i) => i.dni === dni.trim())) return "dni";
  if (list.some((i) => i.email.toLowerCase() === email.trim().toLowerCase())) return "email";
  return null;
}

/** Última inscripción demo — la usa el portal del alumno */
export function getUltimaInscripcion(): DemoInscripcion | null {
  return getInscripciones()[0] ?? null;
}

/** Suscripción a cambios del almacén demo */
export function onDemoUpdate(cb: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener("gimnasios:demo-updated", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("gimnasios:demo-updated", cb);
    window.removeEventListener("storage", cb);
  };
}

export function addMonths(date: Date, months: number) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
