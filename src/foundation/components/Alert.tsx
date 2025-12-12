import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

/**
 * Alert Component
 * Componente estandarizado siguiendo Material Design y Bootstrap
 * Cumple con WCAG 2.1 con roles ARIA apropiados
 */

export interface AlertProps {
  children: React.ReactNode;
  variant?: 'success' | 'info' | 'warning' | 'danger';
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  icon?: boolean;
}

const variantConfig = {
  success: {
    container: 'bg-green-50 border-green-200 text-green-900',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    title: 'text-green-800',
  },
  info: {
    container: 'bg-blue-50 border-blue-200 text-blue-900',
    icon: Info,
    iconColor: 'text-blue-600',
    title: 'text-blue-800',
  },
  warning: {
    container: 'bg-orange-50 border-orange-200 text-orange-900',
    icon: AlertTriangle,
    iconColor: 'text-orange-600',
    title: 'text-orange-800',
  },
  danger: {
    container: 'bg-red-50 border-red-200 text-red-900',
    icon: AlertCircle,
    iconColor: 'text-red-600',
    title: 'text-red-800',
  },
};

export function Alert({
  children,
  variant = 'info',
  title,
  dismissible = false,
  onDismiss,
  className = '',
  icon = true,
}: AlertProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  const baseStyles = 'border rounded-lg p-4 flex gap-3';
  
  const classes = [
    baseStyles,
    config.container,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      role="alert"
      aria-live="polite"
      className={classes}
    >
      {icon && (
        <div className={`flex-shrink-0 ${config.iconColor}`}>
          <Icon size={20} aria-hidden="true" />
        </div>
      )}
      
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className={`font-semibold mb-1 ${config.title}`}>
            {title}
          </h4>
        )}
        <div className="text-sm">
          {children}
        </div>
      </div>

      {dismissible && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 text-current hover:opacity-70 transition-opacity focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-current rounded"
          aria-label="Cerrar alerta"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

// Convenience components
export function SuccessAlert(props: Omit<AlertProps, 'variant'>) {
  return <Alert variant="success" {...props} />;
}

export function InfoAlert(props: Omit<AlertProps, 'variant'>) {
  return <Alert variant="info" {...props} />;
}

export function WarningAlert(props: Omit<AlertProps, 'variant'>) {
  return <Alert variant="warning" {...props} />;
}

export function DangerAlert(props: Omit<AlertProps, 'variant'>) {
  return <Alert variant="danger" {...props} />;
}
