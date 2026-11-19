import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import foamWash from "@/assets/snow-foam-wash.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS, SERVICES, VEHICLE_TYPES, buildQuoteMailto } from "@/lib/business";

const NOT_SURE = "Not sure – please advise";
const SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), NOT_SURE];

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): { service?: string } => {
    const s = typeof search["service"] === "string" ? search["service"] : undefined;
    return s && SERVICE_OPTIONS.includes(s) ? { service: s } : {};
  },
  head: () => ({
    meta: [
      { title: "Get a Quote | Quick Ease Clean Car Detailing" },
      {
        name: "description",
        content: "Request a quote for car valeting or detailing in Cape Town from Quick Ease Clean.",
      },
      { property: "og:title", content: "Get a Quote | Quick Ease Clean" },
      {
        property: "og:description",
        content: "Tell us about your car and we'll reply with a detailing quote.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  service: z.string().min(1, "Please choose a service"),
  vehicle: z.string().trim().min(1, "Please tell us the make and model").max(100),
  vehicleType: z.string().min(1, "Please choose a vehicle type"),
  suburb: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1500).optional(),
});

type FormState = z.infer<typeof schema>;

function QuotePage() {
  const { service } = Route.useSearch();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    service: service ?? "",
    vehicle: "",
    vehicleType: "",
    suburb: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const next: Partial<Record<keyof FormState, string>> = {};
      for (const issue of result.error.issues) {
        const k = issue.path[0] as keyof FormState;
        next[k] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    window.location.href = buildQuoteMailto(result.data);
    setSent(true);
  }

  return (
    <section className="bg-hero-glow px-5 py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">GET A QUOTE</p>
          <h1 className="mt-4 text-3xl md:text-4xl">
            Let's get your car <span className="text-gold-gradient">shining.</span>
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Tell us about your car and what it needs. We'll reply with a quote as soon as we can.
          </p>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-3 hover:text-gold-deep">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-champagne text-gold-deep">
                <Mail className="h-5 w-5" />
              </span>
              {BUSINESS.email}
            </a>
            <p className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-champagne text-gold-deep">
                <MapPin className="h-5 w-5" />
              </span>
              {BUSINESS.area}
            </p>
          </div>
          <img
            src={foamWash.url}
            alt="Snow foam dripping off a black SUV on a driveway during a pre-wash"
            width={1280}
            height={960}
            loading="lazy"
            className="mt-10 hidden aspect-[4/3] w-full rounded-2xl border border-gold/40 object-cover shadow-soft md:block"
          />
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-gold md:p-9">
          {sent ? (
            <div className="flex flex-col items-start gap-4 py-6">
              <CheckCircle2 className="h-12 w-12 text-bronze" />
              <h2 className="text-xl">Almost done!</h2>
              <p className="text-muted-foreground">
                Your email app should now be open with your quote request filled in. Just press send and
                we'll get back to you with your quote.
              </p>
              <p className="text-sm text-muted-foreground">
                Nothing opened? Email us directly at{" "}
                <a className="font-semibold text-gold-deep underline" href={buildQuoteMailto(form)}>
                  {BUSINESS.email}
                </a>
                .
              </p>
              <Button variant="goldOutline" onClick={() => setSent(false)}>
                Back to the form
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" error={errors.name} id="name">
                  <Input id="name" autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} />
                </Field>
                <Field label="Email" error={errors.email} id="email">
                  <Input id="email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email")(e.target.value)} />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone or WhatsApp (optional)" error={errors.phone} id="phone">
                  <Input id="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set("phone")(e.target.value)} />
                </Field>
                <Field label="Service" error={errors.service} id="service">
                  <Select value={form.service} onValueChange={set("service")}>
                    <SelectTrigger id="service" className="w-full">
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICE_OPTIONS.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Car make and model" error={errors.vehicle} id="vehicle">
                  <Input id="vehicle" placeholder="e.g. VW Polo" value={form.vehicle} onChange={(e) => set("vehicle")(e.target.value)} />
                </Field>
                <Field label="Vehicle type" error={errors.vehicleType} id="vehicleType">
                  <Select value={form.vehicleType} onValueChange={set("vehicleType")}>
                    <SelectTrigger id="vehicleType" className="w-full">
                      <SelectValue placeholder="Choose a type" />
                    </SelectTrigger>
                    <SelectContent>
                      {VEHICLE_TYPES.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field label="Suburb (optional)" error={errors.suburb} id="suburb">
                <Input id="suburb" value={form.suburb} onChange={(e) => set("suburb")(e.target.value)} />
              </Field>
              <Field label="Anything else we should know? (optional)" error={errors.message} id="message">
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Condition of the car, stains, scratches, preferred dates…"
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                />
              </Field>
              <div>
                <Button type="submit" variant="gold" size="xl" className="w-full sm:w-auto">
                  Send quote request
                </Button>
                <p className="mt-3 text-sm text-muted-foreground">
                  This opens your email app with your details filled in, ready to send to us.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  id,
  children,
}: {
  label: string;
  error?: string | undefined;
  id: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
