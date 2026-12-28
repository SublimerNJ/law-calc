import { describe, expect, it } from 'vitest';
import { calculateOvertimePay } from './overtime-pay';

const input = { monthlyWage: 2_508_000, baseHours: 209, overtime: 0, night: 0, holidays: [] };

describe('연장·야간·휴일근로 월별 계산', () => {
  it('21~23시 연장근무는 두 시간의 근로 대가와 한 시간의 야간 가산을 합산한다', () => {
    expect(calculateOvertimePay({ ...input, overtime: 2, night: 1 }).total).toBe(42_000);
  });

  it('휴일마다 8시간을 따로 구분하고 야간 가산만 중첩한다', () => {
    const oneDay = calculateOvertimePay({ ...input, holidays: [10], night: 2 });
    expect(oneDay.lines?.map(line => line.amount)).toEqual([144_000, 48_000, 12_000]);
    expect(oneDay.total).toBe(204_000);
    expect(calculateOvertimePay({ ...input, holidays: [5, 5], night: 2 }).total).toBe(192_000);
  });

  it('소정근로 중 야간에는 기본급을 다시 더하지 않는다', () => {
    expect(calculateOvertimePay({ ...input, night: 1.5 }).total).toBe(9_000);
  });

  it('통상시급에서 원 미만을 버리지 않고 총액을 구한다', () => {
    expect(calculateOvertimePay({ ...input, monthlyWage: 3_000_000, overtime: 16 }).total).toBe(344_498);
  });

  it.each([{ baseHours: 0 }, { monthlyWage: -1 }, { holidays: [25] }, { night: NaN }, { overtime: -1 }, { overtime: 0 }])(
    '잘못되거나 비어 있는 입력을 거부한다 %j', patch => {
      expect(calculateOvertimePay({ ...input, overtime: 2, ...patch }).error).toBeTruthy();
    },
  );
});
