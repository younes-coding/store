import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Heart,
  ChevronLeft,
  Check,
  Share2,
  MessageCircle
} from 'lucide-react';
import { getLocalizedProduct, type Product, type ProductColor } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { ProductReviews } from '../components/product/ProductReviews';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';
import { useProducts } from '../context/ProductContext';

interface ProductDetailPageProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onNavigateToShop: () => void;
  onQuickView: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product: rawProduct,
  onSelectProduct,
  onNavigateToShop,
  onQuickView
}) => {
  const { language, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, language);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { formatPrice } = useCurrency();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0] || { name: 'افتراضي', hex: '#000000' });
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '48 (M)');
  const [quantity, setQuantity] = useState(1);

  const isLiked = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    showToast(t('addedToBag'), `${product.name} (${selectedColor.nameAr || selectedColor.name}, ${selectedSize})`, 'success');
  };

  const handleWhatsAppQuickOrder = () => {
    const formattedAmount = formatPrice(product.price * quantity);
    const msg = encodeURIComponent(
      `مرحباً يونس سارتوريال للأزياء،\nأود طلب القطعة التالية بنظام الدفع عند الاستلام:\n- القطعة: ${product.name}\n- المقاس: ${selectedSize}\n- اللون: ${selectedColor.nameAr || selectedColor.name}\n- الكمية: ${quantity}\n- السعر: ${formattedAmount}\n\nيرجى تأكيد التوافر وتفاصيل التوصيل.`
    );
    window.open(`https://wa.me/213657533005?text=${msg}`, '_blank');
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product.id);
    showToast(isLiked ? 'تم الحذف من المفضلة' : 'تم الحفظ في المفضلة', product.name, 'info');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('تم نسخ الرابط', 'تم نسخ رابط المنتج إلى الحافظة بنجاح.', 'info');
    }
  };

  const { products } = useProducts();

  const relatedProducts = products.filter(p =>
    (product.relatedIds && product.relatedIds.includes(p.id)) || (p.category === product.category && p.id !== product.id)
  ).slice(0, 3);

  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-[1440px] mx-auto px-4 sm:px-8 text-right bg-white">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-[#999999] mb-10 overflow-x-auto whitespace-nowrap uppercase">
        <button onClick={onNavigateToShop} className="hover:text-black transition-colors cursor-pointer">
          الرئيسية
        </button>
        <ChevronLeft className="w-3.5 h-3.5" />
        <button onClick={onNavigateToShop} className="hover:text-black transition-colors cursor-pointer">
          {product.categoryLabel}
        </button>
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="text-black font-bold truncate">{product.name}</span>
      </nav>

      {/* Main Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
        {/* Image Gallery (4:5 on Packshot #F8F7F5, 0px radius) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-packshot rounded-none">
            {product.images && product.images.length > 0 && product.images[activeImageIndex] ? (
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-packshot p-8 text-center">
                <span className="text-xs font-bold tracking-[0.25em] uppercase text-black">
                  YOUNES SARTORIAL
                </span>
                <p className="text-xs text-[#999999] mt-2">{product.name}</p>
              </div>
            )}

            {/* Minimal Square Controls */}
            <div className="absolute top-4 left-4 flex gap-2">
              <button
                onClick={handleShare}
                className="p-2.5 bg-white text-black hover:bg-black hover:text-white transition-colors rounded-none cursor-pointer"
                title="مشاركة الرابط"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleWishlistToggle}
                className={`p-2.5 transition-colors rounded-none cursor-pointer ${
                  isLiked ? 'bg-black text-white' : 'bg-white text-black hover:bg-black hover:text-white'
                }`}
                title="حفظ في المفضلة"
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>

            {product.stockCount <= 5 && (
              <div className="absolute bottom-4 right-4 bg-black text-white px-3 py-1.5 text-[11px] uppercase tracking-wider rounded-none">
                متبقي {product.stockCount} قطع فقط
              </div>
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-24 overflow-hidden border transition-opacity shrink-0 cursor-pointer rounded-none bg-packshot ${
                    activeImageIndex === idx ? 'border-black opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information & Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 pb-6 border-b border-[#E5E5E5]">
            <span className="text-xs uppercase tracking-wider text-[#999999] block">
              {product.categoryLabel}
            </span>
            <h1 className="text-sm sm:text-base font-bold uppercase tracking-wider text-black">
              {product.name}
            </h1>
            <p className="text-xs text-[#666666]">{product.subtitle}</p>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-sm font-bold text-black">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-[#999999] line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs leading-6 text-black">
            {product.description}
          </p>

          {/* Color Selector (packshot-inspired flat square buttons) */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold uppercase text-black">
              اللون: {selectedColor.nameAr || selectedColor.name}
            </label>
            <div className="flex flex-wrap gap-2">
              {product.colors.map(color => {
                const isSelected = (selectedColor.nameAr && color.nameAr && selectedColor.nameAr === color.nameAr) || selectedColor.name === color.name;
                return (
                  <button
                    key={color.nameAr || color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs transition-colors flex items-center gap-1.5 cursor-pointer rounded-none border ${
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

          {/* Size Selector */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold uppercase text-black">
              المقاس
            </label>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2.5 text-xs transition-colors cursor-pointer rounded-none border ${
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

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between sm:justify-start border border-black bg-white px-2 rounded-none">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-black p-2.5 font-bold cursor-pointer text-xs"
                >
                  -
                </button>
                <span className="w-8 text-center text-xs font-bold text-black">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-black p-2.5 font-bold cursor-pointer text-xs"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-5 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>إضافة إلى الحقيبة — {formatPrice(product.price * quantity)}</span>
              </button>
            </div>

            <button
              onClick={handleWhatsAppQuickOrder}
              className="w-full py-3.5 px-5 bg-white hover:bg-packshot text-black border border-black text-xs leading-3 uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>طلب مباشر عبر WHATSAPP (دفع عند الاستلام)</span>
            </button>
          </div>

          {/* Craft & Fabric Details */}
          {(product.details?.length > 0 || product.fabricCare?.length > 0) && (
            <div className="pt-6 border-t border-[#E5E5E5] space-y-4 text-xs">
              {product.fabricCare?.length > 0 && (
                <div>
                  <h4 className="font-bold uppercase text-black mb-1.5">الخامات والعناية</h4>
                  <ul className="space-y-1 text-[#666666]">
                    {product.fabricCare.map((item, idx) => (
                      <li key={idx}>— {item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {product.details?.length > 0 && (
                <div>
                  <h4 className="font-bold uppercase text-black mb-1.5">التفاصيل</h4>
                  <ul className="space-y-1 text-[#666666]">
                    {product.details.map((item, idx) => (
                      <li key={idx}>— {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E5E5E5] text-xs text-black">
            <span>توصيل لـ 69 ولاية مع المعاينة</span>
            <span>استبدال المقاس مجاناً خلال 3 أيام</span>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <ProductReviews
        productId={product.id}
        productName={product.name}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />

      {/* Related Products (Three-Up Packshot Grid) */}
      {relatedProducts.length > 0 && (
        <div className="max-w-[892px] mx-auto space-y-8 pt-20 border-t border-[#E5E5E5] mt-20">
          <div className="text-center">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-black">
              قطع مكملة للإطلالة
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-10 lg:gap-x-[68px]">
            {relatedProducts.map(rel => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelect={onSelectProduct}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      )}

      {/* Sticky Bottom Quick Add Bar on Mobile */}
      <div className="fixed bottom-13 inset-x-0 z-30 lg:hidden bg-white border-t border-black p-3 flex items-center justify-between gap-3">
        <span className="text-xs font-bold text-black">{formatPrice(product.price * quantity)}</span>
        <button
          onClick={handleAddToCart}
          className="flex-1 py-3 px-4 bg-black text-white text-xs uppercase flex items-center justify-center gap-2 rounded-none"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>إضافة للحقيبة</span>
        </button>
      </div>
    </div>
  );
};
