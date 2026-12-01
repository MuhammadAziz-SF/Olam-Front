import { LocalizedLink as Link } from './localized-link';
import type { ReactNode } from 'react';

import { useLanguage } from '../context/language-context';

export function PageIntro({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <section className="olam-page-intro olam-gutter">
      <nav aria-label={t('Навигационная цепочка', 'Sahifa yo‘li')} className="olam-eyebrow">
        <Link to="/">{t('ГЛАВНАЯ', 'BOSH SAHIFA')}</Link> <span aria-hidden="true"> / </span>{' '}
        {title.toLocaleUpperCase()}
      </nav>
      <div className="olam-page-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children && <div className="olam-page-search">{children}</div>}
    </section>
  );
}
