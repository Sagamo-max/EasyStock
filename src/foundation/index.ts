/**
 * EasyStock Foundation - Design System
 * 
 * Sistema de componentes estandarizados siguiendo:
 * - Material Design (Elevación, sombras, animaciones, grid 8px)
 * - Bootstrap (Grid system, breakpoints, utilities)
 * - WCAG 2.1 AA (Accesibilidad, contraste, navegación)
 * 
 * @version 1.0.0
 * @author EasyStock Team
 * @license MIT
 */

// ============================================
// Design Tokens
// ============================================
export { designTokens } from './design-tokens';
export type { DesignTokens } from './design-tokens';

// ============================================
// Core Components
// ============================================

// Typography
export {
  Typography,
  Heading1,
  Heading2,
  Heading3,
  BodyText,
  Caption,
} from './components/Typography';
export type { TypographyProps } from './components/Typography';

// Buttons
export {
  Button,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  GhostButton,
  OutlineButton,
} from './components/Button';
export type { ButtonProps } from './components/Button';

// Form Controls
export { Input } from './components/Input';
export type { InputProps } from './components/Input';

// Cards
export {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  StatCard,
} from './components/Card';
export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardContentProps,
  CardFooterProps,
  StatCardProps,
} from './components/Card';

// Badges
export {
  Badge,
  SuccessBadge,
  WarningBadge,
  DangerBadge,
  InfoBadge,
  StatusBadge,
} from './components/Badge';
export type { BadgeProps, StatusBadgeProps } from './components/Badge';

// Alerts
export {
  Alert,
  SuccessAlert,
  InfoAlert,
  WarningAlert,
  DangerAlert,
} from './components/Alert';
export type { AlertProps } from './components/Alert';

// Layout
export {
  Container,
  Section,
  Grid,
  Stack,
  Flex,
} from './components/Container';
export type {
  ContainerProps,
  SectionProps,
  GridProps,
  StackProps,
  FlexProps,
} from './components/Container';

// ============================================
// Exports de barril principal
// ============================================

// Exportación por defecto de todos los componentes
export * from './components';

// ============================================
// Ejemplos y Documentación
// ============================================

/**
 * Para ver ejemplos de uso:
 * @see /foundation/examples/ShowcaseDemo.tsx
 * @see /foundation/examples/FormExample.tsx
 * 
 * Para documentación:
 * @see /foundation/README.md
 * @see /foundation/DESIGN-PATTERNS.md
 * @see /foundation/MIGRATION-GUIDE.md
 */
