import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { QuoteCta } from "@/components/site/quote-cta";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/business";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Detailing & Valeting Services | Quick Ease Clean" },
      {
        name: "description",
        content:
          "Valeting, full detailing, headlight restoration, ceramic coatings, paint correction and sticker removal in Cape Town.",
      },
      { property: "og:title", content: "Detailing & Valeting Services | Quick Ease Clean" },
      {
        property: "og:description",
        content: "Every car detailing and valeting service we offer in Cape Town.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="bg-hero-glow px-5 pb-10 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">OUR SERVICES</p>
          <h1 className="mt-4 max-w-3xl text-3xl md:text-5xl">
            Detailing &amp; valeting, <span className="text-gold-gradient">done properly.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            We focus only on cars. Choose what your vehicle needs and request a quote. Every job is priced
            to suit your car and its condition.
          </p>
        </div>
      </section>

      <section className="px-5 pb-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.slug} id={s.slug} className="flex flex-col rounded-2xl border bg-card p-7 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-primary-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h2 className="text-lg">{s.name}</h2>
              </div>
              <p className="mt-4 text-muted-foreground">{s.description}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-2">
                <Button asChild variant="gold">
                  <Link to="/quote" search={{ service: s.name }}>
                    Get a quote <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
