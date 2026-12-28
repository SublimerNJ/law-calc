'use client';

import { useState } from 'react';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { alcoholPenalty } from '@/lib/calc/traffic';

const tool = TOOLS.find(t => t.id === 'drunk-driving')!;
const category = CATEGORIES.find(c => c.id === 'traffic')!;

export default function DrunkDrivingPage() {
  const [bac, setBac] = useState('');
  const [history, setHistory] = useState('unknown');
  const [injury, setInjury] = useState(false);
  const [damage, setDamage] = useState(false);
  const [show, setShow] = useState(false);
  const value = Number(bac);

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setBac(i === 0 ? '0.080' : '0.060');
      setHistory(i === 0 ? 'none' : 'repeat');
      setInjury(false);
      setDamage(false);
      setShow(false);
    }}>
      <form className="space-y-5 text-sm text-slate-800" onChange={() => setShow(false)}
        onSubmit={e => { e.preventDefault(); setShow(true); }}>
        <label className="block">
          운전 당시 혈중알코올농도 (%)
          <input required type="number" inputMode="decimal" value={bac} min="0" max="1" step="0.001"
            placeholder="예시 0.050" onChange={e => setBac(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 px-3 py-3 text-base" />
        </label>
        <fieldset>
          <legend className="mb-2">사고로 발생한 피해</legend>
          <div className="flex gap-5">
            <label><input type="checkbox" checked={injury} onChange={e => setInjury(e.target.checked)} /> 인명 피해</label>
            <label><input type="checkbox" checked={damage} onChange={e => setDamage(e.target.checked)} /> 물적 피해</label>
          </div>
        </fieldset>
        <label className="block">
          이전 위반으로 벌금 이상 형이 확정된 날부터 10년 내에 다시 위반했나요?
          <select value={history} onChange={e => setHistory(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 p-3 text-base">
            <option value="unknown">확정일을 모름 · 두 범위 비교</option>
            <option value="none">아니요 · 첫 위반 포함</option>
            <option value="repeat">예 · 10년 내 재위반</option>
          </select>
          <span className="mt-2 block text-xs text-slate-600">자동차 운전 시 도로교통법 제44조 제1항·제2항·제5항의 음주운전, 측정거부, 측정방해 전력을 확인하세요.</span>
        </label>
        <button data-calculate type="submit" className="w-full rounded-lg bg-teal-800 py-3 font-semibold text-white">처벌 기준 확인하기</button>
      </form>
      {show && (
        <section aria-live="polite" className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed">
          <h2 className="text-base font-semibold">혈중알코올농도 {value.toFixed(3)}%</h2>
          {value < 0.03 ? <p>{alcoholPenalty(value, false)}</p> : (
            <>
              {history !== 'repeat' && <p><strong>일반 법정형</strong><br />{alcoholPenalty(value, false)}</p>}
              {history !== 'none' && <p><strong>10년 내 재위반 법정형</strong><br />{alcoholPenalty(value, true)}</p>}
              <p><strong>면허 처분</strong><br />
                {injury || value >= 0.08 || history === 'repeat'
                  ? '면허취소 기준에 해당합니다.'
                  : '첫 위반이라면 면허정지 기준(벌점 100점)에 해당합니다. 이전 위반이 있으면 도로교통법 제93조 제1항 제2호의 취소 사유도 확인하세요.'}
              </p>
              <p>면허 처분에는 이전 음주운전·측정거부·측정방해 전력을 별도로 확인합니다. 형사 가중의 10년 기준만으로 면허 처분을 판단할 수 없습니다.</p>
            </>
          )}
          {(injury || damage) && <p>사고 피해가 있는 경우 추가 적용 법률은 사고 경위와 피해 자료를 따로 검토해야 합니다. 위 표시는 음주운전 수치만 반영합니다.</p>}
        </section>
      )}
      {(show) && <ActionInsight calculatorId="drunk-driving" />}
    </CalculatorLayout>
  );
}
