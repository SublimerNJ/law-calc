import { expect, it } from 'vitest';
import { alcoholPenalty, fineSurcharge } from './traffic';

it('distinguishes the first day of arrears from full months and caps the additional charge', () => {
  expect(fineSurcharge(40000, 0)).toBe(1200);
  expect(fineSurcharge(70000, 2)).toBe(3780);
  expect(fineSurcharge(40000, 61)).toBe(30000);
});

it('uses the applicable BAC boundary and separates repeat violations', () => {
  expect(alcoholPenalty(0.029, true)).toContain('기준 미만');
  expect(alcoholPenalty(0.03, false)).toContain('1년 이하');
  expect(alcoholPenalty(0.08, false)).toContain('1~2년');
  expect(alcoholPenalty(0.06, true)).toContain('1~5년');
  expect(alcoholPenalty(0.2, true)).toContain('2~6년');
});
