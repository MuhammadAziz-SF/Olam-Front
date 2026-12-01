import { LocalizedLink as Link } from './localized-link';
import { useLanguage } from '../context/language-context';
import { services } from '../data/services';

import { mediaUrl, usePublicContent } from '../hooks/usePublicContent';

export function HeroContent() {
  const { t } = useLanguage();
  const content = usePublicContent<Record<string, string>>('content_home', {});
  const heroTitle = t(
    content.heroTitleRu || 'ДИАГНОСТИКА И ЛЕЧЕНИЕ В OLAM',
    content.heroTitleUz || 'OLAM DA DIAGNOSTIKA VA DAVOLASH'
  );
  const useDesignLineBreaks =
    heroTitle.replace(/\s+/g, ' ').trim() === 'ДИАГНОСТИКА И ЛЕЧЕНИЕ В OLAM';

  const quickServices = services.slice(0, 3);
  const quickImages: Record<string, string> = {
    'mri-msct': '/figma/quick-mri.png',
    consultations: '/figma/quick-consultation.png',
    laboratory: '/figma/quick-laboratory.png',
  };
  const quickItems =
    usePublicContent<Array<{
      id: string;
      titleRu: string;
      titleUz: string;
      imageUrl: string;
      href: string;
    }> | null>('content_quick_services', null) ??
    quickServices.map((service) => ({
      id: service.id,
      titleRu: service.titleRu,
      titleUz: service.titleUz,
      imageUrl: quickImages[service.id],
      href: '/services',
    }));

  return (
    <div className="olam-hero-copy">
      <p className="olam-eyebrow">{t('МНОГОПРОФИЛЬНАЯ КЛИНИКА В ТАШКЕНТЕ', 'TOSHKENTDAGI KO‘P TARMOQLI KLINIKA')}</p>

      <h1 className="olam-hero-title">
        {useDesignLineBreaks ? (
          <>
            <span className="block">ДИАГНОСТИКА</span>
            <span>И ЛЕЧЕНИЕ </span>
            <span className="olam-hero-last">В OLAM</span>
          </>
        ) : (
          heroTitle
        )}
      </h1>

      <p className="olam-hero-intro">
        {t(
          content.heroDescriptionRu ||
            'Консультации врачей, МРТ, МСКТ и лабораторные исследования в Ташкенте. Выберите нужную услугу и узнайте о подготовке. МРТ — по живой очереди в клинике.',
          content.heroDescriptionUz ||
            'Toshkentda shifokor qabuli, MRT, MSKT va laboratoriya tekshiruvlari. Kerakli xizmatni tanlang va tayyorgarlik haqida bilib oling. MRT — klinikada jonli navbat asosida.'
        )}
      </p>

      <div className="olam-quick-services">
        {quickItems.map((service) => (
          <Link key={service.id} to={service.href} className="olam-quick-service">
            <img src={mediaUrl(service.imageUrl)} alt="" className="olam-quick-image" />
            <p className="text-lg font-medium">{t(service.titleRu, service.titleUz)}</p>
          </Link>
        ))}
      </div>

      <Link to="/services" className="olam-action olam-hero-action">
        {t('Выбрать услугу', 'Xizmat tanlash')}
        <span>→</span>
      </Link>
    </div>
  );
}
