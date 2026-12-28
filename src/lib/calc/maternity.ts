export const MATERNITY_UPPER = 2_200_000;
export type BirthType = 'single' | 'preterm' | 'multiple';
export type CompanySize = 'sme' | 'large';

export function maternity(wage: number, birthType: BirthType, size: CompanySize) {
  if (!Number.isSafeInteger(wage) || wage < 1 || wage > Number.MAX_SAFE_INTEGER / 120)
    throw new RangeError('월 임금 입력 범위를 확인하세요.');
  const totalLeaveDays = { single: 90, preterm: 100, multiple: 120 }[birthType];
  const paidDays = birthType === 'multiple' ? 75 : 60;
  const insuranceDays = size === 'sme' ? totalLeaveDays : totalLeaveDays - paidDays;
  const covered = Math.min(wage, MATERNITY_UPPER);
  const employerBase = size === 'sme' ? wage - covered : wage;
  const insuranceTotal = Math.floor((covered * insuranceDays) / 30);
  const employerTotal = Math.floor((employerBase * paidDays) / 30);
  return {
    totalLeaveDays,
    insuranceDays,
    employerDays: employerBase ? paidDays : 0,
    insuranceTotal,
    employerTotal,
    dailyOrdinaryWage: Math.floor(wage / 30),
    dailyPayment: Math.floor(covered / 30),
    grandTotal: insuranceTotal + employerTotal,
    capApplied: wage > MATERNITY_UPPER,
  };
}
