import { useLanguage } from '../context/language-context';

interface ReviewCardProps {
  review: {
    id: number | string;
    rating: number;
    textRu: string;
    textUz: string;
    authorRu: string;
    authorUz: string;
    date: string;
  };
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { t } = useLanguage();

  return (
    <div className="olam-review-card bg-white border border-[#d5dde8] rounded-[32px] p-5 space-y-3">
      {/* Stars */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < review.rating ? 'text-[#2858ff]' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>

      {/* Text */}
      <p className="text-base text-[#081826] leading-6">
        {t(review.textRu, review.textUz)}
      </p>

      {/* Author + Date */}
      <div className="flex flex-wrap gap-2 justify-between items-center text-sm text-[#66778a]">
        <span className="font-medium">{t(review.authorRu, review.authorUz)}</span>
        <span>{new Date(review.date).toLocaleDateString('ru-RU')}</span>
      </div>
    </div>
  );
}
