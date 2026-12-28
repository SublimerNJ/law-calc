import Link from 'next/link';
import { plans } from '@/lib/plans';

export default function PlanLinks() {
  return (
    <nav aria-label="상황별 계산" className="plan-links">
      {plans.map((p) => (
        <Link key={p.id} href={'/plan/' + p.id}>
          <span>
            {p.topic} <b aria-hidden>↗</b>
          </span>
          <strong>{p.question}</strong>
        </Link>
      ))}
    </nav>
  );
}
