import React from 'react';

/**
 * Card Component
 * Componente estandarizado siguiendo Material Design y Bootstrap
 * - Elevación con sombras
 * - Padding consistente
 * - Bordes redondeados
 */

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  elevation?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
}

const paddingStyles = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const elevationStyles = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
};

export function Card({
  children,
  className = '',
  padding = 'md',
  elevation = 'sm',
  hover = false,
  onClick,
}: CardProps) {
  const baseStyles = 'bg-white rounded-xl border border-gray-200 transition-all duration-200';
  const hoverStyles = hover ? 'hover:shadow-lg cursor-pointer' : '';
  const clickableStyles = onClick ? 'cursor-pointer' : '';

  const classes = [
    baseStyles,
    paddingStyles[padding],
    elevationStyles[elevation],
    hoverStyles,
    clickableStyles,
    className,
  ].filter(Boolean).join(' ');

  const Component = onClick ? 'button' : 'div';

  return (
    <Component className={classes} onClick={onClick}>
      {children}
    </Component>
  );
}

export interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
  divider?: boolean;
}

export function CardHeader({ children, className = '', divider = false }: CardHeaderProps) {
  const baseStyles = 'pb-4';
  const dividerStyles = divider ? 'border-b border-gray-200 mb-4' : '';

  const classes = [baseStyles, dividerStyles, className].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}

export interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function CardTitle({ children, className = '', as: Component = 'h3' }: CardTitleProps) {
  return (
    <Component className={`text-[#2F6C82] ${className}`}>
      {children}
    </Component>
  );
}

export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return <div className={className}>{children}</div>;
}

export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
  divider?: boolean;
}

export function CardFooter({ children, className = '', divider = false }: CardFooterProps) {
  const baseStyles = 'pt-4';
  const dividerStyles = divider ? 'border-t border-gray-200 mt-4' : '';

  const classes = [baseStyles, dividerStyles, className].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}

// Stat Card Component for Dashboard
export interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

const colorStyles = {
  primary: {
    bg: 'bg-[#76A9BB]',
    text: 'text-[#76A9BB]',
    lightBg: 'bg-[#E8F4F8]',
  },
  success: {
    bg: 'bg-[#4CAF50]',
    text: 'text-[#4CAF50]',
    lightBg: 'bg-green-50',
  },
  warning: {
    bg: 'bg-[#FF9800]',
    text: 'text-[#FF9800]',
    lightBg: 'bg-orange-50',
  },
  danger: {
    bg: 'bg-[#F44336]',
    text: 'text-[#F44336]',
    lightBg: 'bg-red-50',
  },
  info: {
    bg: 'bg-[#2196F3]',
    text: 'text-[#2196F3]',
    lightBg: 'bg-blue-50',
  },
};

export function StatCard({ title, value, icon, color = 'primary', trend }: StatCardProps) {
  const colors = colorStyles[color];

  return (
    <Card hover elevation="md" padding="md">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-600">{title}</p>
        <div className={`${colors.bg} p-2.5 rounded-lg`}>
          <div className="text-white" aria-hidden="true">
            {icon}
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <p className={`text-3xl ${colors.text}`}>{value}</p>
        {trend && (
          <span
            className={`text-sm font-medium ${
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {trend.isPositive ? '+' : ''}{trend.value}
          </span>
        )}
      </div>
    </Card>
  );
}
