import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../utils/i18n';

interface FaqSectionProps {
  lang: Language;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>('privacy');
  const t = TRANSLATIONS[lang].faq;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 lg:scroll-mt-20 py-10 sm:py-14 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-7 sm:mb-9 reveal-item">
          <div className="flex items-center gap-2.5 mb-2.5">
            <HelpCircle
              className="w-5 h-5 text-[#008C82] dark:text-[#C77DFF] shrink-0"
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-[#008C82] dark:text-[#C77DFF]">
              {t.kicker}
            </span>
          </div>
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#002733] dark:text-white tracking-tight [text-wrap:balance]"
          >
            {t.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#002733]/75 dark:text-[#CBE0E0] leading-relaxed max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-3.5" data-testid="faq-accordion">
          {t.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <div
                key={item.id}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className="neo-surface neo-card-interactive rounded-2xl overflow-hidden reveal-item"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    data-testid={`faq-toggle-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                    className="group faq-trigger-btn w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer min-h-[52px] hover:bg-white/30 dark:hover:bg-white/5"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#002733] dark:text-white leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`faq-chevron-pill w-8 h-8 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 ${
                        isOpen
                          ? 'neo-callout-lavender rotate-180 text-[#8B2EFF] dark:text-[#C2FE06]'
                          : 'neo-inset text-[#002733]/70 dark:text-[#C77DFF]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  data-open={isOpen ? 'true' : 'false'}
                  className="faq-panel-grid"
                >
                  <div className="faq-panel-inner">
                    <div
                      className={`px-5 sm:px-6 pb-5 pt-1 text-sm text-[#002733]/80 dark:text-[#D5E6E6] leading-relaxed border-t border-[#002733]/8 dark:border-white/10 ${
                        isOpen ? 'visible' : 'invisible'
                      }`}
                    >
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
