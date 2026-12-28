import { expect, it } from 'vitest';
import { calculateInheritanceTax } from './inheritance-tax';

it('상속세 과세최저한과 5단계 누진세율의 경계를 계산한다', () => {
  const tax = (base: number) => calculateInheritanceTax(base + 505_000_000, false, 0, 0).tax;
  expect(tax(499_999)).toBe(0);
  expect(tax(500_000)).toBe(50_000);
  for (const [base, atBoundary, next] of [
    [100_000_000, 10_000_000, 10_000_020],
    [500_000_000, 90_000_000, 90_000_030],
    [1_000_000_000, 240_000_000, 240_000_040],
    [3_000_000_000, 1_040_000_000, 1_040_000_050],
  ]) {
    expect(tax(base)).toBe(atBoundary);
    expect(tax(base + 100)).toBe(next);
  }
});

it('장례비 한도와 선택한 배우자 최소 공제만 반영한다', () => {
  expect(calculateInheritanceTax(1_110_000_000, false, 18_000_000, 0).tax).toBe(120_000_000);
  expect(calculateInheritanceTax(1_110_000_000, true, 18_000_000, 0).tax).toBe(10_000_000);
  expect(() => calculateInheritanceTax(0, true, 0, 0)).toThrow();
});
