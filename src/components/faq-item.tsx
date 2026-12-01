import { useLanguage } from '../context/language-context';

interface FaqItemProps {
  item: {
    id: string | number;
    questionRu: string;
    questionUz: string;
    answerRu: string;
    answerUz: string;
  };
  isOpen: boolean;
  onToggle: () => void;
}

export function FaqItem({ item, isOpen, onToggle }: FaqItemProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-[#f8fafd] rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
        className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-[#f0f4ff] transition-colors"
      >
        <span className="text-base font-medium text-[#081826]">
          {t(item.questionRu, item.questionUz)}
        </span>
        <span className="text-2xl text-[#2858ff] font-light">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      {isOpen && (
        <div id={`faq-answer-${item.id}`} className="px-6 pb-5">
          <p className="text-base text-[#66778a] leading-6">
            {t(item.answerRu, item.answerUz)}
          </p>
        </div>
      )}
    </div>
  );
}
