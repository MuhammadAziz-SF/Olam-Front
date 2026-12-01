import { useLanguage } from '../context/language-context';
import { mediaUrl } from '../hooks/usePublicContent';

interface ArticleCardProps {
  article: {
    id: string;
    categoryRu: string;
    categoryUz: string;
    titleRu: string;
    titleUz: string;
    excerptRu: string;
    excerptUz: string;
    readTime: number;
    date: string;
    imageUrl?: string;
  };
}

export function ArticleCard({ article }: ArticleCardProps) {
  const { t } = useLanguage();
  const imageByArticle: Record<string, string> = {
    'mri-preparation': '/figma/article-mri.jpg',
    'heart-health': '/figma/article-cardiology.jpg',
    'blood-pressure': '/figma/article-blood-pressure.jpg',
  };

  return (
    <article className="olam-article-card bg-white rounded-[32px] overflow-hidden">
      <img src={mediaUrl(article.imageUrl || imageByArticle[article.id])} alt="" className="w-full h-[224px] object-cover" loading="lazy" />

      {/* Content */}
      <div className="p-5 space-y-2">
        <span className="inline-block px-3 py-1.5 bg-[#f8fafd] rounded-full text-sm font-medium text-[#1a45e6]">
          {t(article.categoryRu, article.categoryUz)}
        </span>

        <h3 className="text-xl font-bold text-[#081826] leading-7">
          {t(article.titleRu, article.titleUz)}
        </h3>

        <p className="text-sm text-[#66778a] leading-6">
          {t(article.excerptRu, article.excerptUz)}
        </p>

        <div className="flex justify-between items-center pt-2">
          <span className="text-sm text-[#66778a]">
            {article.readTime} {t('мин', 'daq')} · {new Date(article.date).toLocaleDateString('ru-RU')}
          </span>
        </div>
      </div>
    </article>
  );
}
