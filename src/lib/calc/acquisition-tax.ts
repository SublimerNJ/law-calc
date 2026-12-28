export type PropertyType = 'house' | 'land' | 'building' | 'commercial';
export type HouseCount = '1' | '2' | '3' | '4plus';

export function calculateAcquisitionTax(
  price: number,
  propertyType: PropertyType,
  houseCount: HouseCount,
  overStandardSize: boolean,
  adjustedArea: boolean,
) {
  // 서울시 ETAX의 일반 유상취득 표. 세율은 1만분율로 반올림한 뒤 원 단위로 산출한다.
  const house = propertyType === 'house';
  let rate: number;
  if (!house) rate = 400;
  else if (houseCount === '4plus' || (adjustedArea && houseCount === '3')) rate = 1200;
  else if (houseCount === '3' || (adjustedArea && houseCount === '2')) rate = 800;
  else if (price <= 600_000_000) rate = 100;
  else if (price >= 900_000_000) rate = 300;
  else rate = Math.round((price - 450_000_000) / 1_500_000);

  const ruralRate = house && !overStandardSize ? 0 : rate === 1200 ? 100 : rate === 800 ? 60 : 20;
  const acquisitionTax = Math.floor(price * rate / 10000);
  const ruralSpecialTax = Math.floor(price * ruralRate / 10000);
  const localEducationTax = rate <= 300 ? Math.floor(acquisitionTax / 10) : Math.floor(price * 40 / 10000);
  return {
    acquisitionPrice: price,
    taxRate: rate / 10000,
    acquisitionTax,
    ruralSpecialTax,
    localEducationTax,
    total: acquisitionTax + ruralSpecialTax + localEducationTax,
  };
}
