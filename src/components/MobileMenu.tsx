import { LocalizedLink as Link } from './localized-link';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/language-context';
import { navigationItems } from '../data/navigation';
import { useClinicPhone } from '../hooks/usePublicContent';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage, t } = useLanguage();
  const clinicPhone = useClinicPhone();
  const { pathname } = useLocation();
  const closeMenu = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
      if (event.key === 'Tab') {
        const focusable = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  return (
    <>
      {/* Hamburger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="olam-soft-action lg:hidden flex flex-col gap-1.5 p-2 rounded-lg"
        aria-label={t('Открыть меню', 'Menyuni ochish')}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        <span className={`w-6 h-0.5 bg-[#081826] transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`w-6 h-0.5 bg-[#081826] transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
        <span className={`w-6 h-0.5 bg-[#081826] transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Menu */}
      {isOpen && <div
        ref={panelRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label={t('Главная навигация', 'Asosiy navigatsiya')}
        className={`fixed top-0 right-0 h-full w-[min(20rem,100vw)] overflow-y-auto overscroll-contain bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          {/* Close Button */}
          <button
            ref={closeRef}
            type="button"
            onClick={closeMenu}
            className="ml-auto flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
            aria-label={t('Закрыть меню', 'Menyuni yopish')}
          >
            ✕
          </button>

          {/* Navigation */}
          <nav className="space-y-2">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={closeMenu}
                aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'page' : undefined}
                className={`olam-soft-action block px-4 py-3 rounded-lg text-base font-medium ${pathname === item.href || pathname.startsWith(`${item.href}/`) ? 'bg-[#f0f4ff] text-[#1a45e6]' : ''}`}
              >
                {t(item.labelRu, item.labelUz)}
              </Link>
            ))}
          </nav>

          {/* Language Toggle */}
          <div className="pt-4 border-t border-[#d5dde8]">
            <p className="text-sm text-[#66778a] mb-2">{t('Язык', 'Til')}</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setLanguage('ru');
                  closeMenu();
                }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium ${
                  language === 'ru' ? 'bg-[#2858ff] text-white' : 'bg-[#f8fafd] text-[#081826]'
                }`}
              >
                🇷🇺 Русский
              </button>
              <button
                type="button"
                onClick={() => {
                  setLanguage('uz');
                  closeMenu();
                }}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium ${
                  language === 'uz' ? 'bg-[#2858ff] text-white' : 'bg-[#f8fafd] text-[#081826]'
                }`}
              >
                🇺🇿 O'zbek
              </button>
            </div>
          </div>

          {/* Phone */}
          <a
            href={clinicPhone.href}
            onClick={closeMenu}
            className="olam-accent-action block w-full px-4 py-3 rounded-full text-center font-medium"
          >
            {clinicPhone.phone}
          </a>
        </div>
      </div>}
    </>
  );
}
