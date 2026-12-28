import { describe, expect, it } from 'vitest';
import { laborMore } from './labor-more';

function run(docket: string, input: number) {
  const row = laborMore.find((item) => item.docket === docket);
  if (!row) throw new Error(docket);
  expect(input).toBeGreaterThanOrEqual(row.lab.min);
  expect(input).toBeLessThanOrEqual(row.lab.max);
  return row.lab.calculate(input);
}

describe('근로관계·임금 계산의 판례별 비교', () => {
  it('강사의 두 계약이 완전히 단절된 경우와 730일 연속으로 인정된 경우를 비교한다', () => {
    expect(run('2004다29736', 120_000)).toEqual([0, 7_200_000]);
  });
  it('통지 이후 23일분의 임금 공백을 계산한다', () => {
    expect(run('2015두41401', 23)).toEqual([0, 2_760_000]);
  });
  it('환급금 이중 산입은 휴업수당을 하루 7천 원씩 부풀린다', () => {
    expect(run('2012다12870', 10)).toEqual([980_000, 1_050_000]);
  });
  it('최저임금에 못 미치는 부분만 남기고, 초과액을 음수로 표시하지 않는다', () => {
    expect(run('2016다2451', 1_600_000)).toEqual([51_200, 556_880]);
    expect(run('2016다2451', 1_800_000)).toEqual([0, 356_880]);
    expect(run('2016다2451', 2_156_880)).toEqual([0, 0]);
  });
  it('야간 대기의 기본급을 빼고 가산분만 비교한다', () => {
    expect(run('2016다243078', 12)).toEqual([72_000, 288_000]);
  });
  it('복귀 후 6개월간 직책수당이 빠질 때 누적 총액이 120만 원 달라진다', () => {
    expect(run('2017두76005', 6)).toEqual([19_200_000, 18_000_000]);
  });
  it('성과급을 반영한 재산정 후 20일분 휴업급여를 대조한다', () => {
    expect(run('2015두36157', 20)).toEqual([1_680_000, 1_820_000]);
  });
  it('요양으로 취업하지 못한 기간이 4일이면 첫날부터 4일분을 센다', () => {
    expect(run('2015두3867', 3)).toEqual([0, 0]);
    expect(run('2015두3867', 4)).toEqual([0, 420_000]);
  });
  it('정년까지 남은 45일을 넘은 기간만 임금상당액에서 빠진다', () => {
    expect(run('2019두52386', 45)).toEqual([4_950_000, 4_950_000]);
    expect(run('2019두52386', 46)).toEqual([4_950_000, 5_060_000]);
  });
  it('휴가계획서에만 남은 출장일을 실제 사용한 연차에서 제외한다', () => {
    expect(run('2019다279283', 3)).toEqual([0, 315_000]);
  });
  it('주 40시간 일정에서 하루 8시간 초과분의 가산액만 센다', () => {
    expect(run('2020도15393', 13_500)).toEqual([0, 54_000]);
  });
  it('유급 주휴시간을 4.8시간과 8시간으로 구분하고 원 미만은 마지막에 반올림한다', () => {
    expect(run('2022다291153', 12_000)).toEqual([57_600, 96_000]);
    expect(run('2022다291153', 12_001)).toEqual([57_605, 96_008]);
  });
  it('앞서 받은 28일분과 반환명령 대상인 한 회차를 구별한다', () => {
    expect(run('2018구합23680', 14)).toEqual([2_814_000, 938_000]);
  });
});
