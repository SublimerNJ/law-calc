'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { compareLostIncome, injuryExample } from '@/lib/calc/lost-income';
import { CATEGORIES, TOOLS, getToolsByCategory } from '@/lib/tools-data';

const comparison = compareLostIncome(injuryExample);

interface HeroSectionProps {
  totalTools: number;
}

export default function HeroSection({ totalTools }: HeroSectionProps) {
  const [q, setQ] = useState('');
  const matches = useMemo(() => {
    const query = q.replace(/\s/g, '').toLowerCase();
    if (!query) return [];
    return TOOLS.filter(
      (t) =>
        t.name.replace(/\s/g, '').toLowerCase().includes(query) ||
        t.description.replace(/\s/g, '').toLowerCase().includes(query) ||
        (t.keywords ?? []).some((k) => k.replace(/\s/g, '').toLowerCase().includes(query))
    ).slice(0, 6);
  }, [q]);

  return (
    <section className="relative border-b border-stone-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12 md:pt-14 md:pb-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-teal-800">법률 계산기 · {totalTools}개 무료 도구</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-[2.55rem] leading-[1.3]">
            내 상황에 맞는 계산기 찾기
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-zinc-600">
            계약서나 급여명세서의 숫자를 넣어 보세요. 계산 과정과 적용한 법령, 결과가 달라지는 조건을 함께 확인할 수 있습니다.
          </p>
          <div className="mt-6 relative max-w-md">
            <label htmlFor="tool-search" className="sr-only">
              계산기 검색
            </label>
            <input
              id="tool-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="일실수입, 퇴직금, 인지대 등 검색"
              className="w-full h-13 px-4 rounded-[10px] border border-stone-300 bg-white text-sm text-zinc-900 placeholder:text-zinc-400"
              onKeyDown={event => {
                if (event.key === 'Escape') setQ('');
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && matches[0]) {
                  window.location.assign(matches[0].route);
                }
              }}
              autoComplete="off"
            />
            {matches.length > 0 && (
              <ul
                className="absolute z-20 left-0 right-0 mt-1 rounded-[10px] border border-stone-200 bg-white shadow-sm overflow-hidden"
                aria-label="검색 결과"
              >
                {matches.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={t.route}
                      className="block px-4 py-2.5 text-sm text-zinc-800 hover:bg-stone-50"
                      onClick={() => setQ('')}
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {q.trim() && matches.length === 0 && (
              <p className="mt-2 text-xs text-zinc-500">일치하는 계산기가 없습니다. 아래 목록을 확인해 보세요.</p>
            )}
          </div>
        </div>

        <section aria-labelledby="case-title" className="rounded-2xl bg-teal-950 px-6 py-6 text-white sm:px-8">
          <p className="text-xs font-medium text-teal-200">계산 사례 · 교통사고로 일을 쉬었다면</p>
          <h2 id="case-title" className="mt-2 text-xl font-bold">같은 소득인데 일실수입이 다른 이유</h2>
          <p className="mt-2 text-sm leading-6 text-teal-50">월 300만 원을 벌던 40세 근로자가 6개월간 일을 쉬고 이후 65세까지 노동능력을 20% 잃은 경우입니다. 과실은 10%로 가정했습니다.</p>
          <dl className="mt-4 space-y-2.5 text-sm">
            {([['호프만식 · 단리', comparison.hoffman], ['라이프니츠식 · 복리', comparison.leibniz]] as const).map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-3 border-b border-teal-800 pb-2">
                <dt className="text-teal-100">{label}</dt>
                <dd className="font-semibold tabular-nums">{value.lostIncomeAfterFault.toLocaleString('ko-KR')}원</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-6 text-teal-50">
            미래 소득을 현재 가치로 바꿀 때 복리로 할인하면 먼 훗날의 소득이 더 작게 반영됩니다. 이 사례에서는 <strong className="text-teal-200">{comparison.difference.toLocaleString('ko-KR')}원</strong> 차이가 납니다.
          </p>
          <Link href="/tools/damages/lost-income" className="mt-5 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-teal-950 hover:bg-teal-50">내 조건으로 두 방식 비교하기 →</Link>
        </section>
        </div>

        <div className="mt-9 border-t border-stone-200 pt-6">
          <p className="text-sm font-semibold text-zinc-900 mb-4">분야별 바로가기</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
            {CATEGORIES.map((cat) => {
              const count = getToolsByCategory(cat.id).length;
              return (
                <li key={cat.id}>
                  <Link
                    href={`/tools/${cat.id}`}
                    className="group flex items-baseline justify-between gap-3 py-2 border-b border-stone-100 hover:border-teal-700/40 transition-colors"
                  >
                    <span className="text-sm font-medium text-zinc-800 group-hover:text-teal-900">
                      {cat.name}
                    </span>
                    <span className="text-xs tabular-nums text-zinc-500">{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
