import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import mark from "@/assets/quick-ease-clean-mark.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-ink/95 text-ink-foreground backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3" aria-label="Quick Ease Clean home">
          <img src={mark.url} alt="" width={450} height={270} className="logo-blend h-10 w-auto" />
          <span className="font-display text-[0.65rem] tracking-[0.18em] sm:text-xs">
            QUICK EASE <span className="text-gold">CLEAN</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="text-sm text-ink-foreground/80 transition-colors hover:text-gold data-[status=active]:text-gold"
            >
              {n.label}
            </Link>
          ))}
          <Button asChild variant="gold">
            <Link to="/quote">Get a quote</Link>
          </Button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Button asChild variant="gold" size="sm">
            <Link to="/quote">Get a quote</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-foreground hover:bg-ink-foreground/10"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetHeader>
                <SheetTitle className="font-display text-sm tracking-widest">MENU</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1">
                {NAV.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: true }}
                    className="rounded-md px-3 py-3 text-base hover:bg-champagne data-[status=active]:bg-champagne data-[status=active]:font-semibold"
                  >
                    {n.label}
                  </Link>
                ))}
                <Button asChild variant="gold" size="xl" className="mt-4">
                  <Link to="/quote" onClick={() => setOpen(false)}>
                    Get a quote
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
