export function alcoholPenalty(bac: number, repeat: boolean) {
  if (bac < 0.03) return '입력 수치는 제44조 제4항의 기준 미만입니다. 운전 가능 여부나 다른 법 위반 여부는 판단할 수 없습니다.';
  if (repeat) {
    return bac >= 0.2
      ? '징역 2~6년 또는 벌금 1,000만~3,000만 원'
      : '징역 1~5년 또는 벌금 500만~2,000만 원';
  }
  if (bac >= 0.2) return '징역 2~5년 또는 벌금 1,000만~2,000만 원';
  if (bac >= 0.08) return '징역 1~2년 또는 벌금 500만~1,000만 원';
  return '징역 1년 이하 또는 벌금 500만 원 이하';
}

export function fineSurcharge(principal: number, months: number) {
  return Math.floor(principal * 3 / 100) + Math.floor(principal * 12 / 1000) * Math.min(months, 60);
}
