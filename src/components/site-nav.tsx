import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoAsset from "@/assets/pb-logo.png.asset.json";

const NAV = [
  { label: "Inicio", to: "/", hash: "" },
  { label: "Instalaciones", to: "/", hash: "#instalaciones" },
  { label: "Actividades", to: "/", hash: "#actividades" },
  { label: "Membresías", to: "/", hash: "#membresias" },
  { label: "Clase de Prueba", to: "/", hash: "#prueba" },
  { label: "Contacto", to: "/", hash: "#contacto" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="PB" className="h-9 w-9 object-contain" />
          <span className="font-display text-xl tracking-wider">PANDOLFINO <span className="text-primary">BOX</span></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a key={n.label} href={n.to + n.hash} className="text-sm font-medium uppercase tracking-wider text-muted-foreground transition hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/alumno" className={`rounded-md px-3 py-2 text-sm font-semibold uppercase tracking-wider transition ${pathname === "/alumno" ? "text-primary" : "text-foreground/80 hover:text-foreground"}`}>Mi Cuenta</Link>
          <Link to="/admin" className="rounded-md bg-gradient-red px-4 py-2 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-red transition hover:brightness-110">
            Admin
          </Link>
        </div>
        <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/40 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {NAV.map((n) => (
              <a key={n.label} href={n.to + n.hash} onClick={() => setOpen(false)} className="rounded px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:bg-muted hover:text-foreground">
                {n.label}
              </a>
            ))}
            <Link to="/alumno" onClick={() => setOpen(false)} className="rounded px-3 py-2 text-sm font-semibold uppercase tracking-wider">Mi Cuenta</Link>
            <Link to="/admin" onClick={() => setOpen(false)} className="rounded bg-gradient-red px-3 py-2 text-center text-sm font-bold uppercase tracking-wider text-primary-foreground">Admin</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
