export interface HeirGroup {
  rank: number;
  label: string;
  count: number;
  share: string;
  isInheriting: boolean;
  reason: string;
}

export function determineOrder(
  hasSpouse: boolean,
  numChildren: number,
  numGrandchildren: number,
  numParents: number,
  numSiblings: number,
  hasExtended: boolean
): HeirGroup[] {
  const results: HeirGroup[] = [];
  let inheritingRank = 0;

  // 한 자녀의 몫만 그 자녀의 대습상속인 수로 나눈다.
  const firstPriorityCount = numChildren + (numGrandchildren > 0 ? 1 : 0);
  if (firstPriorityCount > 0) {
    inheritingRank = 1;
    const spousePortions = hasSpouse ? 1.5 : 0;
    const totalPortions = firstPriorityCount + spousePortions;

    if (numChildren > 0) {
      results.push({
        rank: 1,
        label: `자녀 (${numChildren}명)`,
        count: numChildren,
        share: `각 ${formatFraction(1, totalPortions)}`,
        isInheriting: true,
        reason: '1순위 상속인',
      });
    }
    if (numGrandchildren > 0) {
      results.push({
        rank: 1,
        label: `먼저 사망한 자녀 1명의 자녀 (${numGrandchildren}명)`,
        count: numGrandchildren,
        share: `각 ${formatFraction(1, totalPortions * numGrandchildren)}`,
        isInheriting: true,
        reason: '대습상속 (사망한 자녀의 자리를 대신 상속)',
      });
    }
    if (hasSpouse) {
      results.push({
        rank: 1,
        label: '배우자',
        count: 1,
        share: formatFraction(1.5, totalPortions),
        isInheriting: true,
        reason: '1순위와 공동상속 (1인 몫의 1.5배)',
      });
    }
  }

  // 2순위: 직계존속
  if (numParents > 0) {
    if (inheritingRank === 0) {
      inheritingRank = 2;
      const spousePortions = hasSpouse ? 1.5 : 0;
      const totalPortions = numParents + spousePortions;
      results.push({
        rank: 2,
        label: `직계존속 (${numParents}명)`,
        count: numParents,
        share: `각 ${formatFraction(1, totalPortions)}`,
        isInheriting: true,
        reason: '2순위 상속인',
      });
      if (hasSpouse && firstPriorityCount === 0) {
        results.push({
          rank: 2,
          label: '배우자',
          count: 1,
          share: formatFraction(1.5, totalPortions),
          isInheriting: true,
          reason: '2순위와 공동상속 (1인 몫의 1.5배)',
        });
      }
    } else {
      results.push({
        rank: 2,
        label: `직계존속 (${numParents}명)`,
        count: numParents,
        share: '-',
        isInheriting: false,
        reason: '선순위(1순위) 상속인이 있어 상속 제외',
      });
    }
  }

  // Spouse alone: if no 1st or 2nd priority
  if (hasSpouse && inheritingRank === 0) {
    inheritingRank = -1; // special: spouse alone
    results.push({
      rank: 0,
      label: '배우자 (단독상속)',
      count: 1,
      share: '전부',
      isInheriting: true,
      reason: '1순위, 2순위 상속인이 없어 단독 상속',
    });
  }

  // 3순위: 형제자매
  if (numSiblings > 0) {
    const inheriting = inheritingRank === 0;
    if (inheriting) inheritingRank = 3;
    results.push({
      rank: 3,
      label: `형제자매 (${numSiblings}명)`,
      count: numSiblings,
      share: inheriting ? `각 ${formatFraction(1, numSiblings)}` : '-',
      isInheriting: inheriting,
      reason: inheriting ? '3순위 상속인' : '선순위 상속인이 있어 상속 제외',
    });
  }

  // 4순위: 4촌 이내 방계혈족
  if (hasExtended) {
    const inheriting = inheritingRank === 0;
    if (inheriting) inheritingRank = 4;
    results.push({
      rank: 4,
      label: '4촌 이내 방계혈족',
      count: 1,
      share: inheriting ? '촌수와 인원 확인 필요' : '-',
      isInheriting: inheriting,
      reason: inheriting ? '4순위 상속인' : '선순위 상속인이 있어 상속 제외',
    });
  }

  // No heirs at all
  if (results.length === 0) {
    results.push({
      rank: 0,
      label: '상속인 없음',
      count: 0,
      share: '-',
      isInheriting: false,
      reason: '현재 입력으로는 대상자를 찾지 못했습니다. 가족관계 등록 기록과 대습상속 여부를 확인하세요.',
    });
  }

  return results;
}

function formatFraction(numerator: number, denominator: number): string {

  if (denominator === 0) return '-';
  const pct = ((numerator / denominator) * 100).toFixed(1);
  const factor = Number.isInteger(denominator) && Number.isInteger(numerator) ? 1 : 2;
  return `${numerator * factor}/${denominator * factor} (${pct}%)`;
}
