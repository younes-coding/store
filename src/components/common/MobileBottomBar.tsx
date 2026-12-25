import React from 'react';
import { Home, Compass, Truck, Heart, ShoppingBag } from 'lucide-react';
import { type ViewMode } from './Navbar';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

interface MobileBottomBarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenWishlist: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  currentView,
  onNavigate,
  onOpenWishlist
}) => {
  const { totalItems, toggleCart } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-black px-2 py-2">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center py-1 px-2 cursor-pointer ${
            currentView === 'home' ? 'text-black font-bold' : 'text-[#999999]'
          }`}
          aria-label="الرئيسية"
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] mt-1">الرئيسية</span>
        </button>

        <button
          onClick={() => onNavigate('shop')}
          className={`flex flex-col items-center justify-center py-1 px-2 cursor-pointer ${
            currentView === 'shop' ? 'text-black font-bold' : 'text-[#999999]'
          }`}
          aria-label="التشكيلات"
        >
          <Compass className="w-4 h-4" />
          <span className="text-[10px] mt-1">التشكيلات</span>
        </button>

        <button
          onClick={() => onNavigate('track')}
          className={`flex flex-col items-center justify-center py-1 px-2 cursor-pointer ${
            currentView === 'track' ? 'text-black font-bold' : 'text-[#999999]'
          }`}
          aria-label="تتبع شحنتك"
        >
          <Truck className="w-4 h-4" />
          <span className="text-[10px] mt-1">تتبع</span>
        </button>

        <button
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center py-1 px-2 text-[#999999] hover:text-black cursor-pointer relative"
          aria-label="المفضلة"
        >
          <div className="relative">
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-3.5 h-3.5 px-1 bg-black text-white text-[9px] font-bold flex items-center justify-center rounded-none">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1">المفضلة</span>
        </button>

        <button
          onClick={toggleCart}
          className="flex flex-col items-center justify-center py-1 px-2 text-black cursor-pointer relative"
          aria-label="الحقيبة"
        >
          <div className="relative">
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-3.5 h-3.5 px-1 bg-black text-white text-[9px] font-bold flex items-center justify-center rounded-none">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 font-bold">الحقيبة</span>
        </button>
      </div>
    </div>
  );
};
