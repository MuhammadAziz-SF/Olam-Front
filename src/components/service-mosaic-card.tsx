import { LocalizedLink as Link } from './localized-link';

import { useLanguage } from '../context/language-context';
import { mediaUrl } from '../hooks/usePublicContent';

interface ServiceMosaicCardProps {
  service: {
    id: string;
    slug?: string;
    titleRu: string;
    titleUz: string;
    badgeTag?: string | null;
    imageUrl?: string | null;
  };
}

export function ServiceMosaicCard({ service }: ServiceMosaicCardProps) {
  const { t } = useLanguage();
  const illustration = /анализ|лаборатор/i.test(service.titleRu) ? '/figma/quick-laboratory.png' : /мрт|мскт|рентген|узи/i.test(service.titleRu) ? '/figma/quick-mri.png' : '/figma/quick-consultation.png';

  const CardContent = (
    <div className="relative bg-[#f0f4ff] rounded-[32px] h-[200px] sm:h-[250px] p-5 sm:p-6 flex flex-col justify-between overflow-hidden group transition-all hover:shadow-lg hover:-translate-y-1">
      {service.imageUrl && (
        <img src={mediaUrl(service.imageUrl)} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      )}
      {service.imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-[#081826]/65 via-transparent to-transparent" />}
      {!service.imageUrl && <div className="absolute -right-5 -top-5 w-[180px] h-[180px] rounded-full bg-[#2858ff]/5 grid place-items-center"><img src={illustration} alt="" className="w-[100px] h-20 object-contain" loading="lazy" /></div>}
      {/* Tag */}
      {service.badgeTag && (
        <div className="absolute top-5 left-5 z-10">
          <span className="px-3 py-1.5 bg-white rounded-full text-sm font-medium text-[#081826]">
            {service.badgeTag}
          </span>
        </div>
      )}

      {/* Icon halo placeholder */}
      <div className="relative w-20 h-20 rounded-2xl" />

      {/* Title + Arrow */}
      <div className="relative flex justify-between items-end">
        <h3 className={`text-[22px] sm:text-2xl font-medium ${service.imageUrl ? 'text-white' : 'text-[#081826]'}`}>
          {t(service.titleRu, service.titleUz)}
        </h3>
        <div className="w-10 h-10 shrink-0 bg-white rounded-full flex items-center justify-center text-[#081826]">
          →
        </div>
      </div>
    </div>
  );

  return <Link to={service.slug ? `/services/${service.slug}` : '/services'} className="block rounded-[32px]">{CardContent}</Link>;
}
