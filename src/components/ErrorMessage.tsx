import { useLanguage } from '../context/language-context';

interface ErrorMessageProps {
  error?: Error | null;
  retry?: () => void;
}

export function ErrorMessage({ error, retry }: ErrorMessageProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center py-10 sm:py-12 lg:py-[60px] px-4">
      <div className="max-w-md text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
          <span className="text-3xl text-red-600">⚠</span>
        </div>
        <h3 className="text-xl font-bold text-[#081826]">
          {t('Ошибка загрузки данных', 'Ma\'lumotlarni yuklashda xatolik')}
        </h3>
        <p className="text-base text-[#66778a]">
          {error?.message || t('Не удалось загрузить данные. Проверьте подключение к серверу.', 'Ma\'lumotlarni yuklab bo\'lmadi. Server ulanishini tekshiring.')}
        </p>
        {retry && (
          <button
            type="button"
            onClick={retry}
            className="olam-action px-6 py-3 rounded-full text-base font-medium"
          >
            {t('Попробовать снова', 'Qayta urinish')}
          </button>
        )}
      </div>
    </div>
  );
}
