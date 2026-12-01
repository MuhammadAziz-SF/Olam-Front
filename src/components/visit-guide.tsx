import { useLanguage } from '../context/language-context';
import { useClinicPhone } from '../hooks/usePublicContent';

export function VisitGuide({ doctors = false }: { doctors?: boolean }) {
  const { t } = useLanguage();
  const phone = useClinicPhone();
  const steps = doctors
    ? [
        [
          t('Определите, что беспокоит', 'Sizni nima bezovta qilayotganini aniqlang'),
          t(
            'Выберите направление или опишите симптомы администратору.',
            'Yo‘nalishni tanlang yoki administratorga belgilarni ayting.'
          ),
        ],
        [
          t('Познакомьтесь с врачом', 'Shifokor bilan tanishing'),
          t(
            'Посмотрите профиль, опыт и направления работы специалиста.',
            'Mutaxassis profili, tajribasi va yo‘nalishlarini ko‘ring.'
          ),
        ],
        [
          t('Выберите удобное время', 'Qulay vaqtni tanlang'),
          t(
            'Позвоните в клинику — администратор поможет записаться на приём.',
            'Klinikaga qo‘ng‘iroq qiling — administrator qabulga yozilishga yordam beradi.'
          ),
        ],
      ]
    : [
        [
          t('Возьмите документы', 'Hujjatlarni oling'),
          t(
            'Паспорт и, если есть, выписки, назначения и результаты прошлых исследований.',
            'Pasport va mavjud bo‘lsa, ko‘chirmalar, tavsiyalar va oldingi tekshiruv natijalari.'
          ),
        ],
        [
          t('Уточните подготовку', 'Tayyorgarlikni aniqlang'),
          t(
            'Для анализов и диагностики могут действовать ограничения по еде, воде или лекарствам.',
            'Tahlil va diagnostika uchun ovqat, suv yoki dorilar bo‘yicha cheklovlar bo‘lishi mumkin.'
          ),
        ],
        [
          t('Приезжайте чуть раньше', 'Biroz ertaroq keling'),
          t(
            'Заложите 10–15 минут на оформление и спокойное знакомство с клиникой.',
            'Ro‘yxatdan o‘tish va klinika bilan tanishish uchun 10–15 daqiqa ajrating.'
          ),
        ],
      ];
  return (
    <section className="olam-guide olam-gutter">
      <div className="olam-guide-intro">
        <p className="olam-eyebrow">
          {t(
            doctors ? 'ПОМОЖЕМ ВЫБРАТЬ' : 'ПЕРЕД ВИЗИТОМ',
            doctors ? 'TANLASHGA YORDAM' : 'TASHRIFDAN OLDIN'
          )}
        </p>
        <h2>
          {t(
            doctors ? 'Как выбрать врача' : 'Как подготовиться',
            doctors ? 'Shifokorni qanday tanlash' : 'Qanday tayyorlanish'
          )}
        </h2>
        <p>
          {t(
            doctors
              ? 'Если не уверены, с кого начать, расскажите, что вас беспокоит. Мы поможем выбрать специалиста.'
              : 'Уточните подготовку у администратора перед визитом. МРТ проводится по живой очереди в клинике, без предварительной записи.',
            doctors
              ? 'Kimdan boshlashni bilmasangiz, sizni nima bezovta qilayotganini ayting. Mutaxassis tanlashga yordam beramiz.'
              : 'Tashrifdan oldin tayyorgarlikni administratordan aniqlang. MRT klinikada jonli navbat asosida, oldindan yozilishsiz o‘tkaziladi.'
          )}
        </p>
        <div className="olam-guide-help">
          <strong>{t('ОСТАЛИСЬ ВОПРОСЫ?', 'SAVOLLARINGIZ BORMI?')}</strong>
          <p>{t('Свяжитесь с нами!', 'Biz bilan bog‘laning!')}</p>
          <a className="olam-action olam-hero-action" href={phone.href}>
            {t('Позвонить', 'Qo‘ng‘iroq qilish')} →
          </a>
        </div>
      </div>
      <div className="olam-guide-steps">
        {steps.map(([title, description], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
