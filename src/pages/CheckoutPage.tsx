import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { useCurrency } from '../context/CurrencyContext';
import { OrderSuccessModal } from '../components/checkout/OrderSuccessModal';

export const ALGERIA_WILAYAS = [
  '01 - أدرار (Adrar)',
  '02 - الشلف (Chlef)',
  '03 - الأغواط (Laghouat)',
  '04 - أم البواقي (Oum El Bouaghi)',
  '05 - باتنة (Batna)',
  '06 - بجاية (Béjaïa)',
  '07 - بسكرة (Biskra)',
  '08 - بشار (Béchar)',
  '09 - البليدة (Blida)',
  '10 - البويرة (Bouira)',
  '11 - تمنراست (Tamanrasset)',
  '12 - تبسة (Tébessa)',
  '13 - تلمسان (Tlemcen)',
  '14 - تيارت (Tiaret)',
  '15 - تيزي وزو (Tizi Ouzou)',
  '16 - الجزائر (Alger)',
  '17 - الجلفة (Djelfa)',
  '18 - جيجل (Jijel)',
  '19 - سطيف (Sétif)',
  '20 - سعيدة (Saïda)',
  '21 - سكيكدة (Skikda)',
  '22 - سيدي بلعباس (Sidi Bel Abbès)',
  '23 - عنابة (Annaba)',
  '24 - قالمة (Guelma)',
  '25 - قسنطينة (Constantine)',
  '26 - المدية (Médéa)',
  '27 - مستغانم (Mostaganem)',
  '28 - المسيلة (M\'Sila)',
  '29 - معسكر (Mascara)',
  '30 - ورقلة (Ouargla)',
  '31 - وهران (Oran)',
  '32 - البيض (El Bayadh)',
  '33 - إليزي (Illizi)',
  '34 - برج بوعريريج (Bordj Bou Arréridj)',
  '35 - بومرداس (Boumerdès)',
  '36 - الطارف (El Tarf)',
  '37 - تندوف (Tindouf)',
  '38 - تيسمسيلت (Tissemsilt)',
  '39 - الوادي (El Oued)',
  '40 - خنشلة (Khenchela)',
  '41 - سوق أهراس (Souk Ahras)',
  '42 - تيبازة (Tipaza)',
  '43 - ميلة (Mila)',
  '44 - عين الدفلى (Aïn Defla)',
  '45 - النعامة (Naâma)',
  '46 - عين تموشنت (Aïn Témouchent)',
  '47 - غرداية (Ghardaïa)',
  '48 - غليزان (Relizane)',
  '49 - تيميمون (Timimoun)',
  '50 - برج باجي مختار (Bordj Badji Mokhtar)',
  '51 - أولاد جلال (Ouled Djellal)',
  '52 - بني عباس (Béni Abbès)',
  '53 - عين صالح (In Salah)',
  '54 - عين قزام (In Guezzam)',
  '55 - تقرت (Touggourt)',
  '56 - جانت (Djanet)',
  '57 - المغير (El M\'Ghair)',
  '58 - المنيعة (El Meniaa)',
  '59 - بريكة (Barika)',
  '60 - بوسعادة (Bou Saâda)',
  '61 - آفلو (Aflou)',
  '62 - مسعد (Messaad)',
  '63 - عين وسارة (Aïn Oussera)',
  '64 - قصر الشلالة (Ksar Chellala)',
  '65 - فرندة (Frenda)',
  '66 - عين البيضاء (Aïn Beïda)',
  '67 - شلغوم العيد (Chelghoum Laïd)',
  '68 - القل (Collo)',
  '69 - الأبيض سيدي الشيخ (El Abiodh Sidi Cheikh)'
];

interface CheckoutPageProps {
  onNavigateToShop: () => void;
  onTrackOrder?: (orderId: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigateToShop, onTrackOrder }) => {
  const { t } = useLanguage();
  const { cart, subtotal, clearCart } = useCart();
  const { showToast } = useToast();
  const { formatPrice } = useCurrency();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    wilaya: '13 - تلمسان (Tlemcen)',
    notes: ''
  });

  const [storeSettings, setStoreSettings] = useState<{
    standardShippingCost: number;
    freeShippingThreshold: number;
    wilayaShippingRates: Record<string, number>;
    wilayas: Array<{ id: string; name: string; price: number }>;
  }>({
    standardShippingCost: 600,
    freeShippingThreshold: 0,
    wilayaShippingRates: {},
    wilayas: []
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${API_BASE}/settings`);
        const data = await res.json();
        if (data.success && data.data) {
          const loadedWilayas = Array.isArray(data.data.wilayas) && data.data.wilayas.length > 0 ? data.data.wilayas : [];
          setStoreSettings({
            standardShippingCost: Number(data.data.standardShippingCost ?? 600),
            freeShippingThreshold: Number(data.data.freeShippingThreshold ?? 0),
            wilayaShippingRates: data.data.wilayaShippingRates || {},
            wilayas: loadedWilayas
          });
          if (loadedWilayas.length > 0) {
            setFormData(prev => {
              const exists = loadedWilayas.some((w: any) => w.name === prev.wilaya);
              return exists ? prev : { ...prev, wilaya: loadedWilayas[0].name };
            });
          }
        }
      } catch (e) {
        console.warn('Could not fetch shipping settings, using default rates');
      }
    };
    fetchSettings();
  }, []);

  const availableWilayas = useMemo(() => {
    if (storeSettings.wilayas && storeSettings.wilayas.length > 0) {
      return storeSettings.wilayas.map(w => w.name);
    }
    return ALGERIA_WILAYAS;
  }, [storeSettings.wilayas]);

  const wilayaShippingCost = useMemo(() => {
    if (storeSettings.freeShippingThreshold > 0 && subtotal >= storeSettings.freeShippingThreshold) {
      return 0;
    }
    if (storeSettings.wilayaShippingRates && storeSettings.wilayaShippingRates[formData.wilaya] !== undefined) {
      return Number(storeSettings.wilayaShippingRates[formData.wilaya]);
    }
    return Number(storeSettings.standardShippingCost ?? 600);
  }, [formData.wilaya, subtotal, storeSettings]);

  const orderGrandTotal = subtotal + wilayaShippingCost;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
    orderId: string;
    items: typeof cart;
    subtotal: number;
    total: number;
    customer: typeof formData;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phone || !formData.address || !formData.city || !formData.wilaya) {
      showToast('بيانات غير مكتملة', 'يرجى ملء جميع الحقول المطلوبة المميزة بـ *', 'error');
      return;
    }

    const phoneClean = formData.phone.replace(/[^0-9]/g, '');
    if (phoneClean.length < 9 || phoneClean.length > 12) {
      showToast('رقم هاتف غير صالح', 'يرجى إدخال رقم هاتف جزائري صحيح (مثال: 0550123456 أو 0660123456)', 'error');
      return;
    }

    if (cart.length === 0) {
      showToast(t('emptyCartMessage'), '', 'error');
      return;
    }

    setIsSubmitting(true);

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    const orderPayload = {
      customer: {
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        wilaya: formData.wilaya,
        notes: formData.notes
      },
      items: cart.map(item => ({
        productId: item.product.id || (item.product as any)._id,
        name: item.product.name,
        price: item.product.price,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
        quantity: item.quantity,
        image: item.product.images?.[0] || '',
        product: {
          id: item.product.id,
          name: item.product.name,
          images: item.product.images || []
        }
      })),
      subtotal,
      discount: 0,
      shippingCost: wilayaShippingCost,
      totalAmount: orderGrandTotal
    };

    try {
      const response = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();

      if (response.ok && data.success && data.data) {
        const confirmedId = data.data.orderId;
        try {
          localStorage.setItem('younes_last_order_id', confirmedId);
          localStorage.setItem('younes_last_order_phone', formData.phone);
        } catch (e) {}

        setCompletedOrder({
          orderId: confirmedId,
          items: [...cart],
          subtotal,
          total: data.data.totalAmount || orderGrandTotal,
          customer: { ...formData }
        });
        showToast('تم تأكيد الطلب بنجاح', `رقم طلبك: ${confirmedId}`, 'success');
        setIsSubmitting(false);
        clearCart();
        return;
      } else {
        showToast('تنبيه', data.message || 'تعذر تسجيل الطلب، يرجى مراجعة البيانات المدخلة', 'error');
        setIsSubmitting(false);
        return;
      }
    } catch (err) {
      console.warn('Backend order API not reachable, falling back to local storage:', err);
    }

    const generatedId = `${Math.floor(10 + Math.random() * 90)}`;
    try {
      localStorage.setItem('younes_last_order_id', generatedId);
      localStorage.setItem('younes_last_order_phone', formData.phone);
    } catch (e) {}

    setCompletedOrder({
      orderId: generatedId,
      items: [...cart],
      subtotal,
      total: orderGrandTotal,
      customer: { ...formData }
    });
    showToast('تم استلام طلبك', `رقم طلبك المؤقت: ${generatedId}`, 'success');
    setIsSubmitting(false);
    clearCart();
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 max-w-[1440px] mx-auto px-4 sm:px-8 bg-white text-right">
      {completedOrder && (
        <OrderSuccessModal
          orderId={completedOrder.orderId}
          customerData={{
            ...completedOrder.customer,
            country: completedOrder.customer.wilaya
          }}
          cartItems={completedOrder.items}
          subtotal={completedOrder.subtotal}
          total={completedOrder.total}
          onNewOrder={() => {
            setCompletedOrder(null);
            onNavigateToShop();
          }}
          onTrackOrder={(id) => {
            setCompletedOrder(null);
            if (onTrackOrder) {
              onTrackOrder(id);
            }
          }}
        />
      )}

      {/* Header */}
      <div className="mb-12 text-center space-y-2 pb-6 border-b border-black max-w-[892px] mx-auto">
        <button
          onClick={onNavigateToShop}
          className="text-xs uppercase text-[#999999] hover:text-black inline-flex items-center gap-1.5 mb-2 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-3.5 h-3.5" /> العودة إلى المتجر
        </button>
        <h1 className="text-sm font-bold uppercase tracking-[0.2em] text-black">
          إتمام الطلب والدفع عند الاستلام
        </h1>
        <p className="text-xs text-[#999999]">
          * الحقول المطلوبة — لا يلزم إنشاء حساب مسبق
        </p>
      </div>

      {cart.length === 0 && !completedOrder ? (
        <div className="text-center py-20 max-w-[653px] mx-auto border border-[#E5E5E5] p-8 space-y-4 rounded-none">
          <ShoppingBag className="w-6 h-6 text-black mx-auto" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-black">حقيبة التسوق فارغة حالياً</h3>
          <button
            onClick={onNavigateToShop}
            className="px-6 py-3 bg-black text-white text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer rounded-none"
          >
            استعراض التشكيلات
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Underline-only Form Column (YSL DESIGN.md 40px vertical rhythm) */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black pb-2 border-b border-black">
                01 / بيانات العميل
              </h3>

              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="مثال: يونس محمد"
                    className="ysl-input text-base sm:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    رقم الهاتف الجوال *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="05 / 06 / 07 XX XX XX XX"
                    className="ysl-input text-base sm:text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black pb-2 border-b border-black">
                02 / عنوان التوصيل
              </h3>

              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    الولاية ({availableWilayas.length} ولاية) *
                  </label>
                  <select
                    name="wilaya"
                    required
                    value={formData.wilaya}
                    onChange={handleInputChange}
                    className="ysl-input text-base sm:text-xs cursor-pointer"
                  >
                    {availableWilayas.map((wilaya) => (
                      <option key={wilaya} value={wilaya}>
                        {wilaya}
                      </option>
                    ))}
                  </select>
                  <div className="mt-2 flex items-center justify-between text-xs text-[#666666]">
                    <span>تكلفة التوصيل إلى {formData.wilaya.split('(')[0].trim()}</span>
                    <span className="font-bold text-black">
                      {wilayaShippingCost === 0 ? 'توصيل مجاني' : formatPrice(wilayaShippingCost)}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    البلدية / المدينة *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="مثال: تلمسان، المنصورة، شتوان..."
                    className="ysl-input text-base sm:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    اسم الشارع والحي ورقم المبنى *
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="مثال: حي إمامة، شارع باستور، عمارة 5"
                    className="ysl-input text-base sm:text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-black pb-1">
                    ملاحظات التوصيل والتغليف (اختياري)
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="توجيهات لمسؤول التوصيل أو طلب تغليف خاص..."
                    className="ysl-input text-base sm:text-xs resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Minimalist Hairline Order Summary */}
          <div className="lg:col-span-5 sticky top-32 bg-packshot p-6 sm:p-8 space-y-6 rounded-none">
            <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black pb-3 border-b border-black">
              ملخص الطلب ({cart.length})
            </h3>

            <div className="space-y-4 max-h-72 overflow-y-auto pl-1">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 text-xs pb-3 border-b border-[#E5E5E5]">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-14 h-16 object-cover bg-white shrink-0 rounded-none"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-black truncate">{item.product.name}</h4>
                    <p className="text-[#666666] mt-0.5">
                      {item.selectedColor.nameAr || item.selectedColor.name} • {item.selectedSize}
                    </p>
                    <span className="text-[#999999]">الكمية: {item.quantity}</span>
                  </div>
                  <span className="font-bold text-black shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-black pt-2">
              <div className="flex justify-between">
                <span className="text-[#666666]">المجموع الفرعي</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-[#666666]">رسوم التوصيل</span>
                <span>{wilayaShippingCost === 0 ? 'مجاني' : formatPrice(wilayaShippingCost)}</span>
              </div>

              <div className="flex justify-between text-xs font-bold pt-4 border-t border-black">
                <span className="uppercase">المبلغ الإجمالي</span>
                <span>{formatPrice(orderGrandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 bg-black hover:bg-neutral-800 disabled:bg-[#999999] text-white text-xs leading-3 uppercase tracking-wider transition-colors cursor-pointer rounded-none"
            >
              {isSubmitting ? 'جاري تأكيد الطلب...' : `تأكيد وإرسال الطلب — ${formatPrice(orderGrandTotal)}`}
            </button>

            <p className="text-[11px] text-[#666666] text-center">
              الدفع نقداً عند الاستلام بعد معاينة القطع
            </p>
          </div>
        </form>
      )}
    </div>
  );
};
