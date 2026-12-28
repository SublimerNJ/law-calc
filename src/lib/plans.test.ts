import { expect, it } from 'vitest';
import { compute, schedule, plans, examples } from './plans';
import { TOOLS } from './tools-data';

it('모든 상황에서 실제 도구로 이어지고 예시가 계산된다', () => {
  for (const p of plans) {
    for (const id of p.tools)
      expect(
        TOOLS.some((t) => t.id === id),
        id,
      ).toBe(true);
    expect(compute(p.id, examples(p)).rows.length).toBeGreaterThan(1);
  }
});
it('회수할 수 없는 부분과 직접 부담할 비용을 따로 뺀다', () => {
  expect(
    compute('lawsuit', { claim: '20000000', share: '50', fees: '2000000', extra: '100000', offer: '7000000' })
      .value,
  ).toBe(7692200);
  expect(compute('lawsuit', { claim: '20000000', share: '0', fees: '0', extra: '0', offer: '0' }).value).toBe(
    -207800,
  );
});
it('교통사고 제시액과 같은 범위만 비교하고 기지급금을 한 번 뺀다', () => {
  expect(
    compute('accident', {
      medical: '1500000',
      loss: '3000000',
      other: '500000',
      fault: '20',
      paid: '1000000',
      offer: '2800000',
    }).value,
  ).toBe(200000);
  expect(() =>
    compute('accident', { medical: '0', loss: '0', other: '0', fault: '101', paid: '0', offer: '0' }),
  ).toThrow();
});
it('퇴직금 1년과 미지급 임금, 미사용 휴가를 분리한다', () => {
  const v = {
    start: '2025-04-01',
    end: '2026-04-01',
    wage: '10800000',
    daily: '100000',
    unpaid: '500000',
    days: '3',
    hours: '40',
  };
  expect(compute('retirement', v).value).toBe(4400000);
  expect(compute('retirement', { ...v, hours: '14' }).value).toBe(500000);
  expect(compute('retirement', { ...v, start: '2025-04-02' }).value).toBe(800000);
  expect(() => compute('retirement', { ...v, start: '2026-04-01' })).toThrow();
});
it('지연기간과 소가를 분리하고 두 절차의 접수액을 비교한다', () => {
  const v = { rent: '20000000', days: '365', rate: '5' };
  const result = compute('deposit', v);
  expect(result.value).toBe(21000000);
  expect(result.rows.map((r) => r[1])).toEqual(expect.arrayContaining(['77,180원', '207,800원']));
  expect(() => compute('deposit', { ...v, rate: '-1' })).toThrow();
  expect(() => compute('deposit', { ...v, rent: '1.3' })).toThrow();
});
it('재산분할 방향과 공동상속인의 지분 계산', () => {
  expect(
    compute('divorce', { assets: '500000000', debt: '100000000', held: '250000000', share: '50' }).value,
  ).toBe(-50000000);
  expect(compute('inheritance', { estate: '700000000', children: '2', spouse: '1' }).value).toBe(200000000);
});
it('초일을 빼고 월말, 윤년과 주말을 알리며 존재하지 않는 날짜를 거른다', () => {
  expect(schedule('appeal', '2026-12-18').raw).toBe('2027-01-01');
  expect(schedule('order', '2026-12-19').deadline).toBe('2027-01-04');
  expect(schedule('heir', '2023-11-30').raw).toBe('2024-02-29');
  expect(() => schedule('heir', '2026-02-30')).toThrow();
});

it('연휴, 대체공휴일과 휴일 데이터가 없는 연도를 구분한다', () => {
  expect(schedule('appeal', '2026-12-11')).toMatchObject({
    raw: '2026-12-25',
    deadline: '2026-12-28',
    covered: true,
  });
  expect(schedule('order', '2027-01-23').deadline).toBe('2027-02-10');
  expect(schedule('order', '2027-07-03').deadline).toBe('2027-07-20');
  expect(schedule('divorce', '2026-05-05').covered).toBe(false);
});
