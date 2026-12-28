import { expect, it } from 'vitest';
import { scenarios, readAmount } from './compare';

it('서면 금전청구의 인지와 송달료를 절차별로 합친다', () => {
  expect(scenarios.court.calculate(20_000_000).map((row) => row.amount)).toEqual([207800, 77180, 65900]);
  expect(scenarios.court.calculate(30_000_001)[0].amount).toBe(309200);
});
it('면적에 따라 달라지는 취득세 부가세목과 가격별 중개 한도를 더한다', () => {
  expect(scenarios.home.calculate(500_000_000).map((row) => row.amount)).toEqual([7500000, 8500000]);
  expect(scenarios.home.calculate(180_000_000)[0].amount).toBe(2780000);
});
it('휴일 10시간에 겹치는 야간 2시간만 별도 가산한다', () => {
  expect(scenarios.labor.calculate(2_508_000).map((row) => row.amount)).toEqual([180000, 192000, 204000]);
});
it('부상 사건은 두 현가 방식에 같은 과실을 적용한다', () => {
  expect(scenarios.injury.calculate(3_000_000).map((row) => row.amount)).toEqual([117721050, 105145505]);
});
it('숫자 단위 해석이 모호하거나 범위 밖이면 이전 계산을 남기지 않는다', () => {
  for (const value of ['', '  ', '1,00', '3천', '1e3', '-5000', '7.5', '0', '1000001'])
    expect(readAmount(value, 1, 1000000)).toBeNull();
  expect(readAmount('1,000,000', 1, 1000000)).toBe(1000000);
  expect(readAmount('0', 0, 30)).toBe(0);
});
