import { Instagram, MessageCircle, MapPin, Mail } from "lucide-react";
import { GYM } from "@/lib/gym-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div className="space-y-3 sm:col-span-2 md:col-span-1">
          <div className="font-display text-2xl tracking-wider">{GYM.brand}</div>
          <p className="text-sm text-muted-foreground">Plataforma de gestión y experiencia para gimnasios modernos.</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Contacto</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" /> {GYM.address}</li>
            <li className="flex gap-2"><MessageCircle className="h-4 w-4 shrink-0 text-primary" /> {GYM.whatsappDisplay}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" /> {GYM.email}</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Horarios</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {GYM.horarios.map((h) => <li key={h.dia}>{h.dia} · {h.hora}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Seguinos</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href="#contacto" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><MessageCircle className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs uppercase tracking-widest text-muted-foreground">© {new Date().getFullYear()} {GYM.brand} · Todos los derechos reservados</div>
    </footer>
  );
}
