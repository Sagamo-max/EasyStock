# Guía de Migración al Foundation

Esta guía te ayudará a migrar los componentes existentes de EasyStock al nuevo sistema Foundation.

## 📋 Checklist de Migración

### Antes de empezar

- [ ] Familiarízate con el [README.md](./README.md)
- [ ] Revisa los [Patrones de Diseño](./DESIGN-PATTERNS.md)
- [ ] Explora el [Showcase Demo](./examples/ShowcaseDemo.tsx)
- [ ] Revisa los [Design Tokens](./design-tokens.ts)

### Por componente

- [ ] Identificar elementos que pueden reemplazarse con Foundation
- [ ] Importar componentes Foundation necesarios
- [ ] Reemplazar elementos HTML con componentes Foundation
- [ ] Usar design tokens en lugar de valores hardcoded
- [ ] Verificar accesibilidad (contraste, ARIA, keyboard)
- [ ] Probar responsive design
- [ ] Actualizar tests si existen

## 🔄 Ejemplos de Migración

### 1. Botones

#### ❌ Antes (sin Foundation)

```tsx
<button 
  onClick={handleClick}
  className="bg-[#76A9BB] hover:bg-[#2F6C82] text-white px-6 py-3 rounded-lg shadow-md transition-all"
>
  <Plus size={20} className="mr-2" />
  Agregar producto
</button>
```

#### ✅ Después (con Foundation)

```tsx
import { PrimaryButton } from '@/foundation/components';
import { Plus } from 'lucide-react';

<PrimaryButton 
  onClick={handleClick}
  leftIcon={<Plus size={20} />}
  size="lg"
>
  Agregar producto
</PrimaryButton>
```

**Beneficios:**
- Menos código repetitivo
- Estados (hover, focus, disabled) ya implementados
- Accesibilidad WCAG incluida
- Consistencia visual automática

---

### 2. Cards

#### ❌ Antes

```tsx
<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
  <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
    <h3 className="text-xl font-medium text-[#2F6C82]">
      Productos recientes
    </h3>
    <button className="text-[#76A9BB] hover:text-[#2F6C82]">
      Ver todos
    </button>
  </div>
  
  <div>
    {/* Contenido */}
  </div>
</div>
```

#### ✅ Después

```tsx
import { Card, CardHeader, CardTitle, CardContent, GhostButton } from '@/foundation/components';

<Card elevation="md" hover>
  <CardHeader divider>
    <Flex justify="between" align="center">
      <CardTitle>Productos recientes</CardTitle>
      <GhostButton onClick={handleViewAll}>
        Ver todos
      </GhostButton>
    </Flex>
  </CardHeader>
  
  <CardContent>
    {/* Contenido */}
  </CardContent>
</Card>
```

---

### 3. Inputs

#### ❌ Antes

```tsx
<div className="w-full">
  <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">
    Nombre del producto
    <span className="text-[#F44336] ml-1">*</span>
  </label>
  
  <div className="relative">
    <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
    <input
      type="text"
      className="w-full h-10 pl-10 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#76A9BB] focus:border-[#76A9BB]"
      placeholder="Ej: Arroz x 1kg"
    />
  </div>
  
  {error && (
    <p className="mt-1.5 text-sm text-[#F44336]">{error}</p>
  )}
</div>
```

#### ✅ Después

```tsx
import { Input } from '@/foundation/components';
import { Package } from 'lucide-react';

<Input
  label="Nombre del producto"
  placeholder="Ej: Arroz x 1kg"
  leftIcon={<Package size={18} />}
  error={error}
  required
  fullWidth
/>
```

---

### 4. Badges/Status

#### ❌ Antes

```tsx
const getStatusBadge = (status: string) => {
  const styles = {
    normal: "bg-green-100 text-green-700",
    bajo: "bg-orange-100 text-orange-700",
    agotado: "bg-red-100 text-red-700",
  };
  
  const labels = {
    normal: "Normal",
    bajo: "Bajo",
    agotado: "Agotado",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};
```

#### ✅ Después

```tsx
import { StatusBadge } from '@/foundation/components';

<StatusBadge status={status} />
```

---

### 5. Layouts

#### ❌ Antes

```tsx
<div className="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
    <div>
      <h1 className="text-3xl font-semibold text-[#2F6C82] mb-2">Dashboard</h1>
      <p className="text-gray-600">Bienvenido al sistema de gestión de inventario</p>
    </div>
    <button className="bg-[#76A9BB] text-white px-6 py-3 rounded-lg">
      Agregar
    </button>
  </div>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
    {/* Stats */}
  </div>
</div>
```

#### ✅ Después

```tsx
import { Container, Flex, Grid, Heading1, BodyText, PrimaryButton } from '@/foundation/components';

<Container maxWidth="xl" className="py-6 sm:py-8">
  <Flex justify="between" align="start" className="mb-6 sm:mb-8 flex-col sm:flex-row">
    <div>
      <Heading1 gutterBottom color="secondary">Dashboard</Heading1>
      <BodyText color="text-secondary">
        Bienvenido al sistema de gestión de inventario
      </BodyText>
    </div>
    <PrimaryButton>Agregar</PrimaryButton>
  </Flex>
  
  <Grid cols={3} gap="lg">
    {/* Stats */}
  </Grid>
</Container>
```

---

### 6. Typography

#### ❌ Antes

```tsx
<h1 className="text-3xl font-semibold text-[#2F6C82] mb-2">
  Dashboard
</h1>
<p className="text-gray-600">
  Descripción
</p>
<span className="text-xs text-gray-500">
  Nota: información adicional
</span>
```

#### ✅ Después

```tsx
import { Heading1, BodyText, Caption } from '@/foundation/components';

<Heading1 gutterBottom color="secondary">
  Dashboard
</Heading1>
<BodyText color="text-secondary">
  Descripción
</BodyText>
<Caption>
  Nota: información adicional
</Caption>
```

---

### 7. Alertas

#### ❌ Antes

```tsx
{showSuccess && (
  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
    <CheckCircle size={20} className="text-green-600" />
    <div>
      <h4 className="font-semibold text-green-800 mb-1">¡Éxito!</h4>
      <p className="text-sm text-green-900">
        El producto se ha guardado correctamente.
      </p>
    </div>
    <button onClick={handleClose}>
      <X size={18} />
    </button>
  </div>
)}
```

#### ✅ Después

```tsx
import { SuccessAlert } from '@/foundation/components';

{showSuccess && (
  <SuccessAlert 
    title="¡Éxito!" 
    dismissible 
    onDismiss={handleClose}
  >
    El producto se ha guardado correctamente.
  </SuccessAlert>
)}
```

---

## 🎨 Uso de Design Tokens

### Colores

#### ❌ Evitar valores hardcoded

```tsx
// No hacer esto
<div className="bg-[#76A9BB] text-[#4A4A4A]">
```

#### ✅ Usar componentes Foundation

```tsx
// Hacer esto - los componentes ya usan los tokens
import { Card } from '@/foundation/components';
<Card>Contenido</Card>
```

#### ✅ O usar tokens directamente cuando sea necesario

```tsx
import { designTokens } from '@/foundation/design-tokens';

const styles = {
  backgroundColor: designTokens.colors.primary[400],
  color: designTokens.colors.neutral[600],
};
```

### Espaciado

```tsx
// ❌ Evitar
<div className="mb-8 px-6">

// ✅ Usar Stack o design tokens
import { Stack } from '@/foundation/components';

<Stack spacing="lg">  // 24px basado en design tokens
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>
```

---

## 📝 Orden de Migración Recomendado

### Fase 1: Componentes Base (Prioridad Alta)
1. ✅ Dashboard.tsx - **Ya migrado**
2. [ ] LoginPage.tsx
3. [ ] Header.tsx
4. [ ] Sidebar.tsx

### Fase 2: Formularios (Prioridad Alta)
5. [ ] ProductForm.tsx
6. [ ] ForgotPasswordPage.tsx

### Fase 3: Páginas de Contenido (Prioridad Media)
7. [ ] InventoryPage.tsx
8. [ ] AlertsPage.tsx
9. [ ] ReportsPage.tsx
10. [ ] SettingsPage.tsx

### Fase 4: Componentes Auxiliares (Prioridad Baja)
11. [ ] Cualquier componente custom adicional

---

## 🧪 Testing Post-Migración

### Checklist de Pruebas

#### Visual
- [ ] Los colores coinciden con la paleta de EasyStock
- [ ] El espaciado es consistente
- [ ] Las sombras y bordes se ven correctos
- [ ] Los estados hover/focus funcionan

#### Responsive
- [ ] Móvil (< 640px)
- [ ] Tablet (768px - 1023px)
- [ ] Desktop (> 1024px)

#### Accesibilidad
- [ ] Contraste WCAG AA (usar DevTools)
- [ ] Navegación por teclado (Tab, Enter, Escape)
- [ ] Screen reader (NVDA/VoiceOver)
- [ ] ARIA labels presentes y correctos

#### Funcionalidad
- [ ] Todos los event handlers funcionan
- [ ] Estados de loading/error se muestran correctamente
- [ ] Validaciones de formularios funcionan
- [ ] Navegación entre páginas funciona

---

## 🚀 Tips de Migración

### 1. Migrar componente por componente
No intentes migrar toda la aplicación de una vez. Hazlo gradualmente.

### 2. Mantener funcionalidad
La migración no debe romper funcionalidad existente. Si un componente funciona, la migración solo debe mejorar su apariencia y accesibilidad.

### 3. Usar imports de barril
```tsx
// ✅ Bueno - un solo import
import { Button, Input, Card } from '@/foundation/components';

// ❌ Evitar - múltiples imports
import { Button } from '@/foundation/components/Button';
import { Input } from '@/foundation/components/Input';
import { Card } from '@/foundation/components/Card';
```

### 4. Mantener props personalizadas
Si un componente necesita props específicas, puedes extender los componentes foundation:

```tsx
import { Button, ButtonProps } from '@/foundation/components';

interface CustomButtonProps extends ButtonProps {
  customProp?: string;
}

export function CustomButton({ customProp, ...props }: CustomButtonProps) {
  // Lógica custom
  return <Button {...props} />;
}
```

### 5. Composición sobre configuración
Cuando sea posible, componer componentes en lugar de agregar muchos props:

```tsx
// ✅ Bueno - Composición
<Card>
  <CardHeader>
    <Flex justify="between">
      <CardTitle>Título</CardTitle>
      <Button>Acción</Button>
    </Flex>
  </CardHeader>
  <CardContent>
    Contenido
  </CardContent>
</Card>

// ❌ Evitar - Muchas props
<Card 
  title="Título"
  headerAction={<Button>Acción</Button>}
  content="Contenido"
  showDivider
  elevation="md"
/>
```

---

## 📞 Soporte

Si encuentras problemas durante la migración:

1. Revisa el [README.md](./README.md) para documentación de componentes
2. Consulta [DESIGN-PATTERNS.md](./DESIGN-PATTERNS.md) para patrones específicos
3. Revisa los ejemplos en `/foundation/examples/`
4. Inspecciona el código de los componentes Foundation

---

## ✅ Ejemplo Completo de Migración

### Archivo Original: AlertsPage.tsx (antes)

```tsx
import { AlertCircle, AlertTriangle } from "lucide-react";

export function AlertsPage() {
  const alerts = [
    { product: "Arroz x 500g", stock: 3, status: "bajo" },
    { product: "Papel Higiénico x4", stock: 0, status: "agotado" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-[#2F6C82] mb-6">Alertas de Inventario</h1>
      
      <div className="space-y-4">
        {alerts.map((alert, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 flex gap-3"
          >
            <AlertTriangle className="text-orange-600" />
            <div>
              <h4 className="font-semibold mb-1">{alert.product}</h4>
              <p className="text-sm text-gray-600">Stock: {alert.stock}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Archivo Migrado: AlertsPage.tsx (después)

```tsx
import { AlertCircle, AlertTriangle } from "lucide-react";
import {
  Container,
  Stack,
  Heading1,
  Card,
  Flex,
  BodyText,
  Caption,
  WarningBadge,
  DangerBadge,
} from "../foundation/components";

export function AlertsPage() {
  const alerts = [
    { product: "Arroz x 500g", stock: 3, status: "bajo" as const },
    { product: "Papel Higiénico x4", stock: 0, status: "agotado" as const },
  ];

  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      <Heading1 gutterBottom color="secondary">
        Alertas de Inventario
      </Heading1>
      
      <Stack spacing="md">
        {alerts.map((alert, index) => (
          <Card key={index} elevation="md" hover>
            <Flex gap="md" align="start">
              <div className={alert.status === 'bajo' ? 'text-orange-600' : 'text-red-600'}>
                <AlertTriangle size={24} />
              </div>
              <div className="flex-1">
                <BodyText weight="semibold" gutterBottom>
                  {alert.product}
                </BodyText>
                <Caption>Stock disponible: {alert.stock} unidades</Caption>
                <div className="mt-2">
                  {alert.status === 'bajo' ? (
                    <WarningBadge dot>Stock Bajo</WarningBadge>
                  ) : (
                    <DangerBadge dot>Agotado</DangerBadge>
                  )}
                </div>
              </div>
            </Flex>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
```

**Mejoras obtenidas:**
- ✅ Usa componentes Foundation estandarizados
- ✅ Mejor accesibilidad (ARIA, semántica)
- ✅ Responsive design automático
- ✅ Consistencia visual con el resto de la app
- ✅ Menos código CSS custom
- ✅ Más fácil de mantener

---

**Última actualización**: Diciembre 2025  
**Versión**: 1.0.0
