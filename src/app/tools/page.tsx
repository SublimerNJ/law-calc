import { ActionInsight } from '@/components/ui/ActionInsight';
import Search from '@/components/cases/Search';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES, getToolsByCategory } from '@/lib/tools-data';
import { CATEGORY_HUBS } from '@/lib/category-hubs';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';
const HUB_REVIEW_DATE = '2026-12-28';

export const metadata: Metadata = {
  title: '법률 계산기 분야별 디렉터리',
  description: '소송·가족법·노동·세금·부동산 등 상황에 맞는 law-calc.kr 법률 계산기를 분야별로 고르는 안내입니다.',
  alternates: { canonical: `${BASE_URL}/tools` },
  openGraph: {
    title: '법률 계산기 분야별 디렉터리',
    description: '계산하려는 법률 문제에 맞는 도구를 분야별로 찾아보세요.',
    url: `${BASE_URL}/tools`,
    type: 'website',
  },
};

export default function ToolsDirectoryPage() {
  const schemaLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: '법률 계산기 분야별 디렉터리',
    description: metadata.description,
    url: `${BASE_URL}/tools`,
    dateModified: HUB_REVIEW_DATE,
    inLanguage: 'ko-KR',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: CATEGORIES.map((category, index) => {
        const content = CATEGORY_HUBS[category.id];
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: content.title,
          url: `${BASE_URL}/tools/${category.id}`,
        };
      }),
    },
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLd) }}
      />
      <div className="wrap section-pad">
        <nav aria-label="breadcrumb" className="flex items-center gap-2 text-xs text-zinc-500 mb-6">
          <Link href="/" className="hover:text-teal-800">
            홈
          </Link>
          <span>/</span>
          <span className="text-zinc-700">전체 도구</span>
        </nav>

        <header className="max-w-2xl mb-10">
          <p className="kicker with-rule">9개 분야</p>
          <h1 className="display-title">전체 법률 도구</h1>
          <Search/>
        </header>
        <div className="directory">{CATEGORIES.map(cat=>
          <section key={cat.id} id={cat.id}>
            <h2><Link href={'/tools/'+cat.id}>{cat.name} ↗</Link></h2>
            <ul>{getToolsByCategory(cat.id).map(tool=><li key={tool.id}><Link href={tool.route}><strong>{tool.name}</strong><span>{tool.description}</span></Link></li>)}</ul>
          </section>
        )}</div>
        <ActionInsight calculatorId="tools" />
      </div>
    </div>
  );
}
