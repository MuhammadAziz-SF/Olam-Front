import { useState } from 'react';
import { PageIntro } from '../../components/page-intro';
import { VisitGuide } from '../../components/visit-guide';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../context/language-context';
import { DoctorCard } from '../../components/doctor-card';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorMessage } from '../../components/ErrorMessage';
import { fetchDoctors } from '../../api/doctors';
import { fetchSpecialties } from '../../api/specialties';
import { adaptDoctor } from '../../utils/adapters';

export function DoctorsPage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const specialty = searchParams.get('specialty') || '';
  const selectSpecialty = (nextSpecialty: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (nextSpecialty) next.set('specialty', nextSpecialty);
      else next.delete('specialty');
      return next;
    });
  };
  const { data: specialties = [] } = useQuery({
    queryKey: ['specialties'],
    queryFn: () => fetchSpecialties(),
  });

  const {
    data: doctors,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['doctors', specialty],
    queryFn: () => fetchDoctors(specialty ? { specialty } : undefined),
    select: (apiDoctors) => apiDoctors.filter((d) => d.isActive).map(adaptDoctor),
  });

  const visibleDoctors = doctors?.filter((doctor) =>
    [doctor.nameRu, doctor.nameUz, doctor.specialtyRu, doctor.specialtyUz].some((value) =>
      value.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase())
    )
  );
  return (
    <div>
      <PageIntro
        title={t('Врачи', 'Shifokorlar')}
        description={t(
          'Выберите врача по специальности или найдите специалиста по имени. Если не уверены, с кого начать — поможем сориентироваться.',
          'Mutaxassislik yoki ism bo‘yicha shifokor tanlang. Kimdan boshlashni bilmasangiz, yordam beramiz.'
        )}
      >
        <input
          type="search"
          aria-label={t('Найти врача или специальность', 'Qidirish')}
          placeholder={t('Найти врача или специальность', 'Qidirish')}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </PageIntro>

      {/* Filters */}
      <section className="olam-gutter py-8 bg-white border-b border-[#d5dde8]">
        <div className="flex gap-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => selectSpecialty('')}
            aria-pressed={!specialty}
            className={`olam-soft-action px-6 py-2 rounded-full text-base font-medium whitespace-nowrap ${!specialty ? 'bg-[#2858ff] text-white hover:bg-[#1a45e6]' : 'bg-[#f8fafd] text-[#081826]'}`}
          >
            {t('Все', 'Hammasi')}
          </button>
          {specialties.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectSpecialty(item.id)}
              aria-pressed={specialty === item.id}
              className={`olam-soft-action px-6 py-2 rounded-full text-base font-medium whitespace-nowrap ${specialty === item.id ? 'bg-[#2858ff] text-white hover:bg-[#1a45e6]' : 'bg-[#f8fafd] text-[#081826]'}`}
            >
              {t(item.name, item.nameUz || item.name)}
            </button>
          ))}
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
        {isLoading && <LoadingSpinner />}
        {error && <ErrorMessage error={error as Error} retry={refetch} />}
        {visibleDoctors && visibleDoctors.length === 0 && (
          <div className="text-center py-10 sm:py-12 lg:py-[60px]">
            <p className="text-lg text-[#66778a]">
              {t('Врачи не найдены', 'Shifokorlar topilmadi')}
            </p>
          </div>
        )}
        {visibleDoctors && visibleDoctors.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </section>
      <VisitGuide doctors />
    </div>
  );
}
