'use client';

import { Printer, LinkSimple } from '@phosphor-icons/react';
import { useState } from 'react';

export default function Actions() {
  const [message, setMessage] = useState('');
  async function copyLink() {
    try {
      const { origin, pathname } = window.location;
      await navigator.clipboard.writeText(origin + pathname);
      setMessage('입력값을 제외한 주소를 복사했습니다.');
    } catch {
      setMessage('주소창에서 페이지 주소를 복사하세요.');
    }
  }
  return (
    <div className="page-actions print:hidden">
      <button type="button" onClick={() => window.print()}>
        <Printer size={17} /> 인쇄 · PDF
      </button>
      <button type="button" onClick={copyLink}>
        <LinkSimple size={17} /> 주소 복사
      </button>
      <span role="status" className="text-xs text-stone-600">
        {message}
      </span>
    </div>
  );
}
