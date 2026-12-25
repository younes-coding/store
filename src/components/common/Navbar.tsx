import React, { useState, useEffect } from 'react';
import { ShoppingBag, Heart, Menu, X, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useLanguage } from '../../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export type ViewMode = 'home' | 'shop' | 'detail' | 'checkout' | 'track';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode, category?: string) => void;
  onOpenWishlist: () => void;
  onOpenPolicy: (type: 'shipping' | 'returns' | 'authenticity' | 'contact' | 'faq') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenWishlist,
  onOpenPolicy
}) => {
  const { totalItems, toggleCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white">
      {/* Minimal Monochrome Top Announcement Strip */}
      <div className="bg-black text-white text-[11px] leading-4 py-2 px-4 sm:px-8 flex items-center justify-between uppercase tracking-wider">
        <div className="hidden md:flex items-center gap-4 text-white/80">
          <button
            onClick={() => onOpenPolicy('shipping')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            توصيل لكافة الـ 69 ولاية — الدفع عند الاستلام
          </button>
          <span>/</span>
          <button
            onClick={() => onOpenPolicy('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            0657533005
          </button>
        </div>

        <div className="flex-1 md:flex-initial text-center truncate">
          <span>{t('topBanner')}</span>
        </div>

        <div className="hidden md:block text-[11px] text-white/80">
          <span>DZD / د.ج</span>
        </div>
      </div>

      {/* Main White Architectural Header (80px rhythm, 0px radius, no divider when at top) */}
      <nav
        className={`bg-white transition-colors duration-200 ${
          isScrolled ? 'border-b border-[#E5E5E5]' : ''
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger (Right in RTL) */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="قائمة التصفح"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Primary Nav Links (Desktop - Right in RTL) */}
          <div className="hidden lg:flex items-center text-xs leading-4 uppercase tracking-wider text-black">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 transition-opacity hover:opacity-60 cursor-pointer ${
                currentView === 'home' ? 'font-bold underline underline-offset-4' : 'font-normal'
              }`}
            >
              {t('navHome')}
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className={`px-3 py-2 transition-opacity hover:opacity-60 cursor-pointer ${
                currentView === 'shop' ? 'font-bold underline underline-offset-4' : 'font-normal'
              }`}
            >
              {t('navCollection')}
            </button>

            <button
              onClick={() => onNavigate('track')}
              className={`px-3 py-2 transition-opacity hover:opacity-60 cursor-pointer ${
                currentView === 'track' ? 'font-bold underline underline-offset-4' : 'font-normal'
              }`}
            >
              تتبع الطلب
            </button>

            <button
              onClick={() => onOpenPolicy('faq')}
              className="px-3 py-2 font-normal transition-opacity hover:opacity-60 cursor-pointer"
            >
              الأسئلة الشائعة
            </button>

            <button
              onClick={() => onOpenPolicy('contact')}
              className="px-3 py-2 font-normal transition-opacity hover:opacity-60 cursor-pointer"
            >
              اتصل بنا
            </button>
          </div>

          {/* Centered Brand Wordmark */}
          <div
            className="flex flex-col items-center cursor-pointer text-center select-none"
            onClick={() => onNavigate('home')}
          >
            <span className="text-base sm:text-xl lg:text-2xl font-bold text-black tracking-[0.22em] uppercase whitespace-nowrap">
              YOUNES SARTORIAL
            </span>
          </div>

          {/* Utilities (Left in RTL) */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              onClick={onOpenWishlist}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 text-xs leading-4 uppercase text-black hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="المفضلة"
            >
              <Heart className="w-4 h-4" />
              <span>المفضلة ({wishlistCount})</span>
            </button>

            <button
              onClick={toggleCart}
              className="flex items-center justify-center gap-2 py-2.5 px-4 sm:px-5 bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer rounded-none text-xs leading-3 uppercase"
              aria-label="حقيبة التسوق"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('navBag')}</span>
              <span className="font-bold">({totalItems})</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu (Pure White, Square Corners, Hairline Dividers) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 max-w-xs w-full bg-white flex flex-col justify-between p-6 overflow-y-auto text-right border-l border-black rounded-none"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-black">
                  <span className="text-sm font-bold text-black uppercase tracking-[0.18em]">
                    YOUNES SARTORIAL
                  </span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
                    aria-label="إغلاق القائمة"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col divide-y divide-[#E5E5E5] text-xs uppercase tracking-wider text-black">
                  <button
                    onClick={() => {
                      onNavigate('home');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-right py-3.5 flex items-center justify-between cursor-pointer ${
                      currentView === 'home' ? 'font-bold' : 'font-normal'
                    }`}
                  >
                    <span>الرئيسية</span>
                    <span className="text-[#999999]">HOME</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('shop');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-right py-3.5 flex items-center justify-between cursor-pointer ${
                      currentView === 'shop' ? 'font-bold' : 'font-normal'
                    }`}
                  >
                    <span>جميع التشكيلات</span>
                    <span className="text-[#999999]">COLLECTION</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('track');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-right py-3.5 flex items-center justify-between cursor-pointer ${
                      currentView === 'track' ? 'font-bold' : 'font-normal'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5" />
                      <span>تتبع مسار شحنتك</span>
                    </span>
                    <span className="text-[#999999]">TRACK</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-black space-y-2 text-xs">
                  <span className="text-[11px] font-bold text-black uppercase tracking-wider block pb-1">
                    خدمة العملاء والسياسات
                  </span>
                  <button
                    onClick={() => {
                      onOpenPolicy('shipping');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-right py-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    سياسة التوصيل (69 ولاية) ‹
                  </button>
                  <button
                    onClick={() => {
                      onOpenPolicy('returns');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-right py-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    سياسة الاستبدال والإرجاع ‹
                  </button>
                  <button
                    onClick={() => {
                      onOpenPolicy('faq');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-right py-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    الأسئلة الشائعة ‹
                  </button>
                  <button
                    onClick={() => {
                      onOpenPolicy('contact');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-right py-2 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    تواصل مع الكونسيرج ‹
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] space-y-3">
                <a
                  href="tel:0657533005"
                  className="w-full py-3 px-4 bg-black text-white text-xs font-normal uppercase flex items-center justify-center hover:bg-neutral-800 transition-colors rounded-none"
                >
                  اتصل بنا: 0657533005
                </a>
                <p className="text-center text-[11px] text-[#999999]">
                  الدفع عند الاستلام • المعاينة قبل الدفع
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
