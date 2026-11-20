import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";

import logo from "@/assets/quick-ease-clean-logo.jpg.asset.json";
import { BUSINESS, SOCIALS } from "@/lib/business";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.31-2.83v-3.5a6.37 6.37 0 1 0 5.76 6.33V8.69a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.12Z" />
    </svg>
  );
}

const SOCIAL_ICONS = { Facebook, Instagram, TikTok: TikTokIcon } as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-4">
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
        <div className="space-y-3 text-sm">
          <p className="font-display text-xs tracking-[0.2em] text-gold">FOLLOW US</p>
          <div className="flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.name];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Quick Ease Clean on ${s.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-foreground/20 text-ink-foreground/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <p className="text-ink-foreground/70">See our latest work and before-and-afters.</p>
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
