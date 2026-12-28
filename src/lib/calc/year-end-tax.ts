// 소득세법 제47조
export function earnedIncomeDeduction(gross: number): number {
  if (gross <= 5_000_000) return Math.floor(gross * 70 / 100);
  if (gross <= 15_000_000) return 3_500_000 + Math.floor((gross - 5_000_000) * 40 / 100);
  if (gross <= 45_000_000) return 7_500_000 + Math.floor((gross - 15_000_000) * 15 / 100);
  if (gross <= 100_000_000) return 12_000_000 + Math.floor((gross - 45_000_000) * 5 / 100);
  return Math.min(20_000_000, 14_750_000 + Math.floor((gross - 100_000_000) * 2 / 100));
}

// 소득세법 제59조
export function earnedIncomeTaxCredit(computed: number, gross: number): number {
  const credit = computed <= 1_300_000 ? computed * 55 / 100 : 715_000 + (computed - 1_300_000) * 30 / 100;
  let limit = 740_000;
  if (gross > 120_000_000) limit = Math.max(200_000, 500_000 - (gross - 120_000_000) / 2);
  else if (gross > 70_000_000) limit = Math.max(500_000, 660_000 - (gross - 70_000_000) / 2);
  else if (gross > 33_000_000) limit = Math.max(660_000, 740_000 - (gross - 33_000_000) * 8 / 1000);
  return Math.floor(Math.min(credit, limit));
}

// 조세특례제한법 제126조의2. 일반 사용분의 최저사용금액은 신용카드부터 차감한다.
export function ordinaryCardDeduction(gross: number, credit: number, debit: number, eligibleChildren: number): number {
  const threshold = gross / 4;
  const creditExcess = Math.max(0, credit - threshold);
  const debitExcess = Math.max(0, debit - Math.max(0, threshold - credit));
  const children = Math.min(2, eligibleChildren);
  const limit = gross <= 70_000_000 ? 3_000_000 + children * 500_000 : 2_500_000 + children * 250_000;
  return Math.min(limit, Math.floor((creditExcess * 15 + debitExcess * 30) / 100));
}

// 소득세법 제59조의4 제2항 제1호
export function ordinaryMedicalCredit(gross: number, medical: number): number {
  const eligible = Math.min(7_000_000, Math.max(0, medical - gross * 3 / 100));
  return Math.floor(eligible * 15 / 100);
}
