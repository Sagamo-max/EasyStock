/**
 * EasyStock Foundation - Design System Components
 * Sistema de componentes estandarizados siguiendo:
 * - Material Design
 * - Bootstrap
 * - WCAG 2.1 (AA)
 */

// Design Tokens
export { designTokens } from '../design-tokens';

// Typography
export {
  Typography,
  Heading1,
  Heading2,
  Heading3,
  BodyText,
  Caption,
} from './Typography';
export type { TypographyProps } from './Typography';

// Buttons
export {
  Button,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
  GhostButton,
  OutlineButton,
} from './Button';
export type { ButtonProps } from './Button';

// Form Controls
export { Input } from './Input';
export type { InputProps } from './Input';

// Cards
export {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  StatCard,
} from './Card';
export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardContentProps,
  CardFooterProps,
  StatCardProps,
} from './Card';

// Badges
export {
  Badge,
  SuccessBadge,
  WarningBadge,
  DangerBadge,
  InfoBadge,
  StatusBadge,
} from './Badge';
export type { BadgeProps, StatusBadgeProps } from './Badge';

// Alerts
export {
  Alert,
  SuccessAlert,
  InfoAlert,
  WarningAlert,
  DangerAlert,
} from './Alert';
export type { AlertProps } from './Alert';

// Layout
export {
  Container,
  Section,
  Grid,
  Stack,
  Flex,
} from './Container';
export type {
  ContainerProps,
  SectionProps,
  GridProps,
  StackProps,
  FlexProps,
} from './Container';
