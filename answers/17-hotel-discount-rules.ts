// Reference answer. O(n) time, O(1) space.
export interface Night {
  priceCents: number;
  eligible: boolean;
}

export function totalCents(nights: Night[]): number {
  const discountApplies = nights.length >= 3;
  let total = 0;
  for (const night of nights) {
    total += discountApplies && night.eligible
      ? Math.floor((night.priceCents * 90 + 50) / 100)
      : night.priceCents;
  }
  return total;
}
