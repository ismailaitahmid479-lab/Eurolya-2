export interface ServerProduct {
  id: string;
  handle: string;
  brand: string;
  name: string;
  volume: string;
  unitPriceCents: number;
  description: string;
  image: string;
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 49000; // 490 MAD
export const STANDARD_SHIPPING_COST_CENTS = 3900;   // 39 MAD
export const MAX_ITEM_QUANTITY = 20;

export const SERVER_CATALOG: ServerProduct[] = [
  {
    id: 'gel-riz-brun',
    handle: 'gel-exfoliant-visage-au-riz-brun-hydratant-et-lissant',
    brand: 'YCHZ',
    name: 'جل مقشر للوجه بالأرز الأسمر',
    volume: '50 g',
    unitPriceCents: 19000,
    description: 'يزيل الخلايا الميتة بلطف بفضل ماء نخالة الأرز الأسمر والنياسيناميد.',
    image: '/src/assets/real-products/gel-riz-brun-1.webp',
  },
  {
    id: 'serum-retinal',
    handle: 'serum-visage-retinal-lissant',
    brand: 'medicube',
    name: 'سيروم الريتينال المُنَعِّم للوجه',
    volume: '15 ml',
    unitPriceCents: 26900,
    description: 'معزّز للامتلاء والملمس بـ 0.15% ريتينال ومركب 4X-Retinoid و5% فوليوفيلين.',
    image: '/src/assets/real-products/serum-retinal-1.webp',
  },
  {
    id: 'serum-retinol',
    handle: 'serum-visage-au-retinol-1',
    brand: 'celimax',
    name: 'سيروم الريتينول لشد البشرة',
    volume: '15 ml',
    unitPriceCents: 29000,
    description: 'عناية لشد البشرة Retinol Shot بـ 0.1% ريتينول، 9 ببتيدات و1% بانثينول.',
    image: '/src/assets/real-products/serum-retinol-1.webp',
  },
  {
    id: 'creme-eclat',
    handle: 'creme-hydratante-eclaircissante-pores-et-taches',
    brand: 'celimax',
    name: 'كريم مرطب ومفتّح للبشرة',
    volume: '35 ml',
    unitPriceCents: 26000,
    description: 'يوحّد لون البشرة ويقلل مظهر المسام بـ 5% نياسيناميد و5% حمض الترانيكساميك.',
    image: '/src/assets/real-products/creme-eclat-1.webp',
  },
  {
    id: 'masque-collagene',
    handle: 'masque-de-nuit-au-collagene',
    brand: 'medicube',
    name: 'ماسك الكولاجين الليلي',
    volume: '75 ml',
    unitPriceCents: 32000,
    description: 'ماسك غني بالكولاجين والنياسيناميد والسيراميد NP مع فرشاة تطبيق من السيليكون.',
    image: '/src/assets/real-products/masque-collagene-1.webp',
  },
  {
    id: 'baume-pdrn',
    handle: 'baume-multi-volume-collagene-pdrn',
    brand: 'medicube',
    name: 'بلسم الكولاجين الوردي PDRN متعدد الاستخدامات',
    volume: '10 g',
    unitPriceCents: 24900,
    description: 'ستيك عملي بالكولاجين وPDRN و5% فوليوفيلين لإشراقة ممتلئة طوال اليوم.',
    image: '/src/assets/real-products/baume-pdrn-1.webp',
  },
  {
    id: 'gel-acide-mandelique',
    handle: 'gel-nettoyant-exfoliant-acide-mandelique-hllozzi',
    brand: 'Hllozzi',
    name: 'جل منظف ومقشر بحمض الماندليك',
    volume: '100 g',
    unitPriceCents: 17900,
    description: 'ينظّف المسام بعمق ويقشّر البشرة بلطف بحمض الماندليك ليتركها ناعمة ومرطّبة.',
    image: '/src/assets/images/gel_mandelic_packshot_1798569988807.jpg',
  },
];

export const ADMIN_EMAIL = 'ismailaitahmid479@gmail.com';
