import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Compass, Award } from 'lucide-react';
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
  const heritageTitle = homepageSettings?.heritageBannerTitle || 'فخامة هادئة تُعبر عنك:';
  const heritageSubtitle = homepageSettings?.heritageBannerSubtitle || 'أناقة كلاسيكية لا تنتهي بمرور الزمن';
  const heritageText = homepageSettings?.heritageBannerText || 'نختار لك أرقى الأقمشة الإيطالية والإنجليزية المصنوعة بحرفية يدوية استثنائية من صوف الميرينو والقطن المصري والكشمير المنغولي، لتمنحك إطلالة أرستقراطية متكاملة تبرز حضورك الراقي في كل مناسبة.';

  return (
    <div className="fashion-home space-y-24 pb-20">
      {/* Hero Section: Text & Frosted Cards Over Full-Bleed Modern Luxury Boutique */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center justify-center pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden bg-brand-50">
        {/* Full-Bleed Boutique Background Image */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={heroImageSrc}
            alt={t('heroBoutiqueTitle')}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          {/* Luminous Cream Overlay for High Typography Contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-[#FAF8F5]/55 to-[#FAF8F5]/92" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,248,245,0.88)_0%,rgba(250,248,245,0.42)_60%,rgba(250,248,245,0.72)_100%)]" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center space-y-6 sm:space-y-8">
          {/* Top Ornamental Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center justify-center gap-3 sm:gap-4"
          >
            <span className="hidden sm:block w-10 h-px bg-accent/70" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-brand-200/80 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold text-brand-700">
                {heroSeasonTagText}
              </span>
            </div>
            <span className="hidden sm:block w-10 h-px bg-accent/70" />
          </motion.div>

          {/* Centered Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-dark tracking-tight leading-[1.2] sm:leading-[1.15]"
          >
            {heroTitleLine1Text}
            <span className="block text-accent mt-1 sm:mt-2">{heroTitleLine2Text}</span>
          </motion.h1>

          {/* Centered Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xs sm:text-base lg:text-lg text-neutral-700 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            {heroDescText}
          </motion.p>

          {/* Centered CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1"
          >
            <button
              onClick={() => onNavigateToShop()}
              className="w-full sm:w-auto px-7 sm:px-9 py-3.5 sm:py-4 bg-gradient-to-r from-accent to-brand-500 hover:from-accent-hover hover:to-brand-600 text-white rounded-full font-bold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2.5 shadow-luxury group transition-all duration-300 cursor-pointer"
            >
              <span>{t('heroCtaExplore')}</span>
              <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180" />
            </button>

            <button
              onClick={() => onNavigateToShop('shirts')}
              className="w-full sm:w-auto px-7 sm:px-9 py-3.5 sm:py-4 bg-white/90 hover:bg-white text-dark border border-brand-300/80 rounded-full font-bold text-xs sm:text-sm tracking-wide transition-colors shadow-sm backdrop-blur-sm cursor-pointer"
            >
              {t('heroCtaClothing')}
            </button>
          </motion.div>

          {/* Bottom 3 Frosted Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-4 sm:pt-6 text-right"
          >
            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-md border border-brand-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-100/90 flex items-center justify-center text-accent shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-sm sm:text-base font-bold text-dark">100% {t('heroStatFiber')}</h3>
                <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5 leading-relaxed">
                  {t('heroCardFiberDesc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-md border border-brand-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-100/90 flex items-center justify-center text-accent shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-sm sm:text-base font-bold text-dark">4.9★ {t('heroStatRating')}</h3>
                <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5 leading-relaxed">
                  {t('heroCardRatingDesc')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-md border border-brand-200/80 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-100/90 flex items-center justify-center text-accent shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-sm sm:text-base font-bold text-dark">{t('heroCardLocationTitle')}</h3>
                <p className="text-[11px] sm:text-xs text-neutral-600 mt-0.5 leading-relaxed">
                  {t('heroCardLocationDesc')}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Showcase Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-right gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-accent">{t('categorySectionBadge')}</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark mt-1">
              {t('categorySectionTitle')}
            </h2>
          </div>
          <button
            onClick={() => onNavigateToShop()}
            className="text-xs font-bold uppercase tracking-wider text-dark hover:text-accent flex items-center gap-2 group transition-colors cursor-pointer"
          >
            <span>{t('categoryViewAll')}</span>
            <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {dynamicCategories.map((catRaw) => {
            const cat = getLocalizedCategory(catRaw, language);
            const dynamicCategoryProduct = products.find(p => p.category === cat.id && p.images && p.images.length > 0);
            const displayImage = cat.image || dynamicCategoryProduct?.images?.[0] || '';

            return (
              <motion.div
                key={cat.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                onClick={() => onNavigateToShop(cat.id)}
                className="group relative h-64 sm:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-floating cursor-pointer border border-brand-200/60 bg-[#15191E]"
              >
                {displayImage ? (
                  <img
                    src={displayImage}
                    alt={cat.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 text-center bg-gradient-to-b from-[#1E252D] to-[#12161A]">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-2 sm:mb-3">
                      <span className="font-serif text-xl sm:text-2xl font-bold text-accent">ي</span>
                    </div>
                    <span className="text-[11px] sm:text-xs text-accent font-bold">
                      قسم كلاسيكي
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent" />

                <div className="absolute inset-0 p-3.5 sm:p-6 flex flex-col justify-between text-white text-right">
                  <div className="flex justify-start">
                    <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] sm:text-xs font-bold text-white">
                      {products.filter(p => p.category === cat.id).length || cat.count} {t('itemsCount')}
                    </span>
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <h3 className="font-serif text-base sm:text-2xl font-bold text-white group-hover:text-accent transition-colors">
                      {cat.label}
                    </h3>
                    <p className="hidden sm:block text-xs text-neutral-300 font-normal line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="pt-1 sm:pt-2 flex items-center text-[11px] sm:text-xs font-bold text-accent gap-1.5 sm:gap-2 group-hover:-translate-x-1 transition-transform">
                      <span>{language === 'ar' ? `استكشف التشكيلة` : `Explore`}</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 rotate-180" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Featured / New Arrivals Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="text-center space-y-2 sm:space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">مختارات النخبة</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-dark">
            أحدث القطع والتشكيلات الواصلة
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto px-2">
            استكشف تشكيلتنا الفاخرة المنتقاة بعناية من البدلات المفصلة، أحذية اللوفر الجلدية، ساعات اليد الكلاسيكية، ونظارات التورتويس الإيطالية.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {featuredProducts.map((product: Product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        <div className="text-center pt-2 sm:pt-4">
          <button
            onClick={() => onNavigateToShop()}
            className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-dark hover:bg-neutral-800 text-white rounded-full font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2.5 sm:gap-3 shadow-luxury transition-all cursor-pointer"
          >
            <span>تصفح كامل المعروضات ({products.length} قطعة فاخرة)</span>
            <ArrowRight className="w-4 h-4 text-accent rotate-180" />
          </button>
        </div>
      </AnimatedSection>

      {/* Heritage Brand Highlight Banner */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl sm:rounded-[2.5rem] overflow-hidden bg-dark text-white shadow-2xl border border-neutral-800 grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="p-6 sm:p-12 lg:p-16 lg:col-span-7 space-y-4 sm:space-y-6 z-10 text-right">
            <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-bold inline-block">
              {heritageTag}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {heritageTitle} <br />
              <span className="text-accent">{heritageSubtitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed max-w-lg">
              {heritageText}
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigateToShop()}
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 bg-accent hover:bg-accent-hover text-dark font-bold rounded-full text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
              >
                <span>استكشف التشكيلة الكاملة</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 h-64 sm:h-80 lg:h-full min-h-[240px] sm:min-h-[300px] relative bg-gradient-to-br from-[#1d2229] to-[#0d1013] flex items-center justify-center p-6 sm:p-8 text-center">
            {heritageImg ? (
              <>
                <img
                  src={heritageImg}
                  loading="lazy"
                  decoding="async"
                  alt="تشكيلة متجر يونس سارتوريال"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-dark via-dark/40 to-transparent" />
              </>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-accent/50 mx-auto flex items-center justify-center bg-white/5">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-accent">ي</span>
                </div>
                <h4 className="font-serif text-lg sm:text-xl font-bold text-white">يونس سارتوريال — المقر الرئيسي (تلمسان، الجزائر)</h4>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                  الفخامة الكلاسيكية الهادئة Old Money
                </p>
              </div>
            )}
          </div>
        </div>
      </AnimatedSection>

      {/* Brand Values */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 py-8 sm:py-12 px-6 sm:px-8 rounded-2xl sm:rounded-3xl bg-white border border-brand-200 shadow-sm text-center">
          <div className="space-y-2 sm:space-y-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto text-accent">
              <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">حياكة كلاسيكية إنجليزية رفيعة</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              كل قطعة تتبع أدق معايير الأناقة الكلاسيكية بالأكتاف الطبيعية المريحة، والكسرات الأمامية المنسابة، والأزرار الطبيعية الفاخرة.
            </p>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto text-accent">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">أقمشة وألياف نبيلة نقية 100%</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              منتقاة من أرقى معامل الصوف البكر الإيطالي، ومزارع الكشمير المنغولي النقي، وحقول القطن المصري جيزة 87 طويل التيلة.
            </p>
          </div>

          <div className="space-y-2 sm:space-y-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-100 flex items-center justify-center mx-auto text-accent">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">قطع تتوارثها الأجيال</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              أزياء وتحف صُممت لتزداد عراقة وجمالاً مع مرور السنوات، محتفظة بأناقتها ووقارها عبر الأجيال.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Editorial Testimonials */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">آراء وتجارب النخبة</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-dark">
            أصداء عملاء YOUNES SARTORIAL في الجزائر
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-brand-50 border border-brand-200 flex flex-col justify-between space-y-4 sm:space-y-6 shadow-sm text-right"
            >
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                "{testimonial.quoteAr || testimonial.quote || testimonial.comment}"
              </p>

              <div className="flex items-center gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-brand-200">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-dark text-accent flex items-center justify-center font-serif text-xs sm:text-sm font-bold border-2 border-accent shrink-0">
                  {testimonial.author ? testimonial.author.charAt(0) : 'ي'}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-dark">{testimonial.author || testimonial.name}</h4>
                  <span className="text-[11px] sm:text-xs text-neutral-500">{testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
};
