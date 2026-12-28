'use client';

import { useState } from 'react';
import { casebook } from '@/lib/cases/casebook';
import { readAmount } from '@/lib/cases/compare';
import { AmountBars, num } from './Comparison';

export default function CaseLab({ slug }: { slug: string }) {
  const { lab } = casebook.find((c) => c.slug === slug)!;
  const [raw, setRaw] = useState(num(lab.initial));
  const value = readAmount(raw, lab.min, lab.max);
  return (
    <section id="lab" className="comparison-sheet case-lab">
      <div className="kicker">가상 사례로 검산</div>
      <h2 className="mt-2 text-xl font-bold">{lab.input}에 따른 차이</h2>
      <p className="mt-3 mb-5 text-[15px] leading-7 text-stone-700">{lab.setup}</p>
      <div className="flex items-center justify-between mb-2">
        <label htmlFor="lab-input" className="text-sm font-semibold">
          {lab.input}
        </label>
        <button type="button" className="reset text-sm py-1" onClick={() => setRaw(num(lab.initial))}>
          처음 값으로
        </button>
      </div>
      <div className="amount-entry">
        <input
          type="text"
          autoComplete="off"
          id="lab-input"
          inputMode="numeric"
          maxLength={22}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          onFocus={(e) => e.target.select()}
          onBlur={() => {
            if (value !== null) setRaw(num(value));
          }}
          aria-describedby="lab-limits"
          aria-invalid={value === null}
        />
        <span>{lab.unit}</span>
      </div>
      <input
        type="range"
        aria-label={lab.input + ' 조절'}
        className="w-full accent-teal-800 mt-4 print:hidden"
        value={value ?? lab.initial}
        min={lab.min}
        max={lab.max}
        step={value !== null && (value - lab.min) % lab.step !== 0 ? 1 : lab.step}
        onChange={(e) => setRaw(num(e.target.valueAsNumber))}
      />
      <div id="lab-limits" className="flex justify-between text-stone-600 text-xs print:hidden">
        <p>
          {num(lab.min)}
          {lab.unit}
        </p>
        <p>
          {num(lab.max)}
          {lab.unit}
        </p>
      </div>
      {value === null ? (
        <p role="alert" className="text-red-800 mt-4">
          {num(lab.min)}
          {lab.unit}부터 {num(lab.max)}
          {lab.unit}까지 정수로 입력해 주세요.
        </p>
      ) : (
        <AmountBars rows={lab.calculate(value).map((amount, i) => ({ amount, label: lab.options[i] }))} />
      )}
      <p className="mt-5 text-[15px] leading-7 text-stone-700">{lab.explain}</p>
    </section>
  );
}
