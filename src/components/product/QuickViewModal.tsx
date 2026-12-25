import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Check, ArrowLeft } from 'lucide-react';
import { type Product, type ProductColor } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useCurrency } from '../../context/CurrencyContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onViewFullDetail: (product: Product) => void;
}

interface QuickViewModalContentProps {
  product: Product;
  onClose: () => void;
  onViewFullDetail: (product: Product) => void;
}

const QuickViewModalContent: React.FC<QuickViewModalContentProps> = ({
  product,
  onClose,
  onViewFullDetail
}) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { formatPrice } = useCurrency();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, 1);
    showToast('تمت الإضافة للحقيبة', `${product.name} - ${selectedColor.name} / ${selectedSize}`, 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center">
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
        transition={{ duration: 0.2 }}
        className="relative bg-white max-w-4xl w-full overflow-hidden z-10 border border-black rounded-none text-right"
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 z-20 p-2 bg-white text-black hover:bg-black hover:text-white transition-colors rounded-none cursor-pointer"
          aria-label="إغلاق النافذة"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Gallery */}
          <div className="p-6 bg-packshot flex flex-col justify-between">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-packshot mb-4 rounded-none">
              {product.images && product.images.length > 0 && product.images[selectedImage] ? (
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-xs font-bold tracking-[0.25em] uppercase text-black">
                    YOUNES SARTORIAL
                  </span>
                  <p className="text-xs text-[#999999] mt-2">{product.name}</p>
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-20 overflow-hidden border shrink-0 rounded-none cursor-pointer ${
                      selectedImage === idx ? 'border-black' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 md:p-8 flex flex-col justify-between bg-white">
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-wider text-[#999999] block">
                {product.categoryLabel}
              </span>

              <h2 className="text-sm font-bold uppercase tracking-wider text-black">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3">
                <span className="text-sm font-bold text-black">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-xs text-[#999999] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#666666] leading-5 line-clamp-3">
                {product.description}
              </p>

              {/* Colors */}
              <div className="space-y-2 pt-2">
                <span className="block text-xs font-bold uppercase text-black">
                  اللون: {selectedColor.nameAr || selectedColor.name}
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map(color => {
                    const isSelected = (selectedColor.nameAr && color.nameAr && selectedColor.nameAr === color.nameAr) || selectedColor.name === color.name;
                    return (
                      <button
                        key={color.nameAr || color.name}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 text-xs flex items-center gap-1.5 cursor-pointer rounded-none border ${
                          isSelected
                            ? 'bg-black text-white border-black font-bold'
                            : 'bg-packshot text-black border-transparent hover:border-black'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                        <span>{color.nameAr || color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-2 pt-2">
                <span className="block text-xs font-bold uppercase text-black">
                  المقاس
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2 text-xs cursor-pointer rounded-none border ${
                        selectedSize === size
                          ? 'bg-black text-white border-black font-bold'
                          : 'bg-packshot text-black border-transparent hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-6 mt-6 border-t border-[#E5E5E5]">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-5 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>إضافة إلى الحقيبة</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 border transition-colors flex items-center justify-center cursor-pointer rounded-none ${
                    isLiked ? 'border-black bg-black text-white' : 'border-black text-black hover:bg-packshot'
                  }`}
                  title="المفضلة"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onViewFullDetail(product);
                }}
                className="w-full text-center text-xs uppercase text-black hover:opacity-60 py-2 transition-opacity flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>عرض كامل التفاصيل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onViewFullDetail
}) => {
  return (
    <AnimatePresence>
      {product && (
        <QuickViewModalContent
          key={product.id}
          product={product}
          onClose={onClose}
          onViewFullDetail={onViewFullDetail}
        />
      )}
    </AnimatePresence>
  );
};
