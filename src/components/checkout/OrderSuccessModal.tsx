import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Printer, Truck, X } from 'lucide-react';
import { type CartItem } from '../../context/CartContext';
import { useCurrency } from '../../context/CurrencyContext';

interface OrderSuccessModalProps {
  orderId: string;
  customerData: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    notes?: string;
  };
  cartItems: CartItem[];
  subtotal: number;
  total: number;
  onNewOrder: () => void;
  onTrackOrder?: (orderId: string) => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  orderId,
  customerData,
  cartItems,
  subtotal: _subtotal,
  total,
  onNewOrder,
  onTrackOrder
}) => {
  const { formatPrice } = useCurrency();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-center justify-center bg-black/60">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white max-w-2xl w-full p-6 sm:p-10 z-10 border border-black rounded-none text-right"
      >
        <button
          type="button"
          onClick={onNewOrder}
          className="absolute top-5 left-5 p-2 text-black hover:opacity-60 transition-opacity z-20 cursor-pointer"
          title="إغلاق"
          aria-label="إغلاق"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-3 pb-6 border-b border-black">
          <CheckCircle2 className="w-7 h-7 text-black mx-auto" />
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#999999]">
            مرجع الطلب: {orderId}
          </span>
          <h2 className="text-sm font-bold uppercase tracking-wider text-black">
            شكراً لك، {customerData.fullName} — تم تأكيد طلبك
          </h2>
          <p className="text-xs text-[#666666] max-w-md mx-auto">
            تم استلام طلبك رقم ({orderId}) بنجاح وجاري تجهيزه للتوصيل.
          </p>
        </div>

        <div className="py-6 space-y-6">
          <div className="bg-packshot p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-black rounded-none">
            <div>
              <span className="font-bold uppercase block mb-1">عنوان التوصيل</span>
              <p>{customerData.fullName}</p>
              <p className="text-[#666666]">{customerData.address}</p>
              <p className="text-[#666666]">{customerData.city}، {customerData.country}</p>
            </div>
            <div>
              <span className="font-bold uppercase block mb-1">التواصل والدفع</span>
              <p className="font-mono">{customerData.phone}</p>
              <p className="mt-1 text-[#666666]">الدفع عند الاستلام بعد المعاينة</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-black">القطع المطلوبة ({cartItems.length})</h4>
            <div className="max-h-40 overflow-y-auto divide-y divide-[#E5E5E5]">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center justify-between text-xs py-2.5">
                  <div className="flex items-center gap-3">
                    <img src={item.product.images[0]} alt="" className="w-10 h-12 object-cover bg-packshot rounded-none" />
                    <div>
                      <p className="font-bold text-black">{item.product.name}</p>
                      <span className="text-[#666666] text-[11px]">
                        {item.selectedColor.nameAr || item.selectedColor.name} / {item.selectedSize} × {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span className="font-bold text-black">{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between text-xs font-bold uppercase text-black pt-4 border-t border-black">
            <span>إجمالي المبلغ المستحق</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E5E5E5]">
          {onTrackOrder && (
            <button
              onClick={() => onTrackOrder(orderId)}
              className="flex-1 py-3 bg-black hover:bg-neutral-800 text-white text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>تتبع الشحنة</span>
            </button>
          )}

          <button
            onClick={handlePrint}
            className="flex-1 py-3 bg-white hover:bg-packshot text-black border border-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-none"
          >
            <Printer className="w-3.5 h-3.5" /> طباعة الإيصال
          </button>

          <button
            onClick={onNewOrder}
            className="flex-1 py-3 bg-packshot hover:bg-[#EFECE8] text-black text-xs uppercase tracking-wider flex items-center justify-center transition-colors cursor-pointer rounded-none"
          >
            العودة للتسوق
          </button>
        </div>
      </motion.div>
    </div>
  );
};
