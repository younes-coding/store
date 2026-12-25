import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';
import { getLocalizedProduct } from '../../data/products';

interface CartDrawerProps {
  onNavigateToCheckout: () => void;
  onNavigateToShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onNavigateToCheckout,
  onNavigateToShop
}) => {
  const { language, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    finalTotal
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeCart}
            className="absolute inset-0 bg-black/50"
          />

          <div className="fixed inset-y-0 left-0 max-w-full flex pr-0 sm:pr-10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="w-screen max-w-full sm:max-w-md bg-white flex flex-col justify-between border-r border-black text-right rounded-none"
            >
              {/* Header */}
              <div className="p-6 border-b border-black flex items-center justify-between bg-white">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-black" />
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                    {t('cartTitle')} ({cart.length})
                  </h2>
                </div>
                <button
                  onClick={closeCart}
                  className="p-1.5 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  aria-label="إغلاق حقيبة التسوق"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 divide-y divide-black">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <ShoppingBag className="w-6 h-6 text-black" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-black">
                      {t('emptyCartMessage')}
                    </h3>
                    <button
                      onClick={() => {
                        closeCart();
                        onNavigateToShop();
                      }}
                      className="px-6 py-3 bg-black text-white text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
                    >
                      {t('startShopping')}
                    </button>
                  </div>
                ) : (
                  <AnimatePresence>
                    {cart.map(item => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-4 py-5 bg-white relative text-right"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-20 h-24 object-cover bg-packshot shrink-0 rounded-none"
                        />

                        <div className="flex-1 flex flex-col justify-between min-w-0 pl-6">
                          <div>
                            <h4 className="text-xs font-bold uppercase text-black truncate">
                              {getLocalizedProduct(item.product, language).name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-[#666666]">
                              <span>{item.selectedColor.nameAr || item.selectedColor.name}</span>
                              <span>/</span>
                              <span>{item.selectedSize}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-black bg-white rounded-none">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1.5 text-black hover:bg-packshot cursor-pointer"
                                aria-label="تقليل الكمية"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-black">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1.5 text-black hover:bg-packshot cursor-pointer"
                                aria-label="زيادة الكمية"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="text-xs font-bold text-black">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="absolute top-5 left-0 text-[#999999] hover:text-black transition-colors p-1 cursor-pointer"
                          aria-label="حذف العنصر"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer Summary */}
              {cart.length > 0 && (
                <div className="p-6 bg-white border-t border-black space-y-4 text-right">
                  <div className="flex justify-between text-xs font-bold uppercase text-black">
                    <span>{t('total')}</span>
                    <span>{formatPrice(finalTotal || subtotal)}</span>
                  </div>

                  <button
                    onClick={() => {
                      closeCart();
                      onNavigateToCheckout();
                    }}
                    className="w-full py-3.5 px-5 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider transition-colors cursor-pointer rounded-none"
                  >
                    {t('proceedToCheckout')}
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
