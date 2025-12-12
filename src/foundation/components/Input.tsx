import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Input Component
 * Componente estandarizado siguiendo Material Design y WCAG 2.1
 * - Contraste WCAG AA
 * - Estados: default, focus, error, disabled
 * - Labels y mensajes de error accesibles
 * - Soporte para íconos
 */

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  required?: boolean;
}

const sizeStyles = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-4 text-base',
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      size = 'md',
      fullWidth = false,
      required = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;

    const hasError = Boolean(error);

    const baseStyles = 'border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 disabled:bg-gray-100 disabled:cursor-not-allowed placeholder:text-gray-400';
    
    const stateStyles = hasError
      ? 'border-[#F44336] focus:ring-[#F44336] focus:border-[#F44336]'
      : 'border-gray-300 focus:ring-[#76A9BB] focus:border-[#76A9BB] hover:border-gray-400';

    const iconPadding = leftIcon ? 'pl-10' : rightIcon ? 'pr-10' : '';

    const inputClasses = [
      baseStyles,
      stateStyles,
      sizeStyles[size],
      iconPadding,
      fullWidth ? 'w-full' : '',
      className,
    ].filter(Boolean).join(' ');

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#4A4A4A] mb-1.5"
          >
            {label}
            {required && (
              <span className="text-[#F44336] ml-1" aria-label="obligatorio">
                *
              </span>
            )}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {leftIcon}
            </div>
          )}
          
          <input
            ref={ref}
            id={inputId}
            className={inputClasses}
            aria-invalid={hasError}
            aria-describedby={
              hasError ? errorId : helperText ? helperId : undefined
            }
            aria-required={required}
            {...props}
          />
          
          {rightIcon && !hasError && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              {rightIcon}
            </div>
          )}
          
          {hasError && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F44336] pointer-events-none">
              <AlertCircle size={18} aria-hidden="true" />
            </div>
          )}
        </div>

        {hasError && (
          <p
            id={errorId}
            className="mt-1.5 text-sm text-[#F44336] flex items-center gap-1"
            role="alert"
          >
            {error}
          </p>
        )}

        {!hasError && helperText && (
          <p
            id={helperId}
            className="mt-1.5 text-sm text-gray-600"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
