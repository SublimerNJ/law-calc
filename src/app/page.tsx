import Link from 'next/link';
import HeroSection from '@/components/sections/HeroSection';
import PlanLinks from '@/components/cases/PlanLinks';
import { casebook, collections } from '@/lib/cases/casebook';
import { guides } from '@/lib/guides';
import { CATEGORIES, TOOLS, getToolsByCategory } from '@/lib/tools-data';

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      <HeroSection />
      <div className="wrap">
        <section className="home-block">
          <div className="section-bar">
            <h2><Link href="/plan">상황별로 계산하기</Link></h2>
            <Link href="/plan/timeline">법률 대응 일정표 →</Link>
          </div>
          <PlanLinks />
        </section>
        <section className="home-block">
          <div className="section-bar">
            <h2>판결로 보는 계산의 차이</h2>
            <Link href="/cases">판례 {casebook.length}건 →</Link>
          </div>
          <div className="feature-strip">
            {collections.map((group, i) => {
              const note = group.notes[i === 2 ? 1 : 0];
              return (
                <Link key={group.id} href={'/cases/' + note.slug}>
                  <div className="flex justify-between gap-3 items-center">
                    <span className="kicker">{group.short}</span>
                    <span className="byline">
                      {note.court} {note.docket}
                    </span>
                  </div>
                  <h3>{note.title}</h3>
                  <p>
                    {
                      [
                        '매달 받은 야간수당과 가끔 받은 휴일수당을 법원이 다르게 본 이유를 살펴봅니다.',
                        '계약이 하루 더 이어졌다면 미사용 연차수당이 어떻게 달라질지 계산합니다.',
                        '전셋집 열쇠를 넘기려 했던 시점에 따라 달라지는 지연손해금을 따져봅니다.',
                      ][i]
                    }
                  </p>
                  <span className="read-more">판결 읽고 검산하기 ↗</span>
                </Link>
              );
            })}
          </div>
        </section>
        <section className="home-block" id="tools">
          <div className="section-bar">
            <h2>
              분야별 도구 <span>{totalTools}</span>
            </h2>
            <Link href="/tools">목록 보기 →</Link>
          </div>
          <div className="sector-grid">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} id={cat.id}>
                <h3>
                  <Link href={'/tools/' + cat.id}>
                    {cat.name} <span>↗</span>
                  </Link>
                </h3>
                <ul>
                  {getToolsByCategory(cat.id).map((t) => (
                    <li key={t.id}>
                      <Link href={t.route}>{t.name.replace(/ 계산기$/, '')}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section className="home-block">
          <div className="section-bar">
            <h2>상황별 실무 가이드</h2>
            <Link href="/guides">전체 읽기 →</Link>
          </div>
          <div className="guide-rows">
            {guides.slice(0, 4).map((g) => (
              <Link href={'/guides/' + g.id} key={g.id}>
                <span>{g.category}</span>
                {g.title}
                <span>→</span>
              </Link>
            ))}
          </div>
        </section>
        <aside className="correction">
          <p className="kicker">계산 기준 정정 · 2026. 12. 28.</p>
          <h2>부상으로 일을 쉰 경우 생계비 공제를 바로잡았습니다.</h2>
          <p>
            예전에 일실수입을 계산했다면 같은 소득을 다시 넣어 보세요. 부상 사례에도 사망 사건처럼 생계비를 일괄
            차감하던 부분을 고쳤습니다.
          </p>
          <Link href="/tools/damages/lost-income">다시 계산하기 →</Link>
          <Link href="/changelog">변경 이력 →</Link>
        </aside>
      </div>
    </>
  );
}
