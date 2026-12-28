export function rentMultiplier(deposit: number, rent: number) {
  return deposit + rent * 100 < 50_000_000 ? 70 : 100;
}

export function getLeaseRate(amount: number): { rate: number; cap?: number } {
  if (amount < 50_000_000) return { rate: 0.005, cap: 200_000 };
  if (amount < 100_000_000) return { rate: 0.004, cap: 300_000 };
  if (amount < 600_000_000) return { rate: 0.003 };
  if (amount < 1_200_000_000) return { rate: 0.004 };
  if (amount < 1_500_000_000) return { rate: 0.005 };
  return { rate: 0.006 };
}

export function getSaleRate(amount: number): { rate: number; cap?: number } {
  if (amount < 50_000_000) return { rate: 0.006, cap: 250_000 };
  if (amount < 200_000_000) return { rate: 0.005, cap: 800_000 };
  if (amount < 900_000_000) return { rate: 0.004 };
  if (amount < 1_200_000_000) return { rate: 0.005 };
  if (amount < 1_500_000_000) return { rate: 0.006 };
  return { rate: 0.007 };
}
