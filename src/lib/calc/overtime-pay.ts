import { roundWon } from './round-won';

interface OvertimeInput {
  monthlyWage: number;
  baseHours: number;
  overtime: number;
  night: number;
  holidays: number[];
}

export function calculateOvertimePay({ monthlyWage, baseHours, overtime, night, holidays }: OvertimeInput) {
  if (!Number.isSafeInteger(monthlyWage) || monthlyWage <= 0) {
    return { error: '월 통상임금을 원 단위의 양수로 입력해 주세요.' };
  }
  if (!(baseHours > 0 && baseHours <= 744)) {
    return { error: '한 달의 통상임금 산정 기준시간을 확인해 주세요.' };
  }
  if (holidays.length > 31 || holidays.some(hours => !(hours >= 0 && hours <= 24))) {
    return { error: '휴일은 하루씩 나눠서 0~24시간 사이로 입력해 주세요.' };
  }

  let holidayRegular = 0;
  let holidayExtra = 0;
  for (const hours of holidays) {
    holidayRegular += Math.min(hours, 8);
    holidayExtra += Math.max(hours - 8, 0);
  }
  // Night hours can overlap both kinds of work and are not extra hours worked.
  if (!(overtime >= 0 && overtime + holidayRegular + holidayExtra <= 31 * 24 && night >= 0 && night <= 31 * 8)) {
    return { error: '연장·야간 근로시간이 한 달 범위에 맞는지 확인해 주세요.' };
  }
  if (overtime + night + holidayRegular + holidayExtra === 0) {
    return { error: '연장·야간·휴일 중 근무한 시간을 한 곳 이상 입력해 주세요.' };
  }

  const lines = [
    { label: '휴일 외 연장', hours: overtime, rate: 1.5 },
    { label: '휴일 8시간 이내', hours: holidayRegular, rate: 1.5 },
    { label: '휴일 8시간 초과', hours: holidayExtra, rate: 2 },
    { label: '야간 가산', hours: night, rate: 0.5 },
  ].filter(line => line.hours > 0);
  const weightedHours = lines.reduce((sum, line) => sum + line.hours * line.rate, 0);
  const total = roundWon(monthlyWage * weightedHours / baseHours);
  if (!Number.isSafeInteger(total) || !Number.isFinite(monthlyWage / baseHours)) {
    return { error: '임금과 기준시간의 입력 단위를 확인해 주세요.' };
  }
  return {
    hourlyWage: monthlyWage / baseHours,
    lines: lines.map(line => ({ ...line, amount: roundWon(monthlyWage * line.hours * line.rate / baseHours) })),
    total,
  };
}
