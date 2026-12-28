import { expect, it } from 'vitest';
import { search } from './search';

it('띄어쓰기, 일상 용어와 사건번호로 사이트의 도구와 원문 해설을 찾는다', () => {
  expect(search('  일실 수입 ')[0]?.href).toBe('/tools/damages/lost-income');
  expect(search('복비')[0]?.href).toBe('/tools/realty/brokerage-fee');
  expect(search('전세금').some((r) => r.href === '/guides/deposit-return-dispute')).toBe(true);
  expect(search('3.3%')[0]?.href).toBe('/guides/comprehensive-income-tax-freelancer');
  expect(search('2024 다 284302')[0]?.kind).toBe('판례');
  expect(search('재산분할 기한')[0]?.href).toBe('/plan/timeline');
  expect(search('소송 실익')[0]?.href).toBe('/plan/lawsuit');
  expect(search('  ')).toEqual([]);
});
