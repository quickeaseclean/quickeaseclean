import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function QuoteCta() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-warm-gradient p-10 text-primary-foreground shadow-gold md:p-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl">Ready for that showroom shine?</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/80">
              Tell us about your car and the service you need. We'll reply with a quote that fits.
            </p>
          </div>
          <Button asChild variant="ink" size="xl">
            <Link to="/quote">
              Get a quote <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
