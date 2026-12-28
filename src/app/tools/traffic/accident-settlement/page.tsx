'use client';

import { ActionInsight } from '@/components/ui/ActionInsight';
import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import {
  calculateAccidentInsuranceLimit,
  calculateAccidentSettlementVerificationExample,
  getAccidentGradeLimit,
  type AccidentInsuranceLimitResult,
} from '@/lib/calc/accident-settlement';

const tool = TOOLS.find((item) => item.id === 'accident-settlement')!;
const category = CATEGORIES.find((item) => item.id === 'traffic')!;

function formatNumber(value: number): string {
  return value.toLocaleString('ko-KR');
}

function parseMoney(value: string): number {
  return parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
}

export default function AccidentSettlementPage() {
  const [documentedDamage, setDocumentedDamage] = useState('');
  const [injuryGrade, setInjuryGrade] = useState('');
  const [disabilityGrade, setDisabilityGrade] = useState('0');
  const [disabilityDamage, setDisabilityDamage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [result, setResult] = useState<AccidentInsuranceLimitResult | null>(null);
  const verification = calculateAccidentSettlementVerificationExample();
  const equalSplit = calculateAccidentInsuranceLimit({ ...verification.input, disabilityDamage: 100_000_000 });

  const injuryGradeOptions = Array.from({ length: 14 }, (_, index) => index + 1);
  const disabilityGradeOptions = Array.from({ length: 14 }, (_, index) => index + 1);

  const handleCalculate = () => {
    setError(null);
    setWarning(null);

    const damage = parseMoney(documentedDamage);
    const injury = Number(injuryGrade);
    const disability = Number(disabilityGrade);

    if (!documentedDamage.trim() || !Number.isSafeInteger(damage) || damage <= 0) {
      setError('확인된 인적 손해액을 입력해주세요.');
      setResult(null);
      return;
    }
    if (!Number.isInteger(injury) || injury < 1 || injury > 14) {
      setError('진단서에 적힌 상해급수를 선택해주세요.');
      setResult(null);
      return;
    }
    if (!Number.isInteger(disability) || disability < 0 || disability > 14) {
      setError('후유장애급수를 확인해주세요. 후유장애가 없으면 없음을 선택하세요.');
      setResult(null);
      return;
    }
    const disabilityPart = disability === 0 ? 0 : parseMoney(disabilityDamage);
    if (disability > 0 && (!disabilityDamage || !Number.isSafeInteger(disabilityPart) || disabilityPart > damage)) {
      setError('총손해액 중 후유장애 손해를 0원 이상, 총손해액 이하로 입력하세요.');
      setResult(null);
      return;
    }
    if (damage > 10_000_000_000) {
      setWarning('입력 손해액이 100억원을 초과합니다. 원본 자료와 입력값을 확인해주세요.');
    }

    setResult(calculateAccidentInsuranceLimit({
      documentedDamage: damage,
      disabilityDamage: disabilityPart,
      injuryGrade: injury,
      disabilityGrade: disability,
    }));
  };

  const handleMoneyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDocumentedDamage(event.target.value.replace(/[^0-9]/g, ''));
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      const sample = i === 0
        ? { documentedDamage: 1_000_000, injuryGrade: 14, disabilityGrade: 0, disabilityDamage: 0 }
        : verification.input;
      setDocumentedDamage(String(sample.documentedDamage));
      setInjuryGrade(String(sample.injuryGrade));
      setDisabilityGrade(String(sample.disabilityGrade));
      setDisabilityDamage(sample.disabilityGrade ? String(sample.disabilityDamage) : '');
      setResult(null);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResult(null); setWarning(null); setError(null); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-2">확인된 손해와 법정 한도 입력</h2>
        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          피해자 한 명의 부상 손해와 후유장애 손해를 더해 총액을 입력하세요. 후유장애급수를 선택하면 총액에서 후유장애가 차지하는 금액을 따로 입력할 수 있습니다.
          이 화면은 자동차손해배상 보장법 시행령 제3조의 대인배상Ⅰ 책임보험금 한도와 입력 손해액을 비교하며, 사건별 합의금을 예측하지 않습니다.
        </p>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2" htmlFor="accident-documented-damage">
            확인된 인적 손해 총액 (원) *
          </label>
          <input
            id="accident-documented-damage"
            type="text"
            inputMode="numeric"
            value={documentedDamage ? formatNumber(parseMoney(documentedDamage)) : ''}
            onChange={handleMoneyChange}
            placeholder="예: 5,000,000"
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-[#ef4444] focus:outline-none glassmorphism glass-panel"
          />
          <p className="text-xs text-gray-500 mt-1">
            영수증·소득자료 등으로 확인된 손해를 합산하세요. 치료일수만으로 위자료나 휴업손해를 자동 산정하지 않습니다.
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm text-slate-600 mb-2" htmlFor="accident-injury-grade">
            자동차손해배상 보장법 시행령상 상해급수 *
          </label>
          <select
            id="accident-injury-grade"
            value={injuryGrade}
            onChange={(event) => setInjuryGrade(event.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-[#ef4444] focus:outline-none glassmorphism glass-panel"
          >
            <option value="">진단서 기준 상해급수를 선택하세요</option>
            {injuryGradeOptions.map((grade) => (
              <option key={grade} value={grade}>
                {grade}급 · {formatNumber(getAccidentGradeLimit('injury', grade))}원
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-slate-600 mb-2" htmlFor="accident-disability-grade">
            후유장애급수
          </label>
          <select
            id="accident-disability-grade"
            value={disabilityGrade}
            onChange={(event) => {
              setDisabilityGrade(event.target.value);
              if (event.target.value === '0') setDisabilityDamage('');
            }}
            className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-[#ef4444] focus:outline-none glassmorphism glass-panel"
          >
            <option value="0">없음 · 0원</option>
            {disabilityGradeOptions.map((grade) => (
              <option key={grade} value={grade}>
                {grade}급 · {formatNumber(getAccidentGradeLimit('disability', grade))}원
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            치료 후 증상이 고정된 후유장애가 진단서 등으로 확인된 경우에만 선택하세요.
          </p>
        </div>

        {disabilityGrade !== '0' && (
          <div className="mb-5">
            <label htmlFor="accident-disability-damage" className="mb-2 block text-sm text-slate-600">
              총액에 포함된 후유장애 손해 (원) *
            </label>
            <input
              id="accident-disability-damage"
              type="text"
              inputMode="numeric"
              value={disabilityDamage ? formatNumber(parseMoney(disabilityDamage)) : ''}
              onChange={(event) => setDisabilityDamage(event.target.value.replace(/[^0-9]/g, ''))}
              placeholder="총액 중 후유장애에 해당하는 금액"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-900"
            />
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              총액에서 이 금액을 뺀 나머지를 부상 손해로 봅니다. 아직 받을 수술이라도 부상을 직접 치료하기 위한 비용이라면 부상 항목에 넣으세요.
            </p>
          </div>
        )}

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

        <button
          data-calculate
          type="button"
          onClick={handleCalculate}
          className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: category.color }}
        >
          책임보험금 한도 계산하기
        </button>
      </div>

      {result !== null && (
        <section className="premium-card p-6" aria-live="polite">
          <h2 className="text-lg font-semibold text-slate-900 mb-2">계산 결과 · 한도 비교</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            부상 손해와 후유장애 손해에 각각 한도를 적용해 더했습니다. 한 항목에 남은 한도로 다른 항목의 초과분을 보충할 수 없습니다.
          </p>

          <div className="space-y-3 mb-4">
            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-600">입력한 인적 손해액</span>
              <span className="text-slate-900">{formatNumber(result.documentedDamage)}원</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-600">상해 {result.injuryGrade}급 책임보험금 한도</span>
              <span className="text-slate-900">{formatNumber(result.injuryLimit)}원</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-sm text-slate-600">
                후유장애 {result.disabilityGrade === 0 ? '없음' : `${result.disabilityGrade}급`} 책임보험금 한도
              </span>
              <span className="text-slate-900">{formatNumber(result.disabilityLimit)}원</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-3">
              <span className="text-sm text-slate-600">두 한도의 합계 · 이론상 상한</span>
              <span className="text-slate-900 font-semibold">{formatNumber(result.totalLimit)}원</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <p className="mb-1 text-sm text-slate-600">
              부상 손해 {formatNumber(result.injuryDamage)}원 중 {formatNumber(result.injuryAmount)}원 반영
            </p>
            {result.disabilityGrade > 0 && (
              <p className="mb-1 text-sm text-slate-600">
                후유장애 손해 {formatNumber(result.disabilityDamage)}원 중 {formatNumber(result.disabilityAmount)}원 반영
              </p>
            )}
            <p className="mt-4 mb-1 text-sm text-slate-600">항목별 한도 내 참고액 합계</p>
            <p className="text-3xl font-bold" style={{ color: category.color }}>
              {formatNumber(result.payableWithinLiabilityLimit)}원
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-600 mb-1">각 항목의 한도를 초과한 손해 합계</p>
            <p className="text-xl font-semibold text-slate-900">{formatNumber(result.excessDamage)}원</p>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-600 mb-2">계산식</p>
            <p className="text-sm text-slate-700">
              부상 손해와 별표 1 한도 중 작은 금액에 후유장애 손해와 별표 2 한도 중 작은 금액을 더합니다.
              부상 손해가 자동차보험진료수가기준에 따른 진료비보다 적을 때 적용되는 시행령 제3조 제1항 제2호 단서는 별도 확인해야 합니다.
            </p>
            <p className="text-xs text-gray-500 mt-3">
              시행령 제3조 제1항 제2호·제3호는 부상·후유장애의 책임보험금을 각 별표 한도와 실제 손해액의 관계로 정하고, 제2항 제2호는 부상 후 후유장애가 생긴 경우 두 금액을 합산하도록 합니다. 대인배상Ⅱ, 대물배상,
              자기신체사고, 형사합의, 과실비율 및 보험사의 실제 지급 판단은 포함하지 않습니다.
            </p>
          </div>
        </section>
      )}

      <section className="premium-card p-6 mt-4">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">총액이 2억 원이어도 결과가 다른 이유</h2>
        <p className="mb-2 text-sm leading-relaxed text-slate-700">
          상해와 후유장애가 각각 1급이면 두 한도는 3,000만 원과 1억 5,000만 원입니다.
          부상 손해가 4,000만 원이고 후유장애 손해가 1억 6,000만 원이면 두 한도에 모두 도달해 합계 {formatNumber(verification.result.payableWithinLiabilityLimit)}원입니다.
          부상과 후유장애 손해가 1억 원씩이면 부상 3,000만 원과 후유장애 1억 원만 반영해 {formatNumber(equalSplit.payableWithinLiabilityLimit)}원입니다.
        </p>
        <a className="text-sm text-teal-800 underline" href="https://www.law.go.kr/LSW/precInfoP.do?precSeq=223807">
          부상과 후유장애 구분에 관한 대법원 2020다230857 판결
        </a>
      </section>
      <section className="premium-card p-6 mt-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">입력 전 확인할 자료와 제외 범위</h2>
        <ul className="space-y-3 text-sm text-slate-600">
          <li>손해액은 진료비·영수증·소득자료 등으로 실제 발생과 금액을 확인한 인적 손해만 합산하고, 같은 비용을 여러 번 넣지 마세요.</li>
          <li>상해급수는 사고 경위로 추측하지 말고 진단서와 별표 1의 상해 내용을 대조해 입력하세요.</li>
          <li>후유장애는 치료 후 증상이 고정되고 의료자료로 확인된 경우에만 별표 2의 급수를 입력하세요. 아직 확인되지 않았다면 부상 손해만 입력해 부상 한도만 비교하세요.</li>
          <li>입원·통원 일수만으로 위자료를 정액 산정하거나 일실수입·휴업손해·향후치료비를 자동 추정하지 않습니다.</li>
          <li>과실비율, 대인배상Ⅱ·대물배상, 형사합의 및 보험사의 실제 지급 판단은 사고자료·약관·별도 절차를 확인해야 합니다.</li>
        </ul>
        <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-gray-500 space-y-2">
          <p>
            공식 원문:{' '}
            <a href="https://www.law.go.kr/LSW/lsInfoP.do?lsId=004594&ancYnChk=0" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">
              자동차손해배상 보장법 시행령(현행 본문·부칙)
            </a>
          </p>
          <p>
            <a href="https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169111681&bylClsCd=110201" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">
              시행령 별표 1 상해 한도 PDF
            </a>{' '}
            ·{' '}
            <a href="https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169111793&bylClsCd=110201" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">
              시행령 별표 2 후유장애 한도 PDF
            </a>
          </p>
          <p>
            과실비율 참고:{' '}
            <a href="https://accident.knia.or.kr/fault-ratio" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:underline">
              손해보험협회 자동차사고 과실비율 인정기준
            </a>
          </p>
        </div>
      </section>
      {result && <ActionInsight calculatorId="accident-settlement" />}
    </CalculatorLayout>
  );
}
