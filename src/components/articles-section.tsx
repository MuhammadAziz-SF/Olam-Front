import { useLanguage } from '../context/language-context';
import { ArticleCard } from './article-card';
import { articles } from '../data/articles';
import { usePublicContent } from '../hooks/usePublicContent';

export function ArticlesSection() {
  const { t } = useLanguage();
  const visibleArticles = usePublicContent('content_articles', articles);
  const content = usePublicContent<Record<string, string>>('content_home', {});

  return (
    <section className="olam-articles olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-4">
            {t('ПАЦИЕНТАМ', 'BLOG')}
          </p>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-tight lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
            {t(content.articlesTitleRu || 'Полезно знать до приёма', content.articlesTitleUz || 'Salomatlik haqida foydali maqolalar')}
          </h2>
        </div>
        <a href="#article-list" className="olam-text-link text-base text-[#1a45e6] font-medium flex items-center gap-2">
          {t('Все материалы', 'Barcha maqolalar')}
          <span>→</span>
        </a>
      </div>

      {/* Articles Grid */}
      <div id="article-list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 scroll-mt-24">
        {visibleArticles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
