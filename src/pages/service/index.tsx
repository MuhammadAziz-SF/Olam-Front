import { LocalizedLink as Link } from '../../components/localized-link';
import { useState } from 'react';
import { PageIntro } from '../../components/page-intro';
import { DiagnosticsSection } from '../../components/diagnostics-section';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../context/language-context';
import { ServiceMosaicCard } from '../../components/service-mosaic-card';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorMessage } from '../../components/ErrorMessage';
import { fetchServices } from '../../api/services';
import { adaptService } from '../../utils/adapters';

export function ServicePage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const selectCategory = (nextCategory: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (nextCategory) next.set('category', nextCategory);
      else next.delete('category');
      return next;
    });
  };

  const {
    data: allServices,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['services'],
    queryFn: () => fetchServices(),
    select: (apiServices) => apiServices.filter((s) => s.isActive).map(adaptService),
  });
  const categories = Array.from(
    new Map(
      (allServices || [])
        .filter((item) => item.category)
        .map((item) => [item.categoryId, item.category!])
    ).values()
  );
  const services = allServices?.filter(
    (item) =>
      (!category || item.categoryId === category) &&
      [item.titleRu, item.titleUz].some((value) =>
        value.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())
      )
  );

  return (
    <div>
      <PageIntro
        title={t('Услуги', 'Xizmatlar')}
        description={t(
          'Диагностика, консультации специалистов и лечение в одной клинике. Найдите нужную услугу или выберите направление.',
          'Diagnostika, mutaxassislar konsultatsiyasi va davolash bir klinikada. Kerakli xizmat yoki yo‘nalishni tanlang.'
        )}
      >
        <input
          type="search"
          aria-label={t('Найти услугу', 'Qidirish')}
          placeholder={t('Найти услугу', 'Qidirish')}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </PageIntro>

      {/* Filters */}
      <section className="olam-gutter py-8 bg-white border-b border-[#d5dde8] sticky top-0 z-10">
        <div className="flex gap-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => selectCategory('')}
            aria-pressed={!category}
            className={`olam-soft-action px-6 py-2 rounded-full text-base font-medium whitespace-nowrap ${!category ? 'bg-[#2858ff] text-white hover:bg-[#1a45e6]' : 'bg-[#f8fafd] text-[#081826]'}`}
          >
            {t('Все', 'Hammasi')}
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectCategory(item.id)}
              aria-pressed={category === item.id}
              className={`olam-soft-action px-6 py-2 rounded-full text-base font-medium whitespace-nowrap ${category === item.id ? 'bg-[#2858ff] text-white hover:bg-[#1a45e6]' : 'bg-[#f8fafd] text-[#081826]'}`}
            >
              {t(item.name, item.nameUz || item.name)}
            </button>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
        {isLoading && <LoadingSpinner />}
        {error && <ErrorMessage error={error as Error} retry={refetch} />}
        {services && services.length === 0 && (
          <div className="text-center py-10 sm:py-12 lg:py-[60px]">
            <p className="text-lg text-[#66778a]">
              {t('Услуги не найдены', 'Xizmatlar topilmadi')}
            </p>
          </div>
        )}
        {services && services.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => (
              <ServiceMosaicCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </section>
      <section className="olam-guide olam-gutter">
        <div className="olam-guide-intro">
          <p className="olam-eyebrow">{t('ВСЕ НАПРАВЛЕНИЯ', 'BARCHA YO‘NALISHLAR')}</p>
          <h2>{t('Найдите нужного специалиста', 'Kerakli mutaxassisni toping')}</h2>
          <p>
            {t(
              'Выберите направление, чтобы узнать подробнее об услугах клиники.',
              'Klinika xizmatlari haqida batafsil bilish uchun yo‘nalishni tanlang.'
            )}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {allServices?.map((service, index) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="olam-soft-action flex items-center gap-4 rounded-3xl border border-[#d5dde8] p-5"
            >
              <span className="text-sm text-[#2858ff]">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-lg font-medium flex-1">
                {t(service.titleRu, service.titleUz)}
              </span>
              <span aria-hidden="true" className="text-[#2858ff]">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
      <DiagnosticsSection />
    </div>
  );
}
