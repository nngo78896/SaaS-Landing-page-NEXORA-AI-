import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/nexoraContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F8F9FC] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
            Giải đáp thắc mắc · FAQ
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0F29] sm:text-4xl [text-wrap:balance]">
            Câu hỏi thường gặp
          </h2>
          <p className="mt-2 text-base font-medium text-slate-500">
            Everything you need to know about deploying NEXORA AI.
          </p>
        </div>

        <div className="mt-12 divide-y divide-slate-200/90 rounded-2xl border border-slate-200/90 bg-white">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="px-6 py-5 sm:px-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md cursor-pointer"
                >
                  <div>
                    <span className="block font-display text-base font-semibold text-[#0A0F29]">
                      {item.questionVi}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      {item.questionEn}
                    </span>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#6D28D9]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="mt-3.5 pr-8 text-sm leading-relaxed text-slate-600"
                  >
                    <p>{item.answerVi}</p>
                    <p className="mt-1.5 text-xs text-slate-400">{item.answerEn}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
