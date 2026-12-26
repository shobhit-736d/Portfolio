interface TagProps {
  children: string;
  variant?: 'default' | 'subtle';
  className?: string;
}

export function Tag({ children, variant = 'default', className = '' }: TagProps) {
  const styles =
    variant === 'subtle'
      ? 'border-border-token/80 bg-transparent text-muted'
      : 'border-border-token bg-surface/60 text-fg-soft';

  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-2.5 py-1 font-mono text-[11.5px] font-normal leading-none tracking-[0.01em] ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
