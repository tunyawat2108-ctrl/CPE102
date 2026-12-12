import { ArrowUpRight } from 'lucide-react';
import { SYNTHESIS_SECTION, type WeekCategory } from '../data/viewbookData';
import { ACCENT_THEMES } from '../utils/accentStyles';

interface SynthesisSectionProps {
  onSelectCategoryAndScroll: (category: Exclude<WeekCategory, 'all'>) => void;
}

export function SynthesisSection({ onSelectCategoryAndScroll }: SynthesisSectionProps) {
  return (
    <section id="what-we-tried" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-cyan-800 sm:text-sm">
            {SYNTHESIS_SECTION.label}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {SYNTHESIS_SECTION.heading}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SYNTHESIS_SECTION.cards.map((card) => {
            const theme = ACCENT_THEMES[card.accent];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCategoryAndScroll(card.linkedCategory)}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFBFF] text-left transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-md ${theme.hoverBorder} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600`}
              >
                <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${theme.text}`}>
                      {card.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-800"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
