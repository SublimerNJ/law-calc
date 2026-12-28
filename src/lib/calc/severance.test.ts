import { describe, expect, it } from 'vitest';
import { calculateSeverance } from './severance';

const guide = { startDate: '2024-04-01', endDate: '2026-04-01', wageMode: 'total', wage: 9_000_000 } as const;

describe('일반 퇴직금의 세전 참고액', () => {
  it('가이드의 하루 통상임금 112,000원으로 600만 원에서 672만 원이 된다', () => {
    expect(calculateSeverance({ ...guide, dailyOrdinaryWage: 112_000 })).toMatchObject({
      eligible: true, totalDays: 730, threeMonthDays: 90, dailyAverageWage: 100_000,
      appliedWage: 112_000, averageOnlyPay: 6_000_000, severancePay: 6_720_000,
    });
  });

  it('통상임금을 비우거나 더 낮게 입력해도 일평균을 유지한다', () => {
    expect(calculateSeverance(guide).severancePay).toBe(6_000_000);
    expect(calculateSeverance({ ...guide, wageMode: 'monthly', wage: 3_000_000, dailyOrdinaryWage: 90_000 }))
      .toMatchObject({ threeMonthTotal: 9_000_000, appliedWage: 100_000, severancePay: 6_000_000 });
  });

  it('12월 31일 퇴직은 9월 30일부터 12월 30일까지 92일을 센다', () => {
    expect(calculateSeverance({ ...guide, startDate: '2025-12-31', endDate: '2026-12-31', wage: 11_040_000 }))
      .toMatchObject({ periodStart: '2026-09-30', periodEnd: '2026-12-30', threeMonthDays: 92, severancePay: 3_600_000 });
  });

  it('5월 1일 퇴직 전 석 달은 평년 89일, 윤년 90일이다', () => {
    expect(calculateSeverance({ ...guide, endDate: '2026-05-01' }).threeMonthDays).toBe(89);
    expect(calculateSeverance({ ...guide, startDate: '2023-05-01', endDate: '2024-05-01' }).threeMonthDays).toBe(90);
  });

  it('윤년의 365일째까지 재직하면 아직 달력상 1년을 채우지 못한다', () => {
    const leap = { ...guide, startDate: '2024-01-01' };
    const short = calculateSeverance({ ...leap, endDate: '2024-12-31' });
    expect(short).toMatchObject({ eligible: false, totalDays: 365 });
    expect(short.severancePay).toBeUndefined();
    expect(calculateSeverance({ ...leap, endDate: '2025-01-01' })).toMatchObject({ eligible: true, totalDays: 366 });
  });

  it('일평균의 소수 부분은 최종 계산까지 유지한다', () => {
    expect(calculateSeverance({ ...guide, wage: 9_000_089, dailyOrdinaryWage: 100_000 }).severancePay)
      .toBe(6_000_059);
  });

  it('존재하지 않는 날짜, 뒤집힌 기간, 유효하지 않은 임금은 거부한다', () => {
    for (const change of [
      { startDate: '2025-02-29' }, { startDate: '' }, { endDate: guide.startDate }, { endDate: '2023-01-01' },
      { wage: 0 }, { wage: -500 }, { wage: Number.MAX_SAFE_INTEGER }, { dailyOrdinaryWage: NaN },
      { dailyOrdinaryWage: 0 }, { dailyOrdinaryWage: -10 }, { dailyOrdinaryWage: 11.5 },
    ]) expect(calculateSeverance({ ...guide, ...change }).error).toBeTruthy();
  });
});
