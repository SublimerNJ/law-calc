'use client';

import { useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { ActionInsight } from '@/components/ui/ActionInsight';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';
import { determineOrder, type HeirGroup } from '@/lib/calc/inheritance-order';

const tool = TOOLS.find(t => t.id === 'inheritance-order')!;
const category = CATEGORIES.find(c => c.id === 'family')!;

export default function InheritanceOrderPage() {
  const [hasSpouse, setHasSpouse] = useState(false);
  const [numChildren, setNumChildren] = useState(0);
  const [numGrandchildren, setNumGrandchildren] = useState(0);
  const [numParents, setNumParents] = useState(0);
  const [numSiblings, setNumSiblings] = useState(0);
  const [hasExtended, setHasExtended] = useState(false);
  const [results, setResults] = useState<HeirGroup[] | null>(null);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleDetermine = () => {
    setError('');
    setWarning('');

    if (![numChildren, numGrandchildren, numParents, numSiblings].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 10_000)) {
      setError('각 인원은 0 이상 10,000 이하 정수로 입력하세요.');
      setResults(null);
      return;
    }

    const totalHeirs = numChildren + numGrandchildren + numParents + numSiblings;
    if (totalHeirs > 20) {
      setWarning('상속인이 20명을 초과합니다. 입력값을 확인해주세요.');
    }

    setResults(
      determineOrder(hasSpouse, numChildren, numGrandchildren, numParents, numSiblings, hasExtended)
    );
  };

  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setHasSpouse(!i);
      setNumChildren(i ? 1 : 2);
      setNumGrandchildren(i ? 2 : 0);
      setNumParents(i ? 0 : 1);
      setNumSiblings(0);
      setHasExtended(false);
      setResults(null);
      setError('');
      setWarning('');
    }}>
      <div className="premium-card p-6 mb-4" onChange={() => { setResults(null); setError(''); setWarning(''); }}>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">가족 구성 입력</h2>
        <p className="mb-4 text-sm text-slate-700">손자녀는 먼저 사망한 자녀가 1명이고 그 배우자가 대습하지 않는 경우만 입력하세요. 여러 자녀의 자녀가 함께 대습한다면 가계별로 따로 확인해야 합니다. 부모가 모두 사망했다면 조부모 등 선순위 직계존속도 확인하세요.</p>

        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hasSpouse}
              onChange={e => setHasSpouse(e.target.checked)}
              className="accent-[#ec4899]"
            />
            <span className="text-sm text-slate-600">배우자 생존 <span className="text-xs text-slate-400">(선택)</span></span>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="inheritance-order-1" className="block text-sm text-slate-600 mb-2">생존 자녀 수 <span className="text-xs text-slate-400">(선택, 기본 0)</span></label>
            <input
              id="inheritance-order-1"
              type="number"
              min={0}
              max={10000}
              value={numChildren}
              onChange={e => setNumChildren(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
          <div>
            <label htmlFor="inheritance-order-2" className="block text-sm text-slate-600 mb-2">
              먼저 사망한 자녀 1명의 자녀 수 <span className="text-xs text-gray-600">(대습상속)</span> <span className="text-xs text-slate-400">(선택, 기본 0)</span>
            </label>
            <input
              id="inheritance-order-2"
              type="number"
              min={0}
              max={10000}
              value={numGrandchildren}
              onChange={e => setNumGrandchildren(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="inheritance-order-3" className="block text-sm text-slate-600 mb-2">가장 가까운 직계존속 수 <span className="text-xs text-slate-400">(선택, 기본 0)</span></label>
            <input
              id="inheritance-order-3"
              type="number"
              min={0}
              max={10000}
              value={numParents}
              onChange={e => setNumParents(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
          <div>
            <label htmlFor="inheritance-order-4" className="block text-sm text-slate-600 mb-2">형제자매 수 <span className="text-xs text-slate-400">(선택, 기본 0)</span></label>
            <input
              id="inheritance-order-4"
              type="number"
              min={0}
              max={10000}
              value={numSiblings}
              onChange={e => setNumSiblings(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:border-teal-700 focus:outline-none glassmorphism glass-panel"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hasExtended}
              onChange={e => setHasExtended(e.target.checked)}
              className="accent-[#ec4899]"
            />
            <span className="text-sm text-slate-600">4촌 이내 방계혈족 존재 <span className="text-xs text-slate-400">(선택)</span></span>
          </label>
        </div>

        {error && <p role="alert" className="text-red-700 text-sm mb-3">{error}</p>}
        {warning && <p className="text-orange-500 text-sm mb-3">{warning}</p>}

        <button data-calculate
          onClick={handleDetermine}
          className="w-full py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: category.color }}
        >
          상속순위 확인
        </button>
      </div>

      {results !== null && (
        <>
        <div className="premium-card p-6 mb-4">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">상속순위 결과</h2>

          <div className="space-y-3">
            {results.map((heir, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 p-3 rounded-lg${!heir.isInheriting && heir.label === '상속인 없음' ? ' border border-orange-200 bg-orange-50' : ''}`}
                style={heir.label !== '상속인 없음' ? {
                  backgroundColor: heir.isInheriting ? `${category.color}15` : 'rgba(107,114,128,0.1)',
                  borderTop: '2px solid #0f766e',
                } : undefined}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {heir.rank > 0 && (
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: heir.isInheriting ? category.color : '#4b5563',
                          color: '#fff',
                        }}
                      >
                        {heir.rank}순위
                      </span>
                    )}
                    <span className={`text-sm font-semibold ${heir.isInheriting ? 'text-slate-900' : heir.label === '상속인 없음' ? 'text-orange-600' : 'text-gray-500'}`}>
                      {heir.label}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{heir.reason}</p>
                </div>
                {heir.label !== '상속인 없음' && (
                  <div className="text-right">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: heir.isInheriting ? category.color : '#6b7280' }}
                    >
                      {heir.share}
                    </span>
                    <p className="text-xs mt-0.5" style={{ color: heir.isInheriting ? '#34d399' : '#ef4444' }}>
                      {heir.isInheriting ? '상속' : '제외'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-gray-500">
              법적 근거: 민법 제1000조(상속순위), 제1003조(배우자상속), 제1009조(법정상속분), 제1001조(대습상속)
            </p>
          </div>

          <div className="mt-2">
            <p className="text-xs text-gray-600">
              본 판별기는 참고용입니다. 실제 상속 문제는 변호사 상담을 권장합니다.
            </p>
          </div>
        </div>

        <ActionInsight calculatorId="inheritance-order" />
        </>
      )}

      {/* Static reference section */}
      <div className="premium-card p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">상속순위 안내</h3>
        <div className="space-y-2 text-xs text-slate-600">
          <p><strong className="text-slate-600">1순위:</strong> 직계비속 (자녀, 손자녀) - 배우자와 공동상속 (배우자는 공동상속인 1명 몫의 1.5배)</p>
          <p><strong className="text-slate-600">2순위:</strong> 직계존속 (부모, 조부모) - 배우자와 공동상속 (배우자는 공동상속인 1명 몫의 1.5배)</p>
          <p><strong className="text-slate-600">3순위:</strong> 형제자매</p>
          <p><strong className="text-slate-600">4순위:</strong> 4촌 이내 방계혈족</p>
          <p className="pt-2 border-t border-slate-200">
            <strong className="text-slate-600">대습상속이란?</strong> 상속인이 될 직계비속이 상속 개시 전에 사망한 경우,
            그 직계비속(손자녀 등)이 사망한 상속인의 순위를 대신하여 상속받는 제도입니다 (민법 제1001조).
          </p>
        </div>
      </div>
    </CalculatorLayout>
  );
}
