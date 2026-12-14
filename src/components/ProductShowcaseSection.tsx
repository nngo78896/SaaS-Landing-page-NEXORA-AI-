import { useState } from 'react';
import { BarChart2, CalendarDays, Dna, PenTool, RefreshCw } from 'lucide-react';

type StudioTab = 'overview' | 'writer' | 'calendar' | 'brand-dna';

const SIDEBAR_ITEMS: { id: StudioTab; label: string; en: string; icon: typeof BarChart2 }[] = [
  { id: 'overview', label: 'Tổng quan hiệu suất', en: 'Overview', icon: BarChart2 },
  { id: 'writer', label: 'Trình soạn thảo AI', en: 'AI Writer', icon: PenTool },
  { id: 'calendar', label: 'Lịch xuất bản', en: 'Calendar', icon: CalendarDays },
  { id: 'brand-dna', label: 'Hồ sơ Brand DNA', en: 'Brand DNA', icon: Dna },
];

const SAMPLE_DRAFTS = [
  {
    title: 'Tại sao đội ngũ B2B đang chuyển từ quảng cáo ngắn hạn sang nội dung chuyên sâu',
    body: 'Người mua B2B đọc trung bình 5 tài liệu phân tích trước khi đặt lịch tư vấn. Khi thương hiệu xuất hiện đúng lúc họ tìm giải pháp, chi phí chuyển đổi giảm đáng kể và tỷ lệ giữ chân tăng gấp đôi.',
    channel: 'LinkedIn Long-form · 1.150 ký tự',
  },
  {
    title: '3 bước rút gọn quy trình sản xuất bài SEO từ 4 ngày xuống 45 phút',
    body: 'Thay vì giao từng mảnh rời rạc giữa người nghiên cứu từ khóa và người viết, NEXORA hợp nhất dữ liệu tìm kiếm cùng giọng văn thương hiệu ngay từ bước lập dàn ý.',
    channel: 'Blog & Newsletter · 1.480 từ',
  },
];

const CAMPAIGN_ROWS = [
  { name: 'Chuỗi bài Phân tích Q4', channel: 'LinkedIn', reach: '48.290', ctr: '4,8%', leads: '142' },
  { name: 'Hướng dẫn Tự động hóa SEO', channel: 'Blog SEO', reach: '31.640', ctr: '6,2%', leads: '198' },
  { name: 'Case Study KitePay', channel: 'Email & X', reach: '19.450', ctr: '5,1%', leads: '86' },
  { name: 'Short-form Product Tour', channel: 'TikTok', reach: '112.800', ctr: '3,4%', leads: '64' },
];

export function ProductShowcaseSection() {
  const [activeTab, setActiveTab] = useState<StudioTab>('overview');
  const [draftIndex, setDraftIndex] = useState(0);

  const activeDraft = SAMPLE_DRAFTS[draftIndex];

  return (
    <section className="bg-[#080B1A] py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[#C4B5FD]">
            Không gian làm việc hợp nhất · Product Showcase
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Trải nghiệm không gian làm việc NEXORA Studio
          </h2>
          <p className="mt-2 text-base font-medium text-slate-400">
            Inside NEXORA Studio: unified analytics, AI drafting, scheduling, and Brand DNA.
          </p>
        </div>

        {/* Interactive Multi-Pane SaaS Workspace Preview */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/12 bg-[#0E132B] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)]">
          {/* Workspace Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
            <div className="flex items-center gap-3 text-xs">
              <span className="font-display font-bold text-white">NEXORA Studio</span>
              <span className="text-slate-500" aria-hidden="true">/</span>
              <span className="text-slate-300">Workspace: Nexora Growth VN</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400 font-mono-tabular">
              <span>Chu kỳ: 30 ngày gần nhất</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#C4B5FD]">5 thành viên</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside className="border-b border-white/10 bg-[#0A0E22] p-4 lg:col-span-3 lg:border-b-0 lg:border-r">
              <div className="text-[11px] font-medium text-slate-500 px-2 pb-2">
                Điều hướng · Modules
              </div>
              <nav aria-label="Module trong NEXORA Studio" className="flex flex-col gap-1">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeTab;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#6D28D9] text-white'
                          : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-6 border-t border-white/10 pt-4 px-2">
                <div className="text-[11px] text-slate-400">Hạn mức từ AI tháng này</div>
                <div className="mt-1.5 flex items-baseline justify-between font-mono-tabular text-xs">
                  <span className="font-semibold text-white">148.200 từ</span>
                  <span className="text-slate-400">Không giới hạn</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-[#8B5CF6]" />
                </div>
              </div>
            </aside>

            {/* Main Studio Viewport */}
            <div className="p-5 sm:p-7 lg:col-span-9">
              {activeTab === 'overview' && (
                <div>
                  {/* 3 Clean KPI Readouts */}
                  <div className="grid grid-cols-1 gap-4 border-b border-white/10 pb-6 sm:grid-cols-3">
                    <div>
                      <div className="text-xs text-slate-400">Tổng lượt tiếp cận tự nhiên</div>
                      <div className="mt-1.5 font-display text-2xl font-bold text-white font-mono-tabular">
                        212.180
                      </div>
                      <div className="mt-1 text-xs text-emerald-400 font-mono-tabular">
                        +38,4% so với tháng trước
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Khách hàng tiềm năng từ nội dung</div>
                      <div className="mt-1.5 font-display text-2xl font-bold text-white font-mono-tabular">
                        490 leads
                      </div>
                      <div className="mt-1 text-xs text-emerald-400 font-mono-tabular">
                        +24,1% tỷ lệ chuyển đổi
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Thời gian sản xuất trung bình</div>
                      <div className="mt-1.5 font-display text-2xl font-bold text-white font-mono-tabular">
                        18 phút
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Trên mỗi chiến dịch đa kênh
                      </div>
                    </div>
                  </div>

                  {/* Performance Trajectory SVG Chart */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          Biểu đồ tăng trưởng tương tác &amp; chuyển đổi
                        </h3>
                        <p className="text-xs text-slate-400">
                          Organic reach &amp; lead attribution across connected channels
                        </p>
                      </div>
                      <span className="text-xs text-[#C4B5FD] font-mono-tabular">
                        Tháng 07 – Tháng 12
                      </span>
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-[#0B1026] p-4">
                      <svg
                        viewBox="0 0 680 160"
                        className="h-40 w-full"
                        fill="none"
                        aria-label="Biểu đồ tăng trưởng hiệu suất nội dung 6 tháng"
                      >
                        {[30, 70, 110, 145].map((y) => (
                          <line
                            key={y}
                            x1="0"
                            y1={y}
                            x2="680"
                            y2={y}
                            stroke="rgba(255,255,255,0.06)"
                            strokeDasharray="3 3"
                          />
                        ))}
                        <path
                          d="M12 132 C85 128, 130 112, 195 104 C260 96, 305 108, 365 78 C430 46, 510 56, 575 34 C615 20, 645 16, 668 12"
                          stroke="#8B5CF6"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M12 132 C85 128, 130 112, 195 104 C260 96, 305 108, 365 78 C430 46, 510 56, 575 34 C615 20, 645 16, 668 12 L668 152 L12 152 Z"
                          fill="url(#showcaseGrad)"
                        />
                        <defs>
                          <linearGradient id="showcaseGrad" x1="0" y1="0" x2="0" y2="152" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#8B5CF6" stopOpacity="0.28" />
                            <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>

                  {/* High-Density Campaign Table */}
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-400">
                          <th className="py-2.5 font-medium">Chiến dịch</th>
                          <th className="py-2.5 font-medium">Kênh chính</th>
                          <th className="py-2.5 text-right font-medium">Tiếp cận</th>
                          <th className="py-2.5 text-right font-medium">CTR</th>
                          <th className="py-2.5 text-right font-medium">Leads</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/8 text-slate-200">
                        {CAMPAIGN_ROWS.map((row) => (
                          <tr key={row.name} className="hover:bg-white/[0.02]">
                            <td className="py-3 font-medium text-white">{row.name}</td>
                            <td className="py-3 text-slate-400">{row.channel}</td>
                            <td className="py-3 text-right font-mono-tabular">{row.reach}</td>
                            <td className="py-3 text-right font-mono-tabular text-emerald-300">
                              {row.ctr}
                            </td>
                            <td className="py-3 text-right font-mono-tabular font-semibold">
                              {row.leads}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'writer' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        Trình soạn thảo chuẩn Brand DNA
                      </h3>
                      <p className="text-xs text-slate-400">{activeDraft.channel}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDraftIndex((prev) => (prev + 1) % SAMPLE_DRAFTS.length)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer"
                    >
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Tạo góc tiếp cận khác</span>
                    </button>
                  </div>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#0B1026] p-5">
                    <h4 className="font-display text-lg font-bold text-white">
                      {activeDraft.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {activeDraft.body}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'calendar' && (
                <div>
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-base font-semibold text-white">
                      Lịch xuất bản đa kênh tuần 50
                    </h3>
                    <p className="text-xs text-slate-400">
                      Multi-channel editorial schedule synced automatically
                    </p>
                  </div>
                  <div className="mt-5 divide-y divide-white/10">
                    {[
                      { day: 'Thứ Hai · 09:00', title: 'Phân tích xu hướng B2B Q1 2027', platform: 'LinkedIn', state: 'Đã xuất bản' },
                      { day: 'Thứ Tư · 12:30', title: 'Hướng dẫn thiết lập Brand DNA trong 5 phút', platform: 'Blog SEO', state: 'Đã lên lịch' },
                      { day: 'Thứ Năm · 20:00', title: '3 lỗi khiến bài viết mất tương tác ở 3 giây đầu', platform: 'TikTok & Reels', state: 'Đã lên lịch' },
                      { day: 'Thứ Sáu · 10:00', title: 'Bản tin tổng hợp Case Study KitePay', platform: 'Email Newsletter', state: 'Chờ duyệt' },
                    ].map((slot) => (
                      <div
                        key={slot.title}
                        className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-xs"
                      >
                        <div>
                          <div className="font-medium text-white">{slot.title}</div>
                          <div className="mt-0.5 text-slate-400">
                            {slot.day} · {slot.platform}
                          </div>
                        </div>
                        <span
                          className={`font-medium ${
                            slot.state === 'Đã xuất bản'
                              ? 'text-emerald-300'
                              : slot.state === 'Đã lên lịch'
                                ? 'text-[#C4B5FD]'
                                : 'text-amber-300'
                          }`}
                        >
                          {slot.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'brand-dna' && (
                <div>
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-base font-semibold text-white">
                      Cấu hình Brand DNA đang áp dụng
                    </h3>
                    <p className="text-xs text-slate-400">
                      Active brand memory rules applied across all generated copy
                    </p>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-[#0B1026] p-4">
                      <div className="text-xs text-slate-400">Định vị cốt lõi · Positioning</div>
                      <p className="mt-2 text-sm text-slate-200">
                        Nền tảng trợ lý tăng trưởng dành cho đội ngũ marketing tinh gọn, ưu tiên dữ
                        liệu thực tế thay vì phô trương thuật ngữ.
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#0B1026] p-4">
                      <div className="text-xs text-slate-400">Quy tắc văn phong · Tone Rules</div>
                      <p className="mt-2 text-sm text-slate-200">
                        Câu ngắn gọn, chủ động. Tránh từ sáo rỗng. Luôn dẫn chứng bằng con số hoặc
                        tình huống vận hành cụ thể.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
