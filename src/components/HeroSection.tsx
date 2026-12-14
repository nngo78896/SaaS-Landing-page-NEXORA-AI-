import { useState } from 'react';
import { ArrowRight, Check, Copy, Layers, SlidersHorizontal, Wand2 } from 'lucide-react';
import { HERO_SCENARIOS } from '../data/nexoraContent';

interface HeroSectionProps {
  onOpenAuth: (mode: 'login' | 'trial', plan?: 'starter' | 'pro' | 'business') => void;
}

export function HeroSection({ onOpenAuth }: HeroSectionProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(HERO_SCENARIOS[0].id);
  const [copied, setCopied] = useState(false);

  const activeScenario =
    HERO_SCENARIOS.find((item) => item.id === activeScenarioId) ?? HERO_SCENARIOS[0];

  const handleCopyDraft = () => {
    const fullText = `${activeScenario.generatedTitle}\n\n${activeScenario.generatedBody}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F9FC] pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Subtle architectural radial backdrop — restraint over loud neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(109,40,217,0.10),rgba(248,249,252,0))]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-wide text-[#6D28D9]">
            Nền tảng AI Marketing thế hệ mới · Next-Generation Marketing OS
          </p>

          <h1
            className="mt-4 font-display font-bold tracking-[-0.03em] text-[#0A0F29] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', lineHeight: 1.08 }}
          >
            Biến ý tưởng thành nội dung marketing trong vài giây.
          </h1>

          <p className="mt-3 font-display text-base font-medium tracking-tight text-slate-500 sm:text-lg [text-wrap:balance]">
            Turn ideas into powerful marketing content in seconds.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
            NEXORA AI kết hợp Brand DNA, viết bài chuẩn SEO, chuyển thể đa kênh và phân tích hiệu
            suất trong một không gian làm việc thống nhất.
            <span className="mt-1 block text-sm text-slate-400">
              Unify brand voice, SEO copywriting, multi-channel adaptation, and campaign analytics in
              one workspace.
            </span>
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuth('trial', 'pro')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#5B21B6] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
            >
              <span>Bắt đầu miễn phí</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#0A0F29] transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              Khám phá tính năng
            </a>
          </div>
        </div>

        {/* Large Interactive AI Dashboard Mockup + Floating Content Cards */}
        <div className="relative mx-auto mt-14 max-w-6xl">
          {/* Scenario Selector Segmented Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Chọn kịch bản nội dung mẫu"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
            >
              {HERO_SCENARIOS.map((scenario) => {
                const isActive = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveScenarioId(scenario.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1026] text-white'
                        : 'text-slate-600 hover:text-[#0A0F29] hover:bg-slate-50'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-500 font-mono-tabular">
              {activeScenario.channel} · {activeScenario.tone}
            </div>
          </div>

          {/* Main Dashboard Shell */}
          <div className="relative rounded-2xl border border-slate-200/90 bg-[#0B1026] p-2 shadow-[0_24px_60px_-20px_rgba(11,16,38,0.28)] sm:p-3">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0F1530] text-slate-100">
              {/* Workspace Top Chrome */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="text-xs font-medium text-slate-300">
                    NEXORA Studio · Chiến dịch Q4 2026
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-xs text-slate-400 font-mono-tabular">
                  <span>Brand DNA: Chuẩn xác</span>
                  <span aria-hidden="true">·</span>
                  <span>Ngôn ngữ: Tiếng Việt</span>
                </div>
              </div>

              {/* Workspace Split Body */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Sidebar Controls */}
                <div className="border-b border-white/10 bg-[#0B1026]/60 p-5 lg:col-span-4 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">
                      Đầu vào chiến dịch · Brief
                    </span>
                    <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </div>

                  <div className="mt-3 rounded-lg border border-white/10 bg-[#141B3A] p-3.5 text-xs leading-relaxed text-slate-200">
                    {activeScenario.prompt}
                  </div>

                  <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Giọng điệu</span>
                      <span className="font-medium text-slate-200">{activeScenario.tone}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Kênh ưu tiên</span>
                      <span className="font-medium text-slate-200">{activeScenario.channel}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Từ khóa mục tiêu</span>
                      <span className="font-medium text-[#C4B5FD]">
                        {activeScenario.keywords.length} cụm từ
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-lg border border-[#7C3AED]/40 bg-[#6D28D9]/15 px-3.5 py-2.5 text-xs text-[#DDD6FE]">
                    <span className="flex items-center gap-2 font-medium">
                      <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Biên soạn tự động theo Brand DNA
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#C4B5FD]">2,4s</span>
                  </div>
                </div>

                {/* Right Main AI Output + Floating Preview Column */}
                <div className="p-5 sm:p-7 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-xs text-[#C4B5FD]">
                        Bản nháp chính · Primary Draft
                      </span>
                      <h2 className="mt-0.5 font-display text-base font-semibold text-white sm:text-lg">
                        {activeScenario.generatedTitle}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sao chép bản nháp</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {activeScenario.generatedBody}
                  </p>

                  {/* Unboxed SEO Keyword Metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-medium text-slate-300">Từ khóa SEO đã chèn:</span>
                    {activeScenario.keywords.map((kw, idx) => (
                      <span key={kw} className="text-[#DDD6FE]">
                        {kw}
                        {idx < activeScenario.keywords.length - 1 ? ' · ' : ''}
                      </span>
                    ))}
                  </div>

                  {/* Floating AI-Generated Content Cards Grid */}
                  <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {activeScenario.floatingCards.map((card) => (
                      <div
                        key={card.platform}
                        className="group rounded-xl border border-white/12 bg-[#141B3A]/95 p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/50"
                      >
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="flex items-center gap-1.5 font-medium text-[#DDD6FE]">
                            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                            {card.platform}
                          </span>
                          <span>{card.format}</span>
                        </div>
                        <p className="mt-2.5 font-display text-sm font-semibold leading-snug text-white">
                          {card.headline}
                        </p>
                        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                          <span className="text-slate-400">{card.metricLabel}</span>
                          <span className="font-mono-tabular font-semibold text-emerald-300">
                            {card.metricValue}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
