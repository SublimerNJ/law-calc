// 거주자, 일괄공제 가능, 사전증여와 공제 한도 차감 사유가 없는 경우
export function calculateInheritanceTax(grossEstate: number, spouseMinimum: boolean, funeral: number, debts: number) {
  if (![grossEstate, funeral, debts].every(n => Number.isSafeInteger(n) && n >= 0) || !grossEstate) {
    throw new RangeError('재산과 비용을 원 단위 정수로 입력하세요.');
  }
  const funeralDeduction = Math.min(10_000_000, Math.max(funeral, 5_000_000));
  const taxableBase = Math.max(0, grossEstate - debts - funeralDeduction);
  const totalDeduction = Math.min(taxableBase, spouseMinimum ? 1_000_000_000 : 500_000_000);
  const taxableAmount = taxableBase - totalDeduction;
  const [rate, credit] = taxableAmount < 500_000 ? [0, 0]
    : taxableAmount <= 100_000_000 ? [10, 0]
    : taxableAmount <= 500_000_000 ? [20, 10_000_000]
    : taxableAmount <= 1_000_000_000 ? [30, 60_000_000]
    : taxableAmount <= 3_000_000_000 ? [40, 160_000_000]
    : [50, 460_000_000];
  const tax = Math.floor(taxableAmount * rate / 100) - credit;
  return { funeralDeduction, taxableBase, totalDeduction, taxableAmount, rate, credit, tax };
}
