import { Seo } from '../../components/seo';
import { isMissingPage } from '../../utils/indexing';
import { LocalizedLink as Link } from '../../components/localized-link';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../../context/language-context';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { ErrorMessage } from '../../components/ErrorMessage';
import { fetchDoctor } from '../../api/doctors';
import { figmaDoctorPortrait } from '../../data/figma-images';
import { mediaUrl, useClinicPhone } from '../../hooks/usePublicContent';
import { FaqSection } from '../../components/faq-section';
import { formatWorkDays, formatDoctorLanguage } from '../../utils/doctor-display';

export function DoctorDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, language } = useLanguage();
  const clinicPhone = useClinicPhone();

  const { data: doctor, isLoading, error, refetch } = useQuery({
    queryKey: ['doctor', slug],
    queryFn: () => fetchDoctor(slug!),
    enabled: !!slug,
  });

  if (isLoading) return <><Seo /><LoadingSpinner /></>;
  if (!doctor && error) return <><Seo noindex={isMissingPage(error)} title={t("Страница недоступна | OLAM", "Sahifa mavjud emas | OLAM")} /><ErrorMessage error={error as Error} retry={refetch} /></>;
  if (!doctor) return <><Seo /><ErrorMessage retry={refetch} /></>;
  const portrait = mediaUrl(doctor.photoUrl || figmaDoctorPortrait(`${doctor.firstName} ${doctor.lastName}`));
  const education = doctor.education?.filter((item) => item.degree?.trim() || item.institution?.trim()) || [];

  return (
    <div className="doctor-detail min-w-0 [overflow-wrap:anywhere]">
      <Seo title={`${doctor.firstName} ${doctor.lastName} — ${t("врач OLAM в Ташкенте", "Toshkentdagi OLAM shifokori")}`} description={t(`Опыт, образование и расписание врача ${doctor.firstName} ${doctor.lastName}. Запись на консультацию в клинику OLAM.`, `${doctor.firstName} ${doctor.lastName}: ish tajribasi, ma’lumoti va qabul jadvali. OLAM klinikasida maslahatga yoziling.`)} />
      {/* Breadcrumb */}
      <section className="bg-[#f8fafd] olam-gutter py-6 border-b border-[#d5dde8]">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#66778a]">
          <Link to="/" className="hover:text-[#2858ff]">{t('Главная', 'Bosh sahifa')}</Link>
          <span>→</span>
          <Link to="/doctors" className="hover:text-[#2858ff]">{t('Врачи', 'Shifokorlar')}</Link>
          <span>→</span>
          <span className="text-[#081826] font-medium">
            {doctor.firstName} {doctor.lastName}
          </span>
        </div>
      </section>

      {/* Hero */}
      <section className="bg-[#f8fafd] olam-gutter py-10 sm:py-12 lg:py-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(240px,360px)_minmax(0,1fr)] gap-6 lg:gap-12 items-start">
          {/* Photo */}
          <div className="bg-[#f0f4ff] rounded-[24px] sm:rounded-[32px] aspect-[4/5] w-full max-w-[360px] mx-auto lg:mx-0 overflow-hidden">
            {portrait && <img src={portrait} alt={`${doctor.firstName} ${doctor.lastName}`} className="h-full w-full object-cover object-top" />}
          </div>

          {/* Info */}
          <div className="min-w-0 space-y-6">
            <div>
              <p className="text-sm text-[#1a45e6] font-medium uppercase tracking-wide mb-2">
                {t(doctor.primarySpecialty?.name || '', doctor.primarySpecialty?.nameUz || doctor.primarySpecialty?.name || '')}
              </p>
              <h1 className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold leading-[1.15] text-[#081826] tracking-tight mb-4">
                {doctor.firstName} {doctor.lastName}
                {doctor.middleName && ` ${doctor.middleName}`}
              </h1>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6">
                <p className="text-sm text-[#66778a] mb-2">{t('Опыт работы', 'Ish tajribasi')}</p>
                <p className="text-2xl font-bold text-[#2858ff]">
                  {doctor.experienceYears} {t('лет', 'yil')}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6">
                <p className="text-sm text-[#66778a] mb-2">{t('Консультация от', 'Konsultatsiya')}</p>
                <p className="text-2xl font-bold text-[#2858ff]">
                  {Number(doctor.consultationPriceFrom) > 0 ? `${Number(doctor.consultationPriceFrom).toLocaleString(language === 'ru' ? 'ru-RU' : 'uz-UZ')} ${t('сум', 'so‘m')}` : t('Уточните при записи', 'Yozilishda aniqlang')}
                </p>
              </div>
            </div>

            {/* Languages */}
            {doctor.languages && doctor.languages.length > 0 && (
              <div>
                <p className="text-sm text-[#66778a] mb-2">{t('Языки', 'Tillar')}</p>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((lang, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-white rounded-full text-sm font-medium">
                      {formatDoctorLanguage(lang, language)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <a href={clinicPhone.href} className="olam-accent-action inline-block w-full sm:w-auto text-center px-5 sm:px-8 py-4 rounded-full text-base sm:text-lg font-medium">
              {t('Записаться на прием', 'Qabulga yozilish')}
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      {(doctor.about || doctor.aboutUz) && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-6">
              {t('О враче', 'Shifokor haqida')}
            </h2>
            <p className="whitespace-pre-line text-base sm:text-lg text-[#66778a] leading-8">{t(doctor.about || doctor.aboutUz || '', doctor.aboutUz || doctor.about || '')}</p>
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Образование', 'Ta\'lim')}
            </h2>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-2 sm:gap-4 mb-2">
                    <p className="text-lg font-bold text-[#081826]">{edu.degree}</p>
                    <span className="shrink-0 text-sm text-[#66778a]">{edu.year}</span>
                  </div>
                  {edu.institution && (
                    <p className="text-base text-[#66778a]">{edu.institution}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Symptoms Treated */}
      {doctor.symptomsTreated && doctor.symptomsTreated.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Лечит следующие симптомы', 'Quyidagi belgilarni davolaydi')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {doctor.symptomsTreated.map((item, idx: number) => (
                <div key={idx} className="bg-[#f8fafd] rounded-2xl p-4 flex items-center gap-3">
                  <span className="text-2xl">✓</span>
                  <span className="text-base text-[#081826]">
                    {typeof item === 'string' ? item : item.symptom}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Schedule */}
      <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
        <div className="w-full">
          <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
            {t('График работы', 'Ish jadvali')}
          </h2>
          <div className="bg-white rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 sm:gap-6 items-start">
              <span className="text-lg font-medium text-[#081826]">
                {t('Рабочие дни', 'Ish kunlari')}
              </span>
              <span className="min-w-0 text-base sm:text-lg leading-relaxed sm:text-right text-[#66778a]">{formatWorkDays(doctor.workDays, language)}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-2 sm:gap-6 items-start">
              <span className="text-lg font-medium text-[#081826]">
                {t('Часы приема', 'Qabul vaqti')}
              </span>
              <span className="min-w-0 text-base sm:text-lg sm:text-right text-[#66778a]">
                {typeof doctor.workHours === 'string'
                  ? doctor.workHours
                  : doctor.workHours?.from && doctor.workHours?.to
                  ? `${doctor.workHours.from} - ${doctor.workHours.to}`
                  : '—'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="olam-gutter py-10 bg-white">
        <FaqSection context="doctor" contextId={doctor.id} hideEmpty />
      </section>

      {/* Specialties */}
      {doctor.specialties && doctor.specialties.length > 0 && (
        <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-white">
          <div className="w-full">
            <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold text-[#081826] mb-8">
              {t('Специализации', 'Mutaxassisliklar')}
            </h2>
            <div className="flex flex-wrap gap-3">
              {doctor.specialties.map((spec) => (
                <span
                  key={spec.id}
                  className="px-6 py-3 bg-[#f8fafd] rounded-full text-base font-medium text-[#081826]"
                >
                  {t(spec.name, spec.nameUz || spec.name)}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
