'use client';
import { useState } from 'react';

export default function Checklist({ items, title }: { items: string[]; title: string }) {
  const [checked, setChecked] = useState<number[]>([]);
  return (
    <fieldset className="prep-list">
      <legend className="flex justify-between gap-2 w-full items-center">
        <span>{title}</span>
        <span aria-live="polite" className="progress-count">
          {checked.length} / {items.length}
        </span>
      </legend>
      <progress aria-label={title + ' 진행률'} max={items.length} value={checked.length} />
      {items.map((item, i) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(e) =>
              setChecked(e.target.checked ? [...checked, i] : checked.filter((index) => index !== i))
            }
          />
          <span>{item}</span>
        </label>
      ))}
      <button
        className="text-sm text-teal-900 py-1 underline underline-offset-4 print:hidden"
        type="button"
        disabled={!checked.length}
        onClick={() => setChecked([])}
      >
        선택 해제
      </button>
    </fieldset>
  );
}
