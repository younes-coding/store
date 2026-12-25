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
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#F7F1E8] border-t border-brand-200 shadow-[0_-2px_12px_rgba(28,27,26,0.06)] px-2 py-1.5">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {/* 1. Home Tab */}
        <button
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl active:scale-95 transition-transform cursor-pointer ${
            currentView === 'home'
              ? 'text-dark font-bold'
              : 'text-brand-600 hover:text-dark'
          }`}
          aria-label="الرئيسية"
        >
          <div className="relative">
            <Home className={`w-5 h-5 ${currentView === 'home' ? 'text-brand-500 stroke-[2.4]' : ''}`} />
            {currentView === 'home' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-500 rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">الرئيسية</span>
        </button>

        {/* 2. Shop Tab */}
        <button
          onClick={() => onNavigate('shop')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl active:scale-95 transition-transform cursor-pointer ${
            currentView === 'shop'
              ? 'text-dark font-bold'
              : 'text-brand-600 hover:text-dark'
          }`}
          aria-label="المعروضات"
        >
          <div className="relative">
            <Compass className={`w-5 h-5 ${currentView === 'shop' ? 'text-brand-500 stroke-[2.4]' : ''}`} />
            {currentView === 'shop' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-500 rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">التشكيلات</span>
        </button>

        {/* 3. Track Order Tab */}
        <button
          onClick={() => onNavigate('track')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl active:scale-95 transition-transform cursor-pointer ${
            currentView === 'track'
              ? 'text-dark font-bold'
              : 'text-brand-600 hover:text-dark'
          }`}
          aria-label="تتبع الشحنة"
        >
          <div className="relative">
            <Truck className={`w-5 h-5 ${currentView === 'track' ? 'text-brand-500 stroke-[2.4]' : ''}`} />
            {currentView === 'track' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-brand-500 rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">تتبع شحنتك</span>
        </button>

        {/* 4. Wishlist Tab */}
        <button
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-brand-600 hover:text-dark active:scale-95 transition-transform cursor-pointer relative"
          aria-label="المفضلة"
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 bg-accent text-dark text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">المفضلة</span>
        </button>

        {/* 5. Cart Tab */}
        <button
          onClick={toggleCart}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-brand-600 hover:text-dark active:scale-95 transition-transform cursor-pointer relative"
          aria-label="حقيبة التسوق"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 bg-brand-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">الحقيبة</span>
        </button>
      </div>
    </div>
  );
};
