import { LocalizedLink as Link } from './localized-link';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../context/language-context';
import { ServiceMosaicCard } from './service-mosaic-card';
import { LoadingSpinner } from './LoadingSpinner';
import { fetchServices } from '../api/services';
import { adaptService } from '../utils/adapters';


export function ServicesMosaic() {
  const { t } = useLanguage();

  const { data: services, isLoading } = useQuery({
    queryKey: ['services', 'featured'],
    queryFn: () => fetchServices(),
    select: (apiServices) =>
      apiServices
        .filter((s) => s.isActive)
        .sort((a, b) => a.order - b.order)
        .slice(0, 6)
        .map(adaptService),
  });

  return (
    <section className="olam-services olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-8 gap-4">
        <div>
          <p className="text-xs sm:text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-3 sm:mb-4">
            {t('ВЫБЕРИТЕ НАПРАВЛЕНИЕ', "YO'NALISHNI TANLANG")}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-6">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
              {t('Диагностика', 'Diagnostika')}
            </h2>
            <span className="text-[32px] sm:text-[38px] lg:text-[44px] leading-[38px] sm:leading-[46px] lg:leading-[52px] text-[#66778a] font-light">/</span>
            <span className="text-[32px] sm:text-[38px] lg:text-[44px] leading-[38px] sm:leading-[46px] lg:leading-[52px] text-[#66778a] font-light">
              {t('Консультации', 'Konsultatsiyalar')}
            </span>
          </div>
        </div>
        <Link to="/services" className="olam-text-link text-sm sm:text-base text-[#1a45e6] font-medium flex items-center gap-2">
          {t('Все услуги', 'Barcha xizmatlar')}
          <span>→</span>
        </Link>
      </div>

      {/* Mosaic Grid */}
      {isLoading ? (
        <LoadingSpinner />
      ) : services && services.length >= 6 ? (
        <>
          {/* Desktop: fixed width mosaic */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-[370fr_440fr_566fr] gap-4 mb-4">
              <ServiceMosaicCard service={services[0]} />
              <ServiceMosaicCard service={services[1]} />
              <ServiceMosaicCard service={services[2]} />
            </div>
            <div className="grid grid-cols-[520fr_420fr_436fr] gap-4">
              <ServiceMosaicCard service={services[3]} />
              <ServiceMosaicCard service={services[4]} />
              <ServiceMosaicCard service={services[5]} />
            </div>
          </div>
          {/* Mobile/Tablet: responsive grid */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {services.map(service => (
              <ServiceMosaicCard key={service.id} service={service} />
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {services?.map(service => (
            <ServiceMosaicCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </section>
  );
}
