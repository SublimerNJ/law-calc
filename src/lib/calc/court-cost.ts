// 법원 e-Post 적용 사건, 2026년 7월 1일부터
export const SERVICE_FEE_UNIT = 5_640;

export function calculateStampFee(amount: number) {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new RangeError('소가를 원 단위 양의 정수로 입력하세요.');
  const [rate, extra] = amount < 10_000_000 ? [50, 0]
    : amount < 100_000_000 ? [45, 5_000]
    : amount < 1_000_000_000 ? [40, 55_000] : [35, 555_000];
  return Math.max(1_000, Math.floor(amount * rate / 1_000_000) * 100 + extra);
}

export function civilCost(amount: number, parties: number, procedure: 1 | 2 | 3 | 'payment-order' | 'civil-mediation') {
  if (!Number.isSafeInteger(parties) || parties < 2) throw new RangeError('양쪽 당사자를 모두 입력하세요.');
  const base = calculateStampFee(amount);
  const stamp = typeof procedure === 'number'
    ? base * [1, 1.5, 2][procedure - 1]
    : Math.max(1_000, Math.floor(base / 1_000) * 100);
  const rounds = {
    1: amount <= 30_000_000 ? 10 : 15,
    2: 12, 3: 8, 'payment-order': 6, 'civil-mediation': 5,
  }[procedure];
  const service = parties * SERVICE_FEE_UNIT * rounds;
  if (!Number.isSafeInteger(stamp + service)) throw new RangeError('당사자 수를 확인하세요.');
  return { stamp, service, rounds, total: stamp + service };
}

export function familyCost(type: 'divorce' | 'damages' | 'division' | 'custody' | 'support' | 'inheritance', amount: number, parties: number) {
  const rounds = type === 'divorce' || type === 'damages' ? 15 : 12;
  const stamp = type === 'divorce' ? 20_000
    : type === 'custody' || type === 'support' ? 10_000
    : type === 'inheritance' ? calculateStampFee(amount) : calculateStampFee(amount) / 2;
  const service = parties * rounds * SERVICE_FEE_UNIT;
  if (!Number.isSafeInteger(parties) || parties < 2 || !Number.isSafeInteger(stamp + service)) {
    throw new RangeError('가사사건의 당사자 수를 확인하세요.');
  }
  return { stamp, service, rounds, total: stamp + service };
}
