import { expect, it } from 'vitest';
import { maternity } from './maternity';

it('우선지원대상기업의 첫 60일 차액을 누락하지 않는다', () => {
  expect(maternity(2_500_000, 'single', 'sme')).toMatchObject({
    insuranceTotal: 6600000,
    employerTotal: 600000,
    grandTotal: 7200000,
  });
  expect(maternity(2_500_000, 'single', 'large')).toMatchObject({
    insuranceTotal: 2200000,
    employerTotal: 5000000,
    grandTotal: 7200000,
  });
});
it('미숙아 100일 및 다태아 120일 중 최초 유급 휴가를 구분한다', () => {
  expect(maternity(2_500_000, 'preterm', 'large')).toMatchObject({
    insuranceDays: 40,
    insuranceTotal: 2933333,
    employerTotal: 5000000,
  });
  expect(maternity(2_500_000, 'multiple', 'sme')).toMatchObject({
    insuranceDays: 120,
    insuranceTotal: 8800000,
    employerTotal: 750000,
  });
  expect(maternity(2_180_000, 'single', 'sme')).toMatchObject({ grandTotal: 6540000, employerTotal: 0 });
  expect(() => maternity(-5, 'single', 'large')).toThrow();
});
