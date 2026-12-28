// 민법 제157조·제160조에 따른 달력상 말일. 공휴일·시효 중단은 별도로 확인한다.
export function limitationDate(start: string, months: number, includeFirstDay: boolean) {
  const first = new Date(start + 'T00:00:00Z');
  if (!includeFirstDay) first.setUTCDate(first.getUTCDate() + 1);
  const targetMonth = first.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(first.getUTCFullYear(), targetMonth + 1, 0));
  const dayBefore = new Date(Date.UTC(first.getUTCFullYear(), targetMonth, first.getUTCDate() - 1));
  return dayBefore < lastDay ? dayBefore : lastDay;
}
