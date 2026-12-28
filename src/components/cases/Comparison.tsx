'use client';

import { useContext, useState } from 'react';
import { ComparisonContext } from './ComparisonState';
import Link from 'next/link';
import { ArrowClockwise, ArrowRight } from '@phosphor-icons/react';
import { readAmount, scenarios, scenarioIds, type ScenarioId } from '@/lib/cases/compare';
import { TOOLS } from '@/lib/tools-data';

export const num = (n: number) => n.toLocaleString('ko-KR');

type Row = { label: string; amount: number; detail?: string };
export function AmountBars({ rows, compact = false }: { rows: Row[]; compact?: boolean }) {
  const max = Math.max(...rows.map((r) => r.amount)),
    min = Math.min(...rows.map((r) => r.amount));
  return (
    <div aria-live="polite" aria-atomic="true">
      <dl className="amount-bars">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <dt>{row.label}</dt>
              <dd className="tabular-nums font-bold">{num(row.amount)}원</dd>
            </div>
            <div aria-hidden className="bar-track">
              <div style={{ width: (max ? (row.amount / max) * 100 : 0) + '%' }} />
            </div>
            {!compact && row.detail && <dd className="line-detail">{row.detail}</dd>}
          </div>
        ))}
      </dl>
      {!compact && (
        <dl className="difference">
          <dt>{rows.length > 2 ? '가장 큰 금액과 작은 금액의 차이' : '두 조건의 차이'}</dt>
          <dd>
            <strong>{num(max - min)}원</strong>
          </dd>
        </dl>
      )}
    </div>
  );
}

export function Comparison({ id, compact = false }: { id: ScenarioId; compact?: boolean }) {
  const scenario = scenarios[id];
  const [amounts, setAmounts] = useContext(ComparisonContext)!;
  const raw = amounts[id] ?? num(scenario.initial);
  const setRaw = (next: string) => setAmounts((prev) => ({ ...prev, [id]: next }));
  const value = readAmount(raw, scenario.min, scenario.max);
  const inputId = 'value-' + id;
  return (
    <div className={'amount-box ' + (compact ? 'compact' : '')}>
      {!compact && <p className="mb-5 text-[15px] text-stone-700 leading-7">{scenario.setup}</p>}
      <div className="flex items-center justify-between gap-1 mb-1.5">
        <label className="text-sm font-medium" htmlFor={inputId}>
          {scenario.input}
        </label>
        <button
          type="button"
          className="reset inline-flex gap-1 items-center text-xs py-2"
          onClick={() => setRaw(num(scenario.initial))}
        >
          <ArrowClockwise size={14} /> 예시로 초기화
        </button>
      </div>
      <div className="amount-entry">
        <input
          type="text"
          id={inputId}
          inputMode="numeric"
          autoComplete="off"
          maxLength={20}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={() => {
            if (value !== null) setRaw(num(value));
          }}
          aria-invalid={value === null}
          aria-describedby={value === null ? inputId + '-error' : undefined}
        />
        <span>원</span>
      </div>
      {value === null ? (
        <p id={inputId + '-error'} role="alert" className="my-5 text-sm leading-6">
          {num(scenario.min)}원부터 {num(scenario.max)}원 사이의 정수를 입력하세요.
        </p>
      ) : (
        <AmountBars rows={scenario.calculate(value)} compact={compact} />
      )}
      {compact ? (
        <>
          <p className="context">
            {
              {
                court: '서면 접수 · 당사자 2명 · 인지액과 송달료',
                home: '서울 1주택 · 취득 관련 세금과 중개보수 상한',
                labor: '월 209시간 · 각 10시간 근로',
                injury: '만 40~65세 · 6개월 휴업 · 상실률 20% · 과실 10%',
              }[id]
            }
          </p>
          <Link className="panel-link" href={'/compare#' + id}>
            계산 과정과 적용 조건 <ArrowRight size={17} />
          </Link>
        </>
      ) : (
        <>
          <p className="text-sm text-stone-700 leading-7 mt-5">{scenario.note}</p>
          <a
            href={scenario.source[1]}
            className="inline-block mt-3 underline underline-offset-4 text-sm text-teal-900"
            target="_blank"
            rel="noreferrer"
          >
            {scenario.source[0]} ↗
          </a>
          <div className="mt-5 flex flex-wrap gap-2">
            {scenario.tools.map((toolId) => {
              const t = TOOLS.find((item) => item.id === toolId)!;
              return (
                <Link
                  key={t.id}
                  href={t.route}
                  className="text-sm text-teal-900 border border-teal-800/25 rounded-md px-3 py-2 hover:bg-teal-50"
                >
                  {t.name} →
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function QuickCompare() {
  const [id, setId] = useState<ScenarioId>('court');
  return (
    <section className="quick-panel" aria-label="조건별 금액 비교">
      <div className="quick-tabs">
        {scenarioIds.map((key) => (
          <button key={key} type="button" aria-pressed={key === id} onClick={() => setId(key)}>
            {scenarios[key].label}
          </button>
        ))}
      </div>
      <Comparison key={id} id={id} compact />
    </section>
  );
}
