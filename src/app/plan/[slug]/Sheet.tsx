'use client';
import { useState } from 'react';
import { compute, events, examples, lawLink, money, schedule, type EventKey, type Plan } from '@/lib/plans';
import { TOOL_QUALITY } from '@/lib/tool-quality';
import Checklist from '@/components/cases/Checklist';

function References({ legal, fees = false }: { legal: string[]; fees?: boolean }) {
  const sources = legal.map((label) => ({ label, url: lawLink(label) }));
  if (fees) sources.push(...TOOL_QUALITY['lawsuit-cost'].sources.filter((s) => s.label.includes('송달료')));
  return (
    <section className="report-sources">
      <h2>확인할 근거</h2>
      {sources.map((s) => (
        <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
          {s.label}
          <span className="hidden print:inline">　{s.url}</span>
        </a>
      ))}
    </section>
  );
}
function PrintReport() {
  return (
    <button type="button" onClick={() => window.print()} className="report-print print:hidden">
      보고서 인쇄·PDF 저장
    </button>
  );
}
function display(value: string, unit: string) {
  return unit === '선택'
    ? value === '1'
      ? '있음'
      : '없음'
    : unit === '날짜'
      ? value
      : Number(value).toLocaleString('ko-KR') + unit;
}
export function PlanSheet({ plan }: { plan: Plan }) {
  const [data, setData] = useState(() => examples(plan));
  const [sample, setSample] = useState(true);
  let result: ReturnType<typeof compute> | undefined, error;
  try {
    result = compute(plan.id, data);
  } catch (e) {
    error = e instanceof Error ? e.message : '입력값을 확인하세요.';
  }
  return (
    <>
      <div className="plan-grid">
        <section className="plan-fields">
          <div className="flex justify-between items-center mb-2">
            <h2>{sample ? '가상 예시' : '입력 조건'}</h2>
            <button
              type="button"
              className="text-sm py-2 text-teal-900 underline underline-offset-4 print:hidden"
              onClick={() => {
                setData(examples(plan));
                setSample(true);
              }}
            >
              예시로 초기화
            </button>
          </div>
          {plan.fields.map(([k, label, , unit = '원']) => {
            const update = (value: string) => {
              setData({ ...data, [k]: value });
              setSample(false);
            };
            const amount = unit === '원';
            const value =
              amount && /^\d+$/.test(data[k]) && Number.isSafeInteger(+data[k])
                ? Number(data[k]).toLocaleString('ko-KR')
                : data[k];
            return (
              <label key={k}>
                <span>{label}</span>
                {unit === '선택' ? (
                  <select value={data[k]} onChange={(e) => update(e.target.value)} className="print:hidden">
                    <option value="1">있음</option>
                    <option value="0">없음</option>
                  </select>
                ) : (
                  <span className="plan-entry print:hidden">
                    <input
                      type={unit === '날짜' ? 'date' : 'text'}
                      inputMode={unit === '날짜' ? undefined : amount ? 'numeric' : 'decimal'}
                      autoComplete="off"
                      value={value}
                      name={k}
                      onFocus={(e) => {
                        if (e.currentTarget.type === 'text') e.currentTarget.select();
                      }}
                      maxLength={20}
                      onChange={(e) => update(amount ? e.target.value.replaceAll(',', '') : e.target.value)}
                    />
                    {unit !== '날짜' && <span>{unit}</span>}
                  </span>
                )}
                <strong className="hidden print:block">{result ? display(data[k], unit) : data[k]}</strong>
              </label>
            );
          })}
        </section>
        <section className="plan-result" aria-live="polite">
          {result ? (
            <>
              <h2>{result.label}</h2>
              <output>{money(result.value)}</output>
              <dl>
                {result.rows.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p>{result.explanation}</p>
              <PrintReport />
            </>
          ) : (
            <p role="alert">{error}</p>
          )}
        </section>
      </div>
      <section className="plan-note">
        <h2>{plan.topic} 계산 전제</h2>
        <p>{plan.scope}</p>
      </section>
      <References legal={plan.legal} fees={plan.id === 'lawsuit' || plan.id === 'deposit'} />
    </>
  );
}
export function Timeline() {
  const [key, setKey] = useState<EventKey>('order');
  const [start, setStart] = useState('');
  const event = events[key];
  let result, error;
  if (start)
    try {
      result = schedule(key, start);
    } catch (e) {
      error = e instanceof Error ? e.message : '날짜를 다시 확인하세요.';
    }
  return (
    <>
      <div className="plan-grid">
        <section className="plan-fields">
          <h2>사건과 기준일</h2>
          <label>
            절차 선택
            <select
              value={key}
              onChange={(e) => {
                setKey(e.target.value as EventKey);
                setStart('');
              }}
            >
              {Object.entries(events).map(([id, e]) => (
                <option value={id} key={id}>
                  {e.title}
                </option>
              ))}
            </select>
          </label>
          <label>
            {event.label}
            <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          </label>
          <Checklist key={key} title="제출 전 점검" items={event.docs} />
        </section>
        <section className="plan-result" aria-live="polite">
          <h2>{event.title}</h2>
          {result ? (
            <>
              <output>{result.deadline}</output>
              <div>{result.covered ? '주말·공휴일을 반영한 예상 말일' : '토·일요일만 반영한 예상 말일'}</div>
              <dl>
                <div>
                  <dt>기준일 · 초일 제외</dt>
                  <dd>{start}</dd>
                </div>
                <div>
                  <dt>자료 점검일 · 원래 말일 7일 전</dt>
                  <dd>{result.prepare}</dd>
                </div>
                <div>
                  <dt>법정 기간</dt>
                  <dd>{event.months ? event.months + '개월' : '2주'}</dd>
                </div>
                {result.deadline !== result.raw && (
                  <div>
                    <dt>원래 달력상 말일</dt>
                    <dd>{result.raw}</dd>
                  </div>
                )}
              </dl>
              <p>
                {result.covered
                  ? '2026~2027년 공휴일과 대체공휴일을 적용했습니다. 추가로 지정되는 임시공휴일은 제외합니다.'
                  : '2026~2027년 범위를 벗어나 공휴일은 보정하지 않았습니다.'}{' '}
                관할 법원에서 최종 기한을 확인하세요.
              </p>
              <PrintReport />
            </>
          ) : (
            <p>{error || event.label + '을 선택하면 준비일과 달력상 말일이 표시됩니다.'}</p>
          )}
        </section>
      </div>
      <section className="plan-note">
        <h2>날짜를 읽는 법</h2>
        <p>
          통상적인 초일 불산입을 전제로 주·월 단위로 셉니다. 기간이 오전 0시부터 시작하거나 특별 규정이 있는
          경우에는 달라질 수 있습니다. 말일이 토요일 또는 공휴일이면 다음 날로 넘어갑니다. 전자송달은 안내 문자를
          받은 날짜와 법적으로 송달된 날짜를 구분하세요.
        </p>
      </section>
      <References
        legal={[event.law, '민법 제157조', '민법 제160조', '민법 제161조', '공휴일에 관한 법률 제2조']}
      />
      <div className="report-sources">
        <h2>우주항공청 월력요항</h2>
        <a href="https://www.kasa.go.kr/prog/bbsArticle/BBSMSTR_000000000010/view.do?bbsId=BBSMSTR_000000000010&nttId=B000000001860Pe2zT3">
          2026년 공휴일
        </a>
        <a href="https://www.kasa.go.kr/bbs/BBSMSTR_000000000018/B000000003234Li6nD2.do">2027년 공휴일</a>
      </div>
    </>
  );
}
