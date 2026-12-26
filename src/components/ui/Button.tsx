import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

const baseStyles =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[3px] font-sans text-[14px] font-semibold tracking-[-0.005em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-55';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent px-6 py-3 text-accent-fg border border-accent hover:bg-accent-hover hover:border-accent-hover',
  secondary:
    'bg-transparent px-6 py-3 text-fg border border-border-strong hover:border-fg hover:bg-surface',
  ghost:
    'bg-transparent px-2 py-2 text-fg-soft hover:text-fg',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function LinkButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
