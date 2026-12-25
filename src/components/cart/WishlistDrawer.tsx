import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';
import { useProducts } from '../../context/ProductContext';
import { type Product } from '../../data/products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateToShop: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onNavigateToShop
}) => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { products } = useProducts();
  const { addToCart, openCart } = useCart();
  const { formatPrice } = useCurrency();
  const { showToast } = useToast();

  const wishlistProducts = wishlist
    .map(id => products.find(p => p.id === id))
    .filter(Boolean) as Product[];

  const handleMoveToCart = (product: Product) => {
    const defaultColor = product.colors && product.colors.length > 0
      ? product.colors[0]
      : { name: 'Default', hex: '#000000' };
    const defaultSize = product.sizes && product.sizes.length > 0
      ? product.sizes[0]
      : 'Standard';

    addToCart(product, defaultColor, defaultSize, 1);
    toggleWishlist(product.id);
    showToast('تمت الإضافة للحقيبة', product.name, 'success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50"
          />

          <div className="fixed inset-y-0 left-0 max-w-full flex pr-0 sm:pr-10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-screen max-w-full sm:max-w-md bg-white flex flex-col justify-between border-r border-black text-right rounded-none"
            >
              {/* Header */}
              <div className="p-6 border-b border-black flex items-center justify-between bg-white">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-4 h-4 text-black" />
                  <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
                    المفضلة ({wishlist.length})
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 text-black hover:opacity-60 transition-opacity cursor-pointer"
                  aria-label="إغلاق قائمة المفضلة"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 divide-y divide-black">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                    <Heart className="w-6 h-6 text-black" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-black">
                      قائمة المفضلة فارغة حالياً
                    </h3>
                    <button
                      onClick={() => {
                        onClose();
                        onNavigateToShop();
                      }}
                      className="px-6 py-3 bg-black text-white text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
                    >
                      استكشاف التشكيلات
                    </button>
                  </div>
                ) : (
                  <AnimatePresence>
                    {wishlistProducts.map(product => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex gap-4 py-5 bg-white relative"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-20 h-24 object-cover bg-packshot shrink-0 cursor-pointer rounded-none"
                          onClick={() => {
                            onSelectProduct(product);
                            onClose();
                          }}
                        />

                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h4
                              onClick={() => {
                                onSelectProduct(product);
                                onClose();
                              }}
                              className="text-xs font-bold uppercase text-black truncate hover:opacity-60 cursor-pointer"
                            >
                              {product.name}
                            </h4>
                            <p className="text-[11px] text-[#999999] truncate mt-0.5">
                              {product.categoryLabel}
                            </p>
                            <span className="text-xs font-bold text-black mt-1 block">
                              {formatPrice(product.price)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 mt-3">
                            <button
                              onClick={() => handleMoveToCart(product)}
                              className="flex-1 py-2 px-3 bg-black hover:bg-neutral-800 text-white text-[11px] uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer rounded-none"
                            >
                              <ShoppingBag className="w-3 h-3" />
                              <span>إلى الحقيبة</span>
                            </button>

                            <button
                              onClick={() => toggleWishlist(product.id)}
                              className="p-2 border border-[#E5E5E5] text-[#999999] hover:text-black hover:border-black transition-colors cursor-pointer rounded-none"
                              title="إزالة"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {wishlistProducts.length > 0 && (
                <div className="p-6 bg-white border-t border-black">
                  <button
                    onClick={() => {
                      wishlistProducts.forEach(p => handleMoveToCart(p));
                      openCart();
                      onClose();
                    }}
                    className="w-full py-3.5 bg-black hover:bg-neutral-800 text-white text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-none"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>نقل الكل إلى الحقيبة</span>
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
