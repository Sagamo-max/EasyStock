import React from 'react';

/**
 * Badge Component
 * Componente estandarizado para indicadores de estado
 * Siguiendo Material Design y WCAG 2.1
 */

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'primary';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  className?: string;
}

const variantStyles = {
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-orange-100 text-orange-800 border-orange-200',
  danger: 'bg-red-100 text-red-800 border-red-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  neutral: 'bg-gray-100 text-gray-800 border-gray-200',
  primary: 'bg-[#E8F4F8] text-[#2F6C82] border-[#C6E3EE]',
};

const dotVariantStyles = {
  success: 'bg-green-600',
  warning: 'bg-orange-600',
  danger: 'bg-red-600',
  info: 'bg-blue-600',
  neutral: 'bg-gray-600',
  primary: 'bg-[#76A9BB]',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

const dotSizeStyles = {
  sm: 'w-1.5 h-1.5',
  md: 'w-2 h-2',
  lg: 'w-2.5 h-2.5',
};

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  className = '',
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 rounded-full font-medium border';

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {dot && (
        <span
          className={`rounded-full ${dotVariantStyles[variant]} ${dotSizeStyles[size]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

// Convenience components for common statuses
export function SuccessBadge(props: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="success" {...props} />;
}

export function WarningBadge(props: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="warning" {...props} />;
}

export function DangerBadge(props: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="danger" {...props} />;
}

export function InfoBadge(props: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="info" {...props} />;
}

// Status badge for inventory
export interface StatusBadgeProps {
  status: 'normal' | 'bajo' | 'agotado';
  size?: 'sm' | 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const statusConfig = {
    normal: { variant: 'success' as const, label: 'Normal', dot: true },
    bajo: { variant: 'warning' as const, label: 'Bajo', dot: true },
    agotado: { variant: 'danger' as const, label: 'Agotado', dot: true },
  };

  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} size={size} dot={config.dot}>
      {config.label}
    </Badge>
  );
}
