import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, X, RefreshCw } from 'lucide-react';
import { CATEGORIES } from '../../data/products';
import { useProducts } from '../../context/ProductContext';

export interface FilterState {
  category: string;
  sizes: string[];
  colors: string[];
  isSaleOnly: boolean;
  isNewOnly: boolean;
}

interface ProductFilterProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onResetFilters: () => void;
  totalResults: number;
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)', 'قياس موحد'];

const AVAILABLE_COLORS = [
  'أسود',
  'أبيض',
  'كحلي',
  'أزرق رمادي',
  'أخضر زمردي',
  'بيج',
  'رمادي فاتح'
];

export const ProductFilter: React.FC<ProductFilterProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
  isMobileDrawer = false,
  onCloseMobile
}) => {
  const { categories: dynamicCategories, products } = useProducts();
  const activeCategories = dynamicCategories && dynamicCategories.length > 0 ? dynamicCategories : CATEGORIES;
  const [openSections, setOpenSections] = useState({
    categories: true,
    sizes: true,
    colors: true
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategorySelect = (catId: string) => {
    onFilterChange({
      ...filters,
      category: filters.category === catId ? 'all' : catId
    });
  };

  const handleSizeToggle = (size: string) => {
    const updatedSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFilterChange({ ...filters, sizes: updatedSizes });
  };

  const handleColorToggle = (colorName: string) => {
    const updatedColors = filters.colors.includes(colorName)
      ? filters.colors.filter(c => c !== colorName)
      : [...filters.colors, colorName];
    onFilterChange({ ...filters, colors: updatedColors });
  };

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.isSaleOnly ||
    filters.isNewOnly;

  const content = (
    <div className="space-y-6 text-right">
      {hasActiveFilters && (
        <div className="pb-4 border-b border-black space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-black">
              الفلاتر النشطة
            </span>
            <button
              onClick={onResetFilters}
              className="text-xs text-black underline underline-offset-4 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> مسح الكل
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.category !== 'all' && (
              <span className="px-2.5 py-1 bg-packshot text-xs text-black flex items-center gap-1 rounded-none">
                {CATEGORIES.find(c => c.id === filters.category)?.labelAr || CATEGORIES.find(c => c.id === filters.category)?.label || filters.category}
                <X className="w-3 h-3 cursor-pointer" onClick={() => handleCategorySelect(filters.category)} />
              </span>
            )}
            {filters.sizes.map(s => (
              <span key={s} className="px-2.5 py-1 bg-packshot text-xs text-black flex items-center gap-1 rounded-none">
                {s}
                <X className="w-3 h-3 cursor-pointer" onClick={() => handleSizeToggle(s)} />
              </span>
            ))}
            {filters.colors.map(c => (
              <span key={c} className="px-2.5 py-1 bg-packshot text-xs text-black flex items-center gap-1 rounded-none">
                {c}
                <X className="w-3 h-3 cursor-pointer" onClick={() => handleColorToggle(c)} />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="border-b border-[#E5E5E5] pb-5">
        <button
          onClick={() => toggleSection('categories')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-black mb-3 cursor-pointer"
        >
          <span>الأقسام</span>
          {openSections.categories ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence initial={false}>
          {openSections.categories && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="space-y-1 overflow-hidden"
            >
              <button
                onClick={() => handleCategorySelect('all')}
                className={`w-full flex items-center justify-between text-xs py-2 px-2 cursor-pointer rounded-none ${
                  filters.category === 'all' ? 'bg-black text-white font-bold' : 'text-black hover:bg-packshot'
                }`}
              >
                <span>جميع المعروضات</span>
              </button>
              {activeCategories.map(cat => {
                const count = products.filter(p =>
                  p.category === cat.id ||
                  (cat as any).slug === p.category ||
                  p.categoryLabel === cat.label ||
                  p.categoryLabel === cat.labelAr
                ).length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`w-full flex items-center justify-between text-xs py-2 px-2 cursor-pointer rounded-none ${
                      filters.category === cat.id ? 'bg-black text-white font-bold' : 'text-black hover:bg-packshot'
                    }`}
                  >
                    <span>{cat.labelAr || cat.label}</span>
                    <span className="text-[11px] opacity-70">{count}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sizes */}
      <div className="border-b border-[#E5E5E5] pb-5">
        <button
          onClick={() => toggleSection('sizes')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-black mb-3 cursor-pointer"
        >
          <span>المقاس</span>
          {openSections.sizes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence initial={false}>
          {openSections.sizes && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex flex-wrap gap-2 overflow-hidden"
            >
              {AVAILABLE_SIZES.map(size => {
                const isSelected = filters.sizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() => handleSizeToggle(size)}
                    className={`px-3 py-1.5 text-xs uppercase transition-colors cursor-pointer rounded-none border ${
                      isSelected
                        ? 'bg-black text-white border-black font-bold'
                        : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Colors */}
      <div className="border-b border-[#E5E5E5] pb-5">
        <button
          onClick={() => toggleSection('colors')}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-black mb-3 cursor-pointer"
        >
          <span>اللون</span>
          {openSections.colors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence initial={false}>
          {openSections.colors && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex flex-wrap gap-2 overflow-hidden"
            >
              {AVAILABLE_COLORS.map(colorName => {
                const isSelected = filters.colors.includes(colorName);
                return (
                  <button
                    key={colorName}
                    onClick={() => handleColorToggle(colorName)}
                    className={`px-3 py-1.5 text-xs transition-colors cursor-pointer rounded-none border ${
                      isSelected
                        ? 'bg-black text-white border-black font-bold'
                        : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                    }`}
                  >
                    {colorName}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 text-xs text-black cursor-pointer">
          <input
            type="checkbox"
            checked={filters.isSaleOnly}
            onChange={(e) => onFilterChange({ ...filters, isSaleOnly: e.target.checked })}
            className="w-4 h-4 accent-black rounded-none cursor-pointer"
          />
          <span>المنتجات المخفضة فقط</span>
        </label>

        <label className="flex items-center gap-3 text-xs text-black cursor-pointer">
          <input
            type="checkbox"
            checked={filters.isNewOnly}
            onChange={(e) => onFilterChange({ ...filters, isNewOnly: e.target.checked })}
            className="w-4 h-4 accent-black rounded-none cursor-pointer"
          />
          <span>الوصول الجديد فقط</span>
        </label>
      </div>
    </div>
  );

  if (isMobileDrawer) {
    return (
      <div className="p-6 bg-white min-h-full flex flex-col justify-between text-right">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-black mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-black">تصفية التشكيلة</h3>
            <button
              onClick={onCloseMobile}
              className="p-2 text-black hover:opacity-60 cursor-pointer"
              aria-label="إغلاق الفلاتر"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {content}
        </div>

        <div className="pt-6 border-t border-black mt-8">
          <button
            onClick={onCloseMobile}
            className="w-full py-3 bg-black text-white text-xs uppercase tracking-wider rounded-none cursor-pointer"
          >
            عرض النتائج ({totalResults})
          </button>
        </div>
      </div>
    );
  }

  return content;
};
