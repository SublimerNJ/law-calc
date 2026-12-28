'use client';

import { useState } from 'react';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'certified-letter')!;
const category = CATEGORIES.find(c => c.id === 'misc')!;

function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDateKR(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function CertifiedLetterPage() {
  const [senderName, setSenderName] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [receiverAddress, setReceiverAddress] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [sendDate, setSendDate] = useState(getTodayString());
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const generateText = () => {
    return `[내용증명]

발신인: ${senderName}
       ${senderAddress}

수신인: ${receiverName}
       ${receiverAddress}

제 목: ${title}

${body}

위와 같이 내용을 증명합니다.

${formatDateKR(sendDate)}

발신인: ${senderName} (인)`;
  };

  const handlePreview = () => {
    setError(null);
    setWarning(null);
    // INPUT-02: 필수 필드 검증
    if (!senderName.trim()) {
      setError('발신인 이름을 입력해주세요.');
      return;
    }
    if (!receiverName.trim()) {
      setError('수신인 이름을 입력해주세요.');
      return;
    }
    if (!title.trim()) {
      setError('제목을 입력해주세요.');
      return;
    }
    if (!body.trim()) {
      setError('본문을 입력해주세요.');
      return;
    }
    if (!sendDate) {
      setError('발신일을 입력해 주세요.');
      return;
    }
    // EDGE-02: 미래 발신일 경고
    const today = getTodayString();
    if (sendDate > today) {
      setWarning('발신일이 오늘 이후입니다. 내용증명은 실제 발송일에 맞게 작성하세요.');
    }
    setPreview(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('복사할 수 없습니다. 미리보기에서 본문을 선택해 직접 복사해 주세요.');
    }
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setSenderName('김발신');
      setSenderAddress('가상시 예시로 10, 101호');
      setReceiverName('이수신');
      setReceiverAddress('가상시 예시길 20, 202호');
      setSendDate(i === 0 ? '2026-11-16' : '2026-12-01');
      setTitle(i === 0 ? '임대차보증금 잔액 반환 요청' : '물품대금 정산 내역 회신 요청');
      setBody(i === 0
        ? '2024년 11월 1일 체결한 임대차계약이 끝나 2026년 10월 31일 주택을 인도했습니다. 보증금 2,000만 원 중 11월 2일 1,500만 원을 돌려받았습니다.\n\n남은 500만 원을 2026년 11월 30일까지 지급해 주시기 바랍니다. 공제할 내역이 있다면 근거 자료와 함께 위 발신인 주소로 서면 회신해 주십시오.'
        : '2026년 11월 15일 납품한 물품의 정산 내역을 요청합니다.\n\n이 문서를 받으신 뒤 7일 이내에 납품서와 대금 지급 내역을 대조하여 위 발신인 주소로 답변해 주시기 바랍니다.');
      setPreview(false);
      setCopied(false);
      setError(null);
      setWarning(null);
    }}>
      <div className="premium-card p-6 mb-4">
        <div className="space-y-4" onChange={() => { setPreview(false); setCopied(false); setError(null); setWarning(null); }}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-600 mb-1" htmlFor="senderName">발신인 이름 *</label>
              <input
                id="senderName"
                type="text"
                value={senderName}
                onChange={e => setSenderName(e.target.value)}
                placeholder="홍길동"
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1" htmlFor="senderAddress">발신인 주소</label>
              <input
                id="senderAddress"
                type="text"
                value={senderAddress}
                onChange={e => setSenderAddress(e.target.value)}
                placeholder="서울특별시 강남구..."
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-slate-600 mb-1" htmlFor="receiverName">수신인 이름 *</label>
              <input
                id="receiverName"
                type="text"
                value={receiverName}
                onChange={e => setReceiverName(e.target.value)}
                placeholder="김철수"
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-600 mb-1" htmlFor="receiverAddress">수신인 주소</label>
              <input
                id="receiverAddress"
                type="text"
                value={receiverAddress}
                onChange={e => setReceiverAddress(e.target.value)}
                placeholder="서울특별시 서초구..."
                className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-600 mb-1" htmlFor="title">제목 *</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="채무 이행 촉구 내용증명"
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-600 mb-1" htmlFor="body">본문 *</label>
            <textarea
              id="body"
              value={body}
              onChange={e => setBody(e.target.value)}
              rows={6}
              placeholder="거래 날짜와 약속 내용, 지금까지 이행된 부분, 남은 요구와 회신 희망일을 차례로 적으세요."
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none resize-y glassmorphism glass-panel"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-600 mb-1" htmlFor="sendDate">발신일 *</label>
            <input
              id="sendDate"
              type="date"
              value={sendDate}
              onChange={e => setSendDate(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white border border-slate-200 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        </div>

        {error && <p className="text-red-500 text-sm mt-3 mb-0">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mt-3 mb-0">{warning}</p>}
        <button
          data-calculate
          onClick={handlePreview}
          className="w-full mt-6 py-3 rounded-lg font-semibold text-slate-900"
          style={{ backgroundColor: category.color }}
        >
          미리보기
        </button>
      </div>

      {preview && (
        <div className="premium-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-slate-900">내용증명 미리보기</h3>
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors glassmorphism glass-panel"
            >
              {copied ? '복사됨!' : '복사'}
            </button>
          </div>

          <div className="p-6 rounded-lg bg-white text-slate-900 font-mono text-sm whitespace-pre-wrap leading-relaxed glassmorphism glass-panel">
            {generateText()}
          </div>

          <div className="mt-4 p-3 rounded-lg bg-yellow-50 border border-yellow-300">
            <p className="text-sm text-yellow-800">
              수신인 1명에게 창구에서 발송할 때는 내용문서 원본 1통과 등본 2통을 준비하세요. 우편법 시행규칙 제48조에 따른 안내입니다.
            </p>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-teal-50 border border-blue-200">
            <p className="text-sm font-semibold text-teal-900 mb-1">법적 효력 안내</p>
            <ul className="text-xs text-blue-700 space-y-1 list-disc pl-4">
              <li>우체국은 발송한 문서의 내용과 시점을 증명합니다. 적힌 사실이 맞는지까지 확인하지는 않습니다.</li>
              <li><strong>도달주의</strong>: 의사표시는 상대방에게 도달한 때 효력이 발생합니다 (민법 제111조).</li>
              <li><strong>소멸시효 중단</strong>: 최고에 해당하더라도 <strong>6개월 이내에 재판상 청구·압류 등</strong>을 하지 않으면 시효중단 효력이 없습니다 (민법 제174조).</li>
            </ul>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">법적 근거: 우편법 시행규칙 제25조 (내용증명 우편), 민법 제111조 (의사표시 효력발생시기), 민법 제174조 (최고와 소멸시효)</p>
          </div>
        </div>
      )}

      <div className="premium-card p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">내용증명 발송 방법</h2>
        <ol className="space-y-3">
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#3b82f6' }}>1</span>
            <span className="text-sm text-slate-600">같은 내용 3부 작성 (발신인·수신인·우체국 보관)</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#3b82f6' }}>2</span>
            <span className="text-sm text-slate-600">가까운 우체국 방문, 내용증명 접수</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#3b82f6' }}>3</span>
            <span className="text-sm text-slate-600">배달일과 수취인 확인이 필요하면 배달증명도 신청</span>
          </li>
          <li className="flex gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-slate-900" style={{ backgroundColor: '#3b82f6' }}>4</span>
            <span className="text-sm text-slate-600">접수 영수증과 등기번호, 발송 문서 보관</span>
          </li>
        </ol>
      </div>

      {(preview) && <ActionInsight calculatorId="certified-letter" />}
    </CalculatorLayout>
  );
}
