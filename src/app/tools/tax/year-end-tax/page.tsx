'use client';

import { ActionInsight } from '@/components/ui/ActionInsight';
import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { earnedIncomeDeduction, earnedIncomeTaxCredit, ordinaryCardDeduction, ordinaryMedicalCredit } from '@/lib/calc/year-end-tax';

const tool = TOOLS.find(t => t.id === 'year-end-tax')!;
const category = CATEGORIES.find(c => c.id === 'tax')!;

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

function parseAmount(s: string): number {
  return /^\d*$/.test(s) ? Number(s) : NaN;
}

/** 소득세 산출세액 (2026 누진세율) */
function incomeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0;
  const brackets: [number, number][] = [
    [14_000_000, 0.06],
    [50_000_000, 0.15],
    [88_000_000, 0.24],
    [150_000_000, 0.35],
    [300_000_000, 0.38],
    [500_000_000, 0.40],
    [1_000_000_000, 0.42],
    [Infinity, 0.45],
  ];
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    const chunk = Math.min(taxableIncome, limit) - prev;
    if (chunk <= 0) break;
    tax += chunk * rate;
    prev = limit;
  }
  return Math.floor(tax);
}

export default function YearEndTaxPage() {
  // 소득
  const [grossPay, setGrossPay] = useState('');
  const [withheldTax, setWithheldTax] = useState('');

  // 소득공제
  const [dependents, setDependents] = useState('1');
  const [cardChildren, setCardChildren] = useState('0');
  const [creditCardUsage, setCreditCardUsage] = useState('');
  const [debitCardUsage, setDebitCardUsage] = useState('');
  const [pensionPaid, setPensionPaid] = useState('');
  const [healthInsurance, setHealthInsurance] = useState('');

  // 세액공제
  const [medicalExpense, setMedicalExpense] = useState('');
  const [educationExpense, setEducationExpense] = useState('');
  const [donation, setDonation] = useState('');
  const [rentPaid, setRentPaid] = useState('');
  const [creditChildren, setCreditChildren] = useState('0');

  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const [result, setResult] = useState<{
    grossPay: number;
    earnedDeduction: number;
    earnedIncome: number;
    basicDeduction: number;
    cardDeduction: number;
    pension: number;
    health: number;
    taxableIncome: number;
    computedTax: number;
    earnedCredit: number;
    childCredit: number;
    medicalCredit: number;
    educationCredit: number;
    donationCredit: number;
    rentCredit: number;
    standardCredit: number;
    totalCredit: number;
    finalTax: number;
    withheld: number;
    refund: number;
  } | null>(null);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const gross = parseAmount(grossPay);
    const withheld = parseAmount(withheldTax);

    if (gross <= 0) {
      setError('총급여액을 입력해주세요.');
      setResult(null);
      return;
    }

    if (gross > 500_000_000) {
      setWarning('총급여액이 5억원을 초과합니다. 입력값을 확인해주세요.');
    }

    const deps = parseAmount(dependents);
    const creditCard = parseAmount(creditCardUsage);
    const debitCard = parseAmount(debitCardUsage);
    const pension = parseAmount(pensionPaid);
    const health = parseAmount(healthInsurance);
    const medical = parseAmount(medicalExpense);
    const education = parseAmount(educationExpense);
    const don = parseAmount(donation);
    const rent = parseAmount(rentPaid);
    const children = parseAmount(creditChildren);
    const cardChildCount = parseAmount(cardChildren);
    if (![gross, withheld, deps, creditCard, debitCard, pension, health, medical, education, don, rent, children, cardChildCount]
      .every(value => Number.isSafeInteger(value) && value >= 0)) {
      setError('금액과 인원은 0 이상의 정수로 입력해 주세요.');
      setResult(null);
      return;
    }
    if (deps < 1 || Math.max(cardChildCount, children) >= deps) {
      setError('기본공제 인원에 본인과 공제 대상 자녀를 모두 포함해 주세요.');
      setResult(null);
      return;
    }

    // 근로소득공제
    const earnedDeduction = earnedIncomeDeduction(gross);
    const earnedIncome = gross - earnedDeduction;

    // 기본공제
    const basicDeduction = deps * 1_500_000;

    const cardDeduction = ordinaryCardDeduction(gross, creditCard, debitCard, cardChildCount);

    // 과세표준
    const taxableIncome = Math.max(0, earnedIncome - basicDeduction - cardDeduction - pension - health);

    // 산출세액
    const computedTax = incomeTax(taxableIncome);

    // 세액공제들
    const earnedCredit = earnedIncomeTaxCredit(computedTax, gross);

    let childCredit = 0;
    if (children === 1) childCredit = 250_000;
    else if (children === 2) childCredit = 550_000;
    else if (children >= 3) childCredit = 550_000 + (children - 2) * 400_000;

    const medicalCredit = ordinaryMedicalCredit(gross, medical);
    const educationCredit = Math.floor(education * 0.15);

    let donationCredit = 0;
    if (don <= 10_000_000) {
      donationCredit = Math.floor(don * 0.15);
    } else {
      donationCredit = Math.floor(10_000_000 * 0.15 + (don - 10_000_000) * 0.3);
    }

    let rentCredit = 0;
    if (gross <= 80_000_000 && rent > 0) {
      const annualRent = rent * 12;
      const cappedRent = Math.min(annualRent, 10_000_000);
      const rate = gross <= 55_000_000 ? 0.17 : 0.15;
      rentCredit = Math.floor(cappedRent * rate);
    }

    const specialCredits = medicalCredit + educationCredit + donationCredit + rentCredit;
    const standardCredit = health === 0 && specialCredits === 0 ? 130_000 : 0;
    const totalCredit = earnedCredit + childCredit + specialCredits + standardCredit;
    const finalTax = Math.max(0, computedTax - totalCredit);
    const refund = withheld - finalTax;

    setResult({
      grossPay: gross,
      earnedDeduction,
      earnedIncome,
      basicDeduction,
      cardDeduction,
      pension,
      health,
      taxableIncome,
      computedTax,
      earnedCredit,
      childCredit,
      medicalCredit,
      educationCredit,
      donationCredit,
      rentCredit,
      standardCredit,
      totalCredit,
      finalTax,
      withheld,
      refund,
    });
  };

  const inputClass = 'w-full px-3 py-2.5 bg-surface-50 border border-border-default rounded-lg text-slate-900 placeholder-gray-600 focus:outline-none focus:border-brand-primary text-sm';
  const labelClass = 'block text-sm text-slate-600 mb-1';

  return (
    <CalculatorLayout
      tool={tool}
      category={category}
      onExample={(i) => {
        setGrossPay('40000000');
        setWithheldTax('0');
        setDependents('1');
        setCardChildren('0');
        setCreditCardUsage('10000000');
        setDebitCardUsage(i === 0 ? '0' : '1000000');
        setPensionPaid('0');
        setHealthInsurance('0');
        setMedicalExpense('0');
        setEducationExpense('0');
        setDonation('0');
        setRentPaid('0');
        setCreditChildren('0');
        setResult(null);
        setError(null);
        setWarning(null);
      }}
    >
      <div className="space-y-4" onChange={() => { setResult(null); setError(null); setWarning(null); }}>
        {/* 소득 */}
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">1. 2026년 귀속 소득 정보</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="year-grossPay" className={labelClass}>총급여액 (원) *</label>
              <input id="year-grossPay" type="text" inputMode="numeric" className={inputClass} placeholder="예: 50,000,000" value={grossPay} onChange={e => setGrossPay(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-withheldTax" className={labelClass}>미리 낸 소득세 (지방소득세 제외, 원)</label>
              <input id="year-withheldTax" type="text" inputMode="numeric" className={inputClass} placeholder="예: 2,000,000" value={withheldTax} onChange={e => setWithheldTax(e.target.value.replaceAll(',', ''))} />
            </div>
          </div>
        </div>

        {/* 소득공제 */}
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">2. 소득공제 항목</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="year-dependents" className={labelClass}>기본공제 인원 (본인 포함)</label>
              <input id="year-dependents" type="text" inputMode="numeric" className={inputClass} value={dependents} onChange={e => setDependents(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-cardChildren" className={labelClass}>카드 공제 한도용 자녀 등 인원</label>
              <input id="year-cardChildren" type="text" inputMode="numeric" className={inputClass} value={cardChildren} onChange={e => setCardChildren(e.target.value.replaceAll(',', ''))} />
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">본인의 기본공제 대상 직계비속 등입니다. 자녀세액공제보다 범위가 넓어 어린 자녀도 포함될 수 있습니다.</p>
            </div>
            <div>
              <label htmlFor="year-creditCardUsage" className={labelClass}>일반 신용카드 사용액 (원)</label>
              <input id="year-creditCardUsage" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={creditCardUsage} onChange={e => setCreditCardUsage(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-debitCardUsage" className={labelClass}>체크카드/현금영수증 사용액 (원)</label>
              <input id="year-debitCardUsage" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={debitCardUsage} onChange={e => setDebitCardUsage(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-pensionPaid" className={labelClass}>국민연금 납입액 (원)</label>
              <input id="year-pensionPaid" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={pensionPaid} onChange={e => setPensionPaid(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-healthInsurance" className={labelClass}>건강보험료 (원)</label>
              <input id="year-healthInsurance" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={healthInsurance} onChange={e => setHealthInsurance(e.target.value.replaceAll(',', ''))} />
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-600">전통시장·대중교통 등 특별 사용분은 제외하세요. 총급여의 25%를 신용카드부터 차감한 뒤 남은 신용카드에 15%, 체크카드와 현금영수증에 30%를 적용합니다.</p>
        </div>

        {/* 세액공제 */}
        <div className="premium-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">3. 세액공제 항목</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="year-medicalExpense" className={labelClass}>일반 의료비 (실손 보전액 제외, 원)</label>
              <input id="year-medicalExpense" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={medicalExpense} onChange={e => setMedicalExpense(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-educationExpense" className={labelClass}>공제 대상 교육비 (한도 반영 후, 원)</label>
              <input id="year-educationExpense" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={educationExpense} onChange={e => setEducationExpense(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-donation" className={labelClass}>공제 대상 일반 기부금 (한도 반영 후, 원)</label>
              <input id="year-donation" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={donation} onChange={e => setDonation(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-rentPaid" className={labelClass}>공제 대상 월세 (12개월 납부 가정, 월액)</label>
              <p className="mb-1 text-xs leading-relaxed text-zinc-600">근로소득만 있고 주택 등 공제 요건을 갖춘 경우를 가정합니다. 다른 소득이나 월세 변동이 있다면 월세 세액공제 계산기에서 확인하세요.</p>
              <input id="year-rentPaid" type="text" inputMode="numeric" className={inputClass} placeholder="0" value={rentPaid} onChange={e => setRentPaid(e.target.value.replaceAll(',', ''))} />
            </div>
            <div>
              <label htmlFor="year-creditChildren" className={labelClass}>자녀세액공제 대상 자녀·손자녀 수</label>
              <input id="year-creditChildren" type="text" inputMode="numeric" className={inputClass} value={creditChildren} onChange={e => setCreditChildren(e.target.value.replaceAll(',', ''))} />
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">2026년에는 기본공제 대상 자녀·손자녀 중 2016년생과 그 이전 출생자만 셉니다. 2017년생은 경과규정에서 제외됩니다.</p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-zinc-600">의료비는 연 700만 원 한도가 있는 일반 의료비만 입력하세요. 본인·65세 이상 등 한도 예외와 난임 시술비는 반영하지 않습니다.</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-600">건강보험료 공제와 의료비·교육비·기부금·월세 세액공제액이 모두 0원이면 표준세액공제 13만 원을 적용합니다. 두 방식 중 더 유리한 쪽은 자동 선택하지 않습니다.</p>
        </div>

        {error && <p role="alert" className="text-red-700 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

        <button
          data-calculate
          onClick={handleCalculate}
          className="w-full py-3 rounded-xl font-semibold text-slate-900 transition-all"
          style={{ backgroundColor: category.color }}
        >
          연말정산 계산하기
        </button>

        {result && (
          <div className="premium-card p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900">계산 결과</h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>총급여액</span>
                <span className="text-slate-900">{formatNumber(result.grossPay)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 근로소득공제</span>
                <span className="text-slate-900">{formatNumber(result.earnedDeduction)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>근로소득금액</span>
                <span className="text-slate-900">{formatNumber(result.earnedIncome)}원</span>
              </div>
              <hr className="border-white/10" />
              <div className="flex justify-between text-slate-600">
                <span>(-) 기본공제</span>
                <span className="text-slate-900">{formatNumber(result.basicDeduction)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 신용카드 소득공제</span>
                <span className="text-slate-900">{formatNumber(result.cardDeduction)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 국민연금·건강보험료</span>
                <span className="text-slate-900">{formatNumber(result.pension + result.health)}원</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-600">
                <span>과세표준</span>
                <span className="text-slate-900">{formatNumber(result.taxableIncome)}원</span>
              </div>
              <hr className="border-white/10" />
              <div className="flex justify-between font-semibold text-slate-600">
                <span>산출세액</span>
                <span className="text-slate-900">{formatNumber(result.computedTax)}원</span>
              </div>
              <hr className="border-white/10" />
              <div className="flex justify-between text-slate-600">
                <span>(-) 근로소득세액공제</span>
                <span className="text-slate-900">{formatNumber(result.earnedCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 자녀세액공제</span>
                <span className="text-slate-900">{formatNumber(result.childCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 의료비세액공제</span>
                <span className="text-slate-900">{formatNumber(result.medicalCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 교육비세액공제</span>
                <span className="text-slate-900">{formatNumber(result.educationCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 기부금세액공제</span>
                <span className="text-slate-900">{formatNumber(result.donationCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 월세세액공제</span>
                <span className="text-slate-900">{formatNumber(result.rentCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>(-) 표준세액공제</span>
                <span className="text-slate-900">{formatNumber(result.standardCredit)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>세액공제 합계</span>
                <span className="text-slate-900">{formatNumber(result.totalCredit)}원</span>
              </div>
              <hr className="border-white/10" />
              <div className="flex justify-between font-semibold text-slate-600">
                <span>결정세액</span>
                <span className="text-slate-900">{formatNumber(result.finalTax)}원</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>기납부세액 (원천징수)</span>
                <span className="text-slate-900">{formatNumber(result.withheld)}원</span>
              </div>
            </div>

            <div className={`p-4 rounded-xl text-center ${result.refund >= 0 ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
              <p className="text-sm text-slate-600 mb-1">
                {result.refund >= 0 ? '예상 환급액' : '추가 납부액'}
              </p>
              <p className={`text-3xl font-bold ${result.refund >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatNumber(Math.abs(result.refund))}원
              </p>
            </div>

            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-2">계산식</p>
              <pre className="text-xs text-slate-600 bg-white p-3 rounded-lg whitespace-pre-wrap font-mono glassmorphism glass-panel">
                {`총급여액            ${formatNumber(result.grossPay)}원
(-) 근로소득공제    ${formatNumber(result.earnedDeduction)}원
= 근로소득금액      ${formatNumber(result.earnedIncome)}원
(-) 기본공제        ${formatNumber(result.basicDeduction)}원
(-) 카드소득공제    ${formatNumber(result.cardDeduction)}원
(-) 연금·건강보험료 ${formatNumber(result.pension + result.health)}원
────────────────────────────────
과세표준            ${formatNumber(result.taxableIncome)}원
= 산출세액          ${formatNumber(result.computedTax)}원
(-) 세액공제 합계   ${formatNumber(result.totalCredit)}원
    근로소득세액공제 ${formatNumber(result.earnedCredit)}원
    자녀세액공제    ${formatNumber(result.childCredit)}원
    의료비세액공제  ${formatNumber(result.medicalCredit)}원
    교육비세액공제  ${formatNumber(result.educationCredit)}원
    기부금세액공제  ${formatNumber(result.donationCredit)}원
    월세세액공제    ${formatNumber(result.rentCredit)}원
    표준세액공제    ${formatNumber(result.standardCredit)}원
────────────────────────────────
결정세액            ${formatNumber(result.finalTax)}원
(-) 기납부세액      ${formatNumber(result.withheld)}원
= 차감징수세액     ${formatNumber(result.finalTax - result.withheld)}원 (음수는 환급)`}
              </pre>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-surface-50 text-xs text-gray-500 glassmorphism glass-panel">
              <p className="font-semibold text-slate-600 mb-1">법적 근거</p>
              <p>소득세법 제47조(근로소득공제), 제50조(기본공제), 제55조(세율), 제59조(근로소득세액공제), 제59조의2(자녀세액공제), 제59조의4(특별세액공제), 조세특례제한법 제95조의2(월세액), 제126조의2(카드 사용액). 2026년 귀속 근로소득세 참고액입니다.</p>
            </div>
          </div>
        )}
      </div>
      {result && <ActionInsight calculatorId="year-end-tax" />}
    </CalculatorLayout>
  );
}
