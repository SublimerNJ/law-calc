import { describe, expect, it } from 'vitest';
import { calculateStampFee, civilCost, familyCost } from './court-cost';

describe('금전청구 한 건의 서면 접수 비용', () => {
  it('소가 2천만 원에서 절차별 인지와 송달료를 구분한다', () => {
    expect(civilCost(20_000_000, 2, 1)).toEqual({ stamp: 95_000, service: 112_800, rounds: 10, total: 207_800 });
    expect(civilCost(20_000_000, 2, 'payment-order').total).toBe(77_180);
    expect(civilCost(20_000_000, 2, 'civil-mediation').total).toBe(65_900);
  });
  it('1심에만 소액 기준을 적용하고, 경계 전후 송달료를 구분한다', () => {
    expect(civilCost(30_000_000, 2, 1).rounds).toBe(10);
    expect(civilCost(30_000_001, 2, 1).rounds).toBe(15);
    expect(civilCost(20_000_000, 2, 2).total).toBe(277_860);
    expect(civilCost(20_000_000, 2, 3).total).toBe(280_240);
  });
  it('구간별 가산액, 최저액, 100원 미만 버림을 반영한다', () => {
    expect([10_000_000, 100_000_000, 1_000_000_000].map(calculateStampFee)).toEqual([50_000, 455_000, 4_055_000]);
    expect(civilCost(1_000_000, 3, 'payment-order').total).toBe(102_520);
    expect(civilCost(5_510_000, 2, 'civil-mediation').stamp).toBe(2_700);
    expect(() => civilCost(0, 2, 1)).toThrow();
    expect(() => civilCost(10_000, 2.5, 1)).toThrow();
  });
});

it('가사소송과 마류 가사비송의 수수료 및 예납 횟수를 구분한다', () => {
  expect(familyCost('divorce', 0, 2).total).toBe(189_200);
  expect(familyCost('division', 20_000_000, 2).total).toBe(182_860);
  expect(familyCost('damages', 20_000_000, 2).total).toBe(216_700);
  expect(familyCost('inheritance', 20_000_000, 2).stamp).toBe(95_000);
  expect(familyCost('custody', 0, 2).total).toBe(145_360);
});
