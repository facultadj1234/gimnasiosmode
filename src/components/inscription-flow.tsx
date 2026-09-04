import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, CreditCard, Loader2, ShieldCheck, X, ArrowLeft } from "lucide-react";
import { money, type Plan } from "@/lib/gym-config";
import { addInscripcion, addMonths, existsDniOrEmail, isoDate } from "@/lib/demo-store";

type Step = "form" | "resumen" | "redirect" | "checkout" | "aprobado" | "rechazado";

interface Form {
  nombre: string; apellido: string; dni: string; nacimiento: string;
  telefono: string; email: string;
}

const EMPTY: Form = { nombre: "", apellido: "", dni: "", nacimiento: "", telefono: "", email: "" };

function validate(f: Form): Partial<Record<keyof Form, string>> {
  const e: Partial<Record<keyof Form, string>> = {};
  if (!f.nombre.trim()) e.nombre = "Ingresá tu nombre";
  if (!f.apellido.trim()) e.apellido = "Ingresá tu apellido";
  if (!/^\d{7,9}$/.test(f.dni.trim())) e.dni = "DNI inválido (7 a 9 números)";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Correo inválido";
  if (!/^[\d\s+()-]{8,20}$/.test(f.telefono.trim())) e.telefono = "Teléfono inválido";
  if (!f.nacimiento) e.nacimiento = "Ingresá tu fecha de nacimiento";
  else {
    const d = new Date(f.nacimiento);
    const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
    if (Number.isNaN(d.getTime()) || age < 12 || age > 100) e.nacimiento = "Fecha de nacimiento inválida";
  }
  return e;
}

export function InscriptionFlow({ plan, onClose }: { plan: Plan | null; onClose: () => void }) {
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [socioId, setSocioId] = useState<string | null>(null);

  const total = plan ? plan.price + plan.inscripcion : 0;
  const set = (k: keyof Form) => (v: string) => setForm((p) => ({ ...p, [k]: v }));

  const stepIndex = useMemo(() => (step === "form" ? 0 : step === "resumen" ? 1 : step === "aprobado" ? 3 : 2), [step]);

  if (!plan) return null;

  function submitForm(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    const dup = Object.keys(errs).length === 0 ? existsDniOrEmail(form.dni, form.email) : null;
    if (dup === "dni") errs.dni = "Ya existe una inscripción con este DNI";
    if (dup === "email") errs.email = "Ya existe una inscripción con este correo";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep("resumen");
  }

  function goPago() {
    setStep("redirect");
    window.setTimeout(() => setStep("checkout"), 1800);
  }

  function aprobar() {
    if (!plan) return;
    const hoy = new Date();
    const rec = addInscripcion({
      nombre: form.nombre.trim(),
      apellido: form.apellido.trim(),
      dni: form.dni.trim(),
      email: form.email.trim(),
      telefono: form.telefono.trim(),
      nacimiento: form.nacimiento,
      planId: plan.id,
      planName: plan.name,
      actividad: plan.actividad,
      precio: plan.price,
      inscripcion: plan.inscripcion,
      total,
      fechaInscripcion: isoDate(hoy),
      fechaVencimiento: isoDate(addMonths(hoy, 1)),
      estadoMembresia: "Activa",
      estadoPago: "Aprobado",
    });
    setSocioId(rec.id);
    setStep("aprobado");
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-1.5rem)] max-w-3xl overflow-y-auto p-0 sm:w-full">
        <DialogTitle className="sr-only">Inscripción a membresía</DialogTitle>
        <DialogDescription className="sr-only">Flujo de inscripción demo</DialogDescription>

        {/* Encabezado con plan y pasos */}
        <div className="border-b border-border bg-card/60 px-5 py-5 sm:px-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Te estás inscribiendo en</div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-3xl leading-none sm:text-4xl">{plan.name.toUpperCase()}</span>
            <span className="text-sm text-muted-foreground">{money(plan.price)}/mes · Inscripción {money(plan.inscripcion)}</span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {["Datos", "Resumen", "Pago", "Listo"].map((s, i) => (
              <div key={s} className="flex-1">
                <div className={`h-1 rounded-full ${i <= stepIndex ? "bg-primary" : "bg-border"}`} />
                <div className={`mt-1.5 text-[9px] uppercase tracking-widest sm:text-[10px] ${i <= stepIndex ? "text-primary" : "text-muted-foreground"}`}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          {step === "form" && (
            <form onSubmit={submitForm} className="space-y-6">
              <div>
                <h2 className="font-display text-3xl leading-none">Completá tus datos</h2>
                <p className="mt-2 text-sm text-muted-foreground">Necesitamos algunos datos para crear tu cuenta.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="nombre" label="Nombre" value={form.nombre} onChange={set("nombre")} error={errors.nombre} autoComplete="given-name" />
                <Field id="apellido" label="Apellido" value={form.apellido} onChange={set("apellido")} error={errors.apellido} autoComplete="family-name" />
                <Field id="dni" label="DNI" value={form.dni} onChange={set("dni")} error={errors.dni} inputMode="numeric" />
                <Field id="nacimiento" label="Fecha de nacimiento" type="date" value={form.nacimiento} onChange={set("nacimiento")} error={errors.nacimiento} />
                <Field id="telefono" label="Teléfono / WhatsApp" value={form.telefono} onChange={set("telefono")} error={errors.telefono} inputMode="tel" autoComplete="tel" />
                <Field id="email" label="Correo electrónico" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" />
              </div>

              <ResumenPrecios plan={plan} total={total} />

              <Button type="submit" className="h-13 w-full bg-gradient-red py-4 font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                Continuar
              </Button>
            </form>
          )}

          {step === "resumen" && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-3xl leading-none">Resumen de inscripción</h2>
                <p className="mt-2 text-sm text-muted-foreground">Revisá que esté todo correcto antes de pagar.</p>
              </div>
              <ResumenPrecios plan={plan} total={total} />
              <div className="rounded-xl border border-border bg-background/50 p-5">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Tus datos</div>
                <div className="mt-2 space-y-1 text-sm">
                  <div className="font-semibold">{form.nombre} {form.apellido}</div>
                  <div className="text-muted-foreground">DNI: {form.dni}</div>
                  <div className="text-muted-foreground">WhatsApp: {form.telefono}</div>
                  <div className="break-all text-muted-foreground">Email: {form.email}</div>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row-reverse">
                <Button onClick={goPago} className="h-13 w-full bg-gradient-red py-4 font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110 sm:flex-1">
                  <CreditCard className="mr-2 h-5 w-5" /> Continuar al pago
                </Button>
                <Button variant="outline" onClick={() => setStep("form")} className="h-13 w-full py-4 sm:w-auto">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Volver
                </Button>
              </div>
            </div>
          )}

          {step === "redirect" && (
            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <div className="font-display text-2xl">Redirigiendo a Mercado Pago…</div>
              <p className="text-sm text-muted-foreground">Estás por completar un pago de demostración.</p>
            </div>
          )}

          {step === "checkout" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-5 text-center">
                <div className="font-display text-2xl tracking-wide text-sky-300">Mercado Pago — DEMO</div>
                <p className="mt-1 text-xs text-muted-foreground">Simulación. No se procesan pagos ni datos de tarjeta reales.</p>
              </div>
              <div className="rounded-xl border border-border bg-background/50 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Membresía {plan.name}</span>
                  <span>{money(plan.price)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Inscripción (pago único)</span>
                  <span>{money(plan.inscripcion)}</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Total a pagar hoy</span>
                  <span className="font-display text-3xl text-primary">{money(total)}</span>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row-reverse">
                <Button onClick={aprobar} className="h-13 w-full bg-emerald-500 py-4 font-bold uppercase tracking-widest text-black hover:brightness-110 sm:flex-1">
                  <Check className="mr-2 h-5 w-5" /> Simular pago aprobado
                </Button>
                <Button variant="outline" onClick={() => setStep("rechazado")} className="h-13 w-full py-4 sm:w-auto">
                  <X className="mr-2 h-4 w-4" /> Simular pago rechazado
                </Button>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Entorno de demostración
              </p>
            </div>
          )}

          {step === "rechazado" && (
            <div className="space-y-6 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-destructive/15 text-destructive">
                <X className="h-8 w-8" />
              </div>
              <div>
                <h2 className="font-display text-3xl leading-none">Pago rechazado</h2>
                <p className="mt-2 text-sm text-muted-foreground">No pudimos procesar el pago. Podés intentarlo nuevamente.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row-reverse">
                <Button onClick={() => setStep("checkout")} className="h-13 w-full bg-gradient-red py-4 font-bold uppercase tracking-widest text-primary-foreground sm:flex-1">
                  Reintentar pago
                </Button>
                <Button variant="outline" onClick={onClose} className="h-13 w-full py-4 sm:w-auto">Cerrar</Button>
              </div>
            </div>
          )}

          {step === "aprobado" && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <Check className="h-8 w-8" />
                </div>
                <h2 className="mt-4 font-display text-3xl leading-none">¡Inscripción completada!</h2>
                <p className="mt-2 text-sm text-muted-foreground">Tu pago fue aprobado correctamente.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Info label="Membresía" value={plan.name} />
                <Info label="Pago inicial" value={money(total)} />
                <Info label="Estado del pago" value="Aprobado" />
                <Info label="Estado de membresía" value="Activa" />
                <Info label="N° de socio" value={socioId ?? "—"} />
                <Info label="Próxima cuota" value={`${money(plan.price)} / mes`} />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row-reverse">
                <Link to="/alumno" onClick={onClose} className="sm:flex-1">
                  <Button className="h-13 w-full bg-gradient-red py-4 font-bold uppercase tracking-widest text-primary-foreground shadow-red hover:brightness-110">
                    Ir a mi cuenta
                  </Button>
                </Link>
                <Button variant="outline" onClick={onClose} className="h-13 w-full py-4 sm:w-auto">Cerrar</Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-4">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-semibold">{value}</div>
    </div>
  );
}

function ResumenPrecios({ plan, total }: { plan: Plan; total: number }) {
  return (
    <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Mensualidad</span>
        <span className="font-semibold">{money(plan.price)}</span>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Inscripción — pago único</span>
        <span className="font-semibold">{money(plan.inscripcion)}</span>
      </div>
      <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Total a pagar hoy</span>
        <span className="font-display text-3xl text-primary sm:text-4xl">{money(total)}</span>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">Los meses siguientes pagás solo {money(plan.price)}.</p>
    </div>
  );
}

function Field({
  id, label, value, onChange, error, type = "text", inputMode, autoComplete,
}: {
  id: string; label: string; value: string; onChange: (v: string) => void;
  error?: string; type?: string; inputMode?: "numeric" | "tel"; autoComplete?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs uppercase tracking-widest text-muted-foreground">{label}</Label>
      <Input
        id={id} type={type} value={value} inputMode={inputMode} autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        className={`h-12 bg-background/60 ${error ? "border-destructive" : ""}`}
      />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
