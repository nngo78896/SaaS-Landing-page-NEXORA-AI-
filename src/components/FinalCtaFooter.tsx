import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface FinalCtaFooterProps {
  onOpenAuth: (mode: 'login' | 'trial', plan?: 'starter' | 'pro' | 'business') => void;
}

export function FinalCtaFooter({ onOpenAuth }: FinalCtaFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Vui lòng nhập địa chỉ email công việc hợp lệ.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Final Conversion CTA Section */}
      <section className="relative overflow-hidden bg-[#080B1A] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_65%_65%_at_50%_0%,rgba(109,40,217,0.22),rgba(8,11,26,0))]"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            className="font-display font-bold tracking-[-0.03em] text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', lineHeight: 1.1 }}
          >
            Marketing thông minh hơn, bắt đầu ngay hôm nay.
          </h2>
          <p className="mt-3 font-display text-lg font-medium text-[#C4B5FD]">
            Smarter marketing starts here.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Thiết lập Brand DNA đầu tiên trong 3 phút và trải nghiệm 14 ngày miễn phí đầy đủ tính
            năng — không yêu cầu thẻ tín dụng.
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-200">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>
                Đã gửi liên kết kích hoạt dùng thử tới <strong>{email}</strong>.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="cta-email" className="sr-only">
                Email công việc
              </label>
              <input
                id="cta-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="name@company.com"
                className="flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7C3AED] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Dùng thử miễn phí</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}

          {error && (
            <p role="alert" className="mt-2.5 text-xs text-rose-300">
              {error}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>14 ngày dùng thử Pro miễn phí</span>
            <span aria-hidden="true">·</span>
            <span>Hỗ trợ tiếng Việt chuyên sâu</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onOpenAuth('trial', 'business')}
              className="text-slate-200 underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Đặt lịch demo cho doanh nghiệp
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 font-display text-base font-bold text-[#0A0F29]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect width="24" height="24" rx="6" fill="#0B1026" />
                  <path
                    d="M7 16.5V7.5L13.5 14.5V7.5M17 7.5V16.5"
                    stroke="#A78BFA"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>NEXORA AI</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
                Nền tảng AI Marketing hợp nhất chiến lược, biên soạn, tự động hóa đa kênh và phân
                tích hiệu suất cho đội ngũ tăng trưởng hiện đại.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 text-xs md:col-span-7">
              <div>
                <h3 className="font-semibold text-[#0A0F29]">Sản phẩm</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500">
                  <li>
                    <a href="#features" className="hover:text-[#0A0F29]">
                      AI Content Writer
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="hover:text-[#0A0F29]">
                      Smart SEO Assistant
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="hover:text-[#0A0F29]">
                      Marketing Automation
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A0F29]">Giải pháp</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500">
                  <li>
                    <a href="#how-it-works" className="hover:text-[#0A0F29]">
                      Nhà sáng tạo cá nhân
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-[#0A0F29]">
                      Đội ngũ B2B SaaS
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-[#0A0F29]">
                      Marketing Agency
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#0A0F29]">Tài nguyên</h3>
                <ul className="mt-3 space-y-2.5 text-slate-500">
                  <li>
                    <a href="#faq" className="hover:text-[#0A0F29]">
                      Câu hỏi thường gặp
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenAuth('login')}
                      className="hover:text-[#0A0F29] cursor-pointer"
                    >
                      Đăng nhập Workspace
                    </button>
                  </li>
                  <li>
                    <a href="#pricing" className="hover:text-[#0A0F29]">
                      Bảng giá
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© 2026 NEXORA AI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>hello@nexora.ai</span>
              <span aria-hidden="true">·</span>
              <span>Ho Chi Minh City · Singapore</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
