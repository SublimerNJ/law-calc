import { calculateGeneralDamages } from '../calc/damages-general';
import { calculateLostIncome } from '../calc/lost-income';
import { calculateMedicalPropertyDamage } from '../calc/medical-malpractice';
import type { CaseNote } from './types';

export const damagesCases: CaseNote[] = [
  {
    slug: 'lost-income-night-pay',
    title: '교통사고로 일을 쉬면 야간수당도 일실수입에 들어갈까',
    summary:
      '버스 기사가 받던 야간수당과 휴일수당을 두고 대법원은 사고가 없었다면 앞으로도 받을 수 있었는지 따졌습니다.',
    court: '대법원',
    docket: '2024다284302',
    decided: '2025-01-09',
    toolId: 'lost-income',
    facts:
      '교통사고로 다친 버스 기사가 휴직했다가 복직했습니다. 회사는 오전조에 야간근로 2시간, 오후조에 3시간을 인정해 근무 일수에 따라 수당을 줬습니다. 기사는 사고 전에도 복직 후에도 이 방식으로 야간수당을 받았습니다. 원심은 기본급과 상여금만 반영했고, 복직 뒤 2022년 4월에 이미 오른 기본급도 2023년 5월분부터 적용했습니다.',
    holding:
      '대법원은 운전직 임금산정표와 실제 지급 내역을 함께 봤습니다. 교대근무에 따라 반복해서 받던 야간수당은 앞으로도 일정 범위에서 받을 가능성이 충분했습니다. 반면 사고 전 3개월치만 확인되고 금액도 들쑥날쑥한 휴일수당은 자료가 부족했습니다. 인상된 기본급은 2022년 4월부터 반영해야 한다며 일실수입 등 소극적 손해에 관한 원고 패소 부분을 파기하고 다시 심리하도록 했습니다.',
    caution:
      '사고 전 급여명세서에 한 번 찍힌 수당을 전부 더하거나, 반대로 금액이 매달 다르다고 모두 뺄 수는 없습니다. 근무표에 따라 달라지는 임금인지, 영수증을 내고 돌려받는 실비인지 구분하세요. 도중에 임금이 올랐다면 인상 전후 기간도 나눠야 합니다.',
    evidence: [
      '사고 전과 복직 후의 월별 급여명세서에서 기본급과 수당이 달라진 달을 표시합니다.',
      '근무조별 야간시간과 지급 단가가 적힌 임금산정표를 확보합니다.',
      '배차표와 출퇴근 기록을 대조해 실제 근무 횟수와 지급액이 맞는지 확인합니다.',
      '입퇴원 확인서와 휴직·복직 발령으로 실제 일을 못 한 기간을 구분합니다.',
    ],
    sources: [
      { label: '대법원 2024다284302 판결 전문', url: 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=609441' },
    ],
    lab: {
      setup:
        '가상 사례입니다. 40세 근로자가 치료 중 전혀 일할 수 없고 이후 완전히 회복합니다. 월 기본급 300만 원에 매달 야간수당 30만 원을 더할 때와 뺄 때를 비교합니다. 피해자 과실은 없습니다.',
      input: '전혀 일하지 못한 기간',
      unit: '개월',
      min: 1,
      max: 24,
      initial: 6,
      step: 1,
      options: ['기본급만 반영', '야간수당 포함'],
      explain:
        '매월 잃는 소득을 연 5%의 월별 호프만 방식으로 사고 당시 가치로 환산합니다. 그래서 두 금액의 차이는 수당 30만 원에 개월 수를 곱한 값보다 작습니다. 이 예시에서는 임금 인상이 없습니다.',
      calculate(treatmentMonths) {
        const loss = (monthlyIncome: number) =>
          calculateLostIncome({
            age: 40,
            retirementAge: 65,
            treatmentMonths,
            monthlyIncome,
            disabilityRate: 0,
            faultRate: 0,
            method: 'hoffman',
          }).lostIncomeAfterFault;
        return [loss(3_000_000), loss(3_300_000)];
      },
    },
  },
  {
    slug: 'working-life-after-retirement',
    title: '회사의 정년이 60세면 일실수입도 그때까지만 인정될까',
    summary: '금형 수리공이 정년 뒤에도 일할 수 있는지와 그때도 같은 임금을 받을지를 따로 살핀 판결입니다.',
    court: '대법원',
    docket: '2019다208472',
    decided: '2021-03-11',
    toolId: 'lost-income',
    guideId: 'industrial-accident-compensation',
    facts:
      '금형을 수리하다 다친 근로자는 사고가 없었다면 만 65세까지 일했을 것이라고 주장했습니다. 원심은 사고 전 3개월의 평균임금을 월소득으로 삼고 만 60세까지만 일할 수 있다고 봤습니다. 해당 회사의 취업규칙상 정년도 재판 도중 만 60세가 되는 달의 말일로 바뀌었습니다.',
    holding:
      '대법원은 일반 육체노동자가 특별한 사정이 없으면 만 65세까지 일할 수 있다는 전원합의체 판단을 짚었습니다. 금형 수리처럼 특정한 직종은 그 직종의 고용 여건이나 근로자의 경력과 건강 등을 더 살펴야 합니다. 대법원은 일실수입과 향후치료비에 관한 근로자 패소 부분을 파기하고, 정년 뒤에도 종전 수준의 소득을 얻을 수 있을지 추가로 판단하라고 했습니다.',
    caution:
      '이 근로자가 만 65세까지 원래 급여 전액을 받는다고 확정한 판결은 아닙니다. 예컨대 정년 뒤에는 주 3일만 수리 업무를 맡는다면, 일할 수 있는 기간은 늘어도 월소득은 줄 수 있습니다. 정년 전후에 받을 금액을 따로 적어 보세요.',
    evidence: [
      '취업규칙과 단체협약에서 정년 조항의 개정일과 적용 대상을 확인합니다.',
      '같은 직종에서 정년 후 다시 채용한 사례와 채용 공고의 근무일수·임금을 비교합니다.',
      '경력증명서와 자격증으로 정년 뒤에도 활용할 수 있는 숙련 기술을 정리합니다.',
      '진료기록과 신체감정서에서 작업 자세나 중량물 취급에 관한 제한을 찾습니다.',
    ],
    sources: [
      { label: '대법원 2019다208472 판결 전문', url: 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=227739' },
      {
        label: '일반 육체노동의 가동연한에 관한 대법원 2018다248909 전원합의체 판결',
        url: 'https://www.law.go.kr/판례/(2018다248909)',
      },
    ],
    lab: {
      setup:
        '가상 사례입니다. 만 55세부터 노동능력을 20% 잃었고 전혀 일하지 못한 기간과 피해자 과실은 없습니다. 월소득이 끝까지 같다고 가정해 일할 수 있는 기간만 비교합니다.',
      input: '사고가 없었다면 벌 월소득',
      unit: '원',
      min: 1_000_000,
      max: 10_000_000,
      initial: 3_000_000,
      step: 100_000,
      options: ['만 60세까지', '만 65세까지'],
      explain:
        '월소득의 20%를 60개월 또는 120개월 동안 잃는 경우입니다. 연 5%의 월별 호프만 방식으로 사고 당시 가치를 구해, 뒤에 추가되는 5년의 손실은 앞선 5년보다 작게 계산됩니다.',
      calculate(monthlyIncome) {
        const loss = (retirementAge: number) =>
          calculateLostIncome({
            age: 55,
            retirementAge,
            monthlyIncome,
            treatmentMonths: 0,
            disabilityRate: 20,
            faultRate: 0,
            method: 'hoffman',
          }).lostIncomeAfterFault;
        return [loss(60), loss(65)];
      },
    },
  },
  {
    slug: 'seat-belt-fault',
    title: '많이 다쳤다는 이유로 안전띠를 안 맸다고 볼 수 있을까',
    summary:
      '레미콘 트럭에 추돌당한 운전자의 배상액을 원심이 10% 줄이자 대법원은 안전띠 미착용의 근거부터 살폈습니다.',
    court: '대법원',
    docket: '94다51055',
    decided: '1995-07-14',
    toolId: 'damages-general',
    facts:
      '횡단보도 앞에서 멈춘 소형 승용차를 뒤따르던 레미콘 트럭이 들이받고 승용차 위로 넘어졌습니다. 운전자는 골반 등을 다쳤습니다. 원심은 사고 경위와 부상 정도를 보고 운전자가 안전띠를 매지 않아 손해가 커졌다고 추정해 배상액에서 10%를 뺐습니다.',
    holding:
      '대법원은 안전띠를 매지 않았다는 증거가 없고 피고도 그런 주장을 하지 않았다고 지적했습니다. 트럭이 승용차를 덮칠 만큼 충격이 커서 안전띠를 맸어도 척추를 다쳤을 수 있고, 얼굴과 머리도 다치지 않았습니다. 이런 상황에서 곧바로 미착용을 추정해 과실을 인정한 판단에 문제가 있다며 재산상 손해에 관한 원고 패소 부분을 파기환송했습니다.',
    caution:
      '대법원이 피해자 과실을 0%로 확정한 것은 아닙니다. 실제로 안전띠를 매지 않았는지와 그 때문에 어느 부상이 얼마나 커졌는지를 구분해야 합니다. 안전띠와 관계없는 차량 수리비까지 같은 이유로 줄여 계산하지 않도록 손해 항목을 나누세요.',
    evidence: [
      '사고 직전 좌석과 탑승 상태가 보이는 실내 영상 원본을 보존합니다.',
      '현장 사진과 차량 파손 사진으로 충격의 방향과 차량이 찌그러진 부위를 확인합니다.',
      '구급활동일지와 초진기록에서 사고 직후 확인된 부상 부위를 찾습니다.',
      '착용 여부가 부상에 미친 영향을 다툰다면 사고 분석 자료와 의학적 소견을 구분해 모읍니다.',
    ],
    sources: [
      { label: '대법원 94다51055 판결 전문', url: 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=112201' },
    ],
    lab: {
      setup:
        '가상의 교통사고에서 치료비에 대해 피해자 과실이 없을 때와 10%라고 가정할 때를 비교합니다. 차량 수리비, 위자료, 보험사가 이미 낸 금액은 제외합니다.',
      input: '과실상계 전 치료비',
      unit: '원',
      min: 1_000_000,
      max: 50_000_000,
      initial: 5_000_000,
      step: 500_000,
      options: ['피해자 과실 0%', '피해자 과실 10%'],
      explain:
        '피해자 과실이 10%라면 치료비의 90%가 남습니다. 10%는 이 사건 원심이 택했다가 대법원이 근거를 문제 삼은 수치로, 안전띠 미착용에 일괄 적용되는 비율이 아닙니다.',
      calculate(treatmentCost) {
        const loss = (faultRatio: number) =>
          calculateGeneralDamages({
            treatmentCost,
            faultRatio,
            repairCost: 0,
            lostIncome: 0,
            otherPropertyDamage: 0,
          }).adjustedDamage;
        return [loss(0), loss(10)];
      },
    },
  },
  {
    slug: 'medical-liability-reduction',
    title: '수술에 위험이 따른다는 이유만으로 병원의 책임을 줄일 수 있을까',
    summary:
      '수술 후 호흡곤란을 호소한 환자에게 의료진이 어떻게 대응했는지, 위험을 피할 방법이 있었는지가 쟁점이었습니다.',
    court: '대법원',
    docket: '2015다55397',
    decided: '2016-06-23',
    toolId: 'medical-malpractice',
    facts:
      '수술을 마친 환자가 밤 10시 무렵부터 숨쉬기 어렵다고 호소했습니다. 자정이 지난 뒤 보호자가 코피와 호흡곤란을 알렸고 간호사도 출혈을 확인했습니다. 새벽 4시 30분 무렵 환자에게 호흡부전이 생겼습니다. 원심은 그 전까지 산소포화도가 정상 범위였던 점과 의료행위에 따르는 위험 등을 들어 병원 책임을 3분의 2로 제한했습니다.',
    holding:
      '대법원은 출혈로 기도가 막힐 위험을 예상할 수 있었고, 당시 산소포화도 수치만으로는 이산화탄소가 쌓이는 상황을 알 수 없었다는 자료에 주목했습니다. 환자 측 요인이 손해를 키웠다는 사정도 찾기 어려웠습니다. 원심이 합병증 위험과 피할 방법, 실제 처치를 더 살피지 않고 다른 의료사고의 통상적인 비율을 거론하며 책임을 줄인 점을 지적해 파기환송했습니다.',
    caution:
      '이 판결로 병원의 책임이 무조건 100%가 되지는 않습니다. 환자에게 잘못이 없어도 질병 자체의 위험 등이 손해에 기여했다면 법원이 이를 고려할 수 있습니다. 병원 책임비율을 정하는 문제와 어떤 치료비가 의료사고 때문에 추가됐는지 밝히는 문제도 구분하세요.',
    evidence: [
      '간호기록과 관찰기록으로 환자가 불편을 알린 시각과 의료진이 확인한 시각을 대조합니다.',
      '검사 결과지와 처치기록을 시간순으로 정리해 검사와 대응 사이의 간격을 확인합니다.',
      '진료기록 감정에서 예상 가능한 위험과 당시 취할 수 있던 조치에 대한 의견을 찾습니다.',
      '사고 전후의 진료비 세부내역과 향후치료비 추정서로 추가 부담한 비용을 분리합니다.',
    ],
    sources: [
      { label: '대법원 2015다55397 판결 전문', url: 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=182984' },
    ],
    lab: {
      setup:
        '별도의 가상 사례입니다. 의료사고로 다른 병원에서 추가로 지출한 치료비가 1,000만 원이고 향후치료비도 인정된다고 가정합니다. 일실수입과 위자료는 제외합니다.',
      input: '현재 가치로 환산한 향후치료비',
      unit: '원',
      min: 0,
      max: 100_000_000,
      initial: 20_000_000,
      step: 1_000_000,
      options: ['병원 책임 80%', '병원 책임 100%'],
      explain:
        '이미 쓴 치료비와 앞으로 쓸 치료비의 현재 가치를 더한 뒤 병원 책임비율을 한 번만 곱합니다. 80%와 100%는 비교용으로 정한 값이며 이 사건의 판결 결과를 뜻하지 않습니다.',
      calculate(futureTreatmentCost) {
        const loss = (responsibilityRate: number) =>
          calculateMedicalPropertyDamage({
            treatmentCost: 10_000_000,
            futureTreatmentCost,
            lostIncome: 0,
            responsibilityRate,
          }).allocatedDamage;
        return [loss(80), loss(100)];
      },
    },
  },
];
