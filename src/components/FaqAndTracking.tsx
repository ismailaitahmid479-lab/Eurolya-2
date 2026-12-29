import { useState } from 'react';
import { ChevronDown, MessageCircle, PackageSearch } from 'lucide-react';
import {
  FAQ_ITEMS,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/eurolyaData';

export function FaqAndTracking() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [orderNumber, setOrderNumber] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [trackingFeedback, setTrackingFeedback] = useState<{
    type: 'info' | 'error';
    message: string;
    whatsappUrl?: string;
  } | null>(null);

  const handleTrackSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedOrder = orderNumber.trim();
    const trimmedPhone = orderPhone.trim();
    if (!trimmedOrder || trimmedPhone.length < 6) {
      setTrackingFeedback({
        type: 'error',
        message: 'يرجى إدخال رقم الطلب ورقم الهاتف المستخدم عند الطلب.',
      });
      return;
    }
    const text = `مرحباً EUROLYA، أريد تتبّع طلبي رقم ${trimmedOrder}\nرقم الهاتف: ${trimmedPhone}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setTrackingFeedback({
      type: 'info',
      message: `اضغطي على الزر أسفله لإرسال رقم طلبك (${trimmedOrder}) مباشرة إلى فريق التوصيل عبر واتساب.`,
      whatsappUrl,
    });
  };

  return (
    <section id="questions" className="py-16 lg:py-24 bg-[#FCF7F6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.04em] text-[#6E545A]">
              الأسئلة الشائعة
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#24161A] mt-2">
              كل ما تحتاجين معرفته قبل الطلب
            </h2>

            <div className="mt-8 border-t border-[#EBDCD9]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="border-b border-[#EBDCD9]">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-start focus-visible:outline-none focus-visible:text-[#8E3B56]"
                    >
                      <span className="text-[15px] font-semibold text-[#24161A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#6E545A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#8E3B56]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pe-8 text-sm leading-relaxed text-[#6E545A]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#EBDCD9] rounded-lg p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#8E3B56]">
                <PackageSearch className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-[#24161A]">
                  تتبّع طلبك
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#6E545A]">
                تابعي حالة شحن طلبيتك باستخدام رقم الطلب ورقم الهاتف عبر واتساب.
              </p>

              <form onSubmit={handleTrackSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="track-order"
                    className="block text-xs font-medium text-[#24161A] mb-1.5"
                  >
                    رقم الطلب
                  </label>
                  <input
                    id="track-order"
                    type="text"
                    dir="ltr"
                    value={orderNumber}
                    onChange={(event) => setOrderNumber(event.target.value)}
                    placeholder="EU-482910"
                    className="w-full px-3.5 py-2.5 text-sm text-start bg-[#FCF7F6] border border-[#EBDCD9] rounded-md text-[#24161A] placeholder:text-[#9C8288] focus:outline-none focus:ring-2 focus:ring-[#8E3B56]/25 focus:border-[#8E3B56]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="track-phone"
                    className="block text-xs font-medium text-[#24161A] mb-1.5"
                  >
                    رقم الهاتف المستخدم عند الطلب
                  </label>
                  <input
                    id="track-phone"
                    type="tel"
                    dir="ltr"
                    value={orderPhone}
                    onChange={(event) => setOrderPhone(event.target.value)}
                    placeholder="06 12 34 56 78"
                    className="w-full px-3.5 py-2.5 text-sm text-start bg-[#FCF7F6] border border-[#EBDCD9] rounded-md text-[#24161A] placeholder:text-[#9C8288] focus:outline-none focus:ring-2 focus:ring-[#8E3B56]/25 focus:border-[#8E3B56]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#8E3B56] hover:bg-[#722D44] rounded-md transition-colors"
                >
                  البحث عن طلبي
                </button>
              </form>

              {trackingFeedback && (
                <div
                  role="status"
                  className={`mt-4 text-xs leading-relaxed p-3 rounded-md border space-y-2.5 ${
                    trackingFeedback.type === 'error'
                      ? 'bg-[#FDF2F2] border-[#E8C5C5] text-[#7A271A]'
                      : 'bg-[#F8ECEF] border-[#E6CBD2] text-[#24161A]'
                  }`}
                >
                  <p>{trackingFeedback.message}</p>
                  {trackingFeedback.whatsappUrl && (
                    <a
                      href={trackingFeedback.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-[#15803D] hover:bg-[#166534] text-white font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>تتبّعي طلبك عبر واتساب</span>
                    </a>
                  )}
                </div>
              )}

              <div className="mt-5 pt-5 border-t border-[#EBDCD9] text-xs text-[#6E545A] space-y-1.5">
                <p>
                  لديك سؤال مستعجل؟ راسلينا على{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    dir="ltr"
                    className="inline-block text-[#24161A] font-medium underline underline-offset-2 hover:text-[#8E3B56]"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </p>
                <p>
                  أو عبر الهاتف / واتساب:{' '}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-[#24161A] font-medium underline underline-offset-2 hover:text-[#8E3B56]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
