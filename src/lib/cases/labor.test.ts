import { describe, expect, it } from 'vitest';
import { laborCases } from './labor';

function labFor(toolId: string) {
  const note = laborCases.find((note) => note.toolId === toolId);
  if (!note) throw new Error(toolId);
  return note.lab;
}

describe('노동 판례의 가상 사례', () => {
  it('4일을 사용했다면 계약 종료 시점에 따라 7일 또는 22일을 정산한다', () => {
    const { calculate } = labFor('annual-leave-pay');
    expect(calculate(96_000)).toEqual([672_000, 2_112_000]);
    expect(calculate(120_000)).toEqual([840_000, 2_640_000]);
  });

  it('월 243시간으로 환산한 두 시급에 평일 연장근로의 기본분과 가산분을 반영한다', () => {
    const { calculate } = labFor('overtime-pay');
    expect(calculate(10)).toEqual([180_000, 210_000]);
    expect(calculate(6)).toEqual([108_000, 126_000]);
  });

  it('29일 전 예고는 30일분 전액, 30일 전 예고는 0원이다', () => {
    const { calculate } = labFor('dismissal-notice');
    expect(calculate(13_000)).toEqual([3_120_000, 0]);
    expect(calculate(15_000)).toEqual([3_600_000, 0]);
  });

  it('퇴직금 600만 원 중 절반은 상계할 수 없다', () => {
    const { calculate } = labFor('severance-pay');
    expect(calculate(2_000_000)).toEqual([6_000_000, 4_000_000]);
    expect(calculate(3_000_000)).toEqual([6_000_000, 3_000_000]);
    expect(calculate(4_000_000)).toEqual([6_000_000, 3_000_000]);
  });
});
