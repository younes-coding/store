import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [tab, setTab] = useState<'suits' | 'shirts' | 'trousers'>('suits');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 flex items-center justify-center">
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
          className="relative bg-white max-w-2xl w-full p-6 sm:p-8 z-10 border border-black rounded-none"
        >
          <div className="flex items-center justify-between pb-4 border-b border-black">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
              {language === 'ar' ? 'دليل المقاسات الرجالية' : 'Sartorial Size Guide'}
            </h3>
            <button
              onClick={onClose}
              className="p-1.5 text-black hover:opacity-60 cursor-pointer"
              aria-label="Close Size Guide"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-5 space-y-4">
            <div className="flex gap-4 border-b border-[#E5E5E5] pb-2 overflow-x-auto">
              <button
                onClick={() => setTab('suits')}
                className={`text-xs uppercase pb-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'suits' ? 'border-black text-black font-bold' : 'border-transparent text-[#999999] hover:text-black'
                }`}
              >
                {language === 'ar' ? 'البدلات والبليزرات' : 'Suits & Tailoring'}
              </button>
              <button
                onClick={() => setTab('shirts')}
                className={`text-xs uppercase pb-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'shirts' ? 'border-black text-black font-bold' : 'border-transparent text-[#999999] hover:text-black'
                }`}
              >
                {language === 'ar' ? 'القمصان والتريكو' : 'Shirts & Knitwear'}
              </button>
              <button
                onClick={() => setTab('trousers')}
                className={`text-xs uppercase pb-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'trousers' ? 'border-black text-black font-bold' : 'border-transparent text-[#999999] hover:text-black'
                }`}
              >
                {language === 'ar' ? 'البناطيل الصوفية' : 'Wool Trousers'}
              </button>
            </div>

            <p className="text-xs text-[#666666] leading-5">
              {language === 'ar'
                ? 'جميع القياسات مطابقة لمعايير الخياطة الإنجليزية والإيطالية الكلاسيكية للرجال.'
                : 'All measurements adhere to classic Savile Row and Neapolitan tailoring standards.'}
            </p>

            {tab === 'suits' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left rtl:text-right text-xs">
                  <thead>
                    <tr className="border-b border-black text-black font-bold uppercase">
                      <th className="py-3 px-4">{language === 'ar' ? 'المقاس' : 'Size (EU / UK)'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'محيط الصدر' : 'Chest'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الخصر' : 'Waist'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الكتف' : 'Shoulders'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E5] text-[#666666]">
                    <tr><td className="py-3 px-4 font-bold text-black">46 EU (S)</td><td className="py-3 px-4">92-95 cm</td><td className="py-3 px-4">76-79 cm</td><td className="py-3 px-4">44.5 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">48 EU (M)</td><td className="py-3 px-4">96-99 cm</td><td className="py-3 px-4">81-84 cm</td><td className="py-3 px-4">45.7 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">50 EU (L)</td><td className="py-3 px-4">100-104 cm</td><td className="py-3 px-4">86-89 cm</td><td className="py-3 px-4">47.0 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">52 EU (XL)</td><td className="py-3 px-4">105-109 cm</td><td className="py-3 px-4">91-95 cm</td><td className="py-3 px-4">48.3 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">54 EU (XXL)</td><td className="py-3 px-4">110-115 cm</td><td className="py-3 px-4">96-102 cm</td><td className="py-3 px-4">49.5 cm</td></tr>
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'shirts' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left rtl:text-right text-xs">
                  <thead>
                    <tr className="border-b border-black text-black font-bold uppercase">
                      <th className="py-3 px-4">{language === 'ar' ? 'المقاس' : 'Collar'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الرقبة' : 'Neck'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الصدر' : 'Chest'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الكم' : 'Sleeve'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E5] text-[#666666]">
                    <tr><td className="py-3 px-4 font-bold text-black">38 EU (S)</td><td className="py-3 px-4">38 cm</td><td className="py-3 px-4">96 cm</td><td className="py-3 px-4">86 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">39 EU (M)</td><td className="py-3 px-4">39.5 cm</td><td className="py-3 px-4">102 cm</td><td className="py-3 px-4">88 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">40 EU (L)</td><td className="py-3 px-4">41 cm</td><td className="py-3 px-4">107 cm</td><td className="py-3 px-4">89 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">41 EU (XL)</td><td className="py-3 px-4">42 cm</td><td className="py-3 px-4">112 cm</td><td className="py-3 px-4">90 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">42 EU (XXL)</td><td className="py-3 px-4">43.5 cm</td><td className="py-3 px-4">117 cm</td><td className="py-3 px-4">91 cm</td></tr>
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'trousers' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left rtl:text-right text-xs">
                  <thead>
                    <tr className="border-b border-black text-black font-bold uppercase">
                      <th className="py-3 px-4">{language === 'ar' ? 'المقاس' : 'Size'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الخصر' : 'Waist'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الطول' : 'Inseam'}</th>
                      <th className="py-3 px-4">{language === 'ar' ? 'الفخذ' : 'Thigh'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E5] text-[#666666]">
                    <tr><td className="py-3 px-4 font-bold text-black">46 EU (30W)</td><td className="py-3 px-4">76-79 cm</td><td className="py-3 px-4">81 cm</td><td className="py-3 px-4">61 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">48 EU (32W)</td><td className="py-3 px-4">81-84 cm</td><td className="py-3 px-4">81 cm</td><td className="py-3 px-4">63 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">50 EU (34W)</td><td className="py-3 px-4">86-89 cm</td><td className="py-3 px-4">84 cm</td><td className="py-3 px-4">66 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">52 EU (36W)</td><td className="py-3 px-4">91-95 cm</td><td className="py-3 px-4">84 cm</td><td className="py-3 px-4">68 cm</td></tr>
                    <tr><td className="py-3 px-4 font-bold text-black">54 EU (38W)</td><td className="py-3 px-4">96-102 cm</td><td className="py-3 px-4">86 cm</td><td className="py-3 px-4">71 cm</td></tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E5E5E5] text-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
            >
              {language === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
