import React from 'react';
import { MessageCircle } from 'lucide-react';
import { type ViewMode } from './Navbar';

interface FooterProps {
  onNavigate: (view: ViewMode, category?: string) => void;
  onOpenPolicy: (type: 'shipping' | 'returns' | 'authenticity' | 'contact' | 'faq') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPolicy }) => {
  const handleWhatsAppChat = () => {
    const msg = encodeURIComponent('مرحباً يونس سارتوريال، أود الاستفسار عن التشكيلات الفاخرة.');
    window.open(`https://wa.me/213657533005?text=${msg}`, '_blank');
  };

  return (
    <footer className="bg-white text-black pt-16 sm:pt-24 pb-12 border-t border-[#E5E5E5] text-right">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-14">
        {/* 4 Equal Architectural Columns (YSL DESIGN.md) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Shipping & Atelier */}
          <div className="space-y-4">
            <h4 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              الشحن والمقر الرئيسي
            </h4>
            <ul className="space-y-2.5 text-xs leading-4 text-black">
              <li>
                <button
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  التوصيل إلى الجزائر (69 ولاية) ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('shipping')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  المعاينة قبل الدفع عند الاستلام ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('contact')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  المقر الرئيسي: تلمسان، الجزائر ‹
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Client Service */}
          <div className="space-y-4">
            <h4 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              خدمة العملاء
            </h4>
            <ul className="space-y-2.5 text-xs leading-4 text-black">
              <li>
                <button
                  onClick={() => onNavigate('track')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  تتبع مسار شحنتك ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('returns')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  سياسة الاستبدال والإرجاع ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('faq')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  الأسئلة الشائعة ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('contact')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  اتصل بالكونسيرج: 0657533005 ‹
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Collections & House */}
          <div className="space-y-4">
            <h4 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              الدار والتشكيلات
            </h4>
            <ul className="space-y-2.5 text-xs leading-4 text-black">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  الرئيسية ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shop')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  جميع التشكيلات ‹
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('authenticity')}
                  className="hover:opacity-60 transition-opacity cursor-pointer"
                >
                  ضمان الأصالة والأقمشة النبيلة ‹
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Concierge */}
          <div className="space-y-4">
            <h4 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              خدمة الكونسيرج المباشرة
            </h4>
            <p className="text-xs leading-5 text-[#666666]">
              فريق مستشاري الأناقة في خدمتك لاختيار المقاس المناسب وتأكيد الطلبات الفاخرة.
            </p>
            <button
              onClick={handleWhatsAppChat}
              className="w-full py-2.5 px-5 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>محادثة عبر WHATSAPP</span>
            </button>
          </div>
        </div>

        {/* Centered Brand Row & Copyright */}
        <div className="pt-10 border-t border-[#E5E5E5] flex flex-col items-center text-center space-y-4">
          <span className="text-sm font-bold tracking-[0.25em] uppercase text-black">
            YOUNES SARTORIAL
          </span>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-black uppercase">
            <button onClick={() => onOpenPolicy('shipping')} className="hover:opacity-60 cursor-pointer">
              التوصيل والدفع
            </button>
            <button onClick={() => onOpenPolicy('returns')} className="hover:opacity-60 cursor-pointer">
              الخصوصية والشروط
            </button>
            <button onClick={() => onOpenPolicy('authenticity')} className="hover:opacity-60 cursor-pointer">
              الأصالة والجودة
            </button>
          </div>
          <p className="text-[11px] text-[#999999]">
            © {new Date().getFullYear()} YOUNES SARTORIAL — جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};
