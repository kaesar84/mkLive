import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  variant?: 'default' | 'primary' | 'danger';
  busy?: boolean;
}

const variantClasses = {
  default:
    'border-white/50 bg-white/62 text-ink shadow-[0_16px_36px_-28px_rgba(15,23,42,0.26)] hover:-translate-y-px hover:border-accent/36 hover:bg-white/88 hover:text-accent hover:shadow-[0_24px_44px_-28px_rgba(78,112,221,0.24)] dark:border-border dark:bg-surface dark:text-ink dark:shadow-[0_18px_38px_-30px_rgba(1,4,9,0.78)] dark:hover:border-accent/45 dark:hover:bg-surface-strong dark:hover:text-accent dark:hover:shadow-[0_22px_42px_-30px_rgba(1,4,9,0.9)]',
  primary:
    'border-black/5 bg-ink text-white shadow-[0_18px_36px_-24px_rgba(15,23,42,0.45)] hover:-translate-y-px hover:bg-accent hover:text-white hover:shadow-[0_28px_48px_-28px_rgba(78,112,221,0.38)] dark:border-accent/30 dark:bg-accent dark:text-canvas dark:hover:border-[#79c0ff] dark:hover:bg-[#79c0ff] dark:hover:text-canvas',
  danger:
    'border-danger/15 bg-danger/8 text-danger hover:-translate-y-px hover:border-danger/35 hover:bg-danger hover:text-white hover:shadow-[0_22px_38px_-28px_rgba(220,38,38,0.28)] dark:border-danger/35 dark:bg-danger/12 dark:text-danger dark:hover:border-danger/60 dark:hover:bg-danger dark:hover:text-canvas',
} as const;

export function ActionButton({
  icon,
  label,
  variant = 'default',
  busy = false,
  className = '',
  disabled,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-10 items-center gap-2.5 rounded-full border px-4 text-[13px] font-semibold tracking-[-0.01em] backdrop-blur-xl transition duration-200 ease-out active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`}
      disabled={disabled || busy}
      {...props}
    >
      <span aria-hidden="true" className={`transition ${busy ? 'animate-pulse' : ''}`}>
        {icon}
      </span>
      <span>{busy ? 'Procesando…' : label}</span>
    </button>
  );
}
