import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { casebook, collections } from '@/lib/cases/casebook';
import { plans } from '@/lib/plans';
import { TOOLS } from '@/lib/tools-data';
import { guides } from '@/lib/guides';
import CaseLab from '@/components/cases/CaseLab';
import Actions from '@/components/cases/Actions';
import Checklist from '@/components/cases/Checklist';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return casebook.map(({ slug }) => ({ slug }));
}

async function getNote({ params }: Props) {
  const { slug } = await params;
  const note = casebook.find((n) => n.slug === slug);
  if (!note) notFound();
  return note;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const note = await getNote(props);
  const title = note.title + ' | ' + note.docket;
  return {
    title,
    description: note.summary,
    alternates: { canonical: '/cases/' + note.slug },
    openGraph: {
      type: 'article',
      title,
      description: note.summary,
      url: '/cases/' + note.slug,
      locale: 'ko_KR',
    },
  };
}

export default async function NotePage(props: Props) {
  const note = await getNote(props);
  const group = collections.find((g) => g.notes.includes(note))!;
  const tool = TOOLS.find((t) => t.id === note.toolId)!;
  const plan = plans.find((p) => p.tools.includes(note.toolId));
  const position = group.notes.indexOf(note);
  const next = [...group.notes.slice(position + 1), ...group.notes.slice(0, position)];
  const related = next.sort((a, b) => Number(b.toolId === tool.id) - Number(a.toolId === tool.id)).slice(0, 2);
  const guide = guides.find((item) => item.id === note.guideId);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: note.title,
    description: note.summary,
    inLanguage: 'ko-KR',
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    mainEntityOfPage: 'https://law-calc.kr/cases/' + note.slug,
    author: { '@type': 'Organization', name: 'law-calc.kr', url: 'https://law-calc.kr/about' },
    citation: note.sources.map((s) => s.url),
  };
  return (
    <div className="wrap section-pad">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
      />
      <nav aria-label="현재 위치" className="crumb">
        <ol className="flex gap-3">
          <li>
            <Link href="/cases">판례 해설</Link>
          </li>
          <li>
            <Link href={'/cases#' + group.id}>{group.label}</Link>
          </li>
        </ol>
      </nav>
      <div className="article-grid">
        <article>
          <dl className="kicker with-rule flex-wrap">
            <dt className="sr-only">재판부</dt>
            <dd>{note.court}</dd>
            <dt className="sr-only">사건번호</dt>
            <dd>
              <a
                className="underline underline-offset-4"
                href={note.sources[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label={note.docket + ' 원문 열기 (새 창)'}
              >
                {note.docket}
              </a>
            </dd>
            <dt className="sr-only">선고·결정일</dt>
            <dd>
              <time dateTime={note.decided}>{note.decided.replaceAll('-', '. ')}</time>
            </dd>
          </dl>
          <h1 className="display-title article-title">{note.title}</h1>
          <p className="case-lead">{note.summary}</p>
          <nav className="jump-links print:hidden" aria-label="해설 바로가기">
            <ul className="flex gap-2 flex-wrap">
              <li>
                <a className="block" href="#lab">
                  금액 비교
                </a>
              </li>
              <li>
                <a className="block" href="#records">
                  준비 자료
                </a>
              </li>
              <li>
                <a className="block" href="#original">
                  판례 원문
                </a>
              </li>
            </ul>
          </nav>
          <div className="case-text">
            <h2>무슨 일이 있었나</h2>
            <p>{note.facts}</p>
            <h2>법원의 판단</h2>
            <p>{note.holding}</p>
            <h2>내 상황에 적용할 때</h2>
            <p>{note.caution}</p>
          </div>
          <CaseLab slug={note.slug} />
          {note.docket === '2020그42' && (
            <p className="mb-4 text-sm leading-6">
              아래 판별기는 상속포기 전의 일반 순위만 확인합니다. 자녀 전원이 포기한 경우에는 위 예금 비교와
              결정문을 참고하세요.
            </p>
          )}
          <Link className="solid-link print:hidden" href={tool.route}>
            {note.lab.input} 관련 계산 →
          </Link>
          <section id="records" className="mt-10">
            <Checklist title="확인할 자료" items={note.evidence} />
          </section>
          <footer id="original" className="source-notes">
            <h2>원문과 근거</h2>
            <ul>
              {note.sources.map((s, i) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {i === 0 ? note.lab.input + ' · ' : ''}
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 text-sm">
              <span>
                작성 <time dateTime="2026-12-28">2026-12-28</time>
              </span>
              <nav className="flex gap-4">
                <Link href="/editorial-policy">작성 기준</Link>
                <Link href="/contact">정정 제보</Link>
              </nav>
            </div>
          </footer>
        </article>
        <aside className="print:hidden">
          <div className="lg:sticky lg:top-24">
            <Actions />
            <div className="case-links">
              <h2>함께 볼 자료</h2>
              <Link href={tool.route}>
                <span>관련 도구</span>
                {tool.name} →
              </Link>
              {plan && (
                <Link href={'/plan/' + plan.id}>
                  <span>상황별 계산</span>
                  {plan.name} →
                </Link>
              )}
              {guide && (
                <Link href={'/guides/' + guide.id}>
                  <span>가이드</span>
                  {guide.title}
                </Link>
              )}
              {related.map((n) => (
                <Link key={n.slug} href={'/cases/' + n.slug}>
                  <span>{n.docket}</span>
                  {n.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
