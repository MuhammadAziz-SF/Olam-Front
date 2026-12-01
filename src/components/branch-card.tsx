import { useLanguage } from '../context/language-context';
import { phoneHref } from '../data/locations';
import type { Location } from '../types';
import { mediaUrl } from '../hooks/usePublicContent';

interface BranchCardProps {
  location: Location;
}

export function BranchCard({ location }: BranchCardProps) {
  const { t } = useLanguage();

  return (
    <div className="olam-branch-card bg-[#f0f4ff] rounded-[32px] p-6 space-y-4 transition-shadow hover:shadow-lg">
      {location.imageUrl && <img src={mediaUrl(location.imageUrl)} alt="" className="w-full h-44 object-cover rounded-2xl" loading="lazy" />}
      <h3 className="text-2xl font-bold text-[#081826]">
        {t(location.nameRu, location.nameUz)}
      </h3>

      <p className="text-base text-[#66778a]">{location.address}</p>

      <div className="space-y-2">
        {location.phones.map((phone) => (
          <a key={phone} href={phoneHref(phone)} className="block text-lg font-medium text-[#081826] olam-text-link">
            {phone}
          </a>
        ))}
      </div>

      <a href={phoneHref(location.phones[0])} className="olam-action inline-block text-center px-6 py-3 rounded-full text-base font-medium">
        {t('Позвонить', 'Qo\'ng\'iroq qilish')}
      </a>
    </div>
  );
}
