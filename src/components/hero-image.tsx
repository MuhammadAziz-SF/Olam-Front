import { useLanguage } from '../context/language-context';
import { useSettings } from '../context/settings-context';
import { mediaUrl, usePublicBranches, usePublicContent } from '../hooks/usePublicContent';

export function HeroImage() {
  const { t } = useLanguage();
  const { isLoading } = useSettings();
  const content = usePublicContent<Record<string, string>>('content_home', {});
  const branches = usePublicBranches();

  return (
    <div className="olam-hero-image" aria-busy={isLoading}>
      {isLoading ? <div className="absolute inset-0 bg-[#f0f4ff]" aria-hidden="true" /> : <img src={mediaUrl(content.heroImage || '/figma/hero-doctor.jpg')} alt={t('Клиника OLAM', 'OLAM klinikasi')} className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />}
      <div className="absolute bottom-5 left-4 sm:bottom-6 sm:left-6 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 bg-[#2858ff] rounded-full"></span>
        <span className="text-sm font-medium text-[#081826]">
          {t('Диагностика', 'Diagnostika')}
        </span>
      </div>

      <div className="absolute bottom-5 right-4 sm:bottom-6 sm:right-6 bg-[#2858ff] text-white px-4 py-2 rounded-full shadow-lg">
        <span className="text-sm font-medium">
          {branches[0] ? t(branches[0].nameRu, branches[0].nameUz) : 'OLAM'}
        </span>
      </div>
    </div>
  );
}
