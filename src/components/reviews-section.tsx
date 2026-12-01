import { useLanguage } from '../context/language-context';
import { ReviewCard } from './review-card';
import { reviews } from '../data/reviews';
import { usePublicContent } from '../hooks/usePublicContent';

export function ReviewsSection() {
  const { t } = useLanguage();
  const visibleReviews = usePublicContent('content_reviews', reviews);
  const content = usePublicContent<Record<string, string>>('content_home', {});

  return (
    <section className="olam-reviews olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-4">
            {t('ОТЗЫВЫ', 'SHARHLAR')}
          </p>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
            {t(content.reviewsTitleRu || 'Что говорят наши пациенты', content.reviewsTitleUz || 'Bemorlarimiz nima deyishadi')}
          </h2>
        </div>
        <a href="#review-list" className="olam-text-link text-base text-[#1a45e6] font-medium flex items-center gap-2">
          {t('Все отзывы', 'Barcha sharhlar')}
          <span>→</span>
        </a>
      </div>

      {/* Layout: Metric + Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-4">
        {/* Metric Card */}
        <div className="olam-review-metric rounded-[32px] p-[30px] flex flex-col items-start gap-3">
          <p className="text-[72px] leading-[76px] font-bold">{content.reviewsRating || '4.8'}</p>
          <p className="text-2xl leading-8 font-medium uppercase">
            {t('Средняя оценка', 'O\'rtacha baho')}
          </p>
          <p className="text-sm leading-5 mt-auto">
            {t(`На основе ${content.reviewsCount || '500'}+ отзывов`, `${content.reviewsCount || '500'}+ sharh asosida`)}
          </p>
        </div>

        {/* Review Grid */}
        <div id="review-list" className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 scroll-mt-24">
          {visibleReviews.map(review => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
