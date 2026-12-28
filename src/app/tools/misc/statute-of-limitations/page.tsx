'use client';

import { useState } from 'react';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { limitationDate } from '@/lib/calc/limitation-date';

const tool = TOOLS.find(t => t.id === 'statute-of-limitations')!;
const category = CATEGORIES.find(c => c.id === 'misc')!;
const claims = [
  {
    label: '일반채권',
    months: 120,
    description: '민법 제162조 제1항',
    note: '채권은 10년간 행사하지 않으면 소멸시효 완성',
  },
  {
    label: '상사채권 (상행위로 인한 채권)',
    months: 60,
    description: '상법 제64조',
    note: '상행위로 인한 채권은 5년간 행사하지 않으면 소멸시효 완성',
  },
  {
    label: '불법행위 손해배상 — 피해자 인지일 기산 (민법 제766조 제1항)',
    months: 36,
    description: '민법 제766조 제1항',
    note: '피해자나 법정대리인이 손해와 가해자를 안 날부터 3년을 계산합니다. 불법행위일 기준 10년의 기간과 제766조 제3항 등 특례는 따로 확인하세요.',
  },
  {
    label: '임금채권',
    months: 36,
    description: '근로기준법 제49조',
    note: '임금채권은 3년간 행사하지 않으면 소멸시효 완성',
  },
  {
    label: '3년 단기소멸시효 (진료비·공사대금 등)',
    months: 36,
    description: '민법 제163조',
    note: '의사의 치료비나 수급인의 공사대금 등 제163조 각 호에 해당하는지 확인하세요. 모든 도급계약에 같은 기간이 적용되지는 않습니다.',
  },
  {
    label: '1년 단기소멸시효 (숙박료·음식료·입장료 등)',
    months: 12,
    description: '민법 제164조',
    note: '여관·음식점·대석·오락장의 숙박료·음식료·대석료·입장료, 그 밖의 해당 채권 (각 호 참조)',
  },
  {
    label: '환어음 인수인·약속어음 발행인에 대한 청구',
    months: 36,
    description: '어음법 제70조 제1항·제77조·제78조',
    note: '소지인의 인수인·발행인에 대한 청구권은 만기로부터 3년',
  },
  {
    label: '수표 소지인의 상환청구권',
    months: 6,
    description: '수표법 제51조 제1항',
    note: '발행인 등에 대한 상환청구권은 수표 제시기간이 지난 뒤 6개월입니다. 발행일을 바로 입력하지 마세요.',
  },
];
const period = (months: number) => months % 12 ? months + '개월' : months / 12 + '년';

export default function StatuteOfLimitationsPage() {
  const [index, setIndex] = useState(0);
  const [start, setStart] = useState('');
  const [includeFirstDay, setIncludeFirstDay] = useState(false);
  const claim = claims[index];
  const end = start ? limitationDate(start, claim.months, includeFirstDay) : null;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = end ? (end.getTime() - today) / 86_400_000 : 0;
  const field = 'block w-full mt-2 rounded-lg border border-slate-300 p-3 text-base';

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setIndex(0);
      setStart('2016-12-16');
      setIncludeFirstDay(i === 1);
    }}>
      <div className="space-y-5 text-sm leading-relaxed text-slate-800">
        <label className="block">청구권 유형
          <select className={field} value={index} onChange={e => setIndex(Number(e.target.value))}>
            {claims.map((c, i) => <option key={c.label} value={i}>{c.label} · {period(c.months)}</option>)}
          </select>
        </label>
        <p>{claim.description} · {claim.note}</p>
        <label className="block">기준일 (권리 행사 가능일 등)
          <input className={field} type="date" min="1000-01-01" max="9989-12-31" value={start} onChange={e => setStart(e.target.validity.valid ? e.target.value : '')} />
        </label>
        <label className="block">
          <input type="checkbox" checked={includeFirstDay} onChange={e => setIncludeFirstDay(e.target.checked)} /> 오전 0시부터 기간이 시작해 첫날을 포함합니다
        </label>
        <section className="rounded-xl bg-slate-50 p-4 space-y-2" aria-live="polite">
          <h2 className="font-semibold">달력상 말일 · 휴일 조정 전</h2>
          {end ? (
            <>
              <p className="text-xl font-bold">{end.toLocaleDateString('ko-KR', { dateStyle: 'full', timeZone: 'UTC' })}</p>
              <p>첫날을 {includeFirstDay ? '포함' : '제외'}해 {period(claim.months)}을 계산했습니다. 이 기기 날짜 기준으로 {days > 0 ? days + '일 남았습니다' : days === 0 ? '오늘입니다' : -days + '일 지났습니다'}.</p>
              {[0, 6].includes(end.getUTCDay()) && <p className="font-bold text-amber-800">말일이 주말입니다. 다음 날의 공휴일 여부까지 확인하세요.</p>}
            </>
          ) : <p>기준일을 선택하면 날짜가 표시됩니다.</p>}
          <p>민법 제161조에 따라 말일이 토요일이나 공휴일이면 다음 날로 넘어갑니다. 특별 규정, 시효 중단·정지와 휴일을 따로 확인하세요. 위 날짜만으로 청구가 늦었다고 단정할 수 없습니다.</p>
        </section>
      </div>
      {(end) && <ActionInsight calculatorId="statute-of-limitations" />}
    </CalculatorLayout>
  );
}
