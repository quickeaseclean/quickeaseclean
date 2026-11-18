import { describe, expect, it } from "vitest";

import { SERVICES, buildQuoteMailto } from "@/lib/business";

describe("quote request", () => {
  it("sends quote requests to quickeaseclean@gmail.com with the chosen service", () => {
    const link = buildQuoteMailto({
      name: "Thabo",
      email: "thabo@example.com",
      service: "Ceramic coatings",
      vehicle: "VW Polo",
      vehicleType: "Hatchback",
    });
    expect(link.startsWith("mailto:quickeaseclean@gmail.com?")).toBe(true);
    expect(decodeURIComponent(link)).toContain("Service: Ceramic coatings");
  });

  it("only lists car detailing and valeting services", () => {
    const names = SERVICES.map((s) => s.name.toLowerCase()).join(" ");
    for (const banned of ["bin", "solar", "office"]) {
      expect(names).not.toContain(banned);
    }
  });
});
