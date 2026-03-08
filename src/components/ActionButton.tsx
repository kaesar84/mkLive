import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  variant?: 'default' | 'primary' | 'danger';
  busy?: boolean;
}

const variantClasses = {
  default:
    'border-border/80 bg-surface/85 text-ink hover:border-border-strong hover:bg-surface-strong/85',
  primary:
    'border-accent/25 bg-accent text-white hover:border-accent hover:brightness-110',
  danger:
    'border-danger/20 bg-danger/10 text-danger hover:border-danger/30 hover:bg-danger/14',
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
      className={`inline-flex h-11 items-center gap-2 rounded-2xl border px-4 text-sm font-semibold transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`}
      disabled={disabled || busy}
      {...props}
    >
      <span aria-hidden="true" className={busy ? 'animate-pulse' : ''}>
        {icon}
      </span>
      <span>{busy ? 'Procesando…' : label}</span>
    </button>
  );
}
