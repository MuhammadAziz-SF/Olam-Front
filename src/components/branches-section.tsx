import { useLanguage } from '../context/language-context';
import { BranchCard } from './branch-card';
import { FaqSection } from './faq-section';
import { mapHref } from '../data/locations';
import { usePublicBranches } from '../hooks/usePublicContent';

export function BranchesSection() {
  const { t } = useLanguage();
  const branches = usePublicBranches();

  return (
    <section className="olam-branches olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
      {/* Branches */}
      <div className="mb-16">
        <div className="mb-8">
          <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-4">
            {t('КОНТАКТЫ', 'ALOQA')}
          </p>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826] mb-4">
            {t('OLAM рядом, когда нужна помощь', 'OLAM yaqinda, yordam kerak bo\'lganda')}
          </h2>
          <p className="text-base text-[#66778a]">
            {t('Выберите удобный филиал', 'Biz Uchtepadamiz')}
          </p>
        </div>

        <div className={`grid grid-cols-1 ${branches.length === 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-[1fr_1fr_1.28fr]'} gap-5 lg:gap-4`}>
          {branches.map(location => (
            <BranchCard key={location.id} location={location} />
          ))}

          {/* Route Card */}
          <div className="olam-route-card bg-[#ff3347] rounded-[32px] p-6 flex flex-col justify-between text-white">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">{t('Как добраться', 'Qanday borish')}</h3>
              <p className="text-base opacity-90">
                {t('Построить маршрут до клиники', 'Klinikaga yo‘nalish olish')}
              </p>
            </div>
            <div className="space-y-3">
              {branches.map((location) => (
                <a key={location.id} href={mapHref(location.address)} target="_blank" rel="noopener noreferrer" className="olam-soft-action block w-full bg-white text-[#ff3347] px-6 py-3 rounded-full text-base font-medium text-center">
                  📍 {t(location.nameRu, location.nameUz)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <FaqSection />
    </section>
  );
}
