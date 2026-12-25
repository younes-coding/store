import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { getLocalizedProduct, type Product } from '../../data/products';
import { useLanguage } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useProducts } from '../../context/ProductContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const { language, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const { products } = useProducts();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const popularTags = language === 'ar'
    ? ['بليزر كلاسيكي', 'لوفرز إيطالي', 'كشمير خالص', 'ساعة تراثية', 'نظارات هافانا']
    : ['Camel Blazer', 'Suede Loafers', 'Cashmere Crewneck', 'Heritage Watch', 'Havana Sunglasses'];

  const results = query.trim() === ''
    ? []
    : products.map(p => getLocalizedProduct(p, language)).filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        (p.nameAr && p.nameAr.toLowerCase().includes(query.toLowerCase())) ||
        p.subtitle.toLowerCase().includes(query.toLowerCase()) ||
        p.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex flex-col items-center justify-start pt-16 sm:pt-24 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60"
        />

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="relative max-w-2xl w-full bg-white border border-black z-10 rounded-none"
        >
          <div className="p-4 sm:p-6 border-b border-black flex items-center gap-3 bg-white">
            <Search className="w-4 h-4 text-black shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full text-xs bg-transparent border-none text-black placeholder-[#999999] focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="p-1 text-[#999999] hover:text-black cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1 text-black hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="Close search modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-6">
            {query.trim() === '' ? (
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-black">{t('popularSearches')}</p>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3.5 py-2 bg-packshot hover:bg-black hover:text-white text-xs text-black transition-colors cursor-pointer rounded-none"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-10 text-[#999999] text-xs">
                {t('noSearchMatch', { query })}
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#999999]">
                  {results.length} {t('searchFoundCount')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {results.map(product => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-3 bg-packshot hover:border-black border border-transparent transition-colors cursor-pointer rounded-none"
                    >
                      {product.images && product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-14 h-16 object-cover shrink-0 rounded-none"
                        />
                      ) : (
                        <div className="w-14 h-16 bg-white flex items-center justify-center shrink-0 text-[10px] font-bold">
                          YS
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase text-[#999999] block">
                          {product.categoryLabel}
                        </span>
                        <h4 className="text-xs font-bold text-black truncate">
                          {product.name}
                        </h4>
                        <span className="text-xs text-black block mt-0.5">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-black" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
