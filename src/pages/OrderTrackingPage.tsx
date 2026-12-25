import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MessageCircle,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

interface OrderItem {
  name: string;
  price: number;
  selectedColor?: { name?: string; nameAr?: string; hex?: string };
  selectedSize?: string;
  quantity: number;
}

interface TrackedOrder {
  orderId: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  customer: {
    fullName: string;
    city: string;
    wilaya: string;
    phone: string;
  };
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  totalAmount: number;
}

const STATUS_STEPS = [
  {
    key: 'Pending',
    labelAr: 'تم استلام الطلب',
    descAr: 'تم تسجيل طلبك وجاري مراجعة التفاصيل.',
    icon: Clock
  },
  {
    key: 'Processing',
    labelAr: 'جاري التجهيز والتغليف',
    descAr: 'يجري فحص القطع وتغليف الطلب بعناية.',
    icon: Package
  },
  {
    key: 'Shipped',
    labelAr: 'خرج للتوصيل',
    descAr: 'شحنتك في طريقها إلى عنوانك.',
    icon: Truck
  },
  {
    key: 'Delivered',
    labelAr: 'تم التسليم بنجاح',
    descAr: 'تم تسليم الطلب للعميل بنجاح.',
    icon: CheckCircle2
  }
];

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const OrderTrackingPage: React.FC<{
  initialOrderId?: string;
  onNavigateToShop: () => void;
}> = ({ initialOrderId = '', onNavigateToShop }) => {
  const { formatPrice } = useCurrency();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [lastOrderPhone, setLastOrderPhone] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedPhone = localStorage.getItem('younes_last_order_phone');
      if (savedPhone) {
        setLastOrderPhone(savedPhone);
      }
      if (initialOrderId) {
        setSearchQuery(initialOrderId);
        fetchTracking(initialOrderId);
      }
    } catch (e) {}
  }, [initialOrderId]);

  const fetchTracking = async (idToTrack: string) => {
    const raw = idToTrack.trim();
    if (!raw) return;

    setIsLoading(true);
    setError(null);

    const cleanId = raw.replace(/[#\s]/g, '');

    try {
      const res = await fetch(`${API_BASE}/orders/track/${encodeURIComponent(cleanId || raw)}`);
      const data = await res.json();

      if (res.ok && data.success && data.data) {
        setOrder(data.data);
        setIsLoading(false);
        return;
      } else {
        throw new Error(data.message || 'لم يتم العثور على الطلب');
      }
    } catch (err: any) {
      console.warn('Track order lookup error:', err?.message || err);
      setError(
        `لم نتمكن من العثور على طلب مسجل برقم الهاتف: "${raw}". يرجى التأكد من كتابة نفس رقم الهاتف المستخدم عند تقديم الطلب.`
      );
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchTracking(searchQuery);
    }
  };

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'Pending': return 0;
      case 'Processing': return 1;
      case 'Shipped': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  };

  const currentStepIndex = order ? getStepIndex(order.status) : 0;

  const handleWhatsAppInquiry = () => {
    if (!order) return;
    const msg = encodeURIComponent(
      `مرحباً خدمة عملاء يونس سارتوريال، أود الاستفسار عن حالة طلبي المسجل باسم (${order.customer.fullName}) ورقم الهاتف (${order.customer.phone}).`
    );
    window.open(`https://wa.me/213657533005?text=${msg}`, '_blank');
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-[892px] mx-auto px-4 sm:px-8 bg-white text-right">
      {/* Header */}
      <div className="text-center max-w-[653px] mx-auto mb-12 space-y-2 pb-6 border-b border-black">
        <button
          onClick={onNavigateToShop}
          className="inline-flex items-center gap-1.5 text-xs uppercase text-[#999999] hover:text-black mb-2 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5" /> العودة للتسوق
        </button>
        <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-black">
          تتبع مسار شحنتك
        </h1>
        <p className="text-xs text-[#666666]">
          أدخل رقم الهاتف المستخدم أثناء الطلب لمتابعة حالة الشحنة فوراً.
        </p>
      </div>

      {/* Underline Search Form */}
      <div className="max-w-[653px] mx-auto mb-12">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs font-bold uppercase text-black pb-1">
              رقم الهاتف المسجل
            </label>
            <input
              type="tel"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="0657533005"
              className="ysl-input text-base sm:text-xs font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !searchQuery.trim()}
            className="w-full sm:w-auto px-8 py-3 bg-black hover:bg-neutral-800 text-white text-xs leading-3 uppercase tracking-wider disabled:bg-[#999999] transition-colors shrink-0 cursor-pointer rounded-none"
          >
            {isLoading ? 'جاري البحث...' : 'بحث'}
          </button>
        </form>

        {lastOrderPhone && (
          <div className="mt-4 flex items-center justify-between text-xs text-[#666666]">
            <span>آخر رقم مستخدم:</span>
            <button
              type="button"
              onClick={() => { setSearchQuery(lastOrderPhone); fetchTracking(lastOrderPhone); }}
              className="text-black underline underline-offset-4 font-mono cursor-pointer"
            >
              {lastOrderPhone}
            </button>
          </div>
        )}
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border border-black bg-packshot text-black p-4 text-xs flex items-center gap-3 max-w-[653px] mx-auto mb-10 rounded-none"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      <AnimatePresence>
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-10"
          >
            {/* Status Header */}
            <div className="p-6 border border-black bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-none">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase text-black block">
                  طلبية: {order.customer.fullName} — ({order.status})
                </span>
                <p className="text-xs text-[#666666]">
                  التاريخ: <span dir="ltr" className="font-mono text-black">{new Date(order.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span> • {order.customer.city}، {order.customer.wilaya}
                </p>
              </div>

              <button
                onClick={handleWhatsAppInquiry}
                className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-xs uppercase flex items-center gap-2 transition-colors cursor-pointer rounded-none self-start sm:self-auto"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>استفسار عبر WHATSAPP</span>
              </button>
            </div>

            {/* Stepper Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-4 border-t border-b border-[#E5E5E5] divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#E5E5E5]">
              {STATUS_STEPS.map((step, idx) => {
                const isCompleted = idx <= currentStepIndex;
                const Icon = step.icon;
                return (
                  <div key={step.key} className="p-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-7 h-7 flex items-center justify-center rounded-none ${isCompleted ? 'bg-black text-white' : 'bg-packshot text-[#999999]'}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <h4 className={`text-xs font-bold ${isCompleted ? 'text-black' : 'text-[#999999]'}`}>
                        {step.labelAr}
                      </h4>
                    </div>
                    <p className="text-[11px] text-[#666666] leading-4">{step.descAr}</p>
                  </div>
                );
              })}
            </div>

            {/* Order Items & Receipt */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-3">
                <h3 className="text-xs font-bold uppercase text-black pb-2 border-b border-black">
                  القطع المطلوبة ({order.items.length})
                </h3>
                <div className="divide-y divide-[#E5E5E5]">
                  {order.items.map((item, i) => (
                    <div key={i} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <h4 className="font-bold text-black">{item.name}</h4>
                        <span className="text-[#666666] text-[11px]">
                          {item.selectedColor && (item.selectedColor.nameAr || item.selectedColor.name)}
                          {item.selectedSize && ` • ${item.selectedSize}`} • الكمية: {item.quantity}
                        </span>
                      </div>
                      <span className="font-bold text-black">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-packshot p-6 space-y-4 rounded-none">
                <h3 className="text-xs font-bold uppercase text-black pb-2 border-b border-black">
                  ملخص الفاتورة
                </h3>
                <div className="space-y-1 text-xs text-black">
                  <p className="font-bold">{order.customer.fullName}</p>
                  <p className="text-[#666666]">{order.customer.city}، {order.customer.wilaya}</p>
                  <p className="font-mono text-[#666666]">{order.customer.phone}</p>
                </div>
                <div className="pt-3 border-t border-[#E5E5E5] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#666666]">المجموع الفرعي</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#666666]">التوصيل</span>
                    <span>
                      {formatPrice(
                        order.shippingCost !== undefined && order.shippingCost !== null
                          ? order.shippingCost
                          : Math.max(0, (order.totalAmount || 0) - (order.subtotal || 0) + (order.discount || 0))
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 border-t border-black">
                    <span>الإجمالي</span>
                    <span>{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
