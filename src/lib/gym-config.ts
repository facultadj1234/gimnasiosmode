/**
 * Configuración genérica de la plataforma.
 * Todos los datos del gimnasio se centralizan acá para poder
 * personalizar la demo para distintos clientes sin tocar componentes.
 */

export type PlanId = "gimnasio" | "boxeo" | "funcional" | "full-pass";

export interface Plan {
  id: PlanId;
  /** Nombre visible del plan */
  name: string;
  /** Actividad asociada en el sistema de gestión */
  actividad: "Gimnasio" | "Boxeo" | "Funcional" | "Full Pass";
  /** Precio mensual */
  price: number;
  /** Inscripción — pago único inicial */
  inscripcion: number;
  featured?: boolean;
  features: string[];
}

export const GYM = {
  /** Nombre de la plataforma (genérico) */
  brand: "GIMNASIOS",
  tagline: "Superá tus límites",
  whatsappNumber: "5490000000000",
  whatsappDisplay: "+54 9 000 000-0000",
  email: "contacto@gimnasios.app",
  address: "Av. Principal 1000, Ciudad",
  instagram: "@gimnasios",
  horarios: [
    { dia: "Lunes a Viernes", hora: "06–23h" },
    { dia: "Sábados", hora: "09–18h" },
    { dia: "Domingos", hora: "Cerrado" },
  ],
} as const;

export const WHATSAPP_URL = `https://wa.me/${GYM.whatsappNumber}?text=${encodeURIComponent(
  "Hola! Quiero info sobre las membresías del gimnasio.",
)}`;
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GYM.address)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(GYM.address)}&output=embed`;

/** Monto de inscripción por defecto (pago único) */
export const INSCRIPCION_DEFAULT = 15000;

export const PLANES: Plan[] = [
  {
    id: "gimnasio",
    name: "Gym",
    actividad: "Gimnasio",
    price: 45000,
    inscripcion: INSCRIPCION_DEFAULT,
    features: ["Acceso al gimnasio", "Sala de musculación", "Zona de cardio", "Vestuarios y duchas"],
  },
  {
    id: "boxeo",
    name: "Boxeo",
    actividad: "Boxeo",
    price: 36000,
    inscripcion: INSCRIPCION_DEFAULT,
    features: ["Clases de boxeo", "Trabajo técnico y sparring", "Coach a cargo", "Vestuarios y duchas"],
  },
  {
    id: "funcional",
    name: "Funcional",
    actividad: "Funcional",
    price: 45000,
    inscripcion: INSCRIPCION_DEFAULT,
    features: ["Clases funcionales", "Movilidad y recuperación", "Coach a cargo", "Vestuarios y duchas"],
  },
  {
    id: "full-pass",
    name: "Full Pass",
    actividad: "Full Pass",
    price: 53000,
    inscripcion: INSCRIPCION_DEFAULT,
    featured: true,
    features: [
      "Acceso TOTAL al gimnasio",
      "Todas las disciplinas",
      "Entrenador personal mensual",
      "Plan nutricional",
      "Invitados gratis x2 al mes",
    ],
  },
];

export const money = (n: number) => "$" + n.toLocaleString("es-AR");
