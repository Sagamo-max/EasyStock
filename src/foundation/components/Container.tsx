import React from 'react';

/**
 * Container Component
 * Componente estandarizado para layout siguiendo Bootstrap grid system
 */

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  padding?: boolean;
  centerContent?: boolean;
}

const maxWidthStyles = {
  sm: 'max-w-screen-sm',    // 640px
  md: 'max-w-screen-md',    // 768px
  lg: 'max-w-screen-lg',    // 1024px
  xl: 'max-w-screen-xl',    // 1280px
  '2xl': 'max-w-screen-2xl', // 1536px
  full: 'max-w-full',
};

export function Container({
  children,
  className = '',
  maxWidth = 'xl',
  padding = true,
  centerContent = false,
}: ContainerProps) {
  const baseStyles = 'mx-auto w-full';
  const paddingStyles = padding ? 'px-4 sm:px-6 lg:px-8' : '';
  const centerStyles = centerContent ? 'flex items-center justify-center' : '';

  const classes = [
    baseStyles,
    maxWidthStyles[maxWidth],
    paddingStyles,
    centerStyles,
    className,
  ].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}

/**
 * Section Component
 * Sección de página con padding vertical consistente
 */

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  background?: 'white' | 'gray' | 'transparent';
}

const sectionPaddingStyles = {
  none: '',
  sm: 'py-4 sm:py-6',
  md: 'py-6 sm:py-8',
  lg: 'py-8 sm:py-12',
};

const backgroundStyles = {
  white: 'bg-white',
  gray: 'bg-[#F7F9FB]',
  transparent: 'bg-transparent',
};

export function Section({
  children,
  className = '',
  padding = 'md',
  background = 'transparent',
}: SectionProps) {
  const classes = [
    sectionPaddingStyles[padding],
    backgroundStyles[background],
    className,
  ].filter(Boolean).join(' ');

  return <section className={classes}>{children}</section>;
}

/**
 * Grid Component
 * Sistema de grid responsive
 */

export interface GridProps {
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'sm' | 'md' | 'lg';
  responsive?: boolean;
}

const gapStyles = {
  sm: 'gap-3',
  md: 'gap-4 sm:gap-6',
  lg: 'gap-6 sm:gap-8',
};

const colsStyles = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
  12: 'grid-cols-12',
};

export function Grid({
  children,
  className = '',
  cols = 3,
  gap = 'md',
  responsive = true,
}: GridProps) {
  const baseStyles = 'grid';
  const colsClass = responsive ? colsStyles[cols] : `grid-cols-${cols}`;

  const classes = [
    baseStyles,
    colsClass,
    gapStyles[gap],
    className,
  ].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}

/**
 * Stack Component
 * Layout vertical con spacing consistente
 */

export interface StackProps {
  children: React.ReactNode;
  className?: string;
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
}

const spacingStyles = {
  xs: 'space-y-1',
  sm: 'space-y-2',
  md: 'space-y-4',
  lg: 'space-y-6',
  xl: 'space-y-8',
};

const alignStyles = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export function Stack({
  children,
  className = '',
  spacing = 'md',
  align = 'stretch',
}: StackProps) {
  const baseStyles = 'flex flex-col';

  const classes = [
    baseStyles,
    spacingStyles[spacing],
    alignStyles[align],
    className,
  ].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}

/**
 * Flex Component
 * Layout flexible horizontal
 */

export interface FlexProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'row' | 'col';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  align?: 'start' | 'center' | 'end' | 'stretch';
  gap?: 'sm' | 'md' | 'lg';
  wrap?: boolean;
}

const directionStyles = {
  row: 'flex-row',
  col: 'flex-col',
};

const justifyStyles = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
};

const flexAlignStyles = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const flexGapStyles = {
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
};

export function Flex({
  children,
  className = '',
  direction = 'row',
  justify = 'start',
  align = 'center',
  gap = 'md',
  wrap = false,
}: FlexProps) {
  const baseStyles = 'flex';
  const wrapStyles = wrap ? 'flex-wrap' : '';

  const classes = [
    baseStyles,
    directionStyles[direction],
    justifyStyles[justify],
    flexAlignStyles[align],
    flexGapStyles[gap],
    wrapStyles,
    className,
  ].filter(Boolean).join(' ');

  return <div className={classes}>{children}</div>;
}
