import { useLanguage } from '../context/language-context';
import {
  mediaUrl,
  useClinicPhone,
  usePublicBranches,
  usePublicContent,
} from '../hooks/usePublicContent';

export function DiagnosticsSection() {
  const { t } = useLanguage();
  const content = usePublicContent<Record<string, string>>('content_home', {});
  const phone = useClinicPhone();
  const branches = usePublicBranches();
  return (
    <section className="olam-diagnostics olam-gutter">
      <p className="olam-eyebrow">{t('ДИАГНОСТИКА', 'DIAGNOSTIKA')}</p>
      <div className="olam-diagnostics-grid">
        <div className="olam-diagnostics-copy">
          <h2>
            {t(
              content.diagnosticsTitleRu || 'МРТ, МСКТ И РЕНТГЕН',
              content.diagnosticsTitleUz || 'MRT, MSKT VA RENTGEN'
            )}
          </h2>
          <p>
            {t(
              content.diagnosticsDescriptionRu ||
                'МРТ, МСКТ и рентген в клинике OLAM. Уточните расписание и подготовку по телефону.',
              content.diagnosticsDescriptionUz ||
                'OLAM klinikasida MRT, MSKT va rentgen. Jadval va tayyorgarlikni telefon orqali aniqlang.'
            )}
          </p>
          <p className="font-medium">{t('МРТ — в порядке живой очереди в клинике, без предварительной записи.', 'MRT — klinikada jonli navbat asosida, oldindan yozilishsiz.')}</p>
          <a href={phone.href} className="olam-action olam-hero-action">
            {t('Уточнить подготовку', 'Tayyorgarlikni aniqlash')} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="olam-diagnostics-visual">
          <img
            src={mediaUrl(content.diagnosticsImage || '/figma/mri-scanner.jpg')}
            alt={t('Аппарат МРТ', 'MRT apparati')}
            loading="lazy"
          />
        </div>
        <div className="olam-diagnostics-details">
          <p>
            {t(
              'Современная диагностика помогает врачу быстрее увидеть картину целиком и выбрать обоснованную тактику лечения.',
              'Zamonaviy diagnostika shifokorga holatni to‘liq tushunish va asoslangan davolash usulini tanlashga yordam beradi.'
            )}
          </p>
          <div className="olam-diagnostics-facts">
            <div>
              <strong>
                {branches.length} {t(branches.length === 1 ? 'филиал' : 'филиала', 'filial')}
              </strong>
              <span>{branches.map((b) => t(b.nameRu, b.nameUz)).join(' · ')}</span>
            </div>
          </div>
          <div className="olam-diagnostics-tags">
            {[t('МРТ', 'MRT'), t('МСКТ', 'MSKT'), t('РЕНТГЕН', 'RENTGEN')].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
