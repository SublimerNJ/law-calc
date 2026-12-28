'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ActionInsight } from '@/components/ui/ActionInsight';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { TOOLS, CATEGORIES } from '@/lib/tools-data';

const tool = TOOLS.find(t => t.id === 'public-defender')!;
const category = CATEGORIES.find(c => c.id === 'misc')!;
const grounds = [
  '구속된 피고인',
  '미성년자',
  '만 70세 이상',
  '듣는 것과 말하는 것 모두에 장애가 있음',
  '심신장애가 의심됨',
  '사형·무기 또는 단기 3년 이상 징역이나 금고에 해당하는 사건으로 기소됨',
];

export default function PublicDefenderPage() {
  const [question, setQuestion] = useState('');
  const [ground, setGround] = useState('');
  const field = 'block w-full mt-2 rounded-lg border border-slate-300 p-3 text-base';
  return (
    <CalculatorLayout tool={tool} category={category} onExample={(i) => {
      setQuestion(i === 0 ? 'mandatory' : 'request');
      setGround(i === 0 ? '3' : '');
    }}>
      <div className="space-y-5 text-sm text-slate-800">
        <label className="block">
          기소 후 재판 중인 피고인에게 해당하는 상황
          <select className={field} value={question} onChange={e => { setQuestion(e.target.value); setGround(''); }}>
            <option value="">상황을 선택하세요</option>
            <option value="mandatory">변호인이 없어 법원의 직권 선정 사유를 확인하고 싶습니다</option>
            <option value="request">형편상 변호인을 선임하기 어렵습니다</option>
            <option value="protection">재판을 이해하거나 직접 방어하기 어렵습니다</option>
            <option value="other">이미 변호인이 있거나 수사 단계입니다</option>
          </select>
        </label>
        {question === 'mandatory' && (
          <label className="block">직권 선정 사유
            <select className={field} value={ground} onChange={e => setGround(e.target.value)}>
              <option value="">사유를 선택하세요</option>
              {grounds.map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
              <option value="other">해당 사유 없음 또는 잘 모름</option>
            </select>
          </label>
        )}
        <div aria-live="polite" className="rounded-xl bg-slate-50 p-4 leading-relaxed">
          {!question && <p>선택하면 확인할 조항과 재판부에 문의할 내용을 보여 드립니다.</p>}
          {question === 'mandatory' && !ground && <p>직권 선정 사유를 선택해 주세요.</p>}
          {question === 'mandatory' && ground && (ground === 'other'
            ? <p>제1항에 해당하는 사유가 없다면 제2항의 청구나 제3항의 권리보호 사유도 확인하세요.</p>
            : <p><strong>형사소송법 제33조 제1항 제{ground}호</strong><br />{grounds[Number(ground) - 1]}에 해당하고 변호인이 없으면 법원이 직권으로 선정해야 합니다. 담당 재판부에 선정 여부와 연락 방법을 확인하세요.</p>)}
          {question === 'request' && <p><strong>형사소송법 제33조 제2항</strong><br />빈곤 등으로 변호인을 선임할 수 없는 피고인이 청구하면 법원이 변호인을 선정해야 합니다. 사건번호를 준비하고 재판부에 청구서와 소명 자료를 문의하세요.</p>}
          {question === 'protection' && <p><strong>형사소송법 제33조 제3항</strong><br />법원이 나이·지능·교육 정도 등을 고려해 권리보호에 필요하다고 인정하면 피고인의 명시적 의사에 반하지 않는 범위에서 선정해야 합니다. 공소장을 읽거나 절차를 이해하기 어려운 사정을 구체적으로 설명하세요.</p>}
          {question === 'other' && <p>이 화면만으로 선정 가능성을 판단하기 어렵습니다. 현재 절차와 변호인 선임 상태를 담당 기관에 알리고 해당 단계의 지원 방법을 확인하세요.</p>}
        </div>
        <Link href="/tools/misc/legal-aid" className="block text-teal-800 underline">대한법률구조공단의 상담과 소송대리 기준 확인</Link>
      </div>
      {(question === 'request' || question === 'protection' || (question === 'mandatory' && ground)) && <ActionInsight calculatorId="public-defender" />}
    </CalculatorLayout>
  );
}
