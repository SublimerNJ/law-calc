import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '개인정보처리방침 (Privacy Policy) | law-calc.kr 법률 계산기',
  description: 'law-calc.kr 법률 계산기의 개인정보처리방침입니다. 구글 애드센스 쿠키 및 광고 게재에 대한 안내를 포함합니다.',
  alternates: { canonical: 'https://law-calc.kr/privacy' },
};

export default function PrivacyPage() {
  return (
    <article className="wrap section-pad info-page">
      <div className="mb-12 border-b border-slate-200 pb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">개인정보처리방침 (Privacy Policy)</h1>
        <p className="text-sm text-slate-500">최종 수정일: 2026년 12월 28일</p>
      </div>

      <div className="space-y-12 text-slate-700 text-[15px] leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제1조 (개인정보의 처리 목적)</h2>
          <p>
            law-calc.kr (이하 &quot;본 사이트&quot;)은 법률 계산기 서비스 제공을 목적으로 운영됩니다.
            본 사이트는 <strong>이용자의 민감한 개인정보를 별도로 수집하거나 데이터베이스에 저장하지 않습니다.</strong> 
            모든 계산은 이용자의 브라우저 내에서 클라이언트 사이드 스크립트(JavaScript)를 통해 처리되며, 
            입력된 금액, 소득, 사실관계 등의 데이터는 서버로 전송되거나 기록되지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제2조 (Google 애드센스 및 광고 게재와 쿠키 사용)</h2>
          <p className="mb-3">
            본 사이트는 무료 서비스 유지를 위해 Google AdSense를 비롯한 제3자 광고 업체의 광고를 게재할 수 있습니다. 
            이 과정에서 맞춤형 광고 제공을 위해 쿠키(Cookie) 및 웹 비컨(Web Beacons)이 사용될 수 있습니다.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-100 glassmorphism glass-panel">
            <li>Google을 포함한 제3자 공급업체는 쿠키를 사용하여 사용자가 본 사이트 또는 다른 웹사이트를 이전에 방문한 이력을 기반으로 광고를 게재합니다.</li>
            <li>Google과 파트너는 이전 방문 기록을 바탕으로 광고를 게재하기 위해 광고 쿠키를 사용할 수 있습니다. <a href="https://policies.google.com/technologies/partner-sites?hl=ko" className="underline text-teal-800">Google의 파트너 사이트 데이터 처리 안내</a>에서 자세한 내용을 확인하세요.</li>
            <li>맞춤 광고는 <a href="https://myadcenter.google.com/" className="underline text-teal-800">Google 광고 설정</a>에서 관리할 수 있습니다. 다른 광고 사업자의 설정은 <a href="https://optout.aboutads.info/" className="underline text-teal-800">YourAdChoices</a>에서 확인할 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제3조 (웹 로그 분석 및 트래픽 분석)</h2>
          <p>
            측정 기능이 설정된 경우 Google Analytics를 통해 방문 페이지, 접속 시각, 기기 및 브라우저 정보와 이용 통계를 처리할 수 있습니다. 브라우저에서 쿠키 권한을 조정할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제4조 (개인정보의 제3자 제공 및 위탁)</h2>
          <p className="mb-3">
            계산기에 입력한 금액·기간·사실관계는 본 사이트 서버에 저장하지 않으며, 운영자가 그 입력값을 제3자에게 넘기지 않습니다.
            다만 아래 제3자는 서비스 이용 과정에서 접속정보·쿠키를 독자적으로 처리할 수 있습니다.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-100">
            <li>Google AdSense: 광고 게재·측정용 쿠키, 웹 비콘, 기기·브라우저 정보</li>
            <li>Google Analytics: 환경변수로 측정 ID가 설정된 경우에만 로드되며, IP·브라우저·방문 페이지 등 이용 기록을 수집할 수 있습니다</li>
            <li>수사기관이 법령에 따른 절차로 요구하는 경우</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제5조 (이용자의 권리와 의무)</h2>
          <p>
            이용자는 언제든지 자신의 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다. 
            쿠키 저장을 거부할 경우 맞춤형 광고 제공이 제한될 수 있으나, <strong>법률 계산기 기능은 동일하게 무료로 이용할 수 있습니다.</strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제6조 (개인정보 보호책임자 및 문의처)</h2>
          <p>
            본 사이트의 개인정보 처리와 관련한 불만, 불법 광고 신고, 또는 쿠키 정책에 관한 문의 사항은 아래의 연락처로 접수해 주시기 바랍니다.
          </p>
          <div className="mt-4 p-4 bg-teal-900 text-white rounded-lg">
            <p className="font-medium mb-1">law-calc.kr 개인 운영자</p>
            <p className="text-slate-300 font-mono">이메일: sublimernj@gmail.com</p>
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4">제7조 (브라우저 기반 계산 데이터에 대한 안내)</h2>
          <p className="mb-3">
            홈에서 입력한 비교 금액은 같은 탭에서 상세 비교표를 열면 이어집니다. 사이트는 이 값을 주소나 별도 데이터베이스에 기록하지 않습니다. 페이지를 새로 불러오면 비교표는 기본 예시로 돌아갑니다. 직접 인쇄하거나 PDF로 저장한 자료와 복사한 문안에는 입력한 금액이 남을 수 있습니다.
          </p>
          <p className="mb-3">
            메일 앱에서 제보를 직접 보내면 운영자는 회신 주소와 본문 등 사용자가 발송한 내용을 받습니다. 오류 확인과 회신에 필요한 정보만 보내 주세요. 문의 메일의 삭제 요청은 위 운영자 이메일로 보내실 수 있습니다.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-600 bg-slate-50 p-6 rounded-xl border border-slate-100 glassmorphism glass-panel">
            <li>민감한 주민번호·계좌번호 등 불필요한 개인정보는 입력하지 마세요.</li>
            <li>공용 기기 사용 후에는 브라우저 기록/자동완성 정보를 점검하세요.</li>
            <li>광고 개인화 설정은 Google My Ad Center에서 언제든 변경할 수 있습니다.</li>
          </ul>
        </section>

      </div>
    </article>
  );
}
