import Link from 'next/link';
import dynamic from 'next/dynamic';
import CategorySection from '@/components/sections/CategorySection';
import { CATEGORIES, TOOLS, getToolsByCategory } from '@/lib/tools-data';

const HeroSection = dynamic(() => import('@/components/sections/HeroSection'), { ssr: true });

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://law-calc.kr';

export default function Home() {
  const totalTools = TOOLS.length;

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'law-calc.kr 법률 계산기',
        url: BASE_URL,
        description: `대한민국 법령 기준 ${totalTools}개 무료 법률·노무·세무 계산기`,
        inLanguage: 'ko-KR',
        publisher: {
          '@type': 'Organization',
          name: '개인 운영',
          url: BASE_URL,
          email: 'sublimernj@gmail.com',
        },
      },
      {
        '@type': 'Organization',
        name: '개인 운영',
        url: BASE_URL,
        email: 'sublimernj@gmail.com',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <HeroSection totalTools={totalTools} />

      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-4 text-sm sm:px-6">
          <Link className="font-semibold text-teal-800 hover:underline" href="/changelog">최근 변경 이력 →</Link>
          <p className="mr-auto text-zinc-600">일실수입 계산 방식 비교 · 송달료 및 중개보수 요율 수정</p>
          <Link className="text-zinc-700 hover:underline" href="/editorial-policy">자료 확인 기준</Link>
          <Link className="text-zinc-700 hover:underline" href="/contact">오류 제보</Link>
        </div>
      </div>

      {/* Tools */}
      <div id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-16">
        {CATEGORIES.map((category) => {
          const tools = getToolsByCategory(category.id);
          return (
            <CategorySection key={category.id} category={category} toolCount={tools.length}>
              <ul className="divide-y divide-stone-200 border border-stone-200 rounded-[12px] bg-white overflow-hidden">
                {tools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      href={tool.route}
                      className="flex items-start sm:items-center gap-3 sm:gap-4 px-4 py-3.5 hover:bg-stone-50 transition-colors group"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-zinc-900 group-hover:text-teal-900">
                          {tool.name}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{tool.description}</p>
                      </div>
                      <span className="text-xs text-zinc-400 group-hover:text-teal-800 shrink-0 pt-0.5">
                        열기
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </CategorySection>
          );
        })}
      </div>

      {/* Guides - asymmetric: one lead + two compact */}
      <section className="border-t border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="text-xl font-bold text-zinc-900 tracking-tight">실무 가이드</h2>
            <Link href="/guides" className="text-sm font-medium text-teal-900 hover:underline">
              전체
            </Link>
          </div>
          <div className="grid lg:grid-cols-5 gap-6">
            <Link
              href="/guides/understanding-severance-pay"
              className="lg:col-span-3 block border border-stone-200 rounded-[12px] p-6 sm:p-8 bg-stone-50 hover:bg-white hover:border-stone-300 transition-colors"
            >
              <p className="text-xs font-medium text-zinc-500 mb-2">노동</p>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">
                퇴직금: 평균임금과 계속근로기간
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                산입 항목, 중간정산, 지급 기한, 3년 시효까지 퇴사 전후 체크리스트로 정리했습니다.
              </p>
            </Link>
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Link
                href="/guides/how-to-calculate-attorney-fee"
                className="flex-1 border border-stone-200 rounded-[12px] p-5 hover:border-stone-300 transition-colors"
              >
                <p className="text-xs font-medium text-zinc-500 mb-1">소송</p>
                <h3 className="text-base font-bold text-zinc-900">변호사보수 산입 한도</h3>
              </Link>
              <Link
                href="/guides/deposit-return-dispute"
                className="flex-1 border border-stone-200 rounded-[12px] p-5 hover:border-stone-300 transition-colors"
              >
                <p className="text-xs font-medium text-zinc-500 mb-1">부동산</p>
                <h3 className="text-base font-bold text-zinc-900">전세금 미반환 대응 순서</h3>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-[var(--color-background)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <p className="text-sm text-zinc-600 max-w-xl leading-relaxed">
            {totalTools}개 계산기는 모두 무료입니다. 결과는 참고용이며 실제 법적 조치 전 전문가 확인을
            권장합니다.
          </p>
        </div>
      </section>
    </>
  );
}
