import { TOOLS } from '../tools-data';
import { guides } from '../guides';
import { casebook } from './casebook';
import { scenarios, scenarioIds } from './compare';

const aliases: Record<string, string> = {
  'brokerage-fee': '복비 부동산수수료',
  'lost-income': '일실소득 사고휴업손해',
  'severance-pay': '퇴사 정산금 퇴직금계산',
  'overtime-pay': '야근수당 특근 주말근무',
  'dismissal-notice': '갑자기해고 한달치월급',
  'lawsuit-cost': '재판비용 소송비',
  'deposit-return': '전세금못받았을때 집주인',
  'payment-order': '떼인돈 빌려준돈',
};

const normalize = (s: string) => s.toLowerCase().replace(/\s/g, '');
const entries = [
  ...TOOLS.map((t) => ({
    kind: '도구',
    name: t.name,
    href: t.route,
    terms: [aliases[t.id], ...(t.keywords ?? []), t.description].join(' '),
  })),
  ...guides.map((g) => ({ kind: '가이드', name: g.title, href: '/guides/' + g.id, terms: g.description })),
  ...casebook.map((c) => ({
    kind: '판례',
    name: c.title,
    href: '/cases/' + c.slug,
    terms: c.docket + ' ' + c.summary,
  })),
  ...scenarioIds.map((id) => ({
    kind: '비교',
    name: scenarios[id].label + ' 비교',
    href: '/compare#' + id,
    terms: scenarios[id].title,
  })),
];

export function search(raw: string) {
  const q = normalize(raw);
  if (!q) return [];
  const ranked = entries
    .map((item) => {
      const name = normalize(item.name);
      const rank = name.startsWith(q) ? 0 : name.includes(q) ? 1 : normalize(item.terms).includes(q) ? 2 : 3;
      return { item, rank };
    })
    .filter((r) => r.rank < 3)
    .sort((a, b) => a.rank - b.rank);
  return ranked.slice(0, 9).map((r) => r.item);
}
