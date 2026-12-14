import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'login' | 'trial', plan?: 'starter' | 'pro' | 'business') => void;
}

const NAV_LINKS = [
  { label: 'Tính năng', en: 'Features', href: '#features' },
  { label: 'Giải pháp', en: 'Solutions', href: '#how-it-works' },
  { label: 'Bảng giá', en: 'Pricing', href: '#pricing' },
  { label: 'Tài nguyên', en: 'Resources', href: '#faq' },
];

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F9FC]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 font-display text-[17px] font-bold tracking-tight text-[#0A0F29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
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
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0A0F29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded"
            >
              <span>{link.label}</span>
              <span className="ml-1.5 text-[11px] font-normal text-slate-400">
                · {link.en}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#6D28D9] transition-transform duration-150 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Login link + Primary CTA */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-2 py-2 text-sm font-medium text-slate-700 hover:text-[#0A0F29] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded-md cursor-pointer"
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('trial', 'pro')}
            className="rounded-lg bg-[#6D28D9] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#5B21B6] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 cursor-pointer"
          >
            Dùng thử miễn phí
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                <span>{link.label}</span>
                <span className="text-xs text-slate-400">{link.en}</span>
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Đăng nhập · Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('trial', 'pro');
              }}
              className="w-full rounded-lg bg-[#6D28D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5B21B6] cursor-pointer"
            >
              Dùng thử miễn phí
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
