import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import {
  COMPARISON_ROWS,
  PRICING_TIERS,
  type ComparisonCategory,
  type RoiFocusFilter,
} from '../data/nexoraContent';
import { RoiCalculator } from './RoiCalculator';

interface PricingSectionProps {
  onSelectPlan: (plan: 'starter' | 'pro' | 'business') => void;
}

const COMPARISON_TABS: { id: ComparisonCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả hạng mục' },
  { id: 'content', label: 'Nội dung & Brand DNA' },
  { id: 'seo-auto', label: 'SEO & Tự động hóa' },
  { id: 'analytics-team', label: 'Phân tích & Đội ngũ' },
];

const ROI_FOCUS_FILTERS: { id: RoiFocusFilter; label: string }[] = [
  { id: 'all', label: 'Mọi tác động ROI' },
  { id: 'time', label: 'Tiết kiệm thời gian' },
  { id: 'cost', label: 'Giảm chi phí phần mềm' },
  { id: 'growth', label: 'Tăng trưởng chuyển đổi' },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [annual, setAnnual] = useState(true);
  const [activeCategory, setActiveCategory] = useState<ComparisonCategory>('all');
  const [roiFocus, setRoiFocus] = useState<RoiFocusFilter>('all');

  const filteredRows = COMPARISON_ROWS.filter((row) => {
    const matchCategory = activeCategory === 'all' || row.category === activeCategory;
    const matchRoi = roiFocus === 'all' || row.roiFocus === roiFocus;
    return matchCategory && matchRoi;
  });

  return (
    <section id="pricing" className="border-t border-slate-200/80 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
              Bảng giá minh bạch · Pricing
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0F29] sm:text-4xl [text-wrap:balance]">
              Chọn gói phù hợp với nhịp độ tăng trưởng của bạn.
            </h2>
            <p className="mt-2 text-base font-medium text-slate-500">
              Predictable pricing designed to scale from solo creators to agencies.
            </p>
          </div>

          {/* Billing Cadence Segmented Switch (inside Pricing section, never Navbar) */}
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-[#F8F9FC] p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                !annual ? 'bg-white text-[#0A0F29] shadow-xs' : 'text-slate-600 hover:text-[#0A0F29]'
              }`}
            >
              Theo tháng
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                annual ? 'bg-[#0B1026] text-white' : 'text-slate-600 hover:text-[#0A0F29]'
              }`}
            >
              Theo năm · Tiết kiệm 20%
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPro = Boolean(tier.highlighted);
            const displayPrice = annual ? tier.annualPrice : tier.monthlyPrice;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-transform duration-150 ${
                  isPro
                    ? 'border border-[#7C3AED] bg-[#0B1026] text-white shadow-[0_24px_50px_-18px_rgba(109,40,217,0.38)]'
                    : 'border border-slate-200/90 bg-white text-[#0A0F29]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{tier.name}</h3>
                    {tier.badgeText && (
                      <span className="text-xs font-semibold text-[#C4B5FD]">
                        {tier.badgeText}
                      </span>
                    )}
                  </div>

                  <p className={`mt-1 text-xs font-medium ${isPro ? 'text-slate-300' : 'text-slate-600'}`}>
                    {tier.audienceVi}
                  </p>
                  <p className="text-[11px] text-slate-400">{tier.audienceEn}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-3xl font-bold tracking-tight font-mono-tabular sm:text-4xl">
                      {displayPrice}
                    </span>
                    <span className={`text-xs ${isPro ? 'text-slate-400' : 'text-slate-500'}`}>
                      {tier.unit}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isPro ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {tier.descriptionVi}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 text-xs ${
                      isPro ? 'border-white/10' : 'border-slate-100'
                    }`}
                  >
                    {tier.limits.map((limit) => (
                      <li key={limit.label} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPro ? 'text-[#A78BFA]' : 'text-[#6D28D9]'
                          }`}
                          aria-hidden="true"
                        />
                        <div className="flex flex-1 flex-wrap justify-between gap-x-2">
                          <span className={isPro ? 'text-slate-400' : 'text-slate-500'}>
                            {limit.label}
                          </span>
                          <span className="font-semibold text-right">{limit.value}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.id)}
                  className={`mt-8 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    isPro
                      ? 'bg-[#6D28D9] text-white hover:bg-[#7C3AED]'
                      : 'border border-slate-200 bg-[#F8F9FC] text-[#0A0F29] hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Detailed Feature Comparison Matrix: NEXORA AI vs Traditional Marketing Tools */}
        <div className="mt-20 border-t border-slate-200/80 pt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
                So sánh chi tiết · Platform Comparison
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F29] sm:text-3xl [text-wrap:balance]">
                NEXORA AI so với các công cụ marketing truyền thống
              </h3>
              <p className="mt-1.5 text-sm font-medium text-slate-500">
                Why unified Brand DNA &amp; execution outperforms fragmented legacy tools.
              </p>
            </div>

            {/* Category + ROI Impact Filter Controls */}
            <div className="flex flex-col gap-2 self-start lg:items-end lg:self-auto">
              <div
                role="tablist"
                aria-label="Lọc hạng mục so sánh"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F8F9FC] p-1"
              >
                {COMPARISON_TABS.map((tab) => {
                  const isActive = tab.id === activeCategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0B1026] text-white'
                          : 'text-slate-600 hover:text-[#0A0F29]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tablist"
                aria-label="Lọc theo tác động ROI"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
              >
                {ROI_FOCUS_FILTERS.map((filter) => {
                  const isActive = filter.id === roiFocus;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setRoiFocus(filter.id)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#6D28D9] text-white'
                          : 'text-slate-500 hover:text-[#0A0F29]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive ROI Calculator */}
          <RoiCalculator
            roiFocus={roiFocus}
            onChangeRoiFocus={setRoiFocus}
            onSelectRecommendedPlan={onSelectPlan}
          />

          {/* Empty Filter State */}
          {filteredRows.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200/90 bg-[#F8F9FC] p-8 text-center">
              <p className="text-sm font-medium text-[#0A0F29]">
                Không có hạng mục nào khớp cả hai bộ lọc hiện tại.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setRoiFocus('all');
                }}
                className="mt-3 rounded-lg bg-[#0B1026] px-4 py-2 text-xs font-semibold text-white hover:bg-[#131A3A] cursor-pointer"
              >
                Hiển thị tất cả hạng mục
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Comparison Table */}
              <div className="mt-8 hidden overflow-hidden rounded-2xl border border-slate-200/90 bg-white md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200/90 bg-[#F8F9FC] text-xs">
                      <th className="w-[26%] px-6 py-4 font-semibold text-[#0A0F29]">
                        Tiêu chí đánh giá
                        <span className="block text-[11px] font-normal text-slate-400">
                          Capability
                        </span>
                      </th>
                      <th className="w-[32%] border-x border-slate-200/80 bg-[#0B1026] px-6 py-4 font-semibold text-white">
                        NEXORA AI
                        <span className="block text-[11px] font-normal text-[#C4B5FD]">
                          Unified Marketing OS
                        </span>
                      </th>
                      <th className="w-[27%] px-6 py-4 font-semibold text-slate-700">
                        Công cụ truyền thống
                        <span className="block text-[11px] font-normal text-slate-400">
                          Legacy writers &amp; schedulers
                        </span>
                      </th>
                      <th className="w-[15%] px-6 py-4 text-right font-semibold text-slate-700">
                        Hiệu quả thực tế
                        <span className="block text-[11px] font-normal text-slate-400">
                          Measured lift
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 text-xs">
                    {filteredRows.map((row) => (
                      <tr
                        key={row.id}
                        className="transition-colors duration-150 hover:bg-[#F8F9FC]/60"
                      >
                        <td className="px-6 py-4 align-top">
                          <div className="font-semibold text-[#0A0F29]">{row.featureVi}</div>
                          <div className="mt-0.5 text-[11px] text-slate-400">
                            {row.featureEn} · {row.roiFocusLabel}
                          </div>
                        </td>
                        <td className="border-x border-slate-200/80 bg-[#F3EFFF]/35 px-6 py-4 align-top">
                          <div className="flex items-start gap-2.5 text-[#0A0F29]">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed font-medium">{row.nexoraValue}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 align-top text-slate-500">
                          <div className="flex items-start gap-2.5">
                            <Minus
                              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                              aria-hidden="true"
                            />
                            <span className="leading-relaxed">{row.traditionalValue}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right align-top font-mono-tabular font-semibold text-[#6D28D9]">
                          {row.impactNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Responsive Stacked Comparison Cards */}
              <div className="mt-6 space-y-4 md:hidden">
                {filteredRows.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-display text-sm font-bold text-[#0A0F29]">
                          {row.featureVi}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {row.featureEn} · {row.roiFocusLabel}
                        </div>
                      </div>
                      <span className="font-mono-tabular font-semibold text-[#6D28D9] shrink-0">
                        {row.impactNote}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5">
                      <div className="rounded-lg bg-[#F3EFFF]/60 p-3 text-[#0A0F29]">
                        <div className="text-[11px] font-semibold text-[#6D28D9]">NEXORA AI</div>
                        <p className="mt-1 leading-relaxed">{row.nexoraValue}</p>
                      </div>
                      <div className="rounded-lg bg-[#F8F9FC] p-3 text-slate-600">
                        <div className="text-[11px] font-semibold text-slate-500">
                          Công cụ truyền thống
                        </div>
                        <p className="mt-1 leading-relaxed">{row.traditionalValue}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
