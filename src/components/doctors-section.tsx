import { LocalizedLink as Link } from './localized-link';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../context/language-context';
import { DoctorCard } from './doctor-card';
import { LoadingSpinner } from './LoadingSpinner';
import { fetchDoctors } from '../api/doctors';
import { adaptDoctor } from '../utils/adapters';

import { usePublicContent } from '../hooks/usePublicContent';

export function DoctorsSection() {
  const { t } = useLanguage();
  const content = usePublicContent<Record<string, string>>('content_home', {});

  const { data: doctors, isLoading } = useQuery({
    queryKey: ['doctors', 'featured'],
    queryFn: () => fetchDoctors(),
    select: (apiDoctors) =>
      apiDoctors
        .filter((d) => d.isActive)
        .sort((a, b) => a.order - b.order)
        .slice(0, 3)
        .map(adaptDoctor),
  });

  return (
    <section className="olam-doctors olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-8 gap-4">
        <div>
          <p className="text-xs sm:text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-3 sm:mb-4">
            {t('СПЕЦИАЛИСТЫ', 'MUTAXASSISLAR')}
          </p>
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] font-bold leading-[38px] sm:leading-[46px] lg:leading-[52px] tracking-[-0.8px] text-[#081826]">
            {t(content.doctorsTitleRu || 'Врачи, которым доверяют', content.doctorsTitleUz || 'Ishonch qo\'yilgan shifokorlar')}
          </h2>
        </div>
        <Link to="/doctors" className="olam-text-link text-sm sm:text-base text-[#1a45e6] font-medium flex items-center gap-2">
          {t('Все врачи', 'Barcha shifokorlar')}
          <span>→</span>
        </Link>
      </div>

      {/* Doctor Cards */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {doctors?.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}

          {/* More Card */}
          <Link to="/doctors" className="olam-action olam-doctors-more rounded-[32px] p-[30px] flex flex-col text-white gap-4">
            <p className="text-[72px] leading-[76px] font-bold">{content.doctorsCount || '20'}+</p>
            <p className="text-2xl leading-8 font-medium uppercase">
              {t('специалистов разных направлений', 'turli yo‘nalish mutaxassislari')}
            </p>
            <p className="text-base leading-6 mt-auto">{t('Поможем выбрать врача под ваш запрос и удобное время приёма.', 'Sizga mos shifokor va qulay qabul vaqtini tanlashga yordam beramiz.')}</p>
            <span className="bg-white rounded-full px-4 py-2 text-[#2858ff] font-medium">{t('Выбрать врача', 'Shifokor tanlash')} →</span>
          </Link>
        </div>
      )}
    </section>
  );
}
