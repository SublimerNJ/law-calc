import { describe, expect, it } from 'vitest';
import {
  calculateLostIncome,
  compareLostIncome,
  calculatePresentValueCoefficient,
} from './lost-income';

describe('calculateLostIncome', () => {
  it('separates treatment loss from residual disability loss and applies fault after both stages', () => {
    const result = calculateLostIncome({
      age: 64,
      monthlyIncome: 120_000,
      retirementAge: 65,
      treatmentMonths: 2,
      disabilityRate: 50,
      faultRate: 25,
      method: 'hoffman',
    });

    expect(result).toMatchObject({
      method: 'hoffman',
      remainingMonths: 12,
      treatmentMonths: 2,
      residualDisabilityMonths: 10,
      monthlyIncome: 120_000,
      treatmentLossBeforeFault: 238_510,
      disabilityLossBeforeFault: 581_896,
      lostIncomeBeforeFault: 820_406,
      lostIncomeAfterFault: 615_304,
    });
    expect(result.treatmentCoefficient).toBeCloseTo(1.9875861596, 10);
    expect(result.residualDisabilityCoefficient).toBeCloseTo(9.6982759986, 10);
  });

  it('uses compound monthly discounting for the Leibniz method', () => {
    const result = calculateLostIncome({
      age: 64,
      monthlyIncome: 120_000,
      retirementAge: 65,
      treatmentMonths: 2,
      disabilityRate: 50,
      faultRate: 25,
      method: 'leibniz',
    });

    expect(result).toMatchObject({
      method: 'leibniz',
      treatmentLossBeforeFault: 238_508,
      disabilityLossBeforeFault: 581_619,
      lostIncomeBeforeFault: 820_127,
      lostIncomeAfterFault: 615_095,
    });
    expect(result.treatmentCoefficient).toBeCloseTo(1.9875690846, 10);
    expect(result.residualDisabilityCoefficient).toBeCloseTo(9.6936529197, 10);
  });

  it('caps the Hoffman coefficient at 240 and does not double-count treatment months', () => {
    expect(calculatePresentValueCoefficient(600, 'hoffman')).toBe(240);

    const result = calculateLostIncome({
      age: 40,
      monthlyIncome: 3_000_000,
      retirementAge: 65,
      treatmentMonths: 6,
      disabilityRate: 20,
      faultRate: 0,
      method: 'hoffman',
    });

    expect(result).toMatchObject({
      remainingMonths: 300,
      treatmentMonths: 6,
      residualDisabilityMonths: 294,
      treatmentLossBeforeFault: 17_742_145,
      disabilityLossBeforeFault: 113_059_022,
      lostIncomeBeforeFault: 130_801_167,
    });
  });

  it('compares both methods on the same injury facts without deducting living costs', () => {
    const comparison = compareLostIncome({
      age: 40,
      monthlyIncome: 3_000_000,
      retirementAge: 65,
      treatmentMonths: 6,
      disabilityRate: 20,
      faultRate: 10,
    });
    expect(comparison.hoffman.monthlyIncome).toBe(3_000_000);
    expect(comparison.hoffman.lostIncomeAfterFault).toBe(117_721_050);
    expect(comparison.leibniz.lostIncomeAfterFault).toBe(105_145_505);
    expect(comparison.difference).toBe(12_575_545);
  });

  it('normalizes invalid numeric inputs to a non-estimating zero result', () => {
    expect(
      calculateLostIncome({
        age: -1,
        monthlyIncome: Number.NaN,
        retirementAge: 65,
        treatmentMonths: -4,
        disabilityRate: 120,
        faultRate: -1,
        method: 'hoffman',
      }),
    ).toMatchObject({
      remainingMonths: 0,
      treatmentMonths: 0,
      residualDisabilityMonths: 0,
      monthlyIncome: 0,
      lostIncomeBeforeFault: 0,
      lostIncomeAfterFault: 0,
    });
  });
});
