import { LocalizedLink as Link } from '../components/localized-link';

import { useLanguage } from '../context/language-context';

export function NotFoundPage() {
  const { t } = useLanguage();
  return <section className="olam-gutter py-20 text-center space-y-6">
    <p className="text-[#2858ff] text-6xl font-bold">404</p>
    <h1 className="text-3xl font-bold">{t('Страница не найдена', 'Sahifa topilmadi')}</h1>
    <p>{t('Проверьте адрес или вернитесь на главную страницу.', 'Manzilni tekshiring yoki bosh sahifaga qayting.')}</p>
    <Link to="/" className="olam-action inline-block rounded-full px-6 py-3">{t('На главную', 'Bosh sahifaga')}</Link>
  </section>;
}
