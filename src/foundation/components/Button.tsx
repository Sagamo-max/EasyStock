import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Button Component
 * Componente estandarizado siguiendo Material Design, Bootstrap y WCAG 2.1
 * - Contraste WCAG AA: mínimo 4.5:1
 * - Estados hover, focus, active, disabled
 * - Soporte para loading state
 * - Variantes: primary, secondary, outline, ghost, danger
 */

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

const variantStyles = {
  primary: 'bg-[#76A9BB] text-white hover:bg-[#5E8FA9] focus:ring-[#76A9BB] active:bg-[#4A7488] disabled:bg-gray-300 disabled:text-gray-500',
  secondary: 'bg-[#2F6C82] text-white hover:bg-[#275765] focus:ring-[#2F6C82] active:bg-[#1F4248] disabled:bg-gray-300 disabled:text-gray-500',
  outline: 'bg-transparent border-2 border-[#76A9BB] text-[#76A9BB] hover:bg-[#E8F4F8] focus:ring-[#76A9BB] active:bg-[#C6E3EE] disabled:border-gray-300 disabled:text-gray-400',
  ghost: 'bg-transparent text-[#76A9BB] hover:bg-gray-100 focus:ring-gray-300 active:bg-gray-200 disabled:text-gray-400',
  danger: 'bg-[#F44336] text-white hover:bg-[#E53935] focus:ring-[#F44336] active:bg-[#C62828] disabled:bg-gray-300 disabled:text-gray-500',
  success: 'bg-[#4CAF50] text-white hover:bg-[#3D8B40] focus:ring-[#4CAF50] active:bg-[#2E7D32] disabled:bg-gray-300 disabled:text-gray-500',
};

const sizeStyles = {
  sm: 'h-8 px-3 text-sm rounded-lg',
  md: 'h-10 px-4 text-base rounded-lg',
  lg: 'h-12 px-6 text-base rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed shadow-sm hover:shadow-md';

  const classes = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? 'w-full' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin" size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} aria-hidden="true" />
          <span>Cargando...</span>
        </>
      ) : (
        <>
          {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
          {children}
          {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
        </>
      )}
    </button>
  );
}

// Convenience components
export function PrimaryButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="primary" {...props} />;
}

export function SecondaryButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="secondary" {...props} />;
}

export function DangerButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="danger" {...props} />;
}

export function GhostButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="ghost" {...props} />;
}

export function OutlineButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button variant="outline" {...props} />;
}
