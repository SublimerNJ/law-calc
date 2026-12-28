import Link from 'next/link';

export default function Logo({
  size = 'md',
  showText = true,
}: {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}) {
  return (
    <Link href="/" aria-label="law-calc.kr 홈" className="logo">
      <svg
        aria-hidden
        width={size === 'sm' ? 30 : 36}
        height={size === 'sm' ? 30 : 36}
        viewBox="0 0 40 40"
        fill="none"
      >
        <rect x="0" y="0" width="40" height="40" rx="10" fill="#064a41" />
        <path
          d="M20 8v22m-7 0h14M8 14l24-3M12 14l-5 9h10zm16-2-5 9h10z"
          stroke="#f4efda"
          strokeWidth="1.55"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M7 23c1 5 9 5 10 0m6-2c1 5 9 5 10 0" fill="#f4efda" />
        <circle cx="20" cy="12.5" r="2.2" fill="#ff9e68" />
      </svg>
      {showText && (
        <span>
          law-calc<span className="text-[#b6572b]">.</span>
        </span>
      )}
    </Link>
  );
}
