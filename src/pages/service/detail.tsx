import { Seo } from '../../components/seo';
import { isMissingPage } from '../../utils/indexing';
import { usesMriQueue } from '../../utils/service-admission';
import { LocalizedLink as Link } from '../../components/localized-link';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../../context/language-context';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorMessage } from '../../components/ErrorMessage';
import { fetchService } from '../../api/services';
import { mediaUrl, useClinicPhone } from '../../hooks/usePublicContent';
import { FaqSection } from '../../components/faq-section';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const clinicPhone = useClinicPhone();

  const { data: service, isLoading, error, refetch } = useQuery({
    queryKey: ['service', slug],
    queryFn: () => fetchService(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <><Seo /><LoadingSpinner /></>;
  if (!service && error) return <><Seo noindex={isMissingPage(error)} title={t("Страница недоступна | OLAM", "Sahifa mavjud emas | OLAM")} /><ErrorMessage error={error as Error} retry={refetch} /></>;
  if (!service) return <><Seo /><ErrorMessage retry={refetch} /></>;
  const mriQueue = usesMriQueue(service);

  return (
    <div>
      <Seo title={`${t(service.name, service.nameUz || service.name)} — ${mriQueue ? t('МРТ по живой очереди в OLAM', 'OLAMda MRT jonli navbat asosida') : t("цена и запись в OLAM", "OLAM narxi va qabul")}`} description={mriQueue ? t('МРТ в OLAM в Ташкенте: приём в порядке живой очереди в клинике, без предварительной записи. Уточните подготовку по телефону.', 'Toshkentdagi OLAM klinikasida MRT: oldindan yozilishsiz, klinikada jonli navbat asosida. Tayyorgarlikni telefon orqali aniqlang.') : t(service.shortDescription || `Услуга ${service.name} в клинике OLAM в Ташкенте. Описание, стоимость и запись.`, service.shortDescriptionUz || `${service.nameUz || service.name}: Toshkentdagi OLAM klinikasida xizmat tavsifi, narxi va qabulga yozilish.`)} />
      {/* Breadcrumb */}
      <section className="bg-[#f8fafd] olam-gutter py-6 border-b border-[#d5dde8]">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#66778a]">
          <Link to="/" className="hover:text-[#2858ff]">{t('Главная', 'Bosh sahifa')}</Link>
          <span>→</span>
          <Link to="/services" className="hover:text-[#2858ff]">{t('Услуги', 'Xizmatlar')}</Link>
          <span>→</span>
          <span className="text-[#081826] font-medium">{t(service.name, service.nameUz || service.name)}</span>
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#f8fafd] olam-gutter py-10 sm:py-12 lg:py-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(280px,400px)] gap-6 lg:gap-12">
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {service.category && (
                <span className="px-4 py-2 bg-white rounded-full text-sm font-medium text-[#1a45e6]">
                  {t(service.category.name, service.category.nameUz || service.category.name)}
                </span>
              )}
              {service.badgeTag && (
                <span className="px-4 py-2 bg-[#ff3347] text-white rounded-full text-sm font-medium">
                  {t(service.badgeTag, service.badgeTagUz || service.badgeTag)}
                </span>
              )}
            </div>

            <h1 className="text-[40px] sm:text-[60px] lg:text-[64px] font-bold leading-[1.1] text-[#081826] tracking-tight">
              {t(service.name, service.nameUz || service.name)}
            </h1>

            {service.shortDescription && (
              <p className="text-xl text-[#66778a] leading-8">{t(service.shortDescription, service.shortDescriptionUz || service.shortDescription)}</p>
            )}

            {service.priceFrom && (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-sm text-[#66778a]">{t('Цена от', 'Narxi')}</span>
                <span className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#2858ff]">
                  {Number(service.priceFrom).toLocaleString()} {t('сум', 'so\'m')}
                </span>
              </div>
            )}

            {mriQueue && <p className="font-medium">{t('МРТ — в порядке живой очереди в клинике, без предварительной записи.', 'MRT — klinikada jonli navbat asosida, oldindan yozilishsiz.')}</p>}
            <a href={clinicPhone.href} className="olam-accent-action inline-block px-8 py-4 rounded-full text-lg font-medium">
              {mriQueue ? t('Уточнить подготовку', 'Tayyorgarlikni aniqlash') : t('Записаться', 'Yozilish')}
            </a>
          </div>

          {/* Image */}
          <div className="bg-[#f0f4ff] rounded-[32px] h-[280px] lg:h-[312px] overflow-hidden">
            {service.imageUrl && <img src={mediaUrl(service.imageUrl)} alt={t(service.name, service.nameUz || service.name)} className="h-full w-full object-cover" />}
          </div>
        </div>
      </section>

      {/* Full Description */}
      {service.fullDescription && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-6">
              {t('Описание', 'Ta\'rif')}
            </h2>
            <p className="text-lg text-[#66778a] leading-8 whitespace-pre-wrap">
              {t(service.fullDescription, service.fullDescriptionUz || service.fullDescription)}
            </p>
          </div>
        </section>
      )}

      {/* Who Needs It */}
      {service.whoNeedsIt && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-6">
              {t('Кому необходимо', 'Kimga kerak')}
            </h2>
            <p className="text-lg text-[#66778a] leading-8">{t(service.whoNeedsIt, service.whoNeedsItUz || service.whoNeedsIt)}</p>
          </div>
        </section>
      )}

      {/* Indications */}
      {service.indications && service.indications.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Показания', 'Ko\'rsatmalar')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.indications.map((indication, idx: number) => (
                <div key={idx} className="bg-[#f8fafd] rounded-2xl p-4 flex items-start gap-3">
                  <span className="text-[#2858ff] text-xl mt-1">•</span>
                  <span className="text-base text-[#081826]">{typeof indication === 'string' ? indication : indication.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Steps */}
      {service.processSteps && service.processSteps.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Как проходит процедура', 'Jarayon qanday o\'tadi')}
            </h2>
            <div className="space-y-6">
              {service.processSteps.map((step, idx: number) => (
                <div key={idx} className="bg-white rounded-2xl p-6 flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#2858ff] text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#081826] mb-2">{step.title || step.step}</h3>
                    <p className="text-base text-[#66778a]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Preparation */}
      {service.preparation && service.preparation.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Подготовка к процедуре', 'Jarayonga tayyorgarlik')}
            </h2>
            <div className="space-y-3">
              {service.preparation.map((item: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="text-[#2858ff] text-xl">✓</span>
                  <span className="text-base text-[#081826]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Price Options */}
      {service.priceOptions && service.priceOptions.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Цены', 'Narxlar')}
            </h2>
            <div className="bg-white rounded-3xl overflow-hidden">
              {service.priceOptions.map((option, idx: number) => (
                <div
                  key={idx}
                  className={`flex flex-wrap gap-4 justify-between items-center p-6 ${
                    idx !== service.priceOptions!.length - 1 ? 'border-b border-[#d5dde8]' : ''
                  }`}
                >
                  <span className="text-lg text-[#081826]">{option.label || option.name}</span>
                  <span className="text-xl font-bold text-[#2858ff]">
                    {Number(option.price).toLocaleString()} {t('сум', 'so\'m')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="olam-gutter py-10 bg-white">
        <FaqSection context="service" contextId={service.id} hideEmpty />
      </section>

      {/* CTA */}
      <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
        <div className="bg-[#2858ff] rounded-[40px] px-6 sm:px-10 lg:px-16 py-12 flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
          <div className="text-white">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] mb-4">
              {mriQueue ? t('МРТ — по живой очереди', 'MRT — jonli navbat asosida') : t('Запишитесь на прием', 'Qabulga yoziling')}
            </h2>
            <p className="text-xl opacity-90">
              {mriQueue ? t('Приходите в клинику без предварительной записи. По телефону можно уточнить подготовку к МРТ.', 'Klinikaga oldindan yozilishsiz keling. MRTga tayyorgarlikni telefon orqali aniqlashingiz mumkin.') : t('Позвоните, чтобы выбрать удобное время', 'Qulay vaqtni tanlash uchun qo\'ng\'iroq qiling')}
            </p>
          </div>
          <a
            href={clinicPhone.href}
            className="bg-white text-[#2858ff] px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-colors"
          >
            {t('Позвонить', 'Qo\'ng\'iroq qilish')}
          </a>
        </div>
      </section>
    </div>
  );
}
