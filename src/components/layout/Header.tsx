'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { MagnifyingGlass, List, X } from '@phosphor-icons/react';
import Logo from '@/components/ui/Logo';
import Search from '@/components/cases/Search';

const links = [
  ['/plan', '상황별 계산'],
  ['/tools', '전체 도구'],
  ['/compare', '비용 비교'],
  ['/cases', '판례 해설'],
  ['/guides', '실무 가이드'],
  ['/about', '소개'],
];

export default function Header() {
  const [open, setOpen] = useState<'menu' | 'search' | null>(null);
  const pathname = usePathname();
  const close = () => setOpen(null);
  const items = links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}
      onClick={close}
    >
      {label}
    </Link>
  ));
  return (
    <header
      className="site-head print:hidden"
      onKeyDown={(e) => {
        if (e.key === 'Escape') close();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div
        className="wrap head-row"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) close();
        }}
      >
        <Logo />
        <nav className="hidden md:flex head-nav" aria-label="주요 메뉴">
          {items}
        </nav>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="통합 검색"
            aria-expanded={open === 'search'}
            className="head-icon"
            onClick={() => setOpen(open === 'search' ? null : 'search')}
          >
            <MagnifyingGlass size={22} />
          </button>
          <button
            type="button"
            aria-label={open === 'menu' ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open === 'menu'}
            className="md:hidden head-icon"
            onClick={() => setOpen(open === 'menu' ? null : 'menu')}
          >
            {open === 'menu' ? <X size={22} /> : <List size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <>
          <div className="fixed inset-x-0 top-16 bottom-0 bg-black/20" onClick={close} />
          <div
            className="head-popup"
            onClick={(e) => {
              if ((e.target as Element).closest('a')) close();
            }}
          >
            {open === 'menu' ? (
              <nav className="wrap head-nav" aria-label="모바일 메뉴">
                {items}
              </nav>
            ) : (
              <div className="max-w-2xl mx-auto px-4">
                <Search key={pathname} onNavigate={close} />
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
}
