import { LocalizedLink as Link } from '../../components/localized-link';

import { useLanguage } from '../../context/language-context';
import { mediaUrl, usePublicContent } from '../../hooks/usePublicContent';
import design from '../../data/about-design.json';

export function AboutPage() {
  const { t } = useLanguage();
  const content = usePublicContent<Record<string, string>>('content_about', {});
  type AboutItem = {
    titleRu: string;
    titleUz?: string;
    descriptionRu: string;
    descriptionUz?: string;
  };
  const goals = usePublicContent<AboutItem[]>('content_about_goals', design.goals);
  const advantages = usePublicContent<AboutItem[]>('content_about_advantages', design.advantages);
  const goalUz = [
    'NATIJADORLIK',
    'QULAYLIK',
    'XAVFSIZLIK',
    'ASOSLANGANLIK',
    'MUTAXASSISLAR RIVOJI',
    'HAMKORLIK',
  ];
  const goalDescriptionsUz = [
    'Profilaktika, diagnostika, davolash va reabilitatsiya yordamning izchil bosqichlari sifatida ko‘riladi.',
    'Zamonaviy va tekshirilgan usullar yordamida individual tekshiruv va davolash majmuasini tanlaymiz.',
    'Muolaja va davolashda sinovdan o‘tgan yondashuvlar, materiallar va dorilardan foydalanamiz.',
    'Faqat bemorga zarur bo‘lgan tekshiruv va davolash usullarini tayinlashga intilamiz.',
    'OLAM shifokorlari kasbiy ko‘nikmalarini muntazam takomillashtirib, malakasini oshiradi.',
    'Tibbiyot markazlari va mutaxassislar bilan kasbiy aloqalar va tajriba almashishni rivojlantiramiz.',
  ];
  const advantageUz = [
    'Ekspert diagnostika',
    'Tajribali jamoa',
    'Qulay jadval',
    'Oilaviy yondashuv',
    'Kompleks yordam',
    'Tushunarli yo‘l',
  ];
  const advantageDescriptionsUz = [
    'Zamonaviy davolash va diagnostika uskunalari qaror qabul qilish uchun sifatli ma’lumot beradi.',
    'Ko‘p yillik tajribaga ega shifokorlar va turli yo‘nalish mutaxassislari yagona tibbiy jarayonda ishlaydi.',
    'Bemor konsultatsiya, tekshiruv yoki davolash uchun qulay vaqtni tanlay oladi.',
    'Kattalar, bolalar, bo‘lajak onalar va keksa bemorlarga yordam beramiz.',
    'Diagnostika, konsultatsiya, laboratoriya, statsionar va jarrohlik bir klinikada mavjud.',
    'Bemor tekshiruv va davolash mohiyatini tushunishi uchun natijalar va keyingi qadamni tushuntiramiz.',
  ];
  return (
    <div className="olam-about">
      <section className="olam-gutter olam-about-section">
        <div className="olam-about-split">
          <div className="olam-about-copy">
            <p className="olam-eyebrow">
              <Link to="/">{t('ГЛАВНАЯ', 'BOSH SAHIFA')}</Link> / {t('О КЛИНИКЕ', 'KLINIKA HAQIDA')}
            </p>
            <h1>
              {t(
                content.titleRu || design.intro[1],
                content.titleUz || 'OLAM — tibbiyotda 10 yildan ortiq'
              ).replace(/\u00a0/g, ' ')}
            </h1>
            <p>
              {t(
                content.descriptionRu || design.intro[2],
                content.descriptionUz ||
                  'Toshkentda ko‘p profilli tibbiy yordamni rivojlantirib, konsultatsiya, diagnostika, davolash va tiklanishni birlashtiramiz.'
              )}
            </p>
            <p>
              {t(
                design.intro[3],
                'OLAM kattalar, bolalar, bo‘lajak onalar va keksa bemorlarni qabul qiladi. Vazifamiz — aniq reja va zarur yordamni bir joyda taqdim etish.'
              )}
            </p>
            <div className="olam-about-trust">
              <strong>10+</strong>
              <span>{t(design.intro[5], 'yillik kompleks diagnostika va davolash tajribasi')}</span>
            </div>
          </div>
          <img
            className="olam-about-photo"
            src={mediaUrl(content.heroImage || '/figma/hero-doctor.jpg')}
            alt={t('Клиника OLAM', 'OLAM klinikasi')}
          />
        </div>
      </section>
      <section className="olam-gutter olam-about-section bg-[#f8fafd]">
        <p className="olam-eyebrow">{t(design.story[0], 'QANDAY ISHLAYMIZ')}</p>
        <h2>
          {t(
            content.missionTitleRu || design.story[1],
            content.missionTitleUz || 'Kompleks yordam — profilaktikadan tiklanishgacha'
          )}
        </h2>
        <div className="olam-about-split">
          <img
            className="olam-about-story-photo"
            src={mediaUrl(content.missionImage || '/figma/mri-scanner.jpg')}
            alt={t('Диагностика в OLAM', 'OLAM diagnostikasi')}
            loading="lazy"
          />
          <div className="olam-about-copy">
            <p>
              {t(
                content.missionDescriptionRu || design.story[2],
                content.missionDescriptionUz ||
                  'OLAM jamoasi bemorlarni kompleks davolash tajribasini to‘plagan. Diagnostika va davolashni yagona tibbiy yo‘lning bog‘liq bosqichlari deb bilamiz.'
              )}
            </p>
            <p>
              {t(
                design.story[3],
                'Zamonaviy diagnostika bazasi aniq ma’lumot olishga, turli yo‘nalish mutaxassislari esa zarur paytda davolashga qo‘shilishga yordam beradi.'
              )}
            </p>
            <p>
              {t(
                design.story[4],
                'Bemor tekshiruv nima uchun tayinlangani, natija nimani anglatishi va keyingi qadamni tushunishiga intilamiz.'
              )}
            </p>
            <p className="olam-eyebrow">{t(design.story[5], 'KIMLAR UCHUN ISHLAYMIZ')}</p>
            <p>{t(design.story[6], 'Kattalar • Bolalar • Bo‘lajak onalar • Keksa bemorlar')}</p>
          </div>
        </div>
      </section>
      <section className="olam-gutter olam-about-section">
        <p className="olam-eyebrow">{t('НАШИ ЦЕЛИ И ЗАДАЧИ', 'MAQSAD VA VAZIFALARIMIZ')}</p>
        <h2>
          {t(
            'Медицинская помощь должна быть обоснованной и безопасной',
            'Tibbiy yordam asoslangan va xavfsiz bo‘lishi kerak'
          )}
        </h2>
        <div className="olam-about-goals">
          {goals.map((goal, index) => (
            <article key={index}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{t(goal.titleRu, goal.titleUz || goalUz[index] || goal.titleRu)}</h3>
                <p>
                  {t(
                    goal.descriptionRu,
                    goal.descriptionUz || goalDescriptionsUz[index] || goal.descriptionRu
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="olam-gutter olam-about-section bg-[#f8fafd]">
        <p className="olam-eyebrow">{t('ПОЧЕМУ OLAM', 'NEGA OLAM')}</p>
        <h2>
          {t(
            'Что мы считаем важным для качественной медицины',
            'Sifatli tibbiyot uchun nimalarni muhim deb bilamiz'
          )}
        </h2>
        <div className="olam-about-advantages">
          {advantages.map((item, index) => (
            <article key={index}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{t(item.titleRu, item.titleUz || advantageUz[index] || item.titleRu)}</h3>
              <p>
                {t(
                  item.descriptionRu,
                  item.descriptionUz || advantageDescriptionsUz[index] || item.descriptionRu
                )}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="olam-gutter olam-about-section">
        <p className="olam-eyebrow">{t('КОМАНДА И ТЕХНОЛОГИИ', 'JAMOA VA TEXNOLOGIYALAR')}</p>
        <h2>
          {t(
            'Сильная медицина — это люди, данные и слаженная работа',
            'Kuchli tibbiyot — insonlar, ma’lumotlar va hamjihatlik'
          )}
        </h2>
        <div className="olam-about-split">
          {[
            {
              title: t('Команда специалистов', 'Mutaxassislar jamoasi'),
              text: t(
                'Профессиональный опыт врача важен не меньше оборудования. Специалисты OLAM постоянно развиваются, повышают квалификацию и при необходимости работают совместно с коллегами других профилей.',
                'Shifokorning tajribasi uskunadan kam muhim emas. OLAM mutaxassislari muntazam rivojlanadi va hamkasblari bilan birgalikda ishlaydi.'
              ),
              image: content.teamImage || '/figma/hero-doctor.jpg',
              href: '/doctors',
              link: t('Посмотреть врачей', 'Shifokorlarni ko‘rish'),
            },
            {
              title: t('Современная диагностика', 'Zamonaviy diagnostika'),
              text: t(
                'Оборудование и диагностические методики помогают врачу увидеть клиническую картину точнее и подобрать обоснованную тактику дальнейших действий.',
                'Uskunalar va diagnostika usullari shifokorga holatni aniq ko‘rish va keyingi harakatlarni tanlashga yordam beradi.'
              ),
              image: content.technologyImage || '/figma/mri-scanner.jpg',
              href: '/services',
              link: t('Посмотреть услуги', 'Xizmatlarni ko‘rish'),
            },
          ].map((item) => (
            <article className="olam-about-feature" key={item.href}>
              <img src={mediaUrl(item.image)} alt="" loading="lazy" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link to={item.href} className="olam-text-link">
                  {item.link} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
