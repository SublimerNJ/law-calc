import { roundWon } from './round-won';

export function dismissalNotice(monthlyWage: number, baseHours: number, dailyHours: number, noticeDays: number) {
  const dailyWage = monthlyWage * dailyHours / baseHours;
  const payableDays = noticeDays < 30 ? 30 : 0;
  return { dailyWage, payableDays, allowance: roundWon(dailyWage * payableDays) };
}

export function shutdownDaily(average: number, ordinary: number, approvedRate?: number) {
  if (approvedRate !== undefined) return average * approvedRate / 100;
  const base = average * 70 / 100;
  return ordinary > 0 ? Math.min(base, ordinary) : base;
}

export const MIN_COMPENSATION_2026 = 82_560;
export const MAX_COMPENSATION_2026 = 268_299;

export function absenceBenefit2026(wage: number, days: number) {
  if (days <= 3) return { dailyBenefit: 0, total: 0 };
  const dailyBenefit = Math.min(wage, MAX_COMPENSATION_2026) * 70 / 100;
  // Article 54 requires a separate determination for low-wage workers.
  if (dailyBenefit <= MIN_COMPENSATION_2026 * 80 / 100) return null;
  return { dailyBenefit, total: roundWon(dailyBenefit * days) };
}
