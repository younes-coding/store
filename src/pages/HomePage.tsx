import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/common/AnimatedSection';
import { ProductCard } from '../components/product/ProductCard';
import { TESTIMONIALS, getLocalizedProduct, getLocalizedCategory, type Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';

interface HomePageProps {
  onNavigateToShop: (category?: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateToShop,
  onSelectProduct,
  onQuickView
}) => {
  const { language, t } = useLanguage();
  const { products, categories: dynamicCategories } = useProducts();

  const [homepageSettings, setHomepageSettings] = useState<any>(() => {
    try {
      const cached = localStorage.getItem('younes_homepage_settings');
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${API_BASE}/settings`);
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data?.homepage) {
            setHomepageSettings(json.data.homepage);
            try {
              localStorage.setItem('younes_homepage_settings', JSON.stringify(json.data.homepage));
            } catch (e) {}
          }
        }
      } catch (err) {
        // Fallback gracefully
      }
    };
    fetchSettings();
  }, []);

  const localizedProducts = products.map(p => getLocalizedProduct(p, language));
  const featuredProducts = localizedProducts.slice(0, 6);

  // Live overrides from Admin Dashboard with zero-flicker caching
  const heroImageSrc = homepageSettings?.heroImage || '/boutique-luxury.jpg';
  const heroSeasonTagText = homepageSettings?.heroSeasonTag || t('heroSeasonTag');
  const heroTitleLine1Text = homepageSettings?.heroTitleLine1 || t('heroTitleLine1');
  const heroTitleLine2Text = homepageSettings?.heroTitleLine2 || t('heroTitleLine2');
  const heroDescText = homepageSettings?.heroDescription || t('heroDescription');

  const heritageImg = homepageSettings?.heritageBannerImage || '/products/old-money-outfit-2.jpg';
  const heritageTag = homepageSettings?.heritageBannerTag || 'الفخامة الكلاسيكية والأصالة';
  const heritageTitle = homepageSettings?.heritageBannerTitle || 'فخامة هادئة تُعبر عنك';
  const heritageSubtitle = homepageSettings?.heritageBannerSubtitle || 'أناقة كلاسيكية لا تنتهي بمرور الزمن';
  const heritageText =
    homepageSettings?.heritageBannerText ||
    'نختار لك أرقى الأقمشة الإيطالية والإنجليزية المصنوعة بحرفية يدوية استثنائية من صوف الميرينو والقطن المصري والكشمير المنغولي، لتمنحك إطلالة أرستقراطية متكاملة.';

  return (
    <div className="bg-white text-black pb-20 sm:pb-32">
      {/* 1. Full-Bleed Boutique Campaign Hero (Text Over Photography — YSL Nav-Overlay Style) */}
      <section className="relative min-h-[82vh] sm:min-h-[88vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-black">
        <img
          src={heroImageSrc}
          alt={t('heroBoutiqueTitle')}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Clean Architectural Scrim for Crisp White Typography Contrast */}
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8 text-center text-white space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs leading-4 font-bold uppercase tracking-[0.2em] text-white/90"
          >
            {heroSeasonTagText}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-[0.06em] leading-tight text-white"
          >
            {heroTitleLine1Text}
            <span className="block mt-2 font-normal text-white/90">{heroTitleLine2Text}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="text-xs sm:text-sm leading-6 text-white/85 max-w-xl mx-auto"
          >
            {heroDescText}
          </motion.p>

          {/* Square-Cornered Monochrome Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2"
          >
            <button
              onClick={() => onNavigateToShop()}
              className="w-full sm:w-auto px-7 py-3 bg-white text-black hover:bg-[#F8F7F5] text-xs leading-3 uppercase font-bold tracking-wider rounded-none transition-colors cursor-pointer"
            >
              {t('heroCtaExplore')}
            </button>
            <button
              onClick={() => onNavigateToShop('shirts')}
              className="w-full sm:w-auto px-7 py-3 bg-black text-white border border-white hover:bg-neutral-900 text-xs leading-3 uppercase tracking-wider rounded-none transition-colors cursor-pointer"
            >
              {t('heroCtaClothing')}
            </button>
          </motion.div>

          {/* Minimal Monochrome House Metrics Strip */}
          <div className="pt-8 mt-4 border-t border-white/25 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
            <div>
              <span className="block text-xs font-bold uppercase text-white">100%</span>
              <span className="block text-[11px] text-white/75 mt-1">{t('heroStatFiber')}</span>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-white">4.9★</span>
              <span className="block text-[11px] text-white/75 mt-1">{t('heroStatRating')}</span>
            </div>
            <div>
              <span className="block text-xs font-bold uppercase text-white">تلمسان</span>
              <span className="block text-[11px] text-white/75 mt-1">المقر الرئيسي</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Centered Editorial Campaign Feature (653px column, 4:5 portrait, YSL rhythm) */}
      <AnimatedSection className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px]">
        <div className="text-center mb-8">
          <h2 className="text-xs leading-4 font-bold uppercase tracking-[0.2em] text-black">
            {t('categorySectionBadge')}
          </h2>
        </div>

        <div
          onClick={() => onNavigateToShop()}
          className="max-w-[653px] mx-auto cursor-pointer group text-center"
        >
          <div className="aspect-[4/5] w-full overflow-hidden bg-packshot rounded-none">
            <img
              src={heritageImg}
              alt={heritageTitle}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
            />
          </div>
          <div className="py-4 space-y-2">
            <h3 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              {heritageTitle} — {heritageSubtitle}
            </h3>
            <span className="inline-block text-xs leading-4 uppercase text-black underline underline-offset-4 group-hover:opacity-60 transition-opacity">
              {language === 'ar' ? 'اكتشف التشكيلة' : 'DISCOVER'}
            </span>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. Three-Up Packshot Grid (max-w-[892px] centered, generous 68px desktop gutter) */}
      <AnimatedSection className="max-w-[892px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px]">
        <div className="text-center mb-8 space-y-2">
          <h2 className="text-xs leading-4 font-bold uppercase tracking-[0.2em] text-black">
            أحدث القطع والتشكيلات الواصلة
          </h2>
          <p className="text-xs leading-5 text-[#999999] max-w-md mx-auto">
            مختارات النخبة من البدلات، القمصان المحبوكة، الأحذية الإيطالية، والساعات الكلاسيكية.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-10 lg:gap-x-[68px] lg:gap-y-10">
          {featuredProducts.map((product: Product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        <div className="text-center pt-10">
          <button
            onClick={() => onNavigateToShop()}
            className="px-6 py-3 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider rounded-none transition-colors cursor-pointer"
          >
            عرض جميع القطع ({products.length})
          </button>
        </div>
      </AnimatedSection>

      {/* 4. Departments Editorial Grid */}
      <AnimatedSection className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px]">
        <div className="text-center mb-8 space-y-2">
          <h2 className="text-xs leading-4 font-bold uppercase tracking-[0.2em] text-black">
            {t('categorySectionTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-8 lg:gap-x-12">
          {dynamicCategories.map((catRaw) => {
            const cat = getLocalizedCategory(catRaw, language);
            const dynamicCategoryProduct = products.find(p => p.category === cat.id && p.images && p.images.length > 0);
            const displayImage = cat.image || dynamicCategoryProduct?.images?.[0] || '';

            return (
              <div
                key={cat.id}
                onClick={() => onNavigateToShop(cat.id)}
                className="group cursor-pointer text-center rounded-none"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-packshot rounded-none">
                  {displayImage ? (
                    <img
                      src={displayImage}
                      alt={cat.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-packshot text-xs font-bold uppercase tracking-widest text-black">
                      {cat.label}
                    </div>
                  )}
                </div>

                <div className="py-4 space-y-1">
                  <h3 className="text-xs leading-4 font-bold uppercase text-black">
                    {cat.label}
                  </h3>
                  <span className="inline-block text-xs leading-4 text-[#999999] group-hover:text-black transition-colors">
                    {language === 'ar' ? 'عرض' : 'VIEW'} ({products.filter(p => p.category === cat.id).length || cat.count})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* 5. Maison Editorial Narrative (653px Centered Column) */}
      <AnimatedSection className="max-w-[653px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px] text-center space-y-6">
        <span className="block text-xs leading-4 font-bold uppercase tracking-[0.2em] text-black">
          {heritageTag}
        </span>
        <p className="text-xs sm:text-sm leading-6 text-black">
          {heritageText}
        </p>
        <div>
          <button
            onClick={() => onNavigateToShop()}
            className="px-6 py-3 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider rounded-none transition-colors cursor-pointer"
          >
            استكشف التشكيلة الكاملة
          </button>
        </div>
      </AnimatedSection>

      {/* 6. House Values & Client Echoes (Flat Hairline Columns) */}
      <AnimatedSection className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px]">
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#E5E5E5] divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#E5E5E5] text-center">
          <div className="py-10 px-6 space-y-2">
            <h3 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              حياكة كلاسيكية رفيعة
            </h3>
            <p className="text-xs leading-5 text-[#666666]">
              أكتاف طبيعية مريحة، كسرات أمامية متوازنة، وأزرار صدف طبيعي فاخرة.
            </p>
          </div>
          <div className="py-10 px-6 space-y-2">
            <h3 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              أقمشة وألياف نبيلة 100%
            </h3>
            <p className="text-xs leading-5 text-[#666666]">
              صوف بكر إيطالي، كشمير منغولي نقي، وقطن مصري جيزة 87 طويل التيلة.
            </p>
          </div>
          <div className="py-10 px-6 space-y-2">
            <h3 className="text-xs leading-4 font-bold uppercase tracking-wider text-black">
              توصيل سريع لـ 69 ولاية
            </h3>
            <p className="text-xs leading-5 text-[#666666]">
              تغليف ملكي فاخر مع إمكانية المعاينة قبل الدفع عند الاستلام.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* 7. Client Voices */}
      <AnimatedSection className="max-w-[892px] mx-auto px-4 sm:px-8 pt-24 sm:pt-[120px] space-y-10">
        <div className="text-center">
          <h2 className="text-xs leading-4 font-bold uppercase tracking-[0.2em] text-black">
            آراء عملاء YOUNES SARTORIAL
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={idx}
              className="pt-6 border-t border-black flex flex-col justify-between space-y-4 text-right"
            >
              <p className="text-xs leading-5 text-black">
                "{testimonial.quoteAr || testimonial.quote || testimonial.comment}"
              </p>
              <div className="text-xs">
                <span className="font-bold text-black block">
                  {testimonial.author || testimonial.name}
                </span>
                <span className="text-[#999999] text-[11px]">{testimonial.location}</span>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
};
