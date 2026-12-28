'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'legal-aid')!;
const category = CATEGORIES.find(c => c.id === 'misc')!;
const median2026 = [2564238, 4199292, 5359036, 6494738, 7556719, 8555952, 9515150];
const won = (value: number) => value.toLocaleString('ko-KR') + '원';
const field = 'block w-full mt-2 rounded-lg border border-slate-300 p-3 text-base';

export default function LegalAidPage() {
  const [size, setSize] = useState(1);
  const [income, setIncome] = useState('');
  const [support, setSupport] = useState('litigation');
  const median = median2026[size - 1];
  const threshold = median * 1.25;
  const difference = Number(income) - threshold;

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setSize(i === 0 ? 2 : 3);
      setIncome(i === 0 ? '5000000' : '7000000');
      setSupport('litigation');
    }}>
      <div className="space-y-5 text-sm text-slate-800">
        <label className="block">필요한 도움
          <select className={field} value={support} onChange={e => setSupport(e.target.value)}>
            <option value="litigation">소송대리 소득 기준 비교</option>
            <option value="consultation">일반 법률상담</option>
            <option value="criminal">형사 변호 문의</option>
          </select>
        </label>
        {support === 'consultation' && <p>법률상담은 소득과 관계없이 신청할 수 있습니다. 사건의 주요 날짜와 상담할 내용을 준비하세요.</p>}
        {support === 'criminal' && <p>형사 변호 지원은 사건 단계와 지원 유형을 공단에 문의하세요. 재판 중이라면 <Link className="text-teal-800 underline" href="/tools/misc/public-defender">국선변호인 선정 사유</Link>도 확인할 수 있습니다.</p>}
        {support === 'litigation' && (
          <>
            <label className="block">가구원 수
              <select className={field} value={size} onChange={event => setSize(Number(event.target.value))}>
                {median2026.map((n, i) => <option key={n} value={i+1}>{i+1}인 가구</option>)}
              </select>
            </label>
            <label className="block">가구 전체의 월소득 (원)
              <input className={field} type="text" inputMode="numeric" value={income} placeholder="금액을 입력하세요"
                onChange={event => setIncome(event.target.value.replaceAll(',', ''))} />
            </label>
            <section className="rounded-xl bg-slate-50 p-4 space-y-2" aria-live="polite">
              <h2 className="font-semibold">2026년 {size}인 가구 기준 중위소득의 125%</h2>
              <p>{won(median)} × 1.25 = <strong>{won(threshold)}</strong></p>
              {!income ? <p>월소득을 입력하면 차액을 보여 드립니다.</p>
                : !/^\d+$/.test(income) || !Number.isSafeInteger(Number(income)) ? <p role="alert">소득은 0 이상의 원 단위 정수로 입력하세요.</p>
                : <p>입력한 {won(Number(income))}은 기준과 비교해 <strong>{difference === 0 ? '같습니다' : won(Math.abs(difference)) + (difference > 0 ? ' 높습니다' : ' 낮습니다')}</strong>.</p>}
              <p className="text-xs text-slate-600">단순 비교값입니다. 소수점이 생기면 그대로 표시합니다. 구조 여부와 비용 부담은 사건별로 공단이 검토합니다.</p>
            </section>
          </>
        )}
        <a href="https://www.klac.or.kr/pil/faq-boards" className="block text-teal-800 underline">대한법률구조공단 안내 · 전화 상담 132</a>
      </div>
      {(support === 'litigation' && income && /^\d+$/.test(income) && Number.isSafeInteger(Number(income))) && <ActionInsight calculatorId="legal-aid" />}
    </CalculatorLayout>
  );
}
