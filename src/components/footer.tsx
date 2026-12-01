import { LocalizedLink as Link } from './localized-link';

import { useLanguage } from '../context/language-context';
import { useSettings } from '../context/settings-context';
import { usePublicBranches, usePublicContent } from '../hooks/usePublicContent';
import { phoneHref, mapHref } from '../data/locations';
import { navigationItems } from '../data/navigation';
import logo from '../assets/logo.png';

export function Footer() {
  const { t, language, setLanguage } = useLanguage();
  const { getSetting } = useSettings();
  const branches = usePublicBranches();
  const contacts = usePublicContent<Record<string, string>>('content_contacts', {});
  const phone = contacts.phone || getSetting('contact_phone', '+998 71 272 50 02');
  return (
    <footer className="olam-footer olam-gutter">
      <div className="olam-footer-brand">
        <Link to="/" aria-label="OLAM">
          <img src={logo} alt="OLAM" width="106" height="40" />
        </Link>
        <p>
          {t(
            'Многопрофильная клиника: диагностика, консультации, лаборатория, стационар и хирургическая помощь.',
            'Ko‘p profilli klinika: diagnostika, konsultatsiyalar, laboratoriya, statsionar va jarrohlik yordami.'
          )}
        </p>
        <div className="olam-footer-languages">
          <button type="button" aria-pressed={language === 'uz'} onClick={() => setLanguage('uz')}>
            🇺🇿 Uz
          </button>
          <button type="button" aria-pressed={language === 'ru'} onClick={() => setLanguage('ru')}>
            🇷🇺 Ru
          </button>
        </div>
        <small>© OLAM KLINIKA · {new Date().getFullYear()}</small>
      </div>
      <div className="olam-footer-details">
        <nav aria-label={t('Навигация внизу страницы', 'Pastki navigatsiya')}>
          {navigationItems.map((item) => (
            <Link key={item.href} to={item.href}>
              {t(item.labelRu, item.labelUz)}
            </Link>
          ))}
        </nav>
        <div className="olam-footer-columns">
          <div>
            <h3>{t('СВЯЖИТЕСЬ С НАМИ', 'BIZ BILAN BOG‘LANING')}</h3>
            <a href={phoneHref(phone)}>{phone}</a>
            <h3>{t('ЛОКАЦИЯ', 'MANZIL')}</h3>
            {branches.map((branch) => (
              <a
                key={branch.id}
                href={mapHref(branch.address)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(branch.nameRu, branch.nameUz)} · {branch.address}
              </a>
            ))}
          </div>
          <div>
            <h3>{t('РЕЖИМ РАБОТЫ', 'ISH VAQTI')}</h3>
            <p>
              {t('Пн–Пт', 'Du–Ju')}:{' '}
              {contacts.weekdays || getSetting('work_hours_weekdays', '08:00 - 18:00')}
            </p>
            <p>
              {t('Сб', 'Sh')}:{' '}
              {contacts.saturday || getSetting('work_hours_saturday', '08:00 - 17:00')}
            </p>
            <p>
              {t('Вс', 'Ya')}:{' '}
              {contacts.sunday || getSetting('work_hours_sunday', t('выходной', 'dam olish'))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
