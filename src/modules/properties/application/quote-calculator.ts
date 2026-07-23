import type { QuoteEstimate, QuoteInput } from "@/modules/properties/domain/property";

const DEFAULT_ANNUAL_RATE = 0.094;

export function calculateIllustrativeQuote(input: QuoteInput): QuoteEstimate {
  const entryAmountUsd = Math.max(0, Math.min(input.downPaymentUsd, input.propertyPriceUsd));
  const financedUsd = Math.max(0, input.propertyPriceUsd - entryAmountUsd);
  const monthlyRate = DEFAULT_ANNUAL_RATE / 12;

  const estimatedMonthlyUsd =
    financedUsd === 0
      ? 0
      : Math.round(
          (financedUsd * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -input.termMonths)),
        );

  return {
    entryAmountUsd,
    financedUsd,
    estimatedMonthlyUsd,
    disclaimer:
      "Estimación ilustrativa. No representa aprobación, tasa definitiva ni retorno garantizado.",
    prequalificationCtaLabel: "Precalificarme",
  };
}
