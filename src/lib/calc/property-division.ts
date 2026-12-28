export interface DivisionResult {
  claimantShare: number;
  paymentFromOpponent: number;
  paymentToOpponent: number;
  totalAssets: number;
  contributionRate: number;
}

export function calculateDivision(
  totalAssets: number,
  claimantAssets: number,
  contributionRate: number,
): DivisionResult {
  const claimantShare = Math.floor(totalAssets * contributionRate / 100);
  const paymentFromOpponent = Math.max(0, claimantShare - claimantAssets);

  const paymentToOpponent = Math.max(0, claimantAssets - claimantShare);
  return { claimantShare, paymentFromOpponent, paymentToOpponent, totalAssets, contributionRate };
}
