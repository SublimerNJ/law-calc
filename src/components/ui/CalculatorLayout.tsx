'use client';
import { useRef, useState } from 'react';
import { plans } from '@/lib/plans';
import Checklist from '@/components/cases/Checklist';
import CaseLinks from '@/components/cases/CaseLinks';
import Actions from '@/components/cases/Actions';
import { scenarioIds, scenarios } from '@/lib/cases/compare';
import Link from 'next/link';
import type { Tool, Category } from '@/lib/tools-data';
import { TOOLS } from '@/lib/tools-data';
import { TOOL_QUALITY } from '@/lib/tool-quality';
import {
  buildCalculatorDisclaimer,
  getDistinctQualityEdges,
  getDistinctQualityExamples,
} from './calculator-layout-content';

interface CalculatorLayoutProps {
  tool: Tool;
  category: Category;
  children: React.ReactNode;
  onExample: (index: 0 | 1) => void;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';

const relatedLabels: Record<string, string> = {
  'attorney-fee': '변호사보수 산입 한도',
  'medical-malpractice': '의료사고 재산상 손해',
};

export default function CalculatorLayout({ tool, category, children, onExample }: CalculatorLayoutProps) {
  const panel = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState('');
  const plan = plans.find(p => p.tools.includes(tool.id));
  const quality = TOOL_QUALITY[tool.id];
  const isAuto = ['statute-of-limitations', 'public-defender', 'legal-aid'].includes(tool.id);
  const isChecklist = tool.id === 'defamation' || tool.id === 'alimony' || tool.id === 'bail';
  const reviewedAt = quality?.reviewedAt || tool.updatedAt || '2026-08-19';
  const qualityExamples = quality ? getDistinctQualityExamples(tool, quality) : [];
  const qualityEdges = quality ? getDistinctQualityEdges(tool, quality) : [];

  const relatedGuides: Record<string, [string, string]> = {
    'attorney-fee': ['how-to-calculate-attorney-fee', '판결 후 변호사보수 산입 한도 확인'],
    'lawsuit-cost': ['civil-mediation-vs-lawsuit', '정식 소송과 조정 비용 비교'],
    'civil-mediation': ['civil-mediation-vs-lawsuit', '조정이 성립하지 않으면 드는 비용'],
    'payment-order': ['deposit-return-dispute', '전세금 반환과 지급명령'],
    'severance-pay': ['understanding-severance-pay', '평균임금과 계속근로기간 계산'],
    'minimum-wage-check': ['minimum-wage-penalty', '최저임금 미달 차액 확인'],
    'unfair-dismissal': ['unfair-dismissal-relief', '부당해고 구제신청 준비'],
    'industrial-accident': ['industrial-accident-compensation', '휴업급여와 장해급여 청구'],
    'capital-gains-tax': ['capital-gains-tax-exemption', '1세대 1주택 비과세 요건'],
    'comprehensive-income-tax': ['comprehensive-income-tax-freelancer', '프리랜서의 경비와 종합소득세 신고'],
    'deposit-return': ['deposit-return-dispute', '전세금 반환과 임차권등기'],
    defamation: ['defamation-sns', 'SNS 명예훼손 증거 보존'],
  };
  const guide = relatedGuides[tool.id];
  const match = scenarioIds.find(key=>scenarios[key].tools.includes(tool.id));
  const focusedGuide = tool.extendedGuide?.trim();

  const schemaLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: tool.name,
        description: tool.longDescription || tool.description,
        url: `${BASE_URL}${tool.route}`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web',
        inLanguage: 'ko-KR',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
        publisher: { '@type': 'Organization', name: '개인 운영', url: BASE_URL },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: BASE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: category.name,
            item: `${BASE_URL}/tools/${category.id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: tool.name,
            item: `${BASE_URL}${tool.route}`,
          },
        ],
      },
      ...(tool.faqItems && tool.faqItems.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: tool.faqItems.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: { '@type': 'Answer', text: faq.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="calculator min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLd) }}
      />
      <div className="wrap section-pad">
        <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link href="/" className="hover:text-teal-800">
            홈
          </Link>
          <span>/</span>
          <Link href={`/tools/${category.id}`} className="hover:text-teal-800">
            {category.name}
          </Link>
        </nav>

        <header className="mb-5">
          <h1 className="text-[1.8rem] sm:text-[2.4rem] font-bold text-zinc-900 tracking-tight leading-tight">{tool.name}</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-zinc-700">{tool.longDescription || tool.description}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-1 items-baseline">
          <nav aria-label="본문 바로가기">
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-teal-800">
              <li><a className="underline underline-offset-4" href="#ready">입력 전 확인</a></li>
              <li><a className="underline underline-offset-4" href="#examples">{isChecklist ? '점검 사례' : '계산 예시'}</a></li>
              <li><a className="underline underline-offset-4" href="#sources">공식 근거</a></li>
              <li><Link href="/editorial-policy" className="text-xs text-zinc-600 hover:underline">작성·자료 확인 기준</Link></li>
            </ul>
          </nav>
          <Actions/>
          </div>
        </header>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_310px] gap-8">
          <div className="min-w-0 space-y-6">
            <div ref={panel} tabIndex={-1} onChangeCapture={() => setLoaded('')} onClickCapture={event => {
              if ((event.target as HTMLElement).closest('button')) setLoaded('');
            }} className="calc-panel scroll-mt-24 focus:outline-none">
              {loaded && <div role="status" className="mb-3 rounded-lg bg-teal-50 px-4 py-3 text-sm text-teal-900 print:hidden">{loaded} 예시를 입력했습니다. {isAuto ? '아래에서 결과를 확인하세요.' : '조건을 확인하고 ' + (isChecklist ? '점검' : tool.id === 'certified-letter' ? '미리보기' : '계산') + ' 버튼을 누르세요.'}</div>}
              {children}
            </div>

            {plan && <nav className="print:hidden"><Link href={'/plan/'+plan.id} className="rail-compare">{plan.topic} 종합 계산 →</Link></nav>}
            <CaseLinks toolId={tool.id}/>
            {focusedGuide && (
              <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-[var(--shadow-card)] prose prose-zinc max-w-none">
                <h2 className="text-xl font-bold text-zinc-900 mb-4 !mt-0 border-b border-stone-100 pb-3">
                  {isChecklist ? '확인할 자료' : '적용 방법'}
                </h2>
                <div
                  className="text-sm text-zinc-700 leading-relaxed whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: focusedGuide }}
                />
              </article>
            )}

            {quality && (
            <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]">
              <h2 className="text-xl font-bold text-zinc-900 mb-5">
                {isChecklist ? '점검 기준과 확인 방법' : '계산 기준과 검산 방법'}
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 mb-2">
                    {isChecklist ? '이 점검표가 확인하는 항목' : '이 계산기가 쓰는 공식'}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">{quality.formula}</p>
                </div>
                {qualityExamples.length > 0 && (
                <div id="examples" className="scroll-mt-24">
                  <h3 className="text-sm font-bold text-zinc-900 mb-2">
                    {isChecklist ? '검토 예시' : '계산 예시'}
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {qualityExamples.map((example, index) => (
                      <article key={example.title} className="rounded-xl border border-stone-100 bg-stone-50 p-4">
                        <h4 className="text-sm font-semibold text-zinc-900 mb-2">{example.title}</h4>
                        <p className="text-sm text-zinc-600 leading-relaxed mb-2">{example.setup}</p>
                        <p className="text-sm text-zinc-800 leading-relaxed">{example.result}</p>
                        <button className="mt-3 py-2 text-sm font-semibold text-teal-900 underline underline-offset-4 print:hidden" type="button"
                          aria-label={example.title + ' 예시 넣기'}
                          onClick={() => {
                            onExample(index === 0 ? 0 : 1);
                            setLoaded('‘' + example.title + '’');
                            panel.current?.focus({ preventScroll: true });
                            panel.current?.scrollIntoView({ block: 'start' });
                          }}>이 조건으로 예시 넣기 ↑</button>
                      </article>
                    ))}
                  </div>
                </div>
                )}
                {(qualityEdges.length > 0 || quality.limits.length > 0) && (
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 mb-2">적용 범위와 예외</h3>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-700">
                    {[...new Set([...qualityEdges, ...quality.limits])].map((edge) => (
                      <li key={edge}>{edge}</li>
                    ))}
                  </ul>
                </div>
                )}
              </div>
            </section>
            )}

            {quality?.sources.length > 0 && (
              <section id="sources" className="scroll-mt-24 rounded-2xl border border-teal-100 bg-teal-50/50 p-5">
                <h2 className="text-sm font-bold text-zinc-900 mb-3">참고 법령 및 근거</h2>
                <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-700">
                  {(quality?.sources ?? []).map((source) => (
                    <li key={source.url + source.label}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-800 hover:underline"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {tool.faqItems && tool.faqItems.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-zinc-900 mb-4">자주 묻는 질문</h2>
                <div className="space-y-2">
                  {tool.faqItems.map((faq, i) => (
                    <details
                      key={i}
                      className="group rounded-xl border border-stone-200 bg-white overflow-hidden"
                    >
                      <summary className="cursor-pointer p-4 text-sm font-semibold text-zinc-800 hover:bg-stone-50 list-none flex justify-between gap-3">
                        <span>Q. {faq.question}</span>
                        <span className="text-zinc-400 group-open:rotate-180 transition-transform">▾</span>
                      </summary>
                      <div className="px-4 pb-4 text-sm text-zinc-600 leading-relaxed border-t border-stone-100 pt-3">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="grid gap-4">
              <nav aria-label="함께 쓸 도구" className="lg:hidden print:hidden">
                <h2 className="text-sm font-bold mb-2">관련 도구</h2>
                <ul className="flex gap-3 flex-wrap">{TOOLS.filter(t=>tool.relatedTools?.includes(t.id)).map(t=><li key={t.id}><Link href={t.route} className="text-sm text-teal-800 underline underline-offset-4">{relatedLabels[t.id]??t.name}</Link></li>)}</ul>
              </nav>
              <p className="rounded-xl border border-stone-200 bg-stone-100/80 p-4 text-xs text-zinc-600 leading-relaxed">
                {buildCalculatorDisclaimer(tool, reviewedAt)}
              </p>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <h2 className="text-base font-bold text-zinc-900 mb-3">관련 자료</h2>
                <div className="flex flex-wrap gap-2">
                  {guide && (
                    <Link href={`/guides/${guide[0]}`} className="px-3 py-1.5 text-sm text-teal-800 underline underline-offset-4">
                      {guide[1]}
                    </Link>
                  )}
                  <Link
                    href="/contact"
                    className="px-3 py-1.5 rounded-[10px] border border-stone-200 text-sm text-zinc-700 hover:border-teal-700 hover:text-teal-800 transition-colors"
                  >
                    오류 제보
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside className="min-w-0" id="ready">
            <div className="tool-rail">
              <Checklist title={isChecklist?'점검 자료':'입력 전 확인'} items={quality.inputs}/>
              {match && <Link className="rail-compare" href={'/compare#'+match}>{scenarios[match].label} 조건별 비교 →</Link>}
              <dl className="mt-3 text-sm text-stone-600 flex justify-between gap-2"><dt>근거 확인일</dt><dd><time dateTime={reviewedAt}>{reviewedAt}</time></dd></dl>
            </div>
            <div className="mt-6 hidden lg:block print:hidden">
            {tool.relatedTools && tool.relatedTools.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-[var(--shadow-card)]">
                <h2 className="text-base font-bold text-zinc-900 mb-3">관련 계산기</h2>
                <ul className="space-y-1">
                  {tool.relatedTools.map((rid) => {
                    const related = TOOLS.find((t) => t.id === rid);
                    if (!related) return null;
                    return (
                      <li key={rid}>
                        <Link
                          href={related.route}
                          className="block text-sm text-zinc-600 hover:text-teal-900 hover:bg-stone-50 px-2 py-2 rounded-[8px] transition-colors font-medium"
                        >
                          {relatedLabels[related.id] ?? related.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            </div>
          </aside>
        </div>

        <div className="mt-8 text-center">
          <Link
            href={`/tools/${category.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-teal-800 border border-stone-200 bg-white px-5 py-2.5 rounded-[10px]"
          >
            {category.name} 도구 보기
          </Link>
        </div>
      </div>
    </div>
  );
}
