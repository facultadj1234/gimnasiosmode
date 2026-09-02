import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { GYM } from "@/lib/gym-config";

const NAV = [
  { label: "Inicio", to: "/", hash: "" },
  { label: "Experiencia", to: "/", hash: "#experiencia" },
  { label: "Actividades", to: "/", hash: "#actividades" },
  { label: "Instalaciones", to: "/", hash: "#instalaciones" },
  { label: "Membresías", to: "/", hash: "#planes" },
  { label: "Clase gratis", to: "/", hash: "#prueba" },
  { label: "Contacto", to: "/", hash: "#contacto" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="min-w-0 shrink-0">
          <span className="font-display text-xl tracking-wider sm:text-2xl">{GYM.brand}</span>
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {NAV.map((n) => (
            <a key={n.label} href={n.to + n.hash} className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/alumno" className={`rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wider transition ${pathname === "/alumno" ? "text-primary" : "text-foreground/80 hover:text-foreground"}`}>Mi Cuenta</Link>
          <Link to="/admin" className="rounded-md bg-gradient-red px-4 py-2 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-red transition hover:brightness-110">Admin</Link>
        </div>
        <button className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/40 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <a key={n.label} href={n.to + n.hash} onClick={() => setOpen(false)} className="rounded px-3 py-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:bg-muted hover:text-foreground">{n.label}</a>
            ))}
            <Link to="/alumno" onClick={() => setOpen(false)} className="rounded px-3 py-3 text-sm font-semibold uppercase tracking-wider">Mi Cuenta</Link>
            <Link to="/admin" onClick={() => setOpen(false)} className="rounded bg-gradient-red px-3 py-3 text-center text-sm font-bold uppercase tracking-wider text-primary-foreground">Admin</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
