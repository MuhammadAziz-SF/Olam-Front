import { LocalizedLink as Link } from './localized-link';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../context/language-context';
import { navigationItems } from '../data/navigation';
import { fetchServices } from '../api/services';
import { MobileMenu } from './MobileMenu';
import logo from '../assets/logo.png';
import arrow from '../assets/arrow-down.svg';
import call from '../assets/call.svg';
import { useClinicPhone } from '../hooks/usePublicContent';

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const clinicPhone = useClinicPhone();
  const { pathname } = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { data: menuServices = [] } = useQuery({
    queryKey: ['services', 'header'],
    queryFn: () => fetchServices(),
    select: (items) => items.filter((item) => item.isActive && item.slug).sort((a, b) => a.order - b.order).slice(0, 6),
  });

  useEffect(() => {
    if (!servicesOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [servicesOpen]);

  return (
    <header className="relative z-30 bg-white border-b border-[#d5dde8]">
      <div className="olam-gutter py-4 flex items-center justify-between min-h-[72px] sm:min-h-[80px] lg:min-h-[76px]">
        <Link to="/" aria-label="OLAM — homepage" className="rounded-md">
          <img src={logo} alt="OLAM" className="w-[106px] h-10 object-contain" />
        </Link>

        <nav aria-label={t('Главная навигация', 'Asosiy navigatsiya')} className="hidden lg:flex items-center gap-[6px]">
          {navigationItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return item.hasDropdown ? (
              <div key={item.href} ref={menuRef} className="relative flex items-center" onMouseLeave={() => setServicesOpen(false)}>
                <Link to={item.href} onClick={() => setServicesOpen(false)} aria-current={active ? 'page' : undefined} className={`olam-soft-action px-4 py-2 rounded-l-full h-10 flex items-center text-base font-medium ${active ? 'bg-[#f0f4ff] text-[#1a45e6]' : ''}`}>
                  {t(item.labelRu, item.labelUz)}
                </Link>
                <button type="button" aria-label={t('Показать услуги', 'Xizmatlarni ko‘rsatish')} aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen((open) => !open)} className={`olam-soft-action pr-3 pl-1 h-10 rounded-r-full ${active ? 'bg-[#f0f4ff]' : ''}`}>
                  <img src={arrow} alt="" className={`w-2 h-1 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {servicesOpen && (
                  <nav id="services-menu" aria-label={t('Услуги', 'Xizmatlar')} className="absolute top-full left-0 w-72 rounded-2xl border border-[#d5dde8] bg-white p-3 shadow-xl">
                    <Link to="/services" onClick={() => setServicesOpen(false)} className="olam-soft-action block rounded-xl px-4 py-3 font-semibold text-[#1a45e6]">
                      {t('Все услуги', 'Barcha xizmatlar')} →
                    </Link>
                    {menuServices.map((service) => (
                      <Link key={service.id} to={`/services/${service.slug}`} onClick={() => setServicesOpen(false)} className="olam-soft-action block rounded-xl px-4 py-3 text-sm text-[#081826]">
                        {t(service.name, service.nameUz || service.name)}
                      </Link>
                    ))}
                  </nav>
                )}
              </div>
            ) : (
              <Link key={item.href} to={item.href} aria-current={active ? 'page' : undefined} className={`olam-soft-action px-4 py-2 rounded-full h-10 flex items-center text-base font-medium ${active ? 'bg-[#f0f4ff] text-[#1a45e6]' : ''}`}>
                {t(item.labelRu, item.labelUz)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex gap-2">
          <button type="button" onClick={() => setLanguage(language === 'ru' ? 'uz' : 'ru')} className="olam-soft-action px-4 py-2 rounded-full h-11 bg-[#f8fafd] flex items-center gap-2 text-base font-medium" aria-label={t('Сменить язык', 'Tilni almashtirish')}>
            <span className="text-base">{language === 'ru' ? '🇷🇺' : '🇺🇿'}</span>
            <span>{language === 'ru' ? 'Русский' : "O'zbek"}</span>
            <img src={arrow} alt="" className="w-2 h-1" />
          </button>
          <a href={clinicPhone.href} className="olam-accent-action px-5 py-3 rounded-full h-11 flex items-center gap-2 text-base font-medium">
            <img src={call} alt="" className="w-5 h-5" />
            <span className="hidden xl:inline">{clinicPhone.phone}</span>
            <span className="xl:hidden">☎</span>
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button type="button" onClick={() => setLanguage(language === 'ru' ? 'uz' : 'ru')} aria-label={t('Сменить язык', 'Tilni almashtirish')} className="olam-soft-action rounded-full bg-[#f8fafd] px-3 h-10 text-sm font-medium">
            {language === 'ru' ? 'Ru' : 'Uz'}
          </button>
          <a href={clinicPhone.href} aria-label={t('Позвонить', 'Qo‘ng‘iroq qilish')} className="olam-accent-action w-10 h-10 rounded-full flex items-center justify-center">
            <img src={call} alt="" className="w-5 h-5" />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

