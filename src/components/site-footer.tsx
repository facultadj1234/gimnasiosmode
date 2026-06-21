import { Instagram, MessageCircle, MapPin, Mail } from "lucide-react";
import logoAsset from "@/assets/pb-logo.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={logoAsset.url} alt="PB" className="h-10 w-10" />
            <span className="font-display text-xl tracking-wider">PANDOLFINO <span className="text-primary">BOX</span></span>
          </div>
          <p className="text-sm text-muted-foreground">Gimnasio de alto rendimiento. Boxeo, musculación, funcional y entrenamiento personalizado.</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Contacto</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary" /> Mendoza, Argentina</li>
            <li className="flex gap-2"><MessageCircle className="h-4 w-4 text-primary" /> +54 9 261 555-0123</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 text-primary" /> info@pandolfinobox.com</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Horarios</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>Lun a Vie · 06:00 – 23:00</li>
            <li>Sábados · 09:00 – 18:00</li>
            <li>Domingos · 10:00 – 14:00</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm uppercase tracking-widest text-primary">Seguinos</h4>
          <div className="flex gap-3">
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><MessageCircle className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs uppercase tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} Pandolfino Box · Todos los derechos reservados
      </div>
    </footer>
  );
}
