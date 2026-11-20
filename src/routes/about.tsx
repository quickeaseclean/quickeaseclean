import { createFileRoute } from "@tanstack/react-router";

import interior from "@/assets/interior-clean.jpg.asset.json";
import { QuoteCta } from "@/components/site/quote-cta";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Quick Ease Clean Car Detailing" },
      {
        name: "description",
        content: "Quick Ease Clean is a Cape Town car detailing and valeting team that cares about the small things.",
      },
      { property: "og:title", content: "About Us | Quick Ease Clean Car Detailing" },
      {
        property: "og:description",
        content: "Meet the Cape Town detailing team behind Quick Ease Clean.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Attention to detail", text: "The edges, the crevices and the finish you only notice when it's right." },
  { title: "Care for your car", text: "We work carefully with products and methods that respect your paint and interior." },
  { title: "Honest quotes", text: "Every car is different, so we quote fairly for the work your car actually needs." },
];

function AboutPage() {
  return (
    <>
      <section className="bg-hero-glow px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-display text-[0.7rem] tracking-[0.3em] text-gold-deep">ABOUT US</p>
            <h1 className="mt-4 text-3xl md:text-5xl">
              Driven by <span className="text-gold-gradient">detail.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Quick Ease Clean is a Cape Town car detailing and valeting business. We care about the small
              things, because that's what makes a car feel truly clean.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether it's a weekly valet or a full paint correction, we bring the same care and patience to
              every vehicle we work on.
            </p>
            <blockquote className="mt-8 border-l-4 border-gold pl-5 font-display text-lg leading-relaxed">
              {BUSINESS.tagline}
            </blockquote>
          </div>
          <div className="overflow-hidden rounded-[1.75rem] border border-gold/50 shadow-gold">
            <img
              src={interior.url}
              alt="Freshly cleaned black car interior with spotless seats, dashboard and steering wheel"
              width={1280}
              height={960}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-champagne px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl bg-card p-7 shadow-soft">
              <div className="h-1 w-12 rounded-full bg-gold-gradient" />
              <h2 className="mt-5 text-base">{v.title}</h2>
              <p className="mt-2 text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <QuoteCta />
    </>
  );
}
