export interface CapitalGainsInput {
  acquisitionPrice: number;
  transferPrice: number;
  expenses: number;
  acquisitionDate: string;
  transferDate: string;
  assetType: 'house' | 'land' | 'commercial' | 'stock';
  houseCount: '1' | '2' | '3+';
  exemptionConfirmed: boolean;
  residenceYears: number;
}

export const singleHomeExample: CapitalGainsInput = {
  acquisitionPrice: 980_000_000, transferPrice: 1_500_000_000, expenses: 20_000_000,
  acquisitionDate: '2021-06-30', transferDate: '2026-06-30',
  assetType: 'house', houseCount: '1', exemptionConfirmed: true, residenceYears: 3,
};

// 소득세법 제55조 제1항의 구간 하한, 한계세율, 하한까지의 세액.
const brackets = [
  [1_000_000_000, 45, 384_060_000],
  [500_000_000, 42, 174_060_000],
  [300_000_000, 40, 94_060_000],
  [150_000_000, 38, 37_060_000],
  [88_000_000, 35, 15_360_000],
  [50_000_000, 24, 6_240_000],
  [14_000_000, 15, 840_000],
  [0, 6, 0],
];

function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().startsWith(value);
}

export function calculateCapitalGains(input: CapitalGainsInput) {
  const { acquisitionPrice, transferPrice, expenses, acquisitionDate, transferDate, assetType, residenceYears } = input;
  const gain = transferPrice - acquisitionPrice - expenses;
  if (![acquisitionPrice, transferPrice, expenses, gain].every(Number.isSafeInteger)
    || acquisitionPrice <= 0 || transferPrice <= 0 || expenses < 0) {
    throw new RangeError('취득가액과 양도가액은 양수, 추가 필요경비는 0원 이상으로 원 단위까지 입력하세요.');
  }
  if (!validDate(acquisitionDate) || !validDate(transferDate) || transferDate <= acquisitionDate) {
    throw new RangeError('취득일과 그보다 늦은 양도일을 입력하세요.');
  }
  if (assetType === 'stock') return { gain };

  const holdingYears = Number(transferDate.slice(0, 4)) - Number(acquisitionDate.slice(0, 4))
    - (transferDate.slice(5) < acquisitionDate.slice(5) ? 1 : 0);
  const house = assetType === 'house';
  const exempt = house && input.houseCount === '1' && input.exemptionConfirmed;
  if (exempt && holdingYears < 2) {
    throw new RangeError('이 계산기는 2년 이상 보유한 주택의 일반 비과세만 지원합니다. 단기 보유 특례는 별도로 확인하세요.');
  }
  if (exempt && (!Number.isInteger(residenceYears) || residenceYears < 0 || residenceYears > holdingYears)) {
    throw new RangeError(`실거주 기간을 0년부터 보유 기간 ${holdingYears}년까지의 정수로 입력하세요.`);
  }

  const taxablePrice = exempt ? Math.max(0, transferPrice - 1_200_000_000) : transferPrice;
  const special = exempt && holdingYears >= 3 && residenceYears >= 2;
  const longTermRate = !taxablePrice || gain <= 0 || holdingYears < 3 ? 0
    : special ? (Math.min(10, holdingYears) + Math.min(10, residenceYears)) * 4
    : Math.min(15, holdingYears) * 2;

  // 시행령 제160조의 두 안분식은 각자 원 미만을 버린다. 큰 매매가를 곱할 때에도 정밀도를 유지한다.
  const numerator = BigInt(Math.max(0, gain)) * BigInt(taxablePrice);
  const taxableGain = Number(numerator / BigInt(transferPrice));
  const longTermDeduction = Number(numerator * BigInt(longTermRate) / (BigInt(transferPrice) * BigInt(100)));
  const income = taxableGain - longTermDeduction;
  const basicDeduction = Math.min(income, 2_500_000);
  const taxBase = income - basicDeduction;
  const [threshold, rate, priorTax] = brackets.find(([lower]) => taxBase > lower) ?? brackets[brackets.length - 1];
  const basicTax = priorTax + Number(BigInt(taxBase - threshold) * BigInt(rate) / BigInt(100));
  const shortRate = holdingYears < 1 ? (house ? 70 : 50) : holdingYears < 2 ? (house ? 60 : 40) : 0;
  const shortTax = Number(BigInt(taxBase) * BigInt(shortRate) / BigInt(100));
  const computedTax = Math.max(basicTax, shortTax);
  const localTax = Math.floor(computedTax / 10);

  return {
    gain, holdingYears, exempt, taxableGain, longTermRate, longTermDeduction, income,
    basicDeduction, taxBase, computedTax, localTax, totalTax: computedTax + localTax,
    taxRate: taxBase === 0 ? '과세표준 없음' : shortTax > basicTax ? `단기 보유 ${shortRate}%` : `기본세율 ${rate}% 구간`,
  };
}
