import { Link } from "@tanstack/react-router";

import logo from "@/assets/quick-ease-clean-logo.jpg.asset.json";
import { BUSINESS } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Quick Ease Clean" width={720} height={520} loading="lazy" className="logo-blend w-44" />
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-display text-xs tracking-[0.2em] text-gold">EXPLORE</p>
          <Link to="/services" className="block text-ink-foreground/80 hover:text-gold">Services</Link>
          <Link to="/about" className="block text-ink-foreground/80 hover:text-gold">About</Link>
          <Link to="/quote" className="block text-ink-foreground/80 hover:text-gold">Get a quote</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-display text-xs tracking-[0.2em] text-gold">CONTACT</p>
          <a href={`mailto:${BUSINESS.email}`} className="block text-ink-foreground/80 hover:text-gold">
            {BUSINESS.email}
          </a>
          <p className="text-ink-foreground/70">{BUSINESS.area}</p>
          <p className="pt-2 font-script text-2xl text-gold">{BUSINESS.motto}</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-ink-foreground/60">
          © {new Date().getFullYear()} {BUSINESS.name} · Car detailing &amp; valeting · {BUSINESS.area}
        </p>
      </div>
    </footer>
  );
}
