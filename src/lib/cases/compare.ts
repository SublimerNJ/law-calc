import { civilCost } from '../calc/court-cost';
import { calculateAcquisitionTax } from '../calc/acquisition-tax';
import { getSaleRate } from '../calc/brokerage-fee';
import { calculateOvertimePay } from '../calc/overtime-pay';
import { compareLostIncome, injuryExample } from '../calc/lost-income';

export function readAmount(raw: string, min: number, max: number) {
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw.trim())) return null;
  const value = Number(raw.replaceAll(',', ''));
  return Number.isSafeInteger(value) && value >= min && value <= max ? value : null;
}

type Scenario = {
  label: string;
  title: string;
  input: string;
  initial: number;
  min: number;
  max: number;
  setup: string;
  note: string;
  tools: string[];
  source: [string, string];
  calculate: (amount: number) => { label: string; amount: number; detail: string }[];
};

const won = (v: number) => v.toLocaleString('ko-KR') + '원';

export const scenarios = {
  court: {
    label: '소송비용',
    title: '같은 돈을 청구해도 접수 비용이 다릅니다',
    input: '청구 금액',
    initial: 20_000_000,
    min: 1,
    max: 10_000_000_000,
    setup:
      '돈을 빌려준 한 사람이 상대방 한 명에게 청구하는 경우입니다. 서면 접수 시 인지액과 송달료 예납액을 더했습니다.',
    note: '지급명령에 이의가 제기되거나 조정이 성립하지 않아 소송으로 이어지면 추가 납부액이 생길 수 있습니다. 변호사 비용과 집행 비용은 제외했습니다.',
    tools: ['lawsuit-cost', 'payment-order', 'civil-mediation'],
    source: [
      '법원 송달료 예납기준 별표 1 (HWP)',
      'https://www.law.go.kr/LSW/flDownload.do?flSeq=162015281&bylClsCd=200201',
    ],
    calculate(value: number) {
      return ([1, 'payment-order', 'civil-mediation'] as const).map((kind, index) => {
        const cost = civilCost(value, 2, kind);
        return {
          label: ['민사소송 1심', '지급명령', '민사조정'][index],
          amount: cost.total,
          detail: '인지 ' + won(cost.stamp) + ' + 송달료 ' + won(cost.service),
        };
      });
    },
  },
  home: {
    label: '주택 매수',
    title: '매매가 외에 더 드는 돈은 얼마일까요?',
    input: '서울 주택 매매가',
    initial: 500_000_000,
    min: 1_000_000,
    max: 10_000_000_000,
    setup:
      '개인이 주택 한 채를 매수한 뒤 1주택자가 되는 경우입니다. 취득세와 부가세목에 서울 주택 매매 중개보수 상한을 더했습니다.',
    note: '국민주택규모를 초과하면 농어촌특별세가 더해집니다. 감면, 중개보수에 대한 부가가치세, 등기 비용과 채권 매입 부담은 제외했습니다. 중개보수는 상한 안에서 협의합니다.',
    tools: ['acquisition-tax', 'brokerage-fee'],
    source: ['서울 부동산정보광장 중개보수표', 'https://land.seoul.go.kr/land/broker/brokerageCommission.do'],
    calculate(value: number) {
      const { rate, cap } = getSaleRate(value);
      const fee = Math.min(Math.floor(value * rate), cap ?? Infinity);
      return [false, true].map((over) => {
        const tax = calculateAcquisitionTax(value, 'house', '1', over, false);
        return {
          label: over ? '전용 85㎡ 초과' : '전용 85㎡ 이하',
          amount: tax.total + fee,
          detail: '세금 ' + won(tax.total) + ' + 중개보수 상한 ' + won(fee),
        };
      });
    },
  },
  labor: {
    label: '근로수당',
    title: '같은 10시간, 언제 일했는지가 중요합니다',
    input: '월 통상임금',
    initial: 2_508_000,
    min: 10_000,
    max: 500_000_000,
    setup:
      '근로기준법 제56조가 적용되는 사업장, 월 기준시간 209시간을 가정합니다. 평일은 여러 날의 연장을 합쳐 10시간, 휴일은 하루에 10시간 근무한 경우입니다.',
    note: '휴일근로는 8시간을 넘는 부분부터 가산율이 달라집니다. 세 번째 경우에는 10시간 중 두 시간이 밤 10시부터 다음 날 오전 6시 사이에 겹칩니다. 유급휴일 자체의 임금은 제외했습니다.',
    tools: ['overtime-pay', 'weekly-holiday-pay'],
    source: [
      '근로기준법 제56조',
      'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032123593',
    ],
    calculate(value: number) {
      return ['평일 연장', '하루 휴일근로', '휴일 중 야간 2시간 포함'].map((label, i) => {
        const result = calculateOvertimePay({
          monthlyWage: value,
          baseHours: 209,
          overtime: i === 0 ? 10 : 0,
          night: i === 2 ? 2 : 0,
          holidays: i === 0 ? [] : [10],
        });
        if (result.total === undefined) throw new RangeError(result.error);
        return {
          label,
          amount: result.total,
          detail: ['10시간 × 1.5배', '8시간 × 1.5배 + 2시간 × 2배', '휴일근로 금액 + 2시간 × 시급의 50%'][i],
        };
      });
    },
  },
  injury: {
    label: '일실수입',
    title: '미래의 소득을 지금 받는다면 얼마나 달라질까요?',
    input: '사고 전 월소득',
    initial: injuryExample.monthlyIncome,
    min: 1,
    max: 500_000_000,
    setup:
      '40세부터 65세까지 일한다고 가정합니다. 사고 직후 6개월은 일을 쉬고 이후 노동능력상실률은 20%, 피해자 과실은 10%인 부상 사례입니다.',
    note: '앞으로 매월 받을 돈을 한꺼번에 받으면 이자를 미리 뺍니다. 연 5%를 월 단위로 반영할 때 복리 방식은 이자에 붙는 이자까지 계산합니다. 실제 적용 방식과 기간은 사건마다 다릅니다.',
    tools: ['lost-income', 'damages-general'],
    source: ['대법원 83다191 · 두 현가 방식의 선택', 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=206966'],
    calculate(value: number) {
      const { hoffman, leibniz } = compareLostIncome({ ...injuryExample, monthlyIncome: value });
      return [hoffman, leibniz].map((result, i) => ({
        label: i ? '라이프니츠식' : '호프만식',
        amount: result.lostIncomeAfterFault,
        detail:
          (i ? '월 복리' : '월 단리') + ' · 현가계수 ' + result.totalCoefficient.toFixed(4) + ' · 과실 반영 후',
      }));
    },
  },
} satisfies Record<string, Scenario>;

export type ScenarioId = keyof typeof scenarios;
export const scenarioIds = Object.keys(scenarios) as ScenarioId[];
