import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, MessageSquareText, Sparkles } from "lucide-react";

import car from "@/assets/detailed-car-hero.jpg";
import foamWash from "@/assets/snow-foam-wash.jpg.asset.json";
import interior from "@/assets/interior-clean.jpg.asset.json";
import paint from "@/assets/paint-correction-work.jpg.asset.json";
import { QuoteCta } from "@/components/site/quote-cta";
import { Button } from "@/components/ui/button";
import { BUSINESS, SERVICES } from "@/lib/business";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Quick Ease Clean | Car Detailing & Valeting in Cape Town" },
      {
        name: "description",
        content:
          "Valeting, full detailing, ceramic coatings, paint correction and headlight restoration in Cape Town. Get a quote from Quick Ease Clean.",
      },
      { property: "og:title", content: "Quick Ease Clean | Car Detailing & Valeting in Cape Town" },
      {
        property: "og:description",
        content: "Bring your car back to a showroom finish. Get a quote from Quick Ease Clean.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  { icon: MessageSquareText, title: "Request a quote", text: "Tell us about your car and what it needs." },
  { icon: CalendarCheck, title: "We reply & book", text: "We send your quote and agree on a time that suits you." },
  { icon: Sparkles, title: "Enjoy the shine", text: "We detail your car with care, right down to the last edge." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-glow">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-20">
          <div className="animate-rise">
            <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">
              CAR DETAILING &amp; VALETING · CAPE TOWN
            </p>
            <h1 className="mt-5 text-3xl leading-tight md:text-5xl">
              Your car, back to a <span className="text-gold-gradient">showroom finish.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              From a quick valet to ceramic coating and paint correction, we treat every car like it's
              our own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" size="xl">
                <Link to="/quote">
                  Get a quote <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="goldOutline" size="xl">
                <Link to="/services">See our services</Link>
              </Button>
            </div>
            <p className="mt-10 font-script text-4xl text-bronze">{BUSINESS.motto}</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gold-gradient opacity-40 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/60 shadow-gold">
              <img
                src={car}
                alt="Close-up of a freshly detailed champagne-gold car with water beading on the paint"
                width={1024}
                height={1280}
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-gold/50 bg-card px-5 py-4 shadow-soft md:-left-8">
              <p className="font-display text-[0.65rem] tracking-[0.25em] text-gold-deep">EVERY JOB</p>
              <p className="mt-1 text-sm font-semibold">Quoted to suit your car</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gold strip */}
      <section className="bg-gold-gradient">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 py-4 text-center font-display text-[0.7rem] tracking-[0.25em] text-primary-foreground">
          <span>VALETING</span>
          <span aria-hidden>✦</span>
          <span>DETAILING</span>
          <span aria-hidden>✦</span>
          <span>CERAMIC COATINGS</span>
          <span aria-hidden>✦</span>
          <span>PAINT CORRECTION</span>
        </div>
      </section>

      {/* Services */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">WHAT WE DO</p>
              <h2 className="mt-3 text-2xl md:text-4xl">Detailing services</h2>
            </div>
            <p className="max-w-md text-muted-foreground">
              Every car is different, so we quote each job individually. Pick a service and we'll take it
              from there.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.slug}
                className="group flex flex-col rounded-2xl border bg-card p-6 shadow-soft transition-transform hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-champagne text-gold-deep transition-colors group-hover:bg-gold-gradient group-hover:text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base">{s.name}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{s.short}</p>
                <Link
                  to="/quote"
                  search={{ service: s.name }}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-gold-deep hover:underline"
                >
                  Get a quote <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-champagne px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { src: foamWash.url, alt: "Snow foam dripping off a black SUV on a driveway during a pre-wash", label: "Hand wash" },
              { src: interior.url, alt: "Freshly cleaned black car interior with spotless seats, dashboard and steering wheel", label: "Interior care" },
              { src: paint.url, alt: "A polishing machine buffing the hood of a white car during paint correction", label: "Paint correction" },
            ].map((g) => (
              <figure key={g.label} className="relative overflow-hidden rounded-2xl shadow-soft">
                <img
                  src={g.src}
                  alt={g.alt}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-card/90 px-4 py-1.5 font-display text-[0.65rem] tracking-[0.2em]">
                  {g.label.toUpperCase()}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">HOW IT WORKS</p>
          <h2 className="mt-3 text-2xl md:text-4xl">Simple from start to shine</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border bg-card p-7">
                <span className="absolute right-6 top-5 font-display text-4xl text-gold/40">{i + 1}</span>
                <step.icon className="h-7 w-7 text-bronze" />
                <h3 className="mt-5 text-base">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
