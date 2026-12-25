import React from 'react';
import { Heart } from 'lucide-react';
import { getLocalizedProduct, type Product } from '../../data/products';
import { useWishlist } from '../../context/WishlistContext';
import { useCartActions } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCurrency } from '../../context/CurrencyContext';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product: rawProduct,
  onSelect,
  onQuickView
}) => {
  const { language, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, language);
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCartActions();
  const { showToast } = useToast();
  const { formatPrice } = useCurrency();
  const selectedColor = product.colors[0] || { name: 'افتراضي', hex: '#000000' };

  const isLiked = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedColor, product.sizes[0] || 'قياسي', 1);
    showToast(t('addedToBag'), `${product.name} (${selectedColor.name})`, 'success');
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    showToast(
      isLiked ? 'تم الحذف من المفضلة' : 'تم الحفظ في المفضلة',
      product.name,
      'info'
    );
  };

  return (
    <div
      className="fashion-product group flex flex-col bg-white cursor-pointer rounded-none"
      onClick={() => onSelect(product)}
    >
      {/* YSL Packshot Tile: 4:5 portrait on #F8F7F5, 0px radius, no border, no shadow */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-packshot rounded-none">
        {product.images && product.images.length > 0 && product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-packshot p-6 text-center select-none">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-black">
              YOUNES SARTORIAL
            </span>
            <p className="text-xs text-[#999999] mt-2 line-clamp-2">{product.name}</p>
          </div>
        )}

        {/* Minimal Monochrome Wishlist Trigger */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 left-3 z-10 p-2 bg-white/90 text-black hover:bg-black hover:text-white transition-colors rounded-none cursor-pointer"
          aria-label="حفظ في المفضلة"
        >
          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* Minimal Status Tag (Only if New or Sale — sharp square monochrome) */}
        {(product.isNew || product.isSale) && (
          <span className="absolute top-3 right-3 z-10 px-2 py-1 bg-black text-white text-[10px] leading-3 uppercase tracking-wider rounded-none pointer-events-none">
            {product.isSale ? t('badgeSale') : t('badgeNew')}
          </span>
        )}

        {/* Desktop Quick Actions Bar on Hover */}
        <div className="hidden sm:flex absolute inset-x-0 bottom-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/95 border-t border-[#E5E5E5]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 px-3 text-[11px] leading-3 uppercase text-black hover:bg-packshot transition-colors cursor-pointer rounded-none border-l border-[#E5E5E5]"
          >
            {t('quickView')}
          </button>
          <button
            onClick={handleQuickAdd}
            className="flex-1 py-2.5 px-3 text-[11px] leading-3 uppercase bg-black text-white hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
          >
            {t('addToBag')}
          </button>
        </div>
      </div>

      {/* Centered Caption Below Tile (YSL DESIGN.md: 16px top/bottom padding, 12px lines) */}
      <div className="py-4 px-2 text-center space-y-1 bg-white">
        <h3 className="text-xs leading-4 font-bold uppercase text-black line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-center gap-2 text-xs leading-4 text-black">
          <span>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-[#999999] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Mobile Direct Add Button */}
        <button
          onClick={handleQuickAdd}
          className="sm:hidden mt-2 w-full py-2.5 px-4 bg-black text-white text-[11px] leading-3 uppercase rounded-none cursor-pointer"
        >
          {t('addToBag')}
        </button>
      </div>
    </div>
  );
};
