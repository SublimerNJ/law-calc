import { limitationDate } from './limitation-date';

type SeveranceInput = {
  startDate: string;
  endDate: string;
  wageMode: 'monthly' | 'total';
  wage: number;
  dailyOrdinaryWage?: number;
};

const day = 86_400_000;
const isoDate = (date: Date) => date.toISOString().slice(0, 10);

function parseDate(value: string) {
  const date = new Date(value + 'T00:00:00Z');
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(date.getTime()) && isoDate(date) === value ? date : null;
}

export function calculateSeverance({ startDate, endDate, wageMode, wage, dailyOrdinaryWage }: SeveranceInput) {
  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (!start || !end || end <= start) return { error: '입사일과 그보다 뒤인 퇴직일을 확인해 주세요.' };
  const threeMonthTotal = wageMode === 'monthly' ? wage * 3 : wage;
  if (!Number.isSafeInteger(wage) || wage <= 0 || !Number.isSafeInteger(threeMonthTotal)) {
    return { error: '세전 임금을 원 단위의 양수로 입력해 주세요.' };
  }
  if (dailyOrdinaryWage !== undefined && (!Number.isSafeInteger(dailyOrdinaryWage) || dailyOrdinaryWage <= 0)) {
    return { error: '1일 통상임금은 원 단위의 양수로 입력하거나 비워 두세요.' };
  }

  const totalDays = (end.getTime() - start.getTime()) / day;
  // 입사일을 포함한 1년이 끝나야 하므로 윤년에는 365일로 부족할 수 있다.
  if (end <= limitationDate(startDate, 12, true)) return { eligible: false as const, totalDays };

  // 석 달 전 같은 날짜가 없으면 그 달의 말일에서 시작한다.
  const first = new Date(end);
  first.setUTCMonth(end.getUTCMonth() - 2, 0);
  first.setUTCDate(Math.min(first.getUTCDate(), end.getUTCDate()));
  const threeMonthDays = (end.getTime() - first.getTime()) / day;
  const dailyAverageWage = threeMonthTotal / threeMonthDays;
  const appliedWage = Math.max(dailyAverageWage, dailyOrdinaryWage ?? 0);

  // 일평균의 소수 부분을 버리지 않도록 정수끼리 곱한 뒤 마지막에 나눈다.
  const numerator = threeMonthTotal * 30 * totalDays;
  const ordinaryNumerator = (dailyOrdinaryWage ?? 0) * 30 * totalDays;
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(ordinaryNumerator)) {
    return { error: '금액이 너무 큽니다. 근무 기간과 임금 입력 단위를 확인해 주세요.' };
  }
  const averageOnlyPay = Math.floor(numerator / (threeMonthDays * 365));
  return {
    eligible: true as const,
    totalDays,
    periodStart: isoDate(first),
    periodEnd: isoDate(new Date(end.getTime() - day)),
    threeMonthDays,
    threeMonthTotal,
    dailyAverageWage,
    dailyOrdinaryWage,
    appliedWage,
    averageOnlyPay,
    severancePay: Math.max(averageOnlyPay, Math.floor(ordinaryNumerator / 365)),
  };
}
