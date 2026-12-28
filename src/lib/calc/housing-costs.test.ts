import { describe, expect, it } from 'vitest';
import { calculateAcquisitionTax } from './acquisition-tax';
import { getLeaseRate, rentMultiplier } from './brokerage-fee';

describe('주택 매매와 임대차', () => {
  it('5억 원 주택의 면적에 따라 농특세만 달라진다', () => {
    expect(calculateAcquisitionTax(500_000_000, 'house', '1', false, false)).toMatchObject({
      acquisitionTax: 5_000_000, ruralSpecialTax: 0, localEducationTax: 500_000, total: 5_500_000,
    });
    expect(calculateAcquisitionTax(500_000_000, 'house', '1', true, false).total).toBe(6_500_000);
  });
  it('가격 구간과 다주택 중과가 적용되는 조건을 나눈다', () => {
    expect(calculateAcquisitionTax(700_000_000, 'house', '1', false, false).taxRate).toBe(0.0167);
    expect(calculateAcquisitionTax(500_000_000, 'house', '3', true, false).total).toBe(45_000_000);
    expect(calculateAcquisitionTax(500_000_000, 'house', '4plus', true, false).total).toBe(67_000_000);
    expect(calculateAcquisitionTax(500_000_000, 'commercial', '1', false, false).total).toBe(23_000_000);
  });
  it('월세 100배 환산액이 5천만 원 미만인 경우에만 70배를 적용한다', () => {
    expect(rentMultiplier(5_000_000, 400_000)).toBe(70);
    expect(rentMultiplier(5_000_000, 450_000)).toBe(100);
  });
  it('전세보증금 구간의 경계에서 요율이 변경된다', () => {
    expect([4, 6, 12, 15].map(n => getLeaseRate(n * 100_000_000).rate)).toEqual([0.003, 0.004, 0.005, 0.006]);
  });
});
