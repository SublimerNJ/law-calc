import { describe, expect, it } from 'vitest';
import { calculateCapitalGains, singleHomeExample } from './capital-gains';

describe('양도소득세 계산기', () => {
  it('15억 원 가이드 예시의 경비, 과세 차익, 공제, 국세와 지방세를 확인한다', () => {
    expect(calculateCapitalGains(singleHomeExample)).toMatchObject({
      gain: 500_000_000, holdingYears: 5, taxableGain: 100_000_000,
      longTermRate: 32, longTermDeduction: 32_000_000, income: 68_000_000,
      basicDeduction: 2_500_000, taxBase: 65_500_000, computedTax: 9_960_000,
      localTax: 996_000, totalTax: 10_956_000,
    });
  });

  it('거주 2년으로 바꾸면 공제율이 4%p 내려간다', () => {
    expect(calculateCapitalGains({ ...singleHomeExample, residenceYears: 2 })).toMatchObject({
      longTermRate: 28, taxBase: 69_500_000, computedTax: 10_920_000,
    });
  });

  it('경비를 입력하지 않은 경우와 고가주택의 비과세 경계를 구분한다', () => {
    expect(calculateCapitalGains({ ...singleHomeExample, expenses: 0 })).toMatchObject({
      gain: 520_000_000, taxableGain: 104_000_000, computedTax: 10_612_800,
    });
    expect(calculateCapitalGains({ ...singleHomeExample, transferPrice: 1_200_000_000 })).toMatchObject({
      gain: 200_000_000, taxableGain: 0, basicDeduction: 0, totalTax: 0,
    });
  });

  it.each([{ exemptionConfirmed: false }, { houseCount: '2' }, { assetType: 'commercial' }] as const)(
    '비과세를 확인한 단일 주택에만 비과세를 적용한다 %o', changes => {
      expect(calculateCapitalGains({ ...singleHomeExample, ...changes })).toMatchObject({
        taxableGain: 500_000_000, longTermRate: 10, taxBase: 447_500_000, computedTax: 153_060_000,
      });
    },
  );

  it('거주 2년 미만인 비과세 대상은 일반 장기공제만 적용한다', () => {
    expect(calculateCapitalGains({ ...singleHomeExample, residenceYears: 1 })).toMatchObject({
      taxableGain: 100_000_000, longTermRate: 10, longTermDeduction: 10_000_000,
    });
  });

  it.each([
    ['house', '2026-06-29', 68_250_000],
    ['house', '2026-06-30', 58_500_000],
    ['land', '2026-06-29', 48_750_000],
    ['commercial', '2026-06-30', 39_000_000],
  ] as const)('%s의 1년 보유 경계를 일자별로 적용한다 %s', (assetType, transferDate, computedTax) => {
    expect(calculateCapitalGains({
      ...singleHomeExample, acquisitionDate: '2025-06-30', transferDate,
      transferPrice: 1_100_000_000, assetType, exemptionConfirmed: false, residenceYears: 0,
    })).toMatchObject({ computedTax });
  });

  it('경비 차감 후 손실이 나면 세금이 없고 주식은 차익만 반환한다', () => {
    expect(calculateCapitalGains({ ...singleHomeExample, transferPrice: 990_000_000 })).toMatchObject({
      gain: -10_000_000, totalTax: 0,
    });
    expect(calculateCapitalGains({ ...singleHomeExample, assetType: 'stock' })).toEqual({ gain: 500_000_000 });
  });

  it.each([{ expenses: -1 }, { transferPrice: Infinity }, { residenceYears: 6 }, { transferDate: '2026-02-30' },
    { transferDate: '2020-01-01' }, { acquisitionDate: '2025-01-01', residenceYears: 0 }])(
    '모순된 입력으로 세액을 표시하지 않는다 %o', changes => {
      expect(() => calculateCapitalGains({ ...singleHomeExample, ...changes })).toThrow(RangeError);
    },
  );
});
