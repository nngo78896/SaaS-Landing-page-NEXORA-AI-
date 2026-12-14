import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface AuthTrialModalProps {
  open: boolean;
  mode: 'login' | 'trial';
  selectedPlan: 'starter' | 'pro' | 'business';
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'trial') => void;
  onSelectPlan: (plan: 'starter' | 'pro' | 'business') => void;
}

const PLAN_LABELS: Record<'starter' | 'pro' | 'business', string> = {
  starter: 'Starter · 390.000đ/tháng',
  pro: 'Pro · 990.000đ/tháng (14 ngày miễn phí)',
  business: 'Business · 2.790.000đ/tháng',
};

export function AuthTrialModal({
  open,
  mode,
  selectedPlan,
  onClose,
  onSwitchMode,
  onSelectPlan,
}: AuthTrialModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmitted(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, mode, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'trial' && name.trim().length < 2) {
      setError('Vui lòng nhập họ tên hoặc tên thương hiệu của bạn.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="nexora-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B1A]/70 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 id="nexora-modal-title" className="mt-4 font-display text-xl font-bold text-[#0A0F29]">
              {mode === 'login' ? 'Kiểm tra hộp thư của bạn' : 'Workspace đang sẵn sàng'}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {mode === 'login'
                ? `Chúng tôi đã gửi liên kết đăng nhập một chạm tới ${email}.`
                : `Tài khoản dùng thử (${PLAN_LABELS[selectedPlan]}) đã được tạo cho ${email}.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-[#0B1026] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#131A3A] cursor-pointer"
            >
              Quay lại trang chủ
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold text-[#6D28D9]">NEXORA AI Workspace</p>
            <h3 id="nexora-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0A0F29]">
              {mode === 'login' ? 'Đăng nhập tài khoản' : 'Bắt đầu dùng thử miễn phí'}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {mode === 'login'
                ? 'Sign in to your NEXORA AI workspace.'
                : 'Start your 14-day free trial. No credit card required.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {mode === 'trial' && (
                <>
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Họ tên hoặc Tên đội ngũ
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Minh Anh · KitePay"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A0F29] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-plan"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Gói trải nghiệm
                    </label>
                    <select
                      id="modal-plan"
                      value={selectedPlan}
                      onChange={(e) =>
                        onSelectPlan(e.target.value as 'starter' | 'pro' | 'business')
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0A0F29] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                    >
                      <option value="starter">{PLAN_LABELS.starter}</option>
                      <option value="pro">{PLAN_LABELS.pro}</option>
                      <option value="business">{PLAN_LABELS.business}</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium text-slate-700">
                  Email công việc
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#0A0F29] focus:border-[#6D28D9] focus:outline-none focus:ring-2 focus:ring-[#6D28D9]/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#6D28D9] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5B21B6] cursor-pointer"
              >
                {mode === 'login' ? 'Tiếp tục với Email' : 'Tạo Workspace miễn phí'}
              </button>
            </form>

            <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
              {mode === 'login' ? (
                <>
                  Chưa có tài khoản?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('trial')}
                    className="font-semibold text-[#6D28D9] hover:underline cursor-pointer"
                  >
                    Dùng thử miễn phí 14 ngày
                  </button>
                </>
              ) : (
                <>
                  Đã có tài khoản?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('login')}
                    className="font-semibold text-[#6D28D9] hover:underline cursor-pointer"
                  >
                    Đăng nhập ngay
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
