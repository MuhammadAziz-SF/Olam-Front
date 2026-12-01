import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../context/language-context';
import { SymptomCard } from './symptom-card';
import { fetchSpecialties } from '../api/specialties';
import { LoadingSpinner } from './LoadingSpinner';
import { symptoms } from '../data/symptoms';
import { useClinicPhone, usePublicContent } from '../hooks/usePublicContent';

export function SpecialistFinder() {
  const { t } = useLanguage();
  const clinicPhone = useClinicPhone();
  const content = usePublicContent<Record<string, string>>('content_home', {});
  const visibleItems = usePublicContent('content_symptoms', symptoms);
  const [search, setSearch] = useState('');

  const { data: specialties = [], isLoading } = useQuery({
    queryKey: ['specialties'],
    queryFn: () => fetchSpecialties(),
  });
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const visibleSymptoms = visibleItems.filter((item) =>
    [item.symptomRu, item.symptomUz, item.doctorRu, item.doctorUz]
      .some((value) => value.toLocaleLowerCase().includes(normalizedSearch))
  );
  const matchingSpecialty = (doctorName: string) => specialties.find((specialty) => {
    const expected = doctorName.toLocaleLowerCase();
    const actual = specialty.name.toLocaleLowerCase();
    return actual === expected || actual.includes(expected) || (expected === 'невролог' && actual.includes('невропатолог'));
  });

  return (
    <section className="olam-finder olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,392px)_1fr] gap-5 lg:gap-7">
        {/* Left: Intro */}
        <div className="space-y-6">
          <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide">
            {t('ПО СИМПТОМУ', 'MUTAXASSISLAR')}
          </p>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
            {t(content.finderTitleRu || 'Не знаете, к какому врачу обратиться?', content.finderTitleUz || 'Belgi bo\'yicha shifokor toping')}
          </h2>
          <p className="text-base text-[#66778a] leading-6">
            {t(
              'Выберите, что беспокоит, — подскажем подходящее направление и специалиста.',
              'Tashvishli belgini tanlang, biz kerakli mutaxassisni topamiz'
            )}
          </p>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label={t('Поиск по симптому', 'Belgi bo‘yicha qidirish')}
            placeholder={t('Поиск по симптому...', 'Belgi bo\'yicha qidirish...')}
            className="w-full px-4 py-3 rounded-full border border-[#d5dde8] text-base focus:outline-none focus:border-[#2858ff]"
          />
          <p className="text-sm text-[#66778a]">
            {t(
              'Или позвоните нам и мы поможем выбрать врача',
              'Yoki bizga qo\'ng\'iroq qiling, shifokor tanlashda yordam beramiz'
            )}
          </p>
          <a href={clinicPhone.href} className="olam-text-link inline-block text-[#1a45e6] font-medium">{clinicPhone.phone}</a>
        </div>

        {/* Right: Symptom Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {isLoading ? (
            <div className="sm:col-span-2"><LoadingSpinner /></div>
          ) : visibleSymptoms.length === 0 ? (
            <p className="sm:col-span-2 rounded-2xl bg-[#f8fafd] p-6 text-[#66778a]" role="status">{t('Симптом не найден. Позвоните нам, и мы подскажем специалиста.', 'Belgi topilmadi. Bizga qo‘ng‘iroq qiling, mutaxassisni tavsiya qilamiz.')}</p>
          ) : (
            visibleSymptoms.map((symptom) => {
              const specialty = matchingSpecialty(symptom.doctorRu);
              return <SymptomCard key={symptom.id} symptom={symptom} href={specialty ? `/doctors?specialty=${specialty.id}` : clinicPhone.href} callFallback={!specialty} />;
            })
          )}
        </div>
      </div>
    </section>
  );
}
