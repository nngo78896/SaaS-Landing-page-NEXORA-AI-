export interface HeroScenario {
  id: string;
  label: string;
  enLabel: string;
  prompt: string;
  channel: string;
  tone: string;
  generatedTitle: string;
  generatedBody: string;
  keywords: string[];
  floatingCards: {
    platform: string;
    format: string;
    headline: string;
    metricLabel: string;
    metricValue: string;
  }[];
}

export const HERO_SCENARIOS: HeroScenario[] = [
  {
    id: 'launch',
    label: 'Ra mắt tính năng SaaS',
    enLabel: 'SaaS Launch',
    prompt:
      'Viết bài ra mắt tính năng tự động đồng bộ báo cáo tăng trưởng dành cho đội ngũ marketing B2B tại Việt Nam, giọng văn sắc sảo và thực tế.',
    channel: 'LinkedIn & Blog SEO',
    tone: 'Chuyên gia · Thuyết phục',
    generatedTitle: 'Ngừng tổng hợp báo cáo thủ công mỗi sáng thứ Hai.',
    generatedBody:
      'Đội ngũ tăng trưởng không thiếu dữ liệu — họ thiếu thời gian để hành động. Với luồng đồng bộ đa kênh mới trên NEXORA, toàn bộ chỉ số chuyển đổi từ LinkedIn, Meta và Google Search được hợp nhất thành bản tóm tắt hành động chỉ trong 12 giây.',
    keywords: ['tự động hóa báo cáo', 'tăng trưởng B2B', 'hiệu suất đa kênh'],
    floatingCards: [
      {
        platform: 'LinkedIn Post',
        format: 'Thought Leadership',
        headline: '3 lý do đội ngũ 5 người vẫn vận hành 14 chiến dịch mỗi tháng mà không quá tải',
        metricLabel: 'Dự báo tương tác',
        metricValue: '+42% CTR',
      },
      {
        platform: 'Email Newsletter',
        format: 'Product Update',
        headline: 'Tiết kiệm 6 giờ tổng hợp số liệu mỗi tuần với NEXORA Sync',
        metricLabel: 'Tỷ lệ mở mục tiêu',
        metricValue: '38,4%',
      },
    ],
  },
  {
    id: 'ecommerce',
    label: 'Chiến dịch thương hiệu mới',
    enLabel: 'Brand Campaign',
    prompt:
      'Tạo chuỗi nội dung giới thiệu bộ sưu tập thu đông tối giản cho khách hàng văn phòng trẻ, nhấn mạnh chất liệu bền vững.',
    channel: 'Instagram & Facebook',
    tone: 'Tinh tế · Gần gũi',
    generatedTitle: 'Ít hơn về số lượng. Nhiều hơn về cảm giác mỗi ngày.',
    generatedBody:
      'Những thiết kế cắt may gọn gàng trên nền sợi tái chế thoáng nhẹ — đủ chỉn chu cho buổi họp đầu tuần và đủ thoải mái cho lịch trình di chuyển suốt cả ngày dài.',
    keywords: ['thời trang tối giản', 'chất liệu bền vững', 'trang phục công sở'],
    floatingCards: [
      {
        platform: 'Instagram Carousel',
        format: '5 Slides · Storyline',
        headline: '5 phối đồ tối giản từ một chiếc blazer linen trung tính',
        metricLabel: 'Tỷ lệ lưu bài',
        metricValue: '6,8%',
      },
      {
        platform: 'TikTok Hook',
        format: '3-Second Opener',
        headline: 'Tại sao tủ đồ 12 món lại giúp bạn mặc đẹp nhanh hơn gấp đôi?',
        metricLabel: 'Giữ chân 3s đầu',
        metricValue: '71%',
      },
    ],
  },
  {
    id: 'seo',
    label: 'Bài viết SEO chuyên sâu',
    enLabel: 'Long-form SEO',
    prompt:
      'Lập dàn ý và đoạn mở đầu cho bài hướng dẫn xây dựng chiến lược nội dung B2B năm 2026 hướng tới khách hàng doanh nghiệp vừa.',
    channel: 'Blog & Website',
    tone: 'Phân tích · Tin cậy',
    generatedTitle: 'Chiến lược nội dung B2B 2026: Chất lượng chiều sâu thay thế số lượng.',
    generatedBody:
      'Khi chi phí quảng cáo tăng 28% mỗi năm, tài sản nội dung giải quyết đúng bài toán của người ra quyết định trở thành kênh tạo khách hàng tiềm năng bền vững nhất cho doanh nghiệp SME.',
    keywords: ['chiến lược nội dung B2B', 'tối ưu SEO doanh nghiệp', 'tạo lead tự nhiên'],
    floatingCards: [
      {
        platform: 'SEO Meta Preview',
        format: 'Google Search Snippet',
        headline: 'Hướng dẫn chiến lược nội dung B2B 2026 cho doanh nghiệp SME',
        metricLabel: 'Độ phủ từ khóa',
        metricValue: '18 / 20 cụm từ',
      },
      {
        platform: 'X Thread',
        format: '6-Part Summary',
        headline: 'Tóm tắt 6 nguyên tắc phân phối bài viết B2B không phụ thuộc quảng cáo',
        metricLabel: 'Độ dài chuẩn',
        metricValue: '6 bài · 940 ký tự',
      },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  initials: string;
  metric: string;
  quoteVi: string;
  quoteEn: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'minh-anh',
    name: 'Nguyễn Minh Anh',
    role: 'Head of Growth',
    company: 'KitePay Vietnam',
    avatar: '/src/assets/images/avatar_minh_anh_1797174758797.jpg',
    initials: 'MA',
    metric: 'Giảm 64% thời gian sản xuất · +118% organic reach trong 4 tháng',
    quoteVi:
      '“Trước đây nhóm 3 người của chúng tôi mất trọn 2 ngày để chuyển thể một bài phân tích thành bài đăng đa kênh. Với NEXORA AI, toàn bộ biến thể vẫn giữ nguyên giọng văn sắc sảo của KitePay chỉ trong 20 phút.”',
    quoteEn:
      '“NEXORA cut our multi-channel adaptation workflow from two full days to 20 minutes while keeping our brand voice sharp and consistent.”',
  },
  {
    id: 'hoang-nam',
    name: 'Trần Hoàng Nam',
    role: 'Founder & CEO',
    company: 'Veloce Cloud',
    avatar: '/src/assets/images/avatar_hoang_nam_1797174757568.jpg',
    initials: 'HN',
    metric: '3,4× tần suất xuất bản · 420+ lead B2B tự nhiên/quý',
    quoteVi:
      '“Điểm khác biệt lớn nhất là NEXORA hiểu ngữ cảnh tiếng Việt thương mại tự nhiên, không bị dịch máy. Tính năng Brand DNA giúp các bài viết của đội ngũ sale và marketing đồng nhất như cùng một tác giả.”',
    quoteEn:
      '“Unlike generic tools, NEXORA writes natural Vietnamese business copy and aligns every writer around one unified Brand DNA.”',
  },
  {
    id: 'thao-vy',
    name: 'Lê Thảo Vy',
    role: 'Brand Strategist',
    company: 'Nava Studio',
    avatar: '/src/assets/images/avatar_thao_vy_1797174756366.jpg',
    initials: 'TV',
    metric: 'Quản lý 14 thương hiệu khách hàng · Tiết kiệm 18 giờ/tuần',
    quoteVi:
      '“Chúng tôi sử dụng NEXORA Studio để quản lý lịch nội dung và gợi ý góc tiếp cận SEO cho từng khách hàng agency. Bảng phân tích giúp giải trình kết quả rõ ràng thay vì cảm tính.”',
    quoteEn:
      '“Managing 14 client brand voices and proving SEO content ROI became effortless inside one clean, focused workspace.”',
  },
];

export interface PricingTier {
  id: 'starter' | 'pro' | 'business';
  name: string;
  audienceVi: string;
  audienceEn: string;
  monthlyPrice: string;
  annualPrice: string;
  unit: string;
  highlighted?: boolean;
  badgeText?: string;
  descriptionVi: string;
  limits: { label: string; value: string }[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audienceVi: 'Dành cho nhà sáng tạo cá nhân',
    audienceEn: 'For solo creators & freelancers',
    monthlyPrice: '490.000đ',
    annualPrice: '390.000đ',
    unit: '/ tháng',
    descriptionVi: 'Khởi đầu nhanh chóng với trình viết AI tiếng Việt chuẩn ngữ cảnh và tối ưu mạng xã hội.',
    limits: [
      { label: 'Sản lượng nội dung', value: '50.000 từ AI / tháng' },
      { label: 'Kênh kết nối', value: '3 tài khoản mạng xã hội' },
      { label: 'Hồ sơ Brand DNA', value: '1 hồ sơ thương hiệu' },
      { label: 'Trợ lý SEO', value: 'Kiểm tra từ khóa cơ bản' },
      { label: 'Thành viên', value: '1 người dùng' },
    ],
    ctaLabel: 'Bắt đầu gói Starter',
  },
  {
    id: 'pro',
    name: 'Pro',
    audienceVi: 'Dành cho đội ngũ tăng trưởng',
    audienceEn: 'For scaling marketing teams',
    monthlyPrice: '1.290.000đ',
    annualPrice: '990.000đ',
    unit: '/ tháng',
    highlighted: true,
    badgeText: 'Lựa chọn phổ biến nhất',
    descriptionVi: 'Mở khóa toàn bộ quy trình tự động hóa, chuyển thể đa kênh và phân tích hiệu suất AI.',
    limits: [
      { label: 'Sản lượng nội dung', value: 'Không giới hạn từ AI' },
      { label: 'Kênh kết nối', value: '15 tài khoản đa nền tảng' },
      { label: 'Hồ sơ Brand DNA', value: '5 hồ sơ thương hiệu độc lập' },
      { label: 'Trợ lý SEO & Automation', value: 'Phân tích SERP + Lịch tự động' },
      { label: 'Thành viên', value: 'Tối đa 5 thành viên cộng tác' },
    ],
    ctaLabel: 'Dùng thử Pro miễn phí 14 ngày',
  },
  {
    id: 'business',
    name: 'Business',
    audienceVi: 'Dành cho doanh nghiệp & Agency',
    audienceEn: 'For agencies & multi-brand teams',
    monthlyPrice: '3.490.000đ',
    annualPrice: '2.790.000đ',
    unit: '/ tháng',
    descriptionVi: 'Kiểm soát phân quyền phê duyệt, kết nối API riêng và báo cáo chiến dịch theo từng khách hàng.',
    limits: [
      { label: 'Sản lượng nội dung', value: 'Không giới hạn + Ưu tiên xử lý' },
      { label: 'Kênh kết nối', value: 'Không giới hạn kênh & Workspace' },
      { label: 'Hồ sơ Brand DNA', value: 'Không giới hạn hồ sơ Brand DNA' },
      { label: 'Quy trình & API', value: 'Phê duyệt đa cấp · REST API & Webhook' },
      { label: 'Thành viên', value: 'Từ 15 thành viên + Hỗ trợ 1-1' },
    ],
    ctaLabel: 'Liên hệ tư vấn Business',
  },
];

export interface FaqItem {
  id: string;
  questionVi: string;
  questionEn: string;
  answerVi: string;
  answerEn: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'vietnamese-quality',
    questionVi: 'Nội dung tiếng Việt do NEXORA AI tạo ra có bị cứng hoặc giống dịch máy không?',
    questionEn: 'Does Vietnamese copy sound natural or machine-translated?',
    answerVi:
      'Không. Hệ thống ngôn ngữ của NEXORA được tinh chỉnh riêng cho cấu trúc câu, văn phong thương mại và sắc thái giao tiếp tiếng Việt hiện đại. Bạn có thể chọn chính xác giọng điệu từ chuyên gia B2B, kể chuyện thương hiệu đến súc tích trên mạng xã hội.',
    answerEn:
      'Our language pipeline is tuned specifically for natural Vietnamese business syntax, idioms, and tone control across B2B and consumer channels.',
  },
  {
    id: 'brand-dna',
    questionVi: 'Tính năng Brand DNA hoạt động như thế nào?',
    questionEn: 'How does Brand DNA keep all content consistent?',
    answerVi:
      'Bạn chỉ cần nhập 3–5 bài viết tiêu biểu, tài liệu sản phẩm hoặc quy tắc từ vựng. NEXORA trích xuất tông giọng, cấu trúc lập luận, nhóm từ nên dùng và từ cần tránh để áp dụng tự động cho mọi bản nháp mới.',
    answerEn:
      'Upload 3–5 reference pieces or brand guidelines. NEXORA extracts your tone, phrasing rules, and positioning to enforce consistency on every draft.',
  },
  {
    id: 'data-security',
    questionVi: 'Dữ liệu thương hiệu và chiến dịch của doanh nghiệp có được bảo mật không?',
    questionEn: 'Is our brand and campaign data kept private?',
    answerVi:
      'Mọi dữ liệu tài liệu nội bộ, Brand DNA và hiệu suất chiến dịch đều được mã hóa độc lập theo từng Workspace. Dữ liệu của bạn tuyệt đối không được dùng để huấn luyện mô hình công khai cho bên thứ ba.',
    answerEn:
      'All workspace assets and Brand DNA profiles are encrypted in isolation and are never used to train shared public models.',
  },
  {
    id: 'channels',
    questionVi: 'Tôi có thể lên lịch và xuất bản trực tiếp lên những nền tảng nào?',
    questionEn: 'Which platforms are supported for scheduling and analytics?',
    answerVi:
      'NEXORA hỗ trợ xuất bản và đồng bộ số liệu từ LinkedIn, Facebook Page, Instagram Business, TikTok, X (Twitter), Threads và CMS WordPress/Webflow thông qua kết nối chính thức.',
    answerEn:
      'Direct publishing and analytics sync are supported for LinkedIn, Facebook, Instagram, TikTok, X, Threads, and WordPress/Webflow.',
  },
  {
    id: 'trial-cancel',
    questionVi: 'Tôi có cần thẻ tín dụng khi dùng thử miễn phí 14 ngày không?',
    questionEn: 'Do I need a credit card for the 14-day free trial?',
    answerVi:
      'Không cần thẻ tín dụng. Bạn có thể trải nghiệm đầy đủ tính năng gói Pro trong 14 ngày và nâng cấp, hạ gói hoặc hủy bất kỳ lúc nào chỉ với một cú nhấp chuột.',
    answerEn:
      'No credit card required. Explore the full Pro workspace for 14 days and upgrade or cancel anytime with one click.',
  },
  {
    id: 'team-workflow',
    questionVi: 'Agency hoặc doanh nghiệp nhiều bộ phận có thể phân quyền duyệt bài không?',
    questionEn: 'Can teams and agencies set up approval workflows?',
    answerVi:
      'Có. Từ gói Pro trở lên, bạn có thể mời thành viên, bình luận trực tiếp trên từng đoạn nội dung và thiết lập luồng duyệt bài trước khi lịch đăng tự động chạy.',
    answerEn:
      'Yes. Pro and Business plans include inline commenting, workspace roles, and multi-step content approval before scheduled publishing.',
  },
];

export type ComparisonCategory = 'all' | 'content' | 'seo-auto' | 'analytics-team';
export type RoiFocusFilter = 'all' | 'time' | 'cost' | 'growth';

export interface ComparisonRow {
  id: string;
  category: Exclude<ComparisonCategory, 'all'>;
  roiFocus: Exclude<RoiFocusFilter, 'all'>;
  roiFocusLabel: string;
  featureVi: string;
  featureEn: string;
  nexoraValue: string;
  traditionalValue: string;
  impactNote: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'brand-memory',
    category: 'content',
    roiFocus: 'time',
    roiFocusLabel: 'Tiết kiệm thời gian',
    featureVi: 'Ghi nhớ giọng văn thương hiệu (Brand DNA)',
    featureEn: 'Persistent Brand DNA & tone enforcement',
    nexoraValue: 'Tự động trích xuất từ 3–5 bài mẫu, khóa chặt tông giọng và từ vựng cấm trên mọi bản nháp',
    traditionalValue: 'Phải dán lại prompt mô tả giọng văn thủ công ở mỗi phiên làm việc mới',
    impactNote: 'Giảm 80% thời gian biên tập lại',
  },
  {
    id: 'vi-context',
    category: 'content',
    roiFocus: 'growth',
    roiFocusLabel: 'Tăng trưởng chuyển đổi',
    featureVi: 'Chất lượng tiếng Việt thương mại',
    featureEn: 'Native Vietnamese business copywriting',
    nexoraValue: 'Tinh chỉnh riêng cho cấu trúc câu và văn phong B2B/B2C Việt Nam tự nhiên',
    traditionalValue: 'Dễ mang sắc thái dịch máy hoặc lặp cấu trúc câu chung chung',
    impactNote: 'Sẵn sàng xuất bản ngay',
  },
  {
    id: 'repurpose',
    category: 'content',
    roiFocus: 'time',
    roiFocusLabel: 'Tiết kiệm thời gian',
    featureVi: 'Chuyển thể 1 ý tưởng sang đa nền tảng',
    featureEn: 'Single-brief multi-channel adaptation',
    nexoraValue: 'Tạo đồng thời Blog SEO, LinkedIn, Facebook, TikTok Script và Email trong 12 giây',
    traditionalValue: 'Viết tách rời từng định dạng hoặc sao chép thủ công giữa các công cụ',
    impactNote: 'Nhanh hơn 3,8 lần',
  },
  {
    id: 'seo-inline',
    category: 'seo-auto',
    roiFocus: 'cost',
    roiFocusLabel: 'Giảm chi phí phần mềm',
    featureVi: 'Tối ưu SEO theo ngữ nghĩa trực tiếp',
    featureEn: 'Inline semantic SEO & SERP structure',
    nexoraValue: 'Gợi ý cụm từ khóa, kiểm tra H2/H3 và Meta Description ngay trong trình soạn thảo',
    traditionalValue: 'Cần mua thêm công cụ SEO bên thứ ba và đối chiếu thủ công',
    impactNote: '+142% organic reach trung vị',
  },
  {
    id: 'automation',
    category: 'seo-auto',
    roiFocus: 'cost',
    roiFocusLabel: 'Giảm chi phí phần mềm',
    featureVi: 'Tự động hóa từ bản nháp đến lịch xuất bản',
    featureEn: 'End-to-end drafting to publishing pipeline',
    nexoraValue: 'Kết nối liền mạch từ Brief → Biên soạn AI → Phê duyệt → Lên lịch đa kênh',
    traditionalValue: 'Tách biệt hoàn toàn giữa công cụ viết AI và phần mềm lên lịch đăng bài',
    impactNote: 'Thay thế 2–3 gói SaaS rời',
  },
  {
    id: 'attribution',
    category: 'analytics-team',
    roiFocus: 'growth',
    roiFocusLabel: 'Tăng trưởng chuyển đổi',
    featureVi: 'Phân tích hiệu suất & đề xuất hành động',
    featureEn: 'Actionable attribution & next-post guidance',
    nexoraValue: 'Chỉ rõ chủ đề, hook và khung giờ tạo chuyển đổi lead để nhân bản có cơ sở',
    traditionalValue: 'Chỉ thống kê lượt thích/hiển thị rời rạc, không gắn với nội dung tiếp theo',
    impactNote: 'Tối ưu ROI theo dữ liệu thực',
  },
  {
    id: 'approval',
    category: 'analytics-team',
    roiFocus: 'time',
    roiFocusLabel: 'Tiết kiệm thời gian',
    featureVi: 'Phân quyền & phê duyệt cho đội ngũ / Agency',
    featureEn: 'Multi-workspace approval workflows',
    nexoraValue: 'Bình luận trực tiếp theo đoạn, tách biệt hồ sơ Brand DNA theo từng khách hàng',
    traditionalValue: 'Chia sẻ file tài liệu rời rạc qua email hoặc bảng tính khó kiểm soát phiên bản',
    impactNote: 'Tiết kiệm 18 giờ/tuần cho team',
  },
];

