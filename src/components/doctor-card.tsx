import { LocalizedLink as Link } from './localized-link';

import { useLanguage } from '../context/language-context';
import { figmaDoctorPortrait } from '../data/figma-images';
import { mediaUrl } from '../hooks/usePublicContent';

interface DoctorCardProps {
  doctor: {
    id: string;
    slug?: string;
    nameRu: string;
    nameUz: string;
    specialtyRu: string;
    specialtyUz: string;
    experience: number;
    rating: number;
    photoUrl?: string | null;
  };
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { t } = useLanguage();
  const portrait = mediaUrl(doctor.photoUrl || figmaDoctorPortrait(doctor.nameRu));
  return (
    <Link
      to={doctor.slug ? `/doctors/${doctor.slug}` : '/doctors'}
      className="olam-doctor-card block"
    >
      <div className="olam-doctor-photo">
        {portrait && <img src={portrait} alt={t(doctor.nameRu, doctor.nameUz)} loading="lazy" />}
      </div>
      <div className="olam-doctor-info">
        <h3>{t(doctor.nameRu, doctor.nameUz)}</h3>
        <p>{t(doctor.specialtyRu, doctor.specialtyUz)}</p>
        <span>
          {t('Подробнее', 'Batafsil')} <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
