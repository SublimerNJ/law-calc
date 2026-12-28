import { describe, expect, it } from 'vitest';
import {
  calculateAccidentInsuranceLimit,
  calculateAccidentSettlementVerificationExample,
  getAccidentGradeLimit,
} from './accident-settlement';

describe('calculateAccidentInsuranceLimit', () => {
  it('caps documented damage at the statutory injury-grade limit', () => {
    expect(
      calculateAccidentInsuranceLimit({
        documentedDamage: 1_000_000,
        disabilityDamage: 0,
        injuryGrade: 14,
        disabilityGrade: 0,
      }),
    ).toEqual({
      documentedDamage: 1_000_000,
      injuryDamage: 1_000_000,
      disabilityDamage: 0,
      injuryAmount: 500_000,
      disabilityAmount: 0,
      injuryGrade: 14,
      disabilityGrade: 0,
      injuryLimit: 500_000,
      disabilityLimit: 0,
      totalLimit: 500_000,
      payableWithinLiabilityLimit: 500_000,
      excessDamage: 500_000,
    });
  });

  it('adds the statutory disability-grade limit when a residual disability is confirmed', () => {
    expect(
      calculateAccidentInsuranceLimit({
        documentedDamage: 200_000_000,
        disabilityDamage: 160_000_000,
        injuryGrade: 1,
        disabilityGrade: 1,
      }),
    ).toEqual({
      documentedDamage: 200_000_000,
      disabilityDamage: 160_000_000,
      injuryGrade: 1,
      disabilityGrade: 1,
      injuryDamage: 40_000_000,
      injuryAmount: 30_000_000,
      disabilityAmount: 150_000_000,
      injuryLimit: 30_000_000,
      disabilityLimit: 150_000_000,
      totalLimit: 180_000_000,
      payableWithinLiabilityLimit: 180_000_000,
      excessDamage: 20_000_000,
    });
  });

  it.each([
    // 총액은 같아도 상해 초과분과 후유장애 초과분은 서로 충당할 수 없다.
    [0, 30_000_000, 170_000_000],
    [100_000_000, 130_000_000, 70_000_000],
    [190_000_000, 160_000_000, 40_000_000],
    [200_000_000, 150_000_000, 50_000_000],
  ])('총액 2억 원 중 후유장애가 %i원이면 항목별 한도를 적용한다', (disabilityDamage, payable, excess) => {
    const result = calculateAccidentInsuranceLimit({
      documentedDamage: 200_000_000, disabilityDamage, injuryGrade: 1, disabilityGrade: 1,
    });
    expect(result).toMatchObject({
      totalLimit: 180_000_000, payableWithinLiabilityLimit: payable, excessDamage: excess,
    });
  });

  it('상해 한도를 1원 넘긴 경우 후유장애 한도가 남아도 그 1원을 제외한다', () => {
    const result = calculateAccidentInsuranceLimit({
      documentedDamage: 500_001, disabilityDamage: 0, injuryGrade: 14, disabilityGrade: 14,
    });
    expect(result).toMatchObject({ payableWithinLiabilityLimit: 500_000, excessDamage: 1 });
  });

  it('does not invent a daily solatium or lost-income amount', () => {
    const result = calculateAccidentInsuranceLimit({
      documentedDamage: 5_000_000,
      disabilityDamage: 0,
      injuryGrade: 12,
      disabilityGrade: 0,
    });

    expect(result).toEqual({
      documentedDamage: 5_000_000,
      disabilityDamage: 0,
      injuryGrade: 12,
      disabilityGrade: 0,
      injuryDamage: 5_000_000,
      injuryAmount: 1_200_000,
      disabilityAmount: 0,
      injuryLimit: 1_200_000,
      disabilityLimit: 0,
      totalLimit: 1_200_000,
      payableWithinLiabilityLimit: 1_200_000,
      excessDamage: 3_800_000,
    });
    expect(Object.keys(result)).not.toContain('hospitalizationSolatium');
    expect(Object.keys(result)).not.toContain('lostWages');
  });

  it('exposes the statutory amount for every grade shown in the form', () => {
    expect(getAccidentGradeLimit('injury', 1)).toBe(30_000_000);
    expect(getAccidentGradeLimit('injury', 14)).toBe(500_000);
    expect(getAccidentGradeLimit('disability', 1)).toBe(150_000_000);
    expect(getAccidentGradeLimit('disability', 14)).toBe(10_000_000);
    expect(getAccidentGradeLimit('disability', 0)).toBe(0);
  });

  it('keeps the page verification example tied to the pure calculation', () => {
    const example = calculateAccidentSettlementVerificationExample();

    expect(example.input).toEqual({
      documentedDamage: 200_000_000,
      disabilityDamage: 160_000_000,
      injuryGrade: 1,
      disabilityGrade: 1,
    });
    expect(example.result).toMatchObject({
      injuryLimit: 30_000_000,
      disabilityLimit: 150_000_000,
      totalLimit: 180_000_000,
      payableWithinLiabilityLimit: 180_000_000,
      excessDamage: 20_000_000,
    });
  });

  it('treats invalid damage and grade values as zero rather than estimating them', () => {
    expect(
      calculateAccidentInsuranceLimit({
        documentedDamage: -1,
        disabilityDamage: -1,
        injuryGrade: 99,
        disabilityGrade: Number.NaN,
      }),
    ).toEqual({
      documentedDamage: 0,
      injuryDamage: 0,
      disabilityDamage: 0,
      injuryAmount: 0,
      disabilityAmount: 0,
      injuryGrade: 0,
      disabilityGrade: 0,
      injuryLimit: 0,
      disabilityLimit: 0,
      totalLimit: 0,
      payableWithinLiabilityLimit: 0,
      excessDamage: 0,
    });
  });
});
