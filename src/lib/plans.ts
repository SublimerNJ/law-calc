import { civilCost } from './calc/court-cost';
import { calculateSeverance } from './calc/severance';
import { calculateDivision } from './calc/property-division';
import { calculateGeneralDamages } from './calc/damages-general';
import { limitationDate } from './calc/limitation-date';

export type PlanId = 'lawsuit' | 'accident' | 'retirement' | 'deposit' | 'divorce' | 'inheritance';
type Field = [
  key: string,
  label: string,
  initial: string,
  unit?: '원' | '시간' | '일' | '날짜' | '선택' | '명' | '%',
];
export type Plan = {
  id: PlanId;
  topic: string;
  name: string;
  question: string;
  scope: string;
  fields: Field[];
  tools: string[];
  legal: string[];
  checklist: string[];
};
const costs = ['민사소송 등 인지법 제2조', '민사소송법 제98조'];
export const plans: Plan[] = [
  {
    id: 'accident',
    topic: '교통사고',
    name: '교통사고 합의금 분석기',
    question: '보험사 제시액과 내가 계산한 손해액은 얼마나 다를까?',
    fields: [
      ['medical', '치료비 총액', '1500000'],
      ['loss', '휴업 중 소득 손실', '3000000'],
      ['other', '기타 입증한 재산상 손해', '500000'],
      ['fault', '내 과실 비율', '20', '%'],
      ['paid', '위 항목에 대해 이미 받은 돈', '1000000'],
      ['offer', '보험사가 추가로 제시한 금액', '2800000'],
    ],
    tools: ['accident-settlement', 'lost-income', 'damages-general', 'medical-malpractice'],
    legal: ['민법 제396조', '민법 제763조'],
    scope:
      '같은 항목끼리 비교합니다. 보험사가 병원에 직접 낸 치료비를 총액에 넣었다면 기지급금에도 한 번만 넣으세요. 위자료·후유장해·향후치료비와 약관별 한도는 제외합니다. 차액만으로 합의 여부를 결정할 수 없습니다.',
    checklist: [
      '합의안의 치료비와 위자료가 분리돼 있는지 확인하기',
      '급여명세서와 결근·휴업 자료로 실제 소득 감소 확인하기',
      '병원 직접 지급액과 내 통장으로 입금된 금액 대조하기',
    ],
  },
  {
    id: 'retirement',
    topic: '퇴사·임금',
    name: '퇴직 정산 종합 계산기',
    question: '퇴직금과 아직 못 받은 급여를 합치면 얼마일까?',
    fields: [
      ['start', '입사일', '2025-04-01', '날짜'],
      ['end', '퇴직일 · 마지막 재직일 다음 날', '2026-04-01', '날짜'],
      ['hours', '4주 평균 주 소정근로시간', '40', '시간'],
      ['wage', '퇴직 직전 3개월 임금 합계', '10800000'],
      ['daily', '하루 통상임금', '100000'],
      ['days', '정산할 미사용 연차', '3', '일'],
      ['unpaid', '체불임금 · 퇴직금과 연차수당 제외', '500000'],
    ],
    tools: [
      'severance-pay',
      'annual-leave-pay',
      'overtime-pay',
      'weekly-holiday-pay',
      'unfair-dismissal',
      'dismissal-notice',
    ],
    legal: [
      '근로자퇴직급여 보장법 제4조',
      '근로자퇴직급여 보장법 제8조',
      '근로기준법 제18조',
      '근로기준법 제60조',
      '근로기준법 제36조',
    ],
    scope:
      '근로시간이 일정하고 법정 퇴직금 제도를 적용받는 경우입니다. 사용 촉진 등으로 소멸한 휴가는 일수에서 빼세요. 통상임금으로 휴가수당을 정산하며, 5인 미만 등 연차가 적용되지 않으면 0일을 넣으세요. 퇴직연금·중간정산·평균임금 제외기간과 세금은 반영하지 않습니다.',
    checklist: [
      '퇴직일과 임금 산정에서 제외되는 기간 확인하기',
      '최근 급여명세서와 지급되지 않은 월별 임금 대조하기',
      '연차대장과 사용 촉진 통지에서 수당 대상 일수 확인하기',
    ],
  },
  {
    id: 'deposit',
    topic: '전세·주거',
    name: '전세보증금 반환 시뮬레이터',
    question: '보증금 반환이 늦어질 때 절차별로 얼마가 들까?',
    fields: [
      ['rent', '아직 못 받은 보증금', '20000000'],
      ['days', '지체가 인정되는 기간', '90', '일'],
      ['rate', '해당 기간에 적용할 연이율', '5', '%'],
    ],
    tools: [
      'deposit-return',
      'payment-order',
      'late-payment',
      'civil-mediation',
      'rent-conversion',
      'brokerage-fee',
    ],
    legal: ['민법 제536조', '민법 제397조', '민사소송 등 인지법 제7조', '민사소송법 제470조', ...costs],
    scope:
      '계약 만료만으로 지체가 시작된다고 단정하기 어렵습니다. 주택 인도나 이행 제공, 약정과 소장 송달일을 먼저 확인하세요. 단일 이율로 원금만 청구하는 양측 각 1명의 서면 접수 기준입니다. 지급명령에 이의가 있으면 소송으로 넘어가 추가 납부가 생길 수 있습니다.',
    checklist: [
      '계약 종료 통지가 도달한 날짜와 증거 확보하기',
      '열쇠 인도·인수 요청 기록과 임차권등기 여부 확인하기',
      '임대인의 송달 주소와 보증기관에 청구할 수 있는 기간 확인하기',
    ],
  },
  {
    id: 'lawsuit',
    topic: '민사소송',
    name: '소송 실익 분석기',
    question: '비용을 다 내고 나면 지금 합의하는 것보다 유리할까?',
    fields: [
      ['claim', '청구 원금', '20000000'],
      ['share', '원금 중 실제 회수할 것으로 보는 비율', '50', '%'],
      ['fees', '직접 부담할 변호사비 합계', '2000000'],
      ['extra', '감정·집행 등 기타 부담액', '100000'],
      ['offer', '지금 합의하면 손에 남는 금액', '7000000'],
    ],
    tools: [
      'lawsuit-cost',
      'attorney-fee',
      'civil-mediation',
      'loan-interest',
      'unjust-enrichment',
      'legal-aid',
      'certified-letter',
    ],
    legal: [...costs, '민사소송법 제109조'],
    scope:
      '회수율은 직접 정하는 가정입니다. 승소해도 재산이 없는 상대에게서는 회수가 어려울 수 있습니다. 원고·피고 각 1명의 민사 1심 서면 접수로 계산합니다. 상대방에게 돌려받을 소송비용, 예납 잔액 환급, 지연손해금은 제외합니다.',
    checklist: [
      '청구할 원금과 이미 변제된 금액 구분하기',
      '착수금·성공보수·부가세를 계약서에서 확인하기',
      '상대 재산과 집행 가능성을 고려해 회수율을 낮춰서도 비교하기',
    ],
  },
  {
    id: 'divorce',
    topic: '이혼·재산',
    name: '이혼 재산 정산표',
    question: '공동 채무와 이미 보유한 재산을 빼면 누가 얼마를 줄까?',
    fields: [
      ['assets', '분할 대상 재산의 평가액 합계', '500000000'],
      ['debt', '분할 대상 채무 합계', '100000000'],
      ['held', '내 명의 순재산', '250000000'],
      ['share', '가정한 내 기여도', '50', '%'],
    ],
    tools: ['property-division', 'alimony', 'child-support', 'family-court'],
    legal: ['민법 제839조의2', '민법 제843조'],
    scope:
      '기여도와 분할 대상은 직접 정한 가정입니다. 내 명의 순재산은 내 명의 재산에서 내가 부담할 채무를 뺀 값입니다. 채무가 재산보다 큰 경우, 위자료와 양육비는 이 표에서 합산하지 않습니다.',
    checklist: [
      '부동산과 금융자산의 평가 기준일 통일하기',
      '대출 잔액과 공동생활에 쓰였다는 근거 정리하기',
      '각자 명의의 자산과 채무를 분리해 합계 확인하기',
    ],
  },
  {
    id: 'inheritance',
    topic: '상속',
    name: '배우자와 자녀의 상속 분배표',
    question: '배우자와 자녀가 함께 상속받으면 한 사람 몫은 얼마일까?',
    fields: [
      ['estate', '배분할 순재산', '700000000'],
      ['children', '상속받는 자녀 수', '2', '명'],
      ['spouse', '공동상속 배우자', '1', '선택'],
    ],
    tools: ['inheritance-order', 'inheritance-tax', 'forced-heirship'],
    legal: ['민법 제1000조', '민법 제1003조', '민법 제1009조', '민법 제1019조'],
    scope:
      '생존 자녀가 있는 단순 상속만 다룹니다. 유언, 대습상속, 특별수익, 기여분, 상속포기, 채무의 대외적 승계와 납부할 세금은 별개입니다. 원 단위 미만을 버린 차이는 잔액으로 남깁니다.',
    checklist: [
      '기본증명서와 가족관계증명서로 상속인 범위 확인하기',
      '채무·보증을 포함한 재산 목록과 유언 확인하기',
      '상속 개시를 안 날과 한정승인·포기 검토 기한 기록하기',
    ],
  },
];
export const examples = (p: Plan): Record<string, string> =>
  Object.fromEntries(p.fields.map(([k, , v]) => [k, v]));
export const money = (n: number) => n.toLocaleString('ko-KR') + '원';
export const lawLink = (label: string) =>
  'https://www.law.go.kr/법령/' + label.replaceAll(' ', '').replace('제', '/제');

type Sheet = { label: string; value: number; rows: [string, string][]; explanation: string };
const DAY = 86400000;
function dateOf(value: string) {
  const d = new Date(value + 'T00:00:00Z');
  if (!/^(19|20|21)\d{2}-\d\d-\d\d$/.test(value) || !Number.isFinite(+d) || d.toISOString().slice(0, 10) !== value)
    throw Error('1900년부터 2199년 사이의 실제 날짜를 선택하세요.');
  return d;
}
export function compute(id: PlanId, raw: Record<string, string>): Sheet {
  const plan = plans.find((p) => p.id === id)!;
  const values: Record<string, number> = {};
  for (const [k, label, , unit] of plan.fields) {
    const s = raw[k] ?? '';
    if (unit === '날짜') {
      dateOf(s);
      continue;
    }
    const decimal = k === 'rate' || unit === '시간' || (k === 'days' && id === 'retirement');
    const max = { 선택: 1, '%': 100, 명: 100, 시간: 168, 일: 36_500, 원: 1_000_000_000_000 }[unit ?? '원'];
    const min = ['claim', 'rent', 'wage', 'daily', 'children', 'hours', 'assets', 'estate'].includes(k) ? 1 : 0;
    if (!(decimal ? /^\d+(\.\d{1,2})?$/ : /^\d+$/).test(s) || Number(s) < min || Number(s) > max)
      throw Error(
        label +
          ' 항목은 ' +
          min +
          '~' +
          max.toLocaleString('ko-KR') +
          (unit ?? '원') +
          ' 범위로 입력하세요. ' +
          (decimal ? '소수 둘째 자리까지 가능합니다.' : '정수로 입력하세요.'),
      );
    values[k] = Number(s);
  }
  const v = values,
    w = money;
  if (id === 'lawsuit') {
    const fee = civilCost(v.claim, 2, 1);
    const received = Math.floor((v.claim * v.share) / 100);
    const costs = fee.total + v.fees + v.extra;
    const net = received - costs;
    const diff = net - v.offer;
    return {
      label: '소송 후 남는 금액',
      value: net,
      rows: [
        ['청구 원금 × 회수율 ' + v.share + '%', w(received)],
        ['인지액 + 송달료', w(fee.stamp) + ' + ' + w(fee.service)],
        ['접수액 + 변호사비 + 기타 비용', w(costs)],
        ['소송 순회수액 − 합의 순수령액', w(diff)],
      ],
      explanation:
        '예상 회수액에서 내 부담액을 뺐습니다. ' +
        (diff === 0
          ? '두 선택의 순수령액이 같습니다.'
          : (diff > 0 ? '소송 시' : '합의 시') + ' ' + w(Math.abs(diff)) + ' 더 남습니다.') +
        ' 합의액과 같아지려면 ' +
        w(costs + v.offer) +
        '을 회수해야 합니다.',
    };
  }
  if (id === 'accident') {
    const d = calculateGeneralDamages({
      treatmentCost: v.medical,
      lostIncome: v.loss,
      repairCost: 0,
      otherPropertyDamage: v.other,
      faultRatio: v.fault,
    });
    const remaining = Math.max(0, d.adjustedDamage - v.paid);
    const diff = remaining - v.offer;
    return {
      label: '미보전 손해 − 추가 제시액',
      value: diff,
      rows: [
        ['치료비 + 소득 손실 + 기타 손해', w(d.documentedDamage)],
        ['과실 ' + v.fault + '%를 뺀 금액', w(d.adjustedDamage)],
        ['기지급금을 뺀 미보전 손해', w(remaining)],
        ['추가 제시액', w(v.offer)],
      ],
      explanation:
        (diff === 0
          ? '같은 항목의 두 금액이 일치합니다.'
          : '입력한 제시액이 미보전 손해보다 ' + w(Math.abs(diff)) + (diff < 0 ? ' 큽니다.' : ' 작습니다.')) +
        (v.paid > d.adjustedDamage ? ' 기지급금이 조정 손해액보다 큽니다. 공제 항목을 확인하세요.' : ''),
    };
  }
  if (id === 'retirement') {
    const r = calculateSeverance({
      startDate: raw.start,
      endDate: raw.end,
      wage: v.wage,
      wageMode: 'total',
      dailyOrdinaryWage: v.daily,
    });
    if ('error' in r) throw Error(r.error);
    const eligible = v.hours >= 15 && r.eligible;
    const pay = eligible ? r.severancePay : 0;
    const vacation =
      v.hours >= 15 ? Number((BigInt(v.daily) * BigInt(Math.round(v.days * 100))) / BigInt(100)) : 0;
    if (!Number.isSafeInteger(vacation + pay + v.unpaid)) throw Error('일당과 연차일수 단위를 확인하세요.');
    return {
      label: '세전 미정산액 합계',
      value: pay + vacation + v.unpaid,
      rows: [
        ['계속근로일수', r.totalDays + '일'],
        ['법정 퇴직금', w(pay)],
        ['연차수당 · 일급 × 미사용 일수', w(vacation)],
        ['기타 체불임금', w(v.unpaid)],
      ],
      explanation:
        v.hours < 15
          ? '주 15시간 미만이 계속된 것으로 보고 법정 퇴직금과 연차수당을 제외했습니다.'
          : r.eligible
            ? '임금 합계 ÷ ' +
              r.threeMonthDays +
              '일과 하루 통상임금 중 큰 값에 30일 × ' +
              r.totalDays +
              '일 ÷ 365를 적용해 원 미만을 버렸습니다.'
            : '계속근로기간이 1년 미만이므로 퇴직금은 제외했습니다.',
    };
  }
  if (id === 'deposit') {
    const interest = Number(
      (BigInt(v.rent) * BigInt(v.days) * BigInt(Math.round(v.rate * 100))) / BigInt(3650000),
    );
    const lawsuit = civilCost(v.rent, 2, 1),
      order = civilCost(v.rent, 2, 'payment-order');
    return {
      label: '미반환 원금과 지연손해금 합계',
      value: v.rent + interest,
      rows: [
        ['원금 × 연 ' + v.rate + '% × ' + v.days + '일 ÷ 365', w(interest)],
        ['지급명령 신청 비용', w(order.total)],
        ['1심 소장 접수 비용', w(lawsuit.total)],
        ['두 절차의 초기 비용 차이', w(lawsuit.total - order.total)],
      ],
      explanation:
        '원 미만을 버린 단리 가정입니다. 인지액과 송달료를 합한 초기 비용은 반환액에서 빼지 않았습니다. 지급명령 인지는 ' +
        w(order.stamp) +
        ', 소장 인지는 ' +
        w(lawsuit.stamp) +
        '입니다.',
    };
  }
  if (id === 'divorce') {
    const net = v.assets - v.debt;
    if (net < 0 || v.held > net)
      throw Error('총 순재산이 음수이거나 내 보유액이 총 순재산을 넘으면 이 계산을 적용할 수 없습니다.');
    const r = calculateDivision(net, v.held, v.share);
    return {
      label: '내가 받을 금액 · 지급 시 음수',
      value: r.claimantShare - v.held,
      rows: [
        ['평가액 − 채무', w(net)],
        ['순재산 × 기여도 ' + v.share + '%', w(r.claimantShare)],
        ['현재 내 명의 순재산', w(v.held)],
      ],
      explanation: r.paymentToOpponent
        ? '내 몫보다 많이 보유한 ' + w(r.paymentToOpponent) + '을 상대방에게 지급하는 가정입니다.'
        : '목표액에서 내 명의 순재산을 뺀 차액입니다.',
    };
  }
  const total = v.children * 2 + v.spouse * 3,
    each = Math.floor((v.estate * 2) / total),
    spouse = Math.floor((v.estate * 3 * v.spouse) / total);
  return {
    label: '자녀 한 사람의 몫',
    value: each,
    rows: [
      ['자녀 ' + v.children + '명의 합계', w(each * v.children)],
      ['배우자의 몫', w(spouse)],
      ['배분 후 원 단위 잔액', w(v.estate - each * v.children - spouse)],
    ],
    explanation:
      '자녀 한 명당 2, 배우자가 있으면 3의 비중을 적용합니다. 전체 ' +
      total +
      ' 중 각 자녀의 지분은 2/' +
      total +
      '입니다.',
  };
}

export const events = {
  order: {
    title: '지급명령 이의신청',
    label: '채무자가 지급명령을 송달받은 날',
    law: '민사소송법 제470조',
    months: 0,
    docs: [
      '지급명령 정본과 송달일 기록',
      '법원·사건번호·이의 범위를 적은 이의신청서',
      '발급받은 접수증과 추가 제출 안내',
    ],
  },
  appeal: {
    title: '민사 1심 판결 항소',
    label: '판결서를 송달받은 날',
    law: '민사소송법 제396조',
    months: 0,
    docs: ['판결문과 송달내역', '불복 범위와 당사자를 표시한 항소장', '제1심 법원 제출 기록과 인지·송달료 영수증'],
  },
  heir: {
    title: '상속 승인·한정승인·포기 검토',
    label: '자신에게 상속이 개시된 사실을 안 날',
    law: '민법 제1019조',
    months: 3,
    docs: [
      '가족관계증명서와 상속을 안 시점의 기록',
      '부동산·예금·보증채무를 포함한 상속재산 목록',
      '관할 가정법원 확인과 필요한 심판청구서',
    ],
  },
  divorce: {
    title: '이혼 후 재산분할 청구',
    label: '법률상 이혼이 성립한 날',
    law: '민법 제839조의2',
    months: 24,
    docs: [
      '혼인관계증명서 또는 이혼 판결 확정증명',
      '재산 목록과 대출 잔액 증명',
      '기여도를 뒷받침할 소득·돌봄 기록과 청구서',
    ],
  },
};
export type EventKey = keyof typeof events;
const iso = (d: Date) => d.toISOString().slice(0, 10);
// 우주항공청 월력요항과 2026년 노동절·제헌절 추가를 반영한 평일 휴일.
const holidays: Record<number, Set<string>> = {
  2026: new Set(
    '01-01 02-16 02-17 02-18 03-02 05-01 05-05 05-25 06-03 07-17 08-17 09-24 09-25 10-05 10-09 12-25'.split(' '),
  ),
  2027: new Set(
    '01-01 02-08 02-09 03-01 05-03 05-05 05-13 07-19 08-16 09-14 09-15 09-16 10-04 10-11 12-27'.split(' '),
  ),
};
export function schedule(key: EventKey, start: string) {
  const date = dateOf(start);
  const { months } = events[key];
  const last = months ? limitationDate(start, months, false) : new Date(+date + 14 * DAY);
  const raw = iso(last),
    prepare = iso(new Date(+last - 7 * DAY));
  const known = !!holidays[last.getUTCFullYear()];
  while (
    [0, 6].includes(last.getUTCDay()) ||
    (known && holidays[last.getUTCFullYear()]?.has(iso(last).slice(5)))
  ) {
    last.setUTCDate(last.getUTCDate() + 1);
  }
  return { raw, prepare, deadline: iso(last), covered: known && !!holidays[last.getUTCFullYear()] };
}
