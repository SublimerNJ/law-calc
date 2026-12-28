import Link from 'next/link';
import { casebook } from '@/lib/cases/casebook';

export default function CaseLinks({ toolId, guideId }: { toolId?: string; guideId?: string }) {
  const notes = casebook.filter(
    (c) => Boolean(toolId && c.toolId === toolId) || Boolean(guideId && c.guideId === guideId),
  );
  if (!notes.length) return null;
  return (
    <aside className="case-links print:hidden">
      <h2>관련 판례</h2>
      {notes.map((n) => (
        <Link href={'/cases/' + n.slug} key={n.slug}>
          <span>
            {n.court} {n.docket}
          </span>
          {n.title} ↗
        </Link>
      ))}
    </aside>
  );
}
