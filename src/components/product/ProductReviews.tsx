import React, { useState } from 'react';
import { Star, MessageSquare, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export interface CustomerReview {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

const DEFAULT_REVIEWS: Record<string, CustomerReview[]> = {
  default: [
    {
      id: 'rev-1',
      name: 'مهدي بن يحيى',
      city: 'الجزائر العاصمة',
      rating: 5,
      date: 'منذ 3 أيام',
      comment: 'جودة القماش والخياطة تفوق التوقعات. القطن فائق النعومة والقصة متوازنة جداً.',
      verified: true
    },
    {
      id: 'rev-2',
      name: 'سفيان دراجي',
      city: 'وهران',
      rating: 5,
      date: 'منذ أسبوع',
      comment: 'التغليف الملكي والصندوق الفاخر جعلت فتح الطرد تجربة استثنائية والتوصيل سريع.',
      verified: true
    },
    {
      id: 'rev-3',
      name: 'طارق بلقاسم',
      city: 'تلمسان',
      rating: 5,
      date: 'منذ أسبوعين',
      comment: 'اللون والمقاس مطابق تماماً للصور المعروضة. الأزرار الصدفية والمظهر كلاسيكي 100%.',
      verified: true
    }
  ]
};

export const ProductReviews: React.FC<{
  productId: string;
  productName: string;
  rating: number;
  reviewCount: number;
}> = ({ productId, productName, rating, reviewCount }) => {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    const saved = localStorage.getItem(`reviews_${productId}`);
    return saved ? JSON.parse(saved) : DEFAULT_REVIEWS.default;
  });

  const [isAddingReview, setIsAddingReview] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newComment, setNewComment] = useState('');

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) {
      showToast('بيانات غير مكتملة', 'يرجى إدخال اسمك وتعليقك حول القطعة.', 'error');
      return;
    }

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: newName.trim(),
      city: newCity.trim() || 'الجزائر',
      rating: newRating,
      date: 'الآن',
      comment: newComment.trim(),
      verified: true
    };

    const updated = [newRev, ...reviews];
    setReviews(updated);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(updated));

    showToast('شكراً لتقييمك!', 'تمت إضافة تقييمك بنجاح.', 'success');
    setNewName('');
    setNewCity('');
    setNewComment('');
    setIsAddingReview(false);
  };

  return (
    <div className="pt-16 border-t border-[#E5E5E5] space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#E5E5E5]">
        <div className="space-y-1">
          <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-black">
            تقييمات العملاء ({reviewCount || reviews.length}) — {rating.toFixed(1)} / 5
          </h3>
          <p className="text-xs text-[#999999]">
            تقييمات صادرة من عملاء استلموا وعاينوا أزياء YOUNES SARTORIAL
          </p>
        </div>

        <button
          onClick={() => setIsAddingReview(!isAddingReview)}
          className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-xs uppercase flex items-center gap-2 transition-colors cursor-pointer rounded-none self-start sm:self-auto"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{isAddingReview ? 'إلغاء' : 'أضف تقييمك'}</span>
        </button>
      </div>

      {isAddingReview && (
        <form onSubmit={handleSubmitReview} className="max-w-[653px] space-y-6 pb-8 border-b border-black">
          <h4 className="text-xs font-bold uppercase text-black">تقييمك لـ {productName}</h4>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-black">التقييم</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setNewRating(star)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${
                      star <= newRating ? 'text-black fill-black' : 'text-[#CCCCCC]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase text-black pb-1">الاسم الكامل *</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="الاسم الكامل"
                className="ysl-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-black pb-1">الولاية / المدينة</label>
              <input
                type="text"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="مثال: وهران، تلمسان..."
                className="ysl-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-black pb-1">رأيك في القطعة *</label>
            <textarea
              required
              rows={2}
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="اكتب انطباعك عن القماش والمقاس..."
              className="ysl-input resize-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-black hover:bg-neutral-800 text-white text-xs uppercase flex items-center gap-2 transition-colors cursor-pointer rounded-none"
          >
            <Send className="w-3.5 h-3.5" />
            <span>نشر التقييم</span>
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="pt-5 border-t border-black space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#999999]">
                <div className="flex gap-0.5 text-black">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-black" />
                  ))}
                </div>
                <span>{rev.date}</span>
              </div>
              <p className="text-xs text-black leading-5">
                "{rev.comment}"
              </p>
            </div>

            <div className="text-xs pt-2">
              <span className="font-bold text-black block">{rev.name}</span>
              <span className="text-[#999999] text-[11px]">{rev.city}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
