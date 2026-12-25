import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Grid3X3, LayoutGrid } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { ProductFilter, type FilterState } from '../components/product/ProductFilter';
import { type Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useProducts } from '../context/ProductContext';

interface ShopPageProps {
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory = 'all',
  onSelectProduct,
  onQuickView
}) => {
  const { t } = useLanguage();
  const { products, categories: dynamicCategories } = useProducts();
  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    sizes: [],
    colors: [],
    isSaleOnly: false,
    isNewOnly: false
  });

  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [gridCols, setGridCols] = useState<3 | 4>(3);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  React.useEffect(() => {
    if (initialCategory) {
      setFilters(prev => ({ ...prev, category: initialCategory }));
    }
  }, [initialCategory]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'all',
      sizes: [],
      colors: [],
      isSaleOnly: false,
      isNewOnly: false
    });
  };

  const activeCategoryObj = dynamicCategories.find(c =>
    c.id === filters.category ||
    (c as any).slug === filters.category ||
    (c as any)._id === filters.category ||
    c.label === filters.category ||
    c.labelAr === filters.category
  );

  const categoryTitle = filters.category === 'all'
    ? t('shopTitle')
    : activeCategoryObj ? (activeCategoryObj.labelAr || activeCategoryObj.label) : (filters.category || t('allCategories'));

  const categoryDescription = filters.category === 'all'
    ? t('shopSubtitle')
    : activeCategoryObj ? (activeCategoryObj.descriptionAr || activeCategoryObj.description || '') : '';

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (filters.category !== 'all') {
        const matchesCat =
          product.category === filters.category ||
          product.categoryLabel === filters.category ||
          (activeCategoryObj && (
            product.category === activeCategoryObj.id ||
            product.category === (activeCategoryObj as any).slug ||
            product.categoryLabel === activeCategoryObj.label ||
            product.categoryLabel === activeCategoryObj.labelAr
          ));
        if (!matchesCat) return false;
      }

      if (filters.sizes.length > 0) {
        const hasSize = filters.sizes.some(s => product.sizes && product.sizes.includes(s));
        if (!hasSize) return false;
      }

      if (filters.colors.length > 0) {
        const hasColor = filters.colors.some(cName =>
          product.colors && product.colors.some(pc =>
            pc.name.toLowerCase().includes(cName.toLowerCase()) ||
            (pc.nameAr && pc.nameAr.toLowerCase().includes(cName.toLowerCase()))
          )
        );
        if (!hasColor) return false;
      }

      if (filters.isSaleOnly && !product.isSale) {
        return false;
      }

      if (filters.isNewOnly && !(product.isNew || product.isNewItem)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return ((b.isNew || b.isNewItem) ? 1 : 0) - ((a.isNew || a.isNewItem) ? 1 : 0);
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [products, filters, sortBy, activeCategoryObj]);

  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-[1440px] mx-auto px-4 sm:px-8 text-right bg-white">
      {/* Centered Editorial Section Title */}
      <div className="mb-10 text-center space-y-2 pb-8 border-b border-[#E5E5E5]">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#999999]">
          YOUNES SARTORIAL
        </span>
        <h1 className="text-sm sm:text-base font-bold uppercase tracking-wider text-black">
          {categoryTitle}
        </h1>
        <p className="text-xs text-[#666666] max-w-xl mx-auto leading-5">
          {categoryDescription ? (
            <span>
              {t('showingResults')} {filteredProducts.length} {t('garmentsFound')} — {categoryDescription}
            </span>
          ) : (
            <span>
              {t('showingResults')} {filteredProducts.length} {t('garmentsFound')}
            </span>
          )}
        </p>
      </div>

      {/* Horizontal Category Tabs (Flat Square) */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
        <button
          onClick={() => handleFilterChange({ ...filters, category: 'all' })}
          className={`px-4 py-2.5 text-xs leading-3 uppercase shrink-0 transition-colors cursor-pointer rounded-none ${
            filters.category === 'all'
              ? 'bg-black text-white font-bold'
              : 'bg-white text-black border border-[#E5E5E5] hover:border-black'
          }`}
        >
          الكل ({products.length})
        </button>
        {dynamicCategories.map((cat: any) => {
          const count = products.filter(p => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              onClick={() => handleFilterChange({ ...filters, category: cat.id })}
              className={`px-4 py-2.5 text-xs leading-3 uppercase shrink-0 transition-colors cursor-pointer rounded-none ${
                filters.category === cat.id
                  ? 'bg-black text-white font-bold'
                  : 'bg-white text-black border border-[#E5E5E5] hover:border-black'
              }`}
            >
              {cat.labelAr || cat.label} {count > 0 && `(${count})`}
            </button>
          );
        })}
      </div>

      {/* Control Bar */}
      <div className="flex flex-row items-center justify-between mb-8 pb-4 border-b border-[#E5E5E5]">
        <span className="text-xs text-[#999999] uppercase">
          {filteredProducts.length} قطعة
        </span>

        <div className="flex items-center gap-4">
          {/* Mobile Filter Trigger */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden px-3.5 py-2 bg-white border border-black text-xs uppercase text-black flex items-center gap-1.5 cursor-pointer rounded-none"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>{t('filterByCategory')}</span>
          </button>

          {/* Underline-only Sort Select */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-white border-0 border-b border-black py-1.5 px-2 text-xs uppercase text-black focus:outline-none cursor-pointer rounded-none"
          >
            <option value="featured">{t('sortFeatured')}</option>
            <option value="newest">{t('badgeNew')}</option>
            <option value="price-low">{t('sortPriceAsc')}</option>
            <option value="price-high">{t('sortPriceDesc')}</option>
            <option value="rating">{t('sortRating')}</option>
          </select>

          {/* Grid Switcher */}
          <div className="hidden lg:flex items-center border border-[#E5E5E5] rounded-none">
            <button
              onClick={() => setGridCols(3)}
              className={`p-2 transition-colors cursor-pointer rounded-none ${gridCols === 3 ? 'bg-black text-white' : 'text-[#999999] hover:text-black'}`}
              title="3 أعمدة"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setGridCols(4)}
              className={`p-2 transition-colors cursor-pointer rounded-none ${gridCols === 4 ? 'bg-black text-white' : 'text-[#999999] hover:text-black'}`}
              title="4 أعمدة"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-28">
          <ProductFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            totalResults={filteredProducts.length}
          />
        </aside>

        <main className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white border border-[#E5E5E5] p-8 space-y-4 rounded-none">
              <h3 className="text-xs font-bold uppercase tracking-wider text-black">
                لم يتم العثور على أي قطع
              </h3>
              <p className="text-xs text-[#999999] max-w-sm mx-auto">
                لا توجد قطع تطابق خيارات التصفية الحالية. جرّب ضبط المقاس أو مسح الفلاتر.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-6 py-3 bg-black text-white text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
              >
                إعادة تعيين الفلاتر
              </button>
            </div>
          ) : (
            <div
              className={`grid grid-cols-2 ${
                gridCols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-x-4 gap-y-8 sm:gap-x-8 lg:gap-x-12`}
            >
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={onSelectProduct}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 max-w-xs w-full bg-white border-l border-black overflow-y-auto rounded-none"
            >
              <ProductFilter
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                totalResults={filteredProducts.length}
                isMobileDrawer={true}
                onCloseMobile={() => setIsMobileFilterOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
