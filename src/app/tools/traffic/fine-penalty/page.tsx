'use client';

import { useState } from 'react';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { fineSurcharge } from '@/lib/calc/traffic';

const tool = TOOLS.find(t => t.id === 'fine-penalty')!;
const category = CATEGORIES.find(c => c.id === 'traffic')!;
const field = 'block w-full mt-2 p-3 rounded-lg bg-white border border-slate-300 text-base';
const violations = [
  { name: '속도 초과 20km/h 이하', fine: 30000, penalty: 40000 },
  { name: '속도 초과 20km/h 초과 40km/h 이하', fine: 60000, penalty: 70000 },
  { name: '속도 초과 40km/h 초과 60km/h 이하', fine: 90000, penalty: 100000 },
  { name: '속도 초과 60km/h 초과 80km/h 이하', fine: 120000, penalty: 130000 },
  { name: '신호위반', fine: 60000, penalty: 70000 },
  { name: '중앙선 침범', fine: 60000, penalty: 90000 },
  { name: '일반 구역 주정차 위반 (2시간 미만)', fine: 40000, penalty: 40000 },
];
const won = (n: number) => n.toLocaleString('ko-KR') + '원';

export default function FinePenaltyPage() {
  const [index, setIndex] = useState(0);
  const [amount, setAmount] = useState('');
  const [stage, setStage] = useState('regular');
  const [months, setMonths] = useState('0');
  const [show, setShow] = useState(false);
  const preset = violations[index];
  const base = preset ? preset.penalty : Number(amount);
  const discount = stage === 'early' ? Math.floor(base * 0.2) : 0;
  const surcharge = stage === 'late' ? fineSurcharge(base, Number(months)) : 0;

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setIndex(i === 0 ? 0 : 1);
      setAmount('');
      setStage('late');
      setMonths(i === 0 ? '0' : '2');
      setShow(false);
    }}>
      <form className="space-y-5 text-sm text-slate-800" onChange={() => setShow(false)}
        onSubmit={e => { e.preventDefault(); setShow(true); }}>
        <label className="block">
          일반구역 승용차 위반 유형
          <select className={field} value={index} onChange={e => setIndex(Number(e.target.value))}>
            {violations.map((v, i) => <option key={v.name} value={i}>{v.name}</option>)}
            <option value={-1}>다른 과태료 · 원금 직접 입력</option>
          </select>
        </label>
        {preset ? (
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-4">
            <p>운전자 범칙금<strong className="block text-lg">{won(preset.fine)}</strong></p>
            <p>과태료 원금<strong className="block text-lg">{won(preset.penalty)}</strong></p>
          </div>
        ) : (
          <label className="block">고지서상 과태료 원금 (원)
            <input className={field} required type="number" min="1" step="1" max="1000000000000" inputMode="numeric" value={amount} onChange={e => setAmount(e.target.value)} />
          </label>
        )}
        <label className="block">과태료 납부 단계
          <select className={field} value={stage} onChange={e => setStage(e.target.value)}>
            <option value="regular">정상 부과 · 기한 내</option>
            <option value="early">사전통지서에 자진납부 20% 감경이 명시된 경우</option>
            <option value="late">납부기한 경과</option>
          </select>
        </label>
        {stage === 'late' && (
          <label className="block">기한 경과 후 꽉 찬 개월 수 (1개월 미만은 0)
            <input className={field} type="number" min="0" step="1" required inputMode="numeric" value={months} onChange={e => setMonths(e.target.value)} />
          </label>
        )}
        <button data-calculate type="submit" className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white">과태료 계산하기</button>
      </form>
      {show && (
        <section aria-live="polite" className="mt-5 space-y-2 rounded-xl bg-teal-50 p-4 text-sm text-teal-900">
          <h2>과태료 납부 참고액</h2>
          <p className="text-xl font-bold">{won(base - discount + surcharge)}</p>
          <p>원금 {won(base)} − 감경 {won(discount)} + 가산금 합계 {won(surcharge)}</p>
          {stage === 'late' && <p>최초 3%에 매월 1.2%씩 {Math.min(60, Number(months))}개월을 더했습니다.</p>}
          <p>범칙금은 합산하지 않습니다. 원 미만을 버린 계산값으로, 실제 납부액은 고지서에서 확인하세요.</p>
        </section>
      )}
      {(show) && <ActionInsight calculatorId="fine-penalty" />}
    </CalculatorLayout>
  );
}
