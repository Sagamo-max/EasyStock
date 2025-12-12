import React from 'react';

/**
 * Typography Component
 * Componente estandarizado siguiendo Material Design y WCAG 2.1
 */

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'subtitle1' | 'subtitle2' | 'caption' | 'overline';
  color?: 'primary' | 'secondary' | 'text-primary' | 'text-secondary' | 'success' | 'warning' | 'danger' | 'inherit';
  align?: 'left' | 'center' | 'right' | 'justify';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  gutterBottom?: boolean;
}

const variantMapping = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body1: 'p',
  body2: 'p',
  subtitle1: 'h6',
  subtitle2: 'h6',
  caption: 'span',
  overline: 'span',
} as const;

const variantStyles = {
  h1: 'text-[1.875rem] lg:text-[2.25rem] font-semibold leading-tight tracking-tight',
  h2: 'text-[1.5rem] lg:text-[1.875rem] font-semibold leading-tight',
  h3: 'text-[1.25rem] lg:text-[1.5rem] font-medium leading-tight',
  h4: 'text-[1.125rem] lg:text-[1.25rem] font-medium leading-normal',
  h5: 'text-[1rem] lg:text-[1.125rem] font-medium leading-normal',
  h6: 'text-[0.875rem] lg:text-[1rem] font-medium leading-normal',
  body1: 'text-base leading-relaxed',
  body2: 'text-sm leading-normal',
  subtitle1: 'text-base font-medium leading-normal',
  subtitle2: 'text-sm font-medium leading-normal',
  caption: 'text-xs leading-normal',
  overline: 'text-xs uppercase tracking-wide leading-normal',
};

const colorStyles = {
  primary: 'text-[#76A9BB]',
  secondary: 'text-[#2F6C82]',
  'text-primary': 'text-[#4A4A4A]',
  'text-secondary': 'text-gray-600',
  success: 'text-[#4CAF50]',
  warning: 'text-[#FF9800]',
  danger: 'text-[#F44336]',
  inherit: '',
};

const alignStyles = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
};

const weightStyles = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export function Typography({
  children,
  className = '',
  as,
  variant = 'body1',
  color = 'text-primary',
  align = 'left',
  weight,
  gutterBottom = false,
}: TypographyProps) {
  const Component = as || variantMapping[variant] || 'p';
  
  const classes = [
    variantStyles[variant],
    colorStyles[color],
    alignStyles[align],
    weight ? weightStyles[weight] : '',
    gutterBottom ? 'mb-4' : '',
    className,
  ].filter(Boolean).join(' ');

  return <Component className={classes}>{children}</Component>;
}

// Convenience components for common use cases
export function Heading1(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h1" color="secondary" {...props} />;
}

export function Heading2(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h2" color="secondary" {...props} />;
}

export function Heading3(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="h3" color="text-primary" {...props} />;
}

export function BodyText(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="body1" {...props} />;
}

export function Caption(props: Omit<TypographyProps, 'variant'>) {
  return <Typography variant="caption" color="text-secondary" {...props} />;
}
