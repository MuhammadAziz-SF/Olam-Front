import { LocalizedLink as Link } from './localized-link';
import { useLanguage } from '../context/language-context';


interface SymptomCardProps {
  symptom: {
    id: number | string;
    symptomRu: string;
    symptomUz: string;
    doctorRu: string;
    doctorUz: string;
  };
  href: string;
  callFallback?: boolean;
}

export function SymptomCard({ symptom, href, callFallback = false }: SymptomCardProps) {
  const { t } = useLanguage();

  const content = (
    <div className="olam-symptom-card bg-[#f0f4ff] rounded-[28px] p-5 space-y-4 group transition-all hover:bg-[#f0f4ff] hover:shadow-md">
      <div className="flex justify-between items-start">
        <span className="text-sm font-medium text-[#66778a]">
          {symptom.id.toString().padStart(2, '0')}
        </span>
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#2858ff] opacity-100 transition-opacity">
          →
        </div>
      </div>
      <h3 className="text-lg font-medium text-[#081826]">
        {t(symptom.symptomRu, symptom.symptomUz)}
      </h3>
      <span className="inline-block px-3 py-1.5 bg-white rounded-full text-sm font-medium text-[#1a45e6]">
        {callFallback ? t('Уточнить по телефону', 'Telefon orqali aniqlash') : t(symptom.doctorRu, symptom.doctorUz)}
      </span>
    </div>
  );

  return href.startsWith('/') ? <Link to={href} className="block rounded-2xl">{content}</Link> : <a href={href} className="block rounded-2xl">{content}</a>;
}
