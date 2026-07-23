import { urbaterraTokens } from "@/shared/design-tokens";

describe("urbaterraTokens", () => {
  it("exposes central brand colors and typography tokens", () => {
    expect(urbaterraTokens.color.brandForest).toBe("var(--color-brand-forest)");
    expect(urbaterraTokens.color.brandAccent).toBe("var(--color-brand-accent)");
    expect(urbaterraTokens.font.sans).toBe("var(--font-family-sans)");
  });
});
