import { useState } from 'react';
import { ArrowRight, Calculator, RotateCcw } from 'lucide-react';
import type { RoiFocusFilter } from '../data/nexoraContent';

interface RoiCalculatorProps {
  roiFocus: RoiFocusFilter;
  onChangeRoiFocus: (focus: RoiFocusFilter) => void;
  onSelectRecommendedPlan: (plan: 'starter' | 'pro' | 'business') => void;
}

interface PresetProfile {
  id: 'solo' | 'growth' | 'agency';
  label: string;
  teamSize: number;
  campaignsPerMonth: number;
  hourlyRate: number;
  legacyTools: number;
}

const PRESETS: PresetProfile[] = [
  {
    id: 'solo',
    label: 'Nhà sáng tạo cá nhân',
    teamSize: 1,
    campaignsPerMonth: 12,
    hourlyRate: 250000,
    legacyTools: 2,
  },
  {
    id: 'growth',
    label: 'Đội ngũ SME (3–5 người)',
    teamSize: 4,
    campaignsPerMonth: 28,
    hourlyRate: 350000,
    legacyTools: 4,
  },
  {
    id: 'agency',
    label: 'Agency đa thương hiệu',
    teamSize: 10,
    campaignsPerMonth: 60,
    hourlyRate: 450000,
    legacyTools: 5,
  },
];

const HOURLY_RATE_OPTIONS = [
  { label: '250.000đ/giờ', value: 250000 },
  { label: '350.000đ/giờ', value: 350000 },
  { label: '500.000đ/giờ', value: 500000 },
];

const formatVnd = (amount: number): string => {
  const rounded = Math.round(amount);
  return `${new Intl.NumberFormat('vi-VN').format(rounded)}đ`;
};

export function RoiCalculator({
  roiFocus,
  onChangeRoiFocus,
  onSelectRecommendedPlan,
}: RoiCalculatorProps) {
  const [activePreset, setActivePreset] = useState<'solo' | 'growth' | 'agency' | 'custom'>('growth');
  const [teamSize, setTeamSize] = useState(4);
  const [campaignsPerMonth, setCampaignsPerMonth] = useState(28);
  const [hourlyRate, setHourlyRate] = useState(350000);
  const [legacyTools, setLegacyTools] = useState(4);

  const applyPreset = (preset: PresetProfile) => {
    setActivePreset(preset.id);
    setTeamSize(preset.teamSize);
    setCampaignsPerMonth(preset.campaignsPerMonth);
    setHourlyRate(preset.hourlyRate);
    setLegacyTools(preset.legacyTools);
  };

  // Transparent ROI calculation model
  const hoursSavedPerMonth = Math.round(campaignsPerMonth * 2.6 + (teamSize - 1) * 3.5);
  const laborSavingsVnd = hoursSavedPerMonth * hourlyRate;

  const legacySoftwareCost = legacyTools * 650000;
  const recommendedPlan: 'starter' | 'pro' | 'business' =
    teamSize <= 1 && campaignsPerMonth <= 15
      ? 'starter'
      : teamSize <= 5 && campaignsPerMonth <= 45
        ? 'pro'
        : 'business';

  const nexoraPlanCost =
    recommendedPlan === 'starter' ? 390000 : recommendedPlan === 'pro' ? 990000 : 2790000;
  const recommendedPlanName =
    recommendedPlan === 'starter' ? 'Starter' : recommendedPlan === 'pro' ? 'Pro' : 'Business';

  const softwareSavingsVnd = legacySoftwareCost - nexoraPlanCost;
  const totalMonthlySavings = Math.max(0, laborSavingsVnd + softwareSavingsVnd);
  const totalAnnualSavings = totalMonthlySavings * 12;
  const roiMultiplier = (totalMonthlySavings / nexoraPlanCost).toFixed(1).replace('.', ',');

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8F9FC]">
      {/* Calculator Header + Preset Filters */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 bg-white px-6 py-5 lg:flex-row lg:items-center sm:px-8">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
            <Calculator className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-[#0A0F29]">
              Ước tính ROI &amp; chi phí tiết kiệm hàng tháng
            </h4>
            <p className="text-xs text-slate-500">
              Interactive ROI calculator · Tùy chỉnh quy mô đội ngũ hoặc chọn cấu hình mẫu
            </p>
          </div>
        </div>

        {/* Preset Team Size Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((preset) => {
            const selected = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[#6D28D9] text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:text-[#0A0F29]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => applyPreset(PRESETS[1])}
            aria-label="Đặt lại thông số mặc định"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-500 hover:text-[#0A0F29] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mặc định</span>
          </button>
        </div>
      </div>

      {/* Main Calculator Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Sliders & Controls */}
        <div className="space-y-6 border-b border-slate-200/80 bg-white p-6 lg:col-span-7 lg:border-b-0 lg:border-r sm:p-8">
          {/* Team Size */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="roi-team-size" className="font-semibold text-[#0A0F29]">
                Số nhân sự nội dung &amp; marketing
              </label>
              <span className="font-mono-tabular font-semibold text-[#6D28D9]">
                {teamSize} thành viên
              </span>
            </div>
            <input
              id="roi-team-size"
              type="range"
              min={1}
              max={15}
              value={teamSize}
              onChange={(e) => {
                setActivePreset('custom');
                setTeamSize(Number(e.target.value));
              }}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#6D28D9]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 font-mono-tabular">
              <span>1 người</span>
              <span>8 người</span>
              <span>15 người</span>
            </div>
          </div>

          {/* Monthly Campaigns */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="roi-campaigns" className="font-semibold text-[#0A0F29]">
                Số chiến dịch / bài viết đa kênh mỗi tháng
              </label>
              <span className="font-mono-tabular font-semibold text-[#6D28D9]">
                {campaignsPerMonth} chiến dịch / tháng
              </span>
            </div>
            <input
              id="roi-campaigns"
              type="range"
              min={4}
              max={80}
              step={2}
              value={campaignsPerMonth}
              onChange={(e) => {
                setActivePreset('custom');
                setCampaignsPerMonth(Number(e.target.value));
              }}
              className="mt-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#6D28D9]"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400 font-mono-tabular">
              <span>4</span>
              <span>40</span>
              <span>80</span>
            </div>
          </div>

          {/* Hourly Rate + Legacy Tools */}
          <div className="grid grid-cols-1 gap-5 pt-1 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold text-[#0A0F29]">
                Chi phí giờ công nhân sự
              </span>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {HOURLY_RATE_OPTIONS.map((opt) => {
                  const selected = hourlyRate === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setActivePreset('custom');
                        setHourlyRate(opt.value);
                      }}
                      className={`rounded-lg px-2 py-2 text-[11px] font-medium font-mono-tabular transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#0B1026] text-white'
                          : 'border border-slate-200 bg-[#F8F9FC] text-slate-600 hover:text-[#0A0F29]'
                      }`}
                    >
                      {opt.label.replace('/giờ', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="roi-legacy-tools" className="font-semibold text-[#0A0F29]">
                  Số phần mềm rời đang trả phí
                </label>
                <span className="font-mono-tabular font-semibold text-[#6D28D9]">
                  {legacyTools} công cụ
                </span>
              </div>
              <input
                id="roi-legacy-tools"
                type="range"
                min={1}
                max={6}
                value={legacyTools}
                onChange={(e) => {
                  setActivePreset('custom');
                  setLegacyTools(Number(e.target.value));
                }}
                className="mt-3.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#6D28D9]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400 font-mono-tabular">
                <span>1 công cụ</span>
                <span>~650k/công cụ</span>
                <span>6 công cụ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Real-Time ROI Output Readout */}
        <div className="flex flex-col justify-between bg-[#0B1026] p-6 text-white lg:col-span-5 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[#C4B5FD] font-medium">
                Kết quả ước tính · Estimated ROI
              </span>
              <span className="font-mono-tabular font-semibold text-emerald-300">
                {roiMultiplier}× ROI
              </span>
            </div>

            <div className="mt-3 font-display text-3xl font-bold tracking-tight font-mono-tabular sm:text-4xl">
              {formatVnd(totalMonthlySavings)}
              <span className="ml-1.5 text-sm font-normal text-slate-400">/ tháng</span>
            </div>
            <p className="mt-1 text-xs text-slate-400 font-mono-tabular">
              Tương đương {formatVnd(totalAnnualSavings)} tiết kiệm mỗi năm
            </p>

            {/* Clickable Breakdown Rows that also filter the comparison table below */}
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10 text-xs">
              <button
                type="button"
                onClick={() => onChangeRoiFocus(roiFocus === 'time' ? 'all' : 'time')}
                className={`flex w-full items-center justify-between py-3 text-left transition-colors cursor-pointer ${
                  roiFocus === 'time' ? 'text-[#C4B5FD]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Thời gian biên soạn &amp; duyệt tiết kiệm</span>
                <span className="font-mono-tabular font-semibold text-white">
                  {hoursSavedPerMonth} giờ · {formatVnd(laborSavingsVnd)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeRoiFocus(roiFocus === 'cost' ? 'all' : 'cost')}
                className={`flex w-full items-center justify-between py-3 text-left transition-colors cursor-pointer ${
                  roiFocus === 'cost' ? 'text-[#C4B5FD]' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Chênh lệch chi phí phần mềm (so với gói {recommendedPlanName})</span>
                <span
                  className={`font-mono-tabular font-semibold ${
                    softwareSavingsVnd >= 0 ? 'text-emerald-300' : 'text-slate-300'
                  }`}
                >
                  {softwareSavingsVnd >= 0
                    ? `+${formatVnd(softwareSavingsVnd)}`
                    : formatVnd(softwareSavingsVnd)}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => onSelectRecommendedPlan(recommendedPlan)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] cursor-pointer"
            >
              <span>Thử gói {recommendedPlanName} (từ {formatVnd(nexoraPlanCost)}/tháng)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
              Ước tính dựa trên mức giảm 65% thời gian chuyển thể đa kênh và hợp nhất công cụ theo
              gói năm.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
