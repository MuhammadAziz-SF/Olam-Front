import { PageIntro } from '../../components/page-intro';
import { VisitGuide } from '../../components/visit-guide';
import { FaqSection } from '../../components/faq-section';
import { useLanguage } from '../../context/language-context';
import { mapHref, phoneHref } from '../../data/locations';
import { usePublicBranches, usePublicContent } from '../../hooks/usePublicContent';

export function ContactsPage() {
  const { t } = useLanguage();
  const branches = usePublicBranches();
  const content = usePublicContent<Record<string, string>>('content_contacts', {});
  return (
    <div>
      <PageIntro
        title={t(content.titleRu || 'Контакты', content.titleUz || 'Aloqa')}
        description={t(
          content.descriptionRu ||
            'Выберите удобный филиал, позвоните или напишите нам. Администратор поможет с записью и подскажет, как подготовиться к визиту.',
          content.descriptionUz ||
            'Qulay filialni tanlang, qo‘ng‘iroq qiling yoki yozing. Administrator qabulga yozilish va tashrifga tayyorlanishga yordam beradi.'
        )}
      />
      <section className="olam-gutter py-10 sm:py-12 lg:py-[60px] bg-[#f8fafd]">
        <p className="olam-eyebrow mb-3">{t('ФИЛИАЛЫ', 'FILIALLAR')}</p>
        <h2 className="text-[32px] sm:text-[38px] lg:text-[44px] leading-tight font-bold mb-6">
          {t('Наши адреса', 'Manzillarimiz')}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {branches.map((branch, index) => (
            <article
              key={branch.id}
              className="bg-white border border-[#d5dde8] rounded-[32px] p-6 sm:p-8 flex flex-col gap-5 min-h-[316px]"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-[32px] leading-10 font-bold">
                  {t(branch.nameRu, branch.nameUz)}
                </h3>
                <span className="rounded-full bg-[#f0f4ff] text-[#2858ff] w-10 h-10 grid place-items-center">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="text-lg text-[#66778a]">{branch.address}</p>
              <div>
                {branch.phones.map((phone) => (
                  <a
                    className="block text-2xl font-medium olam-text-link"
                    key={phone}
                    href={phoneHref(phone)}
                  >
                    {phone}
                  </a>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href={phoneHref(branch.phones[0])}
                  className="olam-action rounded-full px-6 py-3"
                >
                  {t('Позвонить', 'Qo‘ng‘iroq qilish')}
                </a>
                <a
                  href={mapHref(branch.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#d5dde8] rounded-full px-6 py-3 text-[#1a45e6] olam-soft-action"
                >
                  {t('Маршрут', 'Yo‘nalish')} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <VisitGuide />
      <section className="olam-gutter py-10 bg-white">
        <FaqSection context="contacts" hideEmpty />
      </section>
    </div>
  );
}
