import { expect, it } from 'vitest';
import { determineOrder } from './inheritance-order';
import { calculateDivision } from './property-division';

it('대습 손자녀는 먼저 사망한 부모 한 명의 몫을 나눈다', () => {
  const heirs = determineOrder(false, 1, 2, 0, 0, false);
  expect(heirs.map(person => person.share)).toEqual(['각 1/2 (50.0%)', '각 1/4 (25.0%)']);
  const withSpouse = determineOrder(true, 2, 0, 1, 0, false);
  expect(withSpouse.map(person => person.share)).toEqual(['각 2/7 (28.6%)', '3/7 (42.9%)', '-']);
});

it('기여도에 따른 재산 몫과 이미 가진 재산을 뺀 추가 수령액을 구분한다', () => {
  expect(calculateDivision(500_000_000, 100_000_000, 40).paymentFromOpponent).toBe(100_000_000);
  expect(calculateDivision(400_000_000, 250_000_000, 50)).toMatchObject({ paymentFromOpponent: 0, paymentToOpponent: 50_000_000 });
});
