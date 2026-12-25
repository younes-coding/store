import React from 'react';
import { motion } from 'framer-motion';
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
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-xl border-t border-brand-200/80 shadow-[0_-4px_25px_rgba(0,0,0,0.06)] px-2 py-1.5 transition-all duration-300">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {/* 1. Home Tab */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            currentView === 'home'
              ? 'text-dark font-bold'
              : 'text-neutral-600 hover:text-dark'
          }`}
          aria-label="الرئيسية"
        >
          <div className="relative">
            <Home className={`w-5 h-5 ${currentView === 'home' ? 'text-accent stroke-[2.4]' : ''}`} />
            {currentView === 'home' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">الرئيسية</span>
        </motion.button>

        {/* 2. Shop Tab */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => onNavigate('shop')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            currentView === 'shop'
              ? 'text-dark font-bold'
              : 'text-neutral-600 hover:text-dark'
          }`}
          aria-label="المعروضات"
        >
          <div className="relative">
            <Compass className={`w-5 h-5 ${currentView === 'shop' ? 'text-accent stroke-[2.4]' : ''}`} />
            {currentView === 'shop' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">التشكيلات</span>
        </motion.button>

        {/* 3. Track Order Tab */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => onNavigate('track')}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all cursor-pointer ${
            currentView === 'track'
              ? 'text-dark font-bold'
              : 'text-neutral-600 hover:text-dark'
          }`}
          aria-label="تتبع الشحنة"
        >
          <div className="relative">
            <Truck className={`w-5 h-5 ${currentView === 'track' ? 'text-accent stroke-[2.4]' : ''}`} />
            {currentView === 'track' && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-accent rounded-full" />
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">تتبع شحنتك</span>
        </motion.button>

        {/* 4. Wishlist Tab */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={onOpenWishlist}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-neutral-600 hover:text-dark transition-all cursor-pointer relative"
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
        </motion.button>

        {/* 5. Cart Tab */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={toggleCart}
          className="flex flex-col items-center justify-center py-1 px-3 rounded-xl text-neutral-600 hover:text-dark transition-all cursor-pointer relative"
          aria-label="حقيبة التسوق"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 bg-dark text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 tracking-tight">الحقيبة</span>
        </motion.button>
      </div>
    </div>
  );
};
