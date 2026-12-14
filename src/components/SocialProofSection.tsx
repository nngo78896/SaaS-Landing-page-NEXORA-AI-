const PARTNER_LOGOS = [
  {
    name: 'KitePay',
    svg: (
      <svg viewBox="0 0 120 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <path d="M4 14L12 6L20 14L12 22L4 14Z" fill="currentColor" opacity="0.85" />
        <text x="27" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          KitePay
        </text>
      </svg>
    ),
  },
  {
    name: 'Veloce Cloud',
    svg: (
      <svg viewBox="0 0 132 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2.2" />
        <path d="M9 14H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <text x="25" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          Veloce
        </text>
      </svg>
    ),
  },
  {
    name: 'Nava Studio',
    svg: (
      <svg viewBox="0 0 135 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <circle cx="11" cy="14" r="6" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="11" cy="14" r="2" fill="currentColor" />
        <text x="24" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          Nava Studio
        </text>
      </svg>
    ),
  },
  {
    name: 'Lumina Labs',
    svg: (
      <svg viewBox="0 0 135 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <path d="M6 20V8L14 14L20 8V20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="27" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          Lumina
        </text>
      </svg>
    ),
  },
  {
    name: 'Sora Commerce',
    svg: (
      <svg viewBox="0 0 138 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <path d="M5 17C5 12 9 8 14 8C19 8 19 14 14 14C9 14 9 20 14 20C19 20 21 17 21 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <text x="28" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          SoraRetail
        </text>
      </svg>
    ),
  },
  {
    name: 'Veridian',
    svg: (
      <svg viewBox="0 0 120 28" className="h-6 w-auto" fill="none" aria-hidden="true">
        <path d="M5 9L11.5 20L18 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="25" y="19" fill="currentColor" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.02em">
          Veridian
        </text>
      </svg>
    ),
  },
];

const STATS = [
  {
    value: '10.400+',
    labelVi: 'Nhà sáng tạo & đội ngũ tăng trưởng hoạt động hàng tuần',
    labelEn: 'Active creators & growth teams every week',
  },
  {
    value: '3,8×',
    labelVi: 'Tốc độ xuất bản chiến dịch đa kênh trong 30 ngày đầu',
    labelEn: 'Faster multi-channel campaign turnaround in first 30 days',
  },
  {
    value: '+142%',
    labelVi: 'Mức tăng lưu lượng tự nhiên trung vị sau 90 ngày sử dụng',
    labelEn: 'Median organic reach lift after 90 days of deployment',
  },
];

export function SocialProofSection() {
  return (
    <section className="border-y border-slate-200/80 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold text-[#0A0F29]">
            Được tin dùng bởi hơn 10.000 nhà sáng tạo nội dung &amp; đội ngũ marketing
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Trusted by 10,000+ creators, marketing agencies, and B2B growth teams.
          </p>
        </div>

        {/* Clean Monochrome Customer Wordmarks */}
        <div className="mt-9 grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNER_LOGOS.map((logo) => (
            <div
              key={logo.name}
              aria-label={logo.name}
              className="text-slate-400 transition-colors duration-150 hover:text-[#0A0F29]"
            >
              {logo.svg}
            </div>
          ))}
        </div>

        {/* Quantitative Statistics with Tabular Numerals */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200/80 border-t border-slate-200/80 pt-10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {STATS.map((stat) => (
            <div key={stat.value} className="py-5 md:px-8 md:py-2 first:md:pl-0 last:md:pr-0">
              <div className="font-display text-3xl font-bold tracking-tight text-[#0A0F29] tabular-nums sm:text-4xl">
                {stat.value}
              </div>
              <p className="mt-2 text-sm font-medium text-slate-700">{stat.labelVi}</p>
              <p className="mt-0.5 text-xs text-slate-400">{stat.labelEn}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
