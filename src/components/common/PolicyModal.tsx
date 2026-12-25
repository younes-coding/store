import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { type FaqItem, DEFAULT_FAQS } from '../../data/faqs';

export type PolicyType = 'shipping' | 'returns' | 'authenticity' | 'contact' | 'faq' | null;

interface PolicyModalProps {
  type: PolicyType;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose }) => {
  const [storeSettings, setStoreSettings] = useState({
    contactEmail: 'bounouayounes560@gmail.com',
    contactPhone: '0657533005',
    address: 'تلمسان، الجزائر',
    faqs: DEFAULT_FAQS as FaqItem[]
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${API_BASE}/settings`);
        const data = await res.json();
        if (data.success && data.data) {
          setStoreSettings({
            contactEmail: data.data.contactEmail || 'bounouayounes560@gmail.com',
            contactPhone: data.data.contactPhone || '0657533005',
            address: data.data.address || 'تلمسان، الجزائر',
            faqs: Array.isArray(data.data.faqs) && data.data.faqs.length > 0 ? data.data.faqs : DEFAULT_FAQS
          });
        }
      } catch (e) {
        console.warn('Could not fetch dynamic policy settings, using defaults');
      }
    };

    if (type) {
      fetchSettings();
    }
  }, [type]);

  if (!type) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 text-right">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60"
        />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="relative bg-white max-w-2xl w-full p-6 sm:p-8 border border-black rounded-none z-10 max-h-[85vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute left-6 top-6 p-1.5 text-black hover:opacity-60 transition-opacity cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </button>

          {type === 'shipping' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-black">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                  سياسة التوصيل والشحن (69 ولاية)
                </h3>
              </div>

              <div className="space-y-4 text-xs text-black leading-6">
                <div className="p-4 bg-packshot space-y-2 rounded-none">
                  <h4 className="font-bold uppercase">مدة التوصيل</h4>
                  <ul className="space-y-1 text-[#666666]">
                    <li>— الجزائر العاصمة والولايات الكبرى (وهران، قسنطينة، سطيف، تلمسان): 24 إلى 48 ساعة.</li>
                    <li>— باقي ولايات الشمال والهضاب العليا: 2 إلى 4 أيام عمل.</li>
                    <li>— ولايات الجنوب والصحراء: 3 إلى 6 أيام عمل.</li>
                  </ul>
                </div>

                <div className="p-4 bg-packshot space-y-1 rounded-none">
                  <h4 className="font-bold uppercase">المعاينة قبل الدفع</h4>
                  <p className="text-[#666666]">
                    نمنح لجميع عملائنا حق فتح وتفقد الطرد بحضور مندوب التوصيل للتأكد من مطابقة الأقمشة والمقاسات قبل الدفع عند الاستلام.
                  </p>
                </div>

                <div className="p-4 bg-packshot space-y-1 rounded-none">
                  <h4 className="font-bold uppercase">التغليف الملكي الفاخر</h4>
                  <p className="text-[#666666]">
                    تصل جميع الطلبات في علب صلبة معطرة ومغلفة بورق الحرير وشريط سارتوريال مع حقيبة يد مخصصة لحفظ القطع.
                  </p>
                </div>
              </div>
            </div>
          )}

          {type === 'returns' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-black">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                  سياسة الاستبدال والإرجاع
                </h3>
              </div>

              <div className="space-y-4 text-xs text-black leading-6">
                <p className="text-[#666666]">
                  نوفر في <strong className="text-black">YOUNES SARTORIAL</strong> سياسة استبدال مرنة لضمان الرضا الكامل:
                </p>
                <div className="p-4 bg-packshot space-y-1.5 rounded-none">
                  <h4 className="font-bold uppercase">شروط الاستبدال</h4>
                  <ul className="space-y-1 text-[#666666]">
                    <li>— إمكانية تغيير المقاس أو استبدال القطعة خلال 3 أيام من تاريخ الاستلام.</li>
                    <li>— أن تكون القطعة في حالتها الأصلية غير ملبوسة وتحمل كافة الملصقات.</li>
                    <li>— يتم إرسال مندوب التوصيل لاستلام القطعة وتسليم المقاس الجديد مباشرة.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {type === 'authenticity' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-black">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                  ضمان الأصالة والأقمشة النبيلة
                </h3>
              </div>

              <div className="space-y-4 text-xs text-black leading-6">
                <div className="p-4 bg-packshot space-y-1 rounded-none">
                  <h4 className="font-bold uppercase">أصل الأقمشة</h4>
                  <p className="text-[#666666]">
                    كشمير منغولي طبيعي، قطن مصري بوبلين 120s فائق النعومة، صوف إيطالي خفيف، وكتان إيرلندي نقي.
                  </p>
                </div>

                <div className="p-4 bg-packshot space-y-1 rounded-none">
                  <h4 className="font-bold uppercase">الخياطة والأزرار</h4>
                  <p className="text-[#666666]">
                    أزرار صدف طبيعي (Mother-of-Pearl) مثبتة بحياكة متقاطعة يدوية تضمن متانة وفخامة استثنائية.
                  </p>
                </div>
              </div>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-black">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                  خدمة العملاء والكونسيرج
                </h3>
              </div>

              <div className="divide-y divide-[#E5E5E5] text-xs">
                <div className="py-3 flex justify-between">
                  <span className="font-bold uppercase">الهاتف</span>
                  <span className="font-mono text-[#666666]" dir="ltr">{storeSettings.contactPhone}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-bold uppercase">البريد الإلكتروني</span>
                  <span className="font-mono text-[#666666]">{storeSettings.contactEmail}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="font-bold uppercase">المقر الرئيسي</span>
                  <span className="text-[#666666]">{storeSettings.address}</span>
                </div>
              </div>

              <button
                onClick={() => window.open(`https://wa.me/213${storeSettings.contactPhone.replace(/^0/, '').replace(/\s+/g, '')}`, '_blank')}
                className="w-full py-3.5 bg-black hover:bg-neutral-800 text-white text-xs uppercase tracking-wider transition-colors cursor-pointer rounded-none"
              >
                محادثة مباشرة عبر WHATSAPP
              </button>
            </div>
          )}

          {type === 'faq' && (
            <div className="space-y-6">
              <div className="pb-4 border-b border-black">
                <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                  الأسئلة الشائعة (FAQ)
                </h3>
              </div>

              <div className="divide-y divide-[#E5E5E5] text-xs">
                {storeSettings.faqs.map((faq, idx) => (
                  <div key={faq.id || idx} className="py-4 space-y-1.5">
                    <h4 className="font-bold text-black">{faq.question}</h4>
                    <p className="leading-5 text-[#666666]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
