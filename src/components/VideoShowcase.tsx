import { ArrowLeft } from 'lucide-react';
import { EurolyaProduct, formatPrice, getProductPath } from '../data/eurolyaData';

interface VideoShowcaseProps {
  product: EurolyaProduct | undefined;
  onSelectProduct: (product: EurolyaProduct) => void;
  onOrderNow: (product: EurolyaProduct) => void;
}

export function VideoShowcase({
  product,
  onSelectProduct,
  onOrderNow,
}: VideoShowcaseProps) {
  if (!product) return null;

  return (
    <section
      id="video"
      className="py-16 lg:py-24 bg-[#F8ECEF] border-t border-[#EBDCD9] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#8E3B56]">
                الأكثر إقبالاً · <span dir="ltr">celimax</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.2] font-bold text-[#24161A] max-w-xl">
                بشرة أكثر تجانساً وإشراقة مع كل أسبوع
              </h2>
              <p className="text-base leading-relaxed text-[#4C363C] max-w-[56ch]">
                كريم{' '}
                <span dir="ltr" className="font-medium text-[#24161A]">
                  celimax
                </span>{' '}
                المرطب والمفتّح للبشرة يجمع بين 5% نياسيناميد و5% حمض الترانيكساميك
                لتوحيد لون الوجه وتنعيم الملمس بخطوة يومية خفيفة صباحاً ومساءً.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 py-5 border-y border-[#E6CBD2] max-w-lg">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#8E3B56]">الأسبوع 1</p>
                <p className="text-xs leading-relaxed text-[#6E545A]">
                  ترطيب مريح وتهدئة ملمس الوجه
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#8E3B56]">الأسبوع 3</p>
                <p className="text-xs leading-relaxed text-[#6E545A]">
                  نعومة أوضح وتخفيف تدريجي للبقع
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#8E3B56]">الأسبوع 5</p>
                <p className="text-xs leading-relaxed text-[#6E545A]">
                  بشرة أكثر تجانساً وإشراقة طبيعية
                </p>
              </div>
            </div>

            <p className="text-xs text-[#6E545A] tabular-nums">
              <span dir="ltr" className="inline-block font-medium text-[#24161A]">
                {product.brand} · {product.volume}
              </span>{' '}
              · {formatPrice(product.price)} · الدفع نقداً عند الاستلام
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOrderNow(product)}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#8E3B56] hover:bg-[#722D44] rounded-md shadow-sm transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#8E3B56]"
              >
                <span>اطلبي الآن · {formatPrice(product.price)}</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={getProductPath(product)}
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    return;
                  }
                  event.preventDefault();
                  onSelectProduct(product);
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#24161A] bg-white hover:bg-[#FCF7F6] border border-[#E6CBD2] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E3B56]"
              >
                <span>عرض تفاصيل المنتج</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-xl border border-[#E6CBD2] bg-white shadow-sm aspect-[4/5] sm:aspect-[3/4]">
              <img
                src="/src/assets/images/hero_banner_creme_daily_1798135444412.jpg"
                alt="تطبيق كريم celimax المرطب والمفتّح على بشرة الوجه"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E6CBD2] bg-white shadow-sm aspect-[4/5] sm:aspect-[3/4] sm:mt-8">
              <img
                src="/src/assets/images/hero_banner_creme_glow_1798135448812.jpg"
                alt="إشراقة البشرة مع كريم celimax اليومي"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
