import { describe, expect, it } from 'vitest';
import { absenceBenefit2026, dismissalNotice, shutdownDaily } from './labor-benefits';

describe('법정 급여의 경계값', () => {
  it('예고일수가 30일 미만이면 하루도 일할 공제하지 않는다', () => {
    expect(dismissalNotice(2_508_000, 209, 8, 6).allowance).toBe(2_880_000);
    expect(dismissalNotice(3_135_000, 209, 8, 29).allowance).toBe(3_600_000);
    expect(dismissalNotice(3_135_000, 209, 8, 30).allowance).toBe(0);
  });

  it('휴업수당은 통상임금과 비교하고 승인 지급률은 별도로 적용한다', () => {
    expect(shutdownDaily(120_000, 100_000)).toBe(84_000);
    expect(shutdownDaily(160_000, 100_000)).toBe(100_000);
    expect(shutdownDaily(160_000, 0)).toBe(112_000);
    expect(shutdownDaily(160_000, 100_000, 60)).toBe(96_000);
  });

  it('산재 취업불능 기간 전체가 4일이면 첫날부터 계산한다', () => {
    expect(absenceBenefit2026(150_000, 3)?.total).toBe(0);
    expect(absenceBenefit2026(150_000, 4)?.total).toBe(420_000);
    expect(absenceBenefit2026(80_000, 4)).toBeNull();
    expect(absenceBenefit2026(300_000, 10)?.total).toBe(1_878_093);
  });
});
