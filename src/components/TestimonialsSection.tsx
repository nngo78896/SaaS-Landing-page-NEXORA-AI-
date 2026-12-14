import { useState } from 'react';
import { TESTIMONIALS } from '../data/nexoraContent';

function AvatarWithFallback({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F3EFFF] font-display text-sm font-bold text-[#6D28D9]">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full object-cover border border-slate-200"
    />
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-[#F8F9FC] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#6D28D9]">
            Khách hàng nói gì · Testimonials
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0A0F29] sm:text-4xl [text-wrap:balance]">
            Hiệu quả thực tế từ các đội ngũ vận hành mỗi ngày.
          </h2>
          <p className="mt-2 text-base font-medium text-slate-500">
            Verified outcomes from founders, creators, and growth leaders.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors duration-150 hover:border-slate-300 sm:p-7"
            >
              <div>
                <div className="text-xs font-semibold text-[#6D28D9] font-mono-tabular">
                  {item.metric}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#0A0F29]">
                  {item.quoteVi}
                </blockquote>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {item.quoteEn}
                </p>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <AvatarWithFallback
                  src={item.avatar}
                  alt={`Chân dung ${item.name}`}
                  initials={item.initials}
                />
                <div className="min-w-0">
                  <div className="truncate font-display text-sm font-bold text-[#0A0F29]">
                    {item.name}
                  </div>
                  <div className="truncate text-xs text-slate-500">
                    {item.role} · {item.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
