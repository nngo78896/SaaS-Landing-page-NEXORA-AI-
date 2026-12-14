const STEPS = [
  {
    number: '01.',
    titleVi: 'Nhập ý tưởng & Brand DNA',
    titleEn: 'Define your brief & brand voice',
    descVi:
      'Gõ vài dòng tóm tắt mục tiêu chiến dịch hoặc dán liên kết tài liệu sản phẩm. NEXORA tự động áp dụng tông giọng, từ khóa và chân dung khách hàng đã lưu.',
    descEn:
      'Provide a short campaign goal or product link. NEXORA applies your saved tone, terminology, and audience profile automatically.',
    visual: (
      <div className="mt-6 rounded-xl border border-slate-200/90 bg-[#F8F9FC] p-4">
        <div className="text-[11px] font-medium text-slate-400">Brief · Chiến dịch Q4</div>
        <div className="mt-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
          “Giới thiệu gói tự động hóa báo cáo cho trưởng phòng marketing B2B.”
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Brand DNA: Sắc sảo · Chuyên gia</span>
          <span className="font-mono-tabular text-[#6D28D9]">Đã khóa</span>
        </div>
      </div>
    ),
  },
  {
    number: '02.',
    titleVi: 'AI biên soạn & tối ưu đa kênh',
    titleEn: 'Generate & adapt across every channel',
    descVi:
      'Trong vài giây, nhận ngay bài viết chuẩn SEO kèm các biến thể riêng cho LinkedIn, Facebook, Email và kịch bản video ngắn mà không cần viết lại từ đầu.',
    descEn:
      'Within seconds, generate SEO articles alongside tailored variations for LinkedIn, Facebook, email, and short-form video.',
    visual: (
      <div className="mt-6 rounded-xl border border-slate-200/90 bg-[#F8F9FC] p-4">
        <div className="space-y-2">
          {[
            { platform: 'Blog SEO', status: '1.450 từ · Chuẩn cấu trúc' },
            { platform: 'LinkedIn', status: 'Hook + 3 luận điểm chính' },
            { platform: 'Email Flow', status: 'Tiêu đề A/B + CTA rõ ràng' },
          ].map((row) => (
            <div
              key={row.platform}
              className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs"
            >
              <span className="font-semibold text-[#0A0F29]">{row.platform}</span>
              <span className="text-slate-500">{row.status}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    number: '03.',
    titleVi: 'Lên lịch & đo lường hiệu quả thực tế',
    titleEn: 'Schedule, publish & refine with data',
    descVi:
      'Duyệt nhanh trên lịch nội dung, xuất bản tự động vào khung giờ vàng và theo dõi chỉ số chuyển đổi để hệ thống đề xuất chủ đề cho tuần tiếp theo.',
    descEn:
      'Approve on a unified editorial calendar, publish at peak times, and feed performance data back into next week’s strategy.',
    visual: (
      <div className="mt-6 rounded-xl border border-slate-200/90 bg-[#F8F9FC] p-4">
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Lịch xuất bản tuần này</span>
          <span className="font-mono-tabular font-semibold text-emerald-700">+38% Reach</span>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {['T2', 'T3', 'T4', 'T5', 'T6'].map((day, idx) => (
            <div
              key={day}
              className={`rounded-lg border px-2 py-2 text-center text-[11px] ${
                idx === 1 || idx === 3
                  ? 'border-[#6D28D9]/40 bg-[#F3EFFF] font-semibold text-[#5B21B6]'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              <div>{day}</div>
              <div className="mt-1 font-mono-tabular text-[10px]">
                {idx === 1 ? '09:00' : idx === 3 ? '20:00' : '12:30'}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-slate-200/80 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
            Cách thức vận hành · How It Works
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0F29] sm:text-4xl [text-wrap:balance]">
            Quy trình 3 bước từ ý tưởng thô đến chiến dịch hoàn chỉnh.
          </h2>
          <p className="mt-2 text-base font-medium text-slate-500">
            Three deliberate steps from raw concept to measurable campaign impact.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
            >
              <div>
                <span className="font-mono-tabular text-sm font-semibold text-[#6D28D9]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0A0F29]">
                  {step.titleVi}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-400">{step.titleEn}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.descVi}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{step.descEn}</p>
              </div>
              {step.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
