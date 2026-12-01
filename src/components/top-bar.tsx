import { useLanguage } from '../context/language-context';
import { usePublicBranches, usePublicContent } from '../hooks/usePublicContent';

export function TopBar() {
  const { t } = useLanguage();
  const branches = usePublicBranches();
  const contacts = usePublicContent<Record<string, string>>('content_contacts', {});

  return (
    <div className="bg-[#1739b8] text-white hidden md:flex justify-between items-center min-h-[28px] olam-gutter">
      <span className="text-sm font-medium">
        {t(
          `Режим работы — Пн-ПТ ${contacts.weekdays || '08:00 - 18:00'}; СБ ${contacts.saturday || '08:00 - 17:00'}; ВС - ${contacts.sunday || 'выходной'}`,
          'Ish vaqti — Du-Ju 08:00 - 18:00; Sh 17:00 gacha; Ya - dam olish'
        )}
      </span>
      <div className="hidden xl:flex gap-6 text-sm font-medium">
        {branches.map(location => (
          <span key={location.id}>
            {t(location.nameRu, location.nameUz)} · {location.address}
          </span>
        ))}
      </div>
    </div>
  );
}
