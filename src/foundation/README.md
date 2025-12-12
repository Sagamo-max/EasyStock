# EasyStock Foundation - Sistema de Diseño

Sistema de componentes estandarizados para EasyStock, siguiendo las mejores prácticas de:
- **Material Design** - Elevación, sombras, animaciones
- **Bootstrap** - Grid system, espaciado, responsive design
- **WCAG 2.1 (AA)** - Accesibilidad, contraste, navegación por teclado

## 🎨 Design Tokens

Tokens de diseño centralizados en `/foundation/design-tokens.ts`:

### Colores
- **Primary**: `#76A9BB` - Color principal de marca
- **Secondary**: `#2F6C82` - Color secundario
- **Background**: `#F7F9FB` - Fondo de la aplicación
- **Text**: `#4A4A4A` - Texto principal
- **Semantic colors**: Success, Warning, Danger, Info

### Espaciado
Sistema basado en unidades de 8px (Material Design):
- `spacing.2` = 8px
- `spacing.4` = 16px
- `spacing.6` = 24px
- `spacing.8` = 32px

### Tipografía
- **Font Family**: Inter (fallback: system fonts)
- **Escala**: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl
- **Pesos**: normal (400), medium (500), semibold (600), bold (700)

### Sombras
Elevaciones siguiendo Material Design:
- `shadow.sm` - Sutil
- `shadow.md` - Media
- `shadow.lg` - Prominente
- `shadow.xl` - Extra prominente

## 📦 Componentes

### Typography
Componente tipográfico con variantes h1-h6, body, caption, etc.

```tsx
import { Typography, Heading1, BodyText } from '@/foundation/components';

<Heading1>Título Principal</Heading1>
<Typography variant="h2" color="primary">Subtítulo</Typography>
<BodyText>Contenido del párrafo</BodyText>
```

### Button
Botones con variantes: primary, secondary, outline, ghost, danger, success.

```tsx
import { Button, PrimaryButton, DangerButton } from '@/foundation/components';

<PrimaryButton size="lg" leftIcon={<Plus />}>
  Agregar Producto
</PrimaryButton>

<Button variant="outline" loading={isLoading}>
  Guardar
</Button>
```

**Props**:
- `variant`: primary | secondary | outline | ghost | danger | success
- `size`: sm | md | lg
- `loading`: boolean - Muestra spinner
- `fullWidth`: boolean - Ancho completo
- `leftIcon`, `rightIcon`: ReactNode

### Input
Campo de entrada con soporte para labels, errores, íconos.

```tsx
import { Input } from '@/foundation/components';

<Input
  label="Nombre del producto"
  placeholder="Ej: Arroz x 1kg"
  error={errors.name}
  required
  leftIcon={<Package />}
/>
```

**Props**:
- `label`: string - Etiqueta del input
- `error`: string - Mensaje de error
- `helperText`: string - Texto de ayuda
- `leftIcon`, `rightIcon`: ReactNode
- `size`: sm | md | lg
- `required`: boolean

### Card
Contenedor con elevación y padding consistente.

```tsx
import { Card, CardHeader, CardTitle, CardContent, StatCard } from '@/foundation/components';

<Card elevation="md" hover>
  <CardHeader divider>
    <CardTitle>Productos Recientes</CardTitle>
  </CardHeader>
  <CardContent>
    Contenido de la tarjeta
  </CardContent>
</Card>

// Tarjeta de estadística
<StatCard
  title="Productos totales"
  value="247"
  icon={<Package />}
  color="primary"
/>
```

### Badge
Indicadores de estado y etiquetas.

```tsx
import { Badge, StatusBadge, SuccessBadge } from '@/foundation/components';

<Badge variant="success" dot>Activo</Badge>
<StatusBadge status="bajo" size="md" />
<SuccessBadge>Completado</SuccessBadge>
```

**Props**:
- `variant`: success | warning | danger | info | neutral | primary
- `size`: sm | md | lg
- `dot`: boolean - Muestra punto de color

### Alert
Alertas y notificaciones con íconos semánticos.

```tsx
import { Alert, WarningAlert, SuccessAlert } from '@/foundation/components';

<WarningAlert title="Advertencia" dismissible onDismiss={handleClose}>
  El stock de este producto está bajo.
</WarningAlert>

<SuccessAlert>
  Producto guardado exitosamente.
</SuccessAlert>
```

### Layout Components

#### Container
Contenedor con max-width y padding.

```tsx
import { Container } from '@/foundation/components';

<Container maxWidth="xl">
  Contenido centrado
</Container>
```

#### Grid
Sistema de grid responsive.

```tsx
import { Grid } from '@/foundation/components';

<Grid cols={3} gap="md">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Grid>
```

#### Stack
Layout vertical con spacing.

```tsx
import { Stack } from '@/foundation/components';

<Stack spacing="lg" align="center">
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>
```

#### Flex
Layout flexible horizontal.

```tsx
import { Flex } from '@/foundation/components';

<Flex justify="between" align="center" gap="md">
  <div>Izquierda</div>
  <div>Derecha</div>
</Flex>
```

## ♿ Accesibilidad (WCAG 2.1)

Todos los componentes incluyen:

1. **Contraste de color**: Mínimo 4.5:1 (AA)
2. **Navegación por teclado**: Focus visible, tab order
3. **ARIA labels**: Roles y atributos apropiados
4. **Screen readers**: Textos descriptivos
5. **Estados interactivos**: Hover, focus, active, disabled

### Ejemplo de accesibilidad en Input:

```tsx
<Input
  label="Email"
  required
  error={errors.email}
  aria-describedby="email-error"
  aria-invalid={!!errors.email}
/>
```

## 🎯 Mejores Prácticas

### 1. Uso de Design Tokens
Siempre usar tokens en lugar de valores hardcoded:

```tsx
// ✅ Correcto
import { designTokens } from '@/foundation/design-tokens';
backgroundColor: designTokens.colors.primary[400]

// ❌ Incorrecto
backgroundColor: '#76A9BB'
```

### 2. Composición de Componentes
Construir componentes complejos con foundation:

```tsx
import { Card, CardHeader, CardTitle, Flex, Button } from '@/foundation/components';

<Card>
  <CardHeader divider>
    <Flex justify="between" align="center">
      <CardTitle>Dashboard</CardTitle>
      <Button variant="primary">Acción</Button>
    </Flex>
  </CardHeader>
</Card>
```

### 3. Responsive Design
Usar breakpoints de design tokens:

```tsx
// Mobile-first approach
<Grid cols={1} className="sm:grid-cols-2 lg:grid-cols-3">
```

### 4. Estados de Carga
Siempre proveer feedback visual:

```tsx
<Button loading={isSubmitting} disabled={isSubmitting}>
  Guardar
</Button>
```

## 📱 Responsive Design

Sistema mobile-first con breakpoints:
- **xs**: 0px (móvil)
- **sm**: 640px (móvil landscape)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)
- **xl**: 1280px (desktop large)

## 🚀 Uso en EasyStock

### Ejemplo: Dashboard con Foundation

```tsx
import {
  Container,
  Grid,
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  Heading1,
  BodyText,
  PrimaryButton,
} from '@/foundation/components';
import { Package, AlertTriangle, Plus } from 'lucide-react';

export function Dashboard() {
  return (
    <Container maxWidth="xl">
      <Flex justify="between" align="center" className="mb-8">
        <div>
          <Heading1 gutterBottom>Dashboard</Heading1>
          <BodyText color="text-secondary">
            Bienvenido al sistema de gestión de inventario
          </BodyText>
        </div>
        <PrimaryButton leftIcon={<Plus />} size="lg">
          Agregar Producto
        </PrimaryButton>
      </Flex>

      <Grid cols={3} gap="lg" className="mb-8">
        <StatCard
          title="Productos totales"
          value="247"
          icon={<Package size={20} />}
          color="primary"
        />
        <StatCard
          title="Stock bajo"
          value="12"
          icon={<AlertTriangle size={20} />}
          color="warning"
        />
      </Grid>
    </Container>
  );
}
```

## 📋 Checklist de Implementación

Al crear un nuevo componente:

- [ ] Usar design tokens para colores, espaciado, tipografía
- [ ] Implementar todas las variantes necesarias (size, variant, state)
- [ ] Incluir estados: hover, focus, active, disabled
- [ ] Agregar atributos ARIA apropiados
- [ ] Verificar contraste de color (WCAG AA)
- [ ] Hacer componente responsive
- [ ] Documentar props y uso
- [ ] Exportar desde `/foundation/components/index.ts`

## 🔄 Migración de Componentes Existentes

Para migrar componentes actuales al foundation:

1. Importar componentes foundation
2. Reemplazar elementos HTML con componentes foundation
3. Usar design tokens en lugar de valores hardcoded
4. Verificar accesibilidad
5. Probar responsive design

```tsx
// Antes
<div className="bg-[#76A9BB] text-white px-4 py-2 rounded-lg">
  Botón
</div>

// Después
import { PrimaryButton } from '@/foundation/components';
<PrimaryButton>Botón</PrimaryButton>
```

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2025
