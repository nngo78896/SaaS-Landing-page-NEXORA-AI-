import { useState } from 'react';
import { BarChart3, CheckCircle2, FileText, GitBranch, Search, Share2 } from 'lucide-react';

const WRITER_TONES = [
  {
    id: 'expert',
    label: 'Chuyên gia B2B',
    sample:
      'Chi phí thu hút khách hàng mới đang tăng nhanh hơn tốc độ chuyển đổi từ quảng cáo trả phí. Xây dựng hệ thống nội dung chuyên sâu giúp đội ngũ giữ thế chủ động và tạo nhu cầu bền vững.',
  },
  {
    id: 'story',
    label: 'Kể chuyện thương hiệu',
    sample:
      'Ba tháng trước, đội ngũ 4 người của chúng tôi mất cả tuần chỉ để hoàn thiện 2 bài phân tích. Giờ đây, buổi sáng thứ Hai bắt đầu với 6 bản nháp đã sẵn sàng theo đúng giọng văn của thương hiệu.',
  },
  {
    id: 'conversion',
    label: 'Thuyết phục chuyển đổi',
    sample:
      'Giảm 60% thời gian biên soạn mà vẫn tăng tỷ lệ nhấp tự nhiên. Bắt đầu chiến dịch đa kênh đầu tiên của bạn trong 10 phút — không cần thẻ tín dụng.',
  },
];

export function FeaturesBentoSection() {
  const [selectedTone, setSelectedTone] = useState(WRITER_TONES[0].id);
  const activeTone = WRITER_TONES.find((t) => t.id === selectedTone) ?? WRITER_TONES[0];

  return (
    <section id="features" className="bg-[#F8F9FC] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
            Tính năng cốt lõi · Core Capabilities
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0F29] sm:text-4xl [text-wrap:balance]">
            Hệ thống AI được thiết kế cho toàn bộ vòng đời nội dung.
          </h2>
          <p className="mt-2 text-base font-medium text-slate-500">
            An integrated suite built for the complete marketing content lifecycle.
          </p>
        </div>

        {/* Asymmetric 6-Column Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Card 1: AI Content Writer (4 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 md:col-span-4 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">01 · Content Engine</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0A0F29]">
                AI Content Writer
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Context-aware Vietnamese &amp; English copywriting
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Biên soạn bài blog dài, landing page và email nuôi dưỡng khách hàng theo đúng hồ sơ
                Brand DNA — tự nhiên, có cấu trúc lập luận rõ ràng và không mang giọng văn máy móc.
              </p>
            </div>

            {/* Interactive Tone Switcher Preview */}
            <div className="mt-6 rounded-xl border border-slate-200/80 bg-[#F8F9FC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                <span className="text-xs font-medium text-slate-500">
                  Thử chuyển tông giọng trực tiếp:
                </span>
                <div className="flex flex-wrap gap-1">
                  {WRITER_TONES.map((tone) => {
                    const active = tone.id === selectedTone;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => setSelectedTone(tone.id)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#6D28D9] text-white'
                            : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0A0F29]'
                        }`}
                      >
                        {tone.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#0A0F29]">{activeTone.sample}</p>
            </div>
          </article>

          {/* Card 2: Social Media Generator (2 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 md:col-span-2 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">02 · Distribution</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0A0F29]">
                Social Media Generator
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Multi-platform format adaptation
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Chuyển thể một ý tưởng gốc thành chuỗi bài chuẩn định dạng cho LinkedIn, Facebook,
                TikTok và X với hook giữ chân người đọc ngay 3 giây đầu.
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-slate-100 pt-4 text-xs">
              {[
                { ch: 'LinkedIn', note: 'Bài phân tích 1.200 ký tự' },
                { ch: 'TikTok Script', note: 'Hook 3s + 4 cảnh quay' },
                { ch: 'Facebook Carousel', note: '5 slide ngắn gọn' },
                { ch: 'X / Threads', note: 'Chuỗi 6 bài liên kết' },
              ].map((item) => (
                <div
                  key={item.ch}
                  className="flex items-center justify-between py-1 text-slate-600"
                >
                  <span className="font-medium text-[#0A0F29]">{item.ch}</span>
                  <span className="text-slate-400">{item.note}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Card 3: Smart SEO Assistant (2 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 md:col-span-2 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">03 · Organic Search</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0A0F29]">
                Smart SEO Assistant
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Semantic keywords &amp; search intent alignment
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Gợi ý cụm từ khóa ngữ nghĩa, kiểm tra cấu trúc Heading H2/H3 và tối ưu meta title
                ngay khi bạn đang viết.
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Độ phủ từ khóa chính
                </span>
                <span className="font-mono-tabular font-semibold text-[#0A0F29]">14 / 15</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Cấu trúc Heading H2–H3
                </span>
                <span className="font-mono-tabular font-semibold text-[#0A0F29]">Đạt chuẩn</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  Độ dài Meta Description
                </span>
                <span className="font-mono-tabular font-semibold text-[#0A0F29]">148 ký tự</span>
              </div>
            </div>
          </article>

          {/* Card 4: Marketing Automation (2 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 md:col-span-2 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
                  <GitBranch className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">04 · Workflows</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0A0F29]">
                Marketing Automation
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Automated campaign pipelines &amp; scheduling
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Thiết lập luồng tự động từ lúc có bài viết mới đến bước tóm tắt, chia nhỏ bài đăng
                và xếp lịch xuất bản vào khung giờ tối ưu.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-[11px] font-medium text-slate-600">
              <span className="rounded-md bg-[#F8F9FC] px-2.5 py-1.5 border border-slate-200/80">
                1. Brief
              </span>
              <span className="text-slate-300" aria-hidden="true">→</span>
              <span className="rounded-md bg-[#F3EFFF] px-2.5 py-1.5 text-[#5B21B6]">
                2. AI Draft
              </span>
              <span className="text-slate-300" aria-hidden="true">→</span>
              <span className="rounded-md bg-[#F8F9FC] px-2.5 py-1.5 border border-slate-200/80">
                3. Publish
              </span>
            </div>
          </article>

          {/* Card 5: AI Analytics (2 cols) */}
          <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 md:col-span-2 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFFF] text-[#6D28D9]">
                  <BarChart3 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs text-slate-400">05 · Attribution</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0A0F29]">
                AI Analytics
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Actionable insights across every channel
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Không chỉ hiển thị lượt xem — NEXORA chỉ rõ chủ đề, khung giờ và định dạng nào đang
                tạo chuyển đổi thực tế để bạn nhân bản hiệu quả.
              </p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-500">Tỷ lệ chuyển đổi nội dung</span>
                <span className="font-mono-tabular text-sm font-semibold text-emerald-700">
                  +34,6% MoM
                </span>
              </div>
              <svg
                viewBox="0 0 220 44"
                className="mt-2 h-11 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 36 C36 34, 52 24, 84 26 C116 28, 134 15, 166 12 C188 10, 202 6, 216 4"
                  stroke="#6D28D9"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M4 36 C36 34, 52 24, 84 26 C116 28, 134 15, 166 12 C188 10, 202 6, 216 4 L216 42 L4 42 Z"
                  fill="url(#bentoChartGrad)"
                />
                <defs>
                  <linearGradient id="bentoChartGrad" x1="0" y1="0" x2="0" y2="42" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6D28D9" stopOpacity="0.18" />
                    <stop offset="1" stopColor="#6D28D9" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
