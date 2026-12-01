import { useLanguage } from '../context/language-context';
import type { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

export function ServiceCard({ service, onClick }: ServiceCardProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow text-left"
    >
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mb-4" />
      <h3 className="text-xl font-semibold mb-2">
        {t(service.titleRu, service.titleUz)}
      </h3>
      <p className="text-gray-600">
        {t(service.descriptionRu, service.descriptionUz)}
      </p>
    </button>
  );
}
