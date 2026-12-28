'use client';
import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MagnifyingGlass, ArrowRight } from '@phosphor-icons/react';
import { search } from '@/lib/cases/search';

export default function Search({ onNavigate }: { onNavigate?: () => void }) {
  const [raw, setRaw] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const results = search(raw);
  const visible = open && raw.trim() !== '';
  const id = useId();
  const router = useRouter();
  return (
    <div
      className="finder"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="search-input">
        <MagnifyingGlass size={23} aria-hidden />
        <input
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={visible}
          aria-controls={id}
          aria-activedescendant={visible && results.length ? id + '-' + active : undefined}
          value={raw}
          aria-label="계산기, 가이드와 판례 검색"
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          placeholder="퇴직금, 일실수입, 사건번호 검색"
          onChange={(e) => {
            setRaw(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === 'Escape') {
              setOpen(false);
              return;
            }
            if (!results.length) return;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setOpen(true);
              const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
              setActive(next);
              document.getElementById(id + '-' + next)?.scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter' && results[active]) {
              e.preventDefault();
              setOpen(false);
              router.push(results[active].href);
              onNavigate?.();
            }
          }}
        />
        <button
          aria-label="검색 결과 열기"
          type="button"
          onClick={(e) => {
            if (results[active]) {
              setOpen(false);
              router.push(results[active].href);
              onNavigate?.();
            } else e.currentTarget.parentElement?.querySelector('input')?.focus();
          }}
        >
          <ArrowRight size={20} />
        </button>
      </div>
      <div id={id} role="listbox" aria-label="검색 결과" className="search-results" hidden={!visible}>
        {visible &&
          (results.length ? (
            results.map((row, i) => (
              <Link
                key={row.href}
                id={id + '-' + i}
                href={row.href}
                role="option"
                aria-selected={i === active}
                onClick={() => setOpen(false)}
              >
                <span>{row.kind}</span>
                {row.name}
              </Link>
            ))
          ) : (
            <p className="p-4 text-sm text-stone-600" role="status">
              일치하는 항목이 없습니다. ‘보증금’처럼 짧은 말로 검색해 보세요.
            </p>
          ))}
      </div>
    </div>
  );
}
