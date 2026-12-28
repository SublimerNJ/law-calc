import { describe, expect, it } from 'vitest';
import { earnedIncomeDeduction, earnedIncomeTaxCredit, ordinaryCardDeduction, ordinaryMedicalCredit } from './year-end-tax';

describe('2026년 귀속 연말정산', () => {
  it('근로소득공제는 4,500만 원과 1억 원 경계에서 이어지고 2천만 원으로 제한된다', () => {
    expect(earnedIncomeDeduction(45_000_000)).toBe(12_000_000);
    expect(earnedIncomeDeduction(45_000_020)).toBe(12_000_001);
    expect(earnedIncomeDeduction(100_000_000)).toBe(14_750_000);
    expect(earnedIncomeDeduction(100_000_050)).toBe(14_750_001);
    expect(earnedIncomeDeduction(400_000_000)).toBe(20_000_000);
  });

  it.each([
    [33_000_000, 740_000], [40_000_000, 684_000], [70_000_000, 660_000],
    [70_200_000, 560_000], [120_000_000, 500_000], [120_200_000, 400_000], [121_000_000, 200_000],
  ])('총급여 %i원의 근로소득세액공제 한도는 %i원이다', (gross, expected) => {
    expect(earnedIncomeTaxCredit(2_000_000, gross)).toBe(expected);
  });

  it('한도보다 작은 산출세액의 공제율을 적용한다', () => {
    expect(earnedIncomeTaxCredit(1_300_000, 33_000_000)).toBe(715_000);
    expect(earnedIncomeTaxCredit(1_350_000, 33_000_000)).toBe(730_000);
  });

  it('총급여 25%를 일반 신용카드에서 먼저 차감한다', () => {
    expect(ordinaryCardDeduction(40_000_000, 10_000_000, 0, 0)).toBe(0);
    expect(ordinaryCardDeduction(40_000_000, 10_000_000, 1_000_000, 0)).toBe(300_000);
    expect(ordinaryCardDeduction(40_000_000, 9_000_000, 2_000_000, 0)).toBe(300_000);
    expect(ordinaryCardDeduction(40_000_000, 11_000_000, 1_000_000, 0)).toBe(450_000);
  });

  it('총급여 구간과 기본공제 대상 자녀 수로 카드 한도를 구한다', () => {
    expect([0, 1, 2, 3].map(n => ordinaryCardDeduction(70_000_000, 0, 60_000_000, n)))
      .toEqual([3_000_000, 3_500_000, 4_000_000, 4_000_000]);
    expect([0, 1, 2, 3].map(n => ordinaryCardDeduction(130_000_000, 0, 60_000_000, n)))
      .toEqual([2_500_000, 2_750_000, 3_000_000, 3_000_000]);
  });

  it('일반 의료비는 3% 초과분을 700만 원으로 제한한 다음 15%를 적용한다', () => {
    expect(ordinaryMedicalCredit(40_000_000, 1_200_000)).toBe(0);
    expect(ordinaryMedicalCredit(40_000_000, 2_200_000)).toBe(150_000);
    expect(ordinaryMedicalCredit(40_000_000, 10_000_000)).toBe(1_050_000);
  });
});
