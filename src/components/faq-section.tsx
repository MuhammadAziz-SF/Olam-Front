import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../context/language-context';
import { FaqItem } from './faq-item';
import { LoadingSpinner } from './LoadingSpinner';
import { fetchFaqs } from '../api/faqs';
import { adaptFaq } from '../utils/adapters';
import { useClinicPhone } from '../hooks/usePublicContent';
import { ErrorMessage } from './ErrorMessage';

export function FaqSection({ context = 'home', contextId, hideEmpty = false }: { context?: 'home' | 'service' | 'doctor' | 'contacts'; contextId?: string; hideEmpty?: boolean }) {
  const { t } = useLanguage();
  const clinicPhone = useClinicPhone();
  const [openId, setOpenId] = useState<string | null>(null);

  const { data: faqs, isLoading, error, refetch } = useQuery({
    queryKey: ['faqs', context, contextId],
    queryFn: () => fetchFaqs({ context, contextId }),
    select: (apiFaqs) => apiFaqs.map(adaptFaq),
  });

  if (hideEmpty && !isLoading && !error && !faqs?.length) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,420px)_1fr] gap-5 lg:gap-7">
      {/* Left: Intro */}
      <div className="space-y-6">
        <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide">
          {t('ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ', 'KO\'P BERILADIGAN SAVOLLAR')}
        </p>
        <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
          {t('Что важно знать перед визитом в OLAM', 'Mashhur savollarga javoblar')}
        </h2>
        <p className="text-base text-[#66778a] leading-6">
          {t(
            'Не нашли ответ на свой вопрос? Позвоните нам.',
            'Savolingizga javob topolmadingizmi? Bizga qo\'ng\'iroq qiling.'
          )}
        </p>
        <a href={clinicPhone.href} className="olam-action inline-block px-6 py-3 rounded-full text-base font-medium">
          {t('Задать вопрос', 'Savol berish')}
        </a>
      </div>

      {/* Right: FAQ List */}
      <div className="space-y-2">
        {isLoading ? (
          <LoadingSpinner />
        ) : error ? <ErrorMessage error={error} retry={refetch} /> : faqs && faqs.length > 0 ? (
          faqs.map(item => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))
        ) : (
          <p className="text-center text-[#66778a] py-8">
            {t('Вопросы не найдены', 'Savollar topilmadi')}
          </p>
        )}
      </div>
    </div>
  );
}
