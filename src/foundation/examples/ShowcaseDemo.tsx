import React from 'react';
import {
  Container,
  Grid,
  Stack,
  Flex,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  StatCard,
  Typography,
  Heading1,
  Heading2,
  Heading3,
  BodyText,
  Caption,
  Button,
  PrimaryButton,
  SecondaryButton,
  OutlineButton,
  GhostButton,
  DangerButton,
  Input,
  Badge,
  SuccessBadge,
  WarningBadge,
  DangerBadge,
  InfoBadge,
  StatusBadge,
  Alert,
  SuccessAlert,
  InfoAlert,
  WarningAlert,
  DangerAlert,
} from '../components';
import { 
  Package, 
  Plus, 
  Search, 
  Trash2, 
  Edit, 
  Download,
  AlertTriangle,
  XCircle,
  TrendingUp,
} from 'lucide-react';

/**
 * Showcase de todos los componentes del Foundation
 * Para testing y documentación visual
 */

export function ShowcaseDemo() {
  return (
    <Container maxWidth="xl" className="py-8">
      <Stack spacing="xl">
        {/* Header */}
        <div className="text-center">
          <Heading1 gutterBottom color="secondary">
            EasyStock Foundation Showcase
          </Heading1>
          <BodyText color="text-secondary">
            Demostración de todos los componentes estandarizados del sistema de diseño
          </BodyText>
        </div>

        {/* Typography Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Tipografía</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="md">
              <div>
                <Caption className="mb-2">variant="h1"</Caption>
                <Heading1>Heading 1 - Sistema de Inventario</Heading1>
              </div>
              <div>
                <Caption className="mb-2">variant="h2"</Caption>
                <Heading2>Heading 2 - Dashboard Principal</Heading2>
              </div>
              <div>
                <Caption className="mb-2">variant="h3"</Caption>
                <Heading3>Heading 3 - Productos Recientes</Heading3>
              </div>
              <div>
                <Caption className="mb-2">variant="body1"</Caption>
                <BodyText>
                  Body Text - Este es un texto de párrafo normal que se utiliza para el contenido principal 
                  de la aplicación. Tiene un line-height de 1.75 para mejor legibilidad.
                </BodyText>
              </div>
              <div>
                <Caption>Caption - Texto pequeño para notas y metadatos</Caption>
              </div>
              <div>
                <Typography variant="overline">Overline Text - Etiquetas superiores</Typography>
              </div>
            </Stack>
          </CardContent>
        </Card>

        {/* Buttons Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Botones</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="lg">
              {/* Size variants */}
              <div>
                <Caption className="mb-3">Tamaños</Caption>
                <Flex gap="md" className="flex-wrap">
                  <PrimaryButton size="sm">Small</PrimaryButton>
                  <PrimaryButton size="md">Medium</PrimaryButton>
                  <PrimaryButton size="lg">Large</PrimaryButton>
                </Flex>
              </div>

              {/* Variant types */}
              <div>
                <Caption className="mb-3">Variantes</Caption>
                <Flex gap="md" className="flex-wrap">
                  <PrimaryButton leftIcon={<Plus size={18} />}>Primary</PrimaryButton>
                  <SecondaryButton leftIcon={<Package size={18} />}>Secondary</SecondaryButton>
                  <OutlineButton leftIcon={<Search size={18} />}>Outline</OutlineButton>
                  <GhostButton leftIcon={<Edit size={18} />}>Ghost</GhostButton>
                  <DangerButton leftIcon={<Trash2 size={18} />}>Danger</DangerButton>
                  <Button variant="success" leftIcon={<Download size={18} />}>Success</Button>
                </Flex>
              </div>

              {/* States */}
              <div>
                <Caption className="mb-3">Estados</Caption>
                <Flex gap="md" className="flex-wrap">
                  <PrimaryButton>Normal</PrimaryButton>
                  <PrimaryButton loading>Loading</PrimaryButton>
                  <PrimaryButton disabled>Disabled</PrimaryButton>
                </Flex>
              </div>

              {/* Full width */}
              <div>
                <Caption className="mb-3">Full Width</Caption>
                <PrimaryButton fullWidth leftIcon={<Plus size={18} />}>
                  Agregar Producto
                </PrimaryButton>
              </div>
            </Stack>
          </CardContent>
        </Card>

        {/* Inputs Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Campos de Entrada</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="lg">
              <Grid cols={2} gap="lg">
                <Input
                  label="Nombre del producto"
                  placeholder="Ej: Arroz x 1kg"
                  leftIcon={<Package size={18} />}
                  helperText="Ingrese el nombre completo"
                  fullWidth
                />
                <Input
                  label="Código"
                  placeholder="GR-042"
                  required
                  leftIcon={<Search size={18} />}
                  fullWidth
                />
              </Grid>

              <Grid cols={3} gap="lg">
                <Input
                  label="Tamaño Small"
                  size="sm"
                  placeholder="Small input"
                  fullWidth
                />
                <Input
                  label="Tamaño Medium (default)"
                  size="md"
                  placeholder="Medium input"
                  fullWidth
                />
                <Input
                  label="Tamaño Large"
                  size="lg"
                  placeholder="Large input"
                  fullWidth
                />
              </Grid>

              <Input
                label="Campo con error"
                error="Este campo es obligatorio"
                placeholder="Campo inválido"
                fullWidth
              />
            </Stack>
          </CardContent>
        </Card>

        {/* Badges Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Badges & Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="lg">
              <div>
                <Caption className="mb-3">Variantes de Badge</Caption>
                <Flex gap="md" className="flex-wrap">
                  <SuccessBadge>Success</SuccessBadge>
                  <WarningBadge>Warning</WarningBadge>
                  <DangerBadge>Danger</DangerBadge>
                  <InfoBadge>Info</InfoBadge>
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="primary">Primary</Badge>
                </Flex>
              </div>

              <div>
                <Caption className="mb-3">Badges con dot</Caption>
                <Flex gap="md" className="flex-wrap">
                  <SuccessBadge dot>Activo</SuccessBadge>
                  <WarningBadge dot>Pendiente</WarningBadge>
                  <DangerBadge dot>Inactivo</DangerBadge>
                </Flex>
              </div>

              <div>
                <Caption className="mb-3">Status Badges (Inventario)</Caption>
                <Flex gap="md" className="flex-wrap">
                  <StatusBadge status="normal" size="sm" />
                  <StatusBadge status="bajo" size="md" />
                  <StatusBadge status="agotado" size="lg" />
                </Flex>
              </div>

              <div>
                <Caption className="mb-3">Tamaños</Caption>
                <Flex gap="md" align="center" className="flex-wrap">
                  <Badge variant="primary" size="sm">Small</Badge>
                  <Badge variant="primary" size="md">Medium</Badge>
                  <Badge variant="primary" size="lg">Large</Badge>
                </Flex>
              </div>
            </Stack>
          </CardContent>
        </Card>

        {/* Alerts Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Alertas</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="md">
              <SuccessAlert title="¡Éxito!" dismissible>
                El producto se ha guardado correctamente en el inventario.
              </SuccessAlert>

              <InfoAlert title="Información">
                El sistema se actualizará el próximo lunes a las 2:00 AM.
              </InfoAlert>

              <WarningAlert title="Advertencia" dismissible>
                Hay 12 productos con stock bajo. Considere realizar un pedido.
              </WarningAlert>

              <DangerAlert title="Error">
                No se pudo conectar con el servidor. Verifique su conexión a internet.
              </DangerAlert>

              <Alert variant="info" icon={false}>
                Alerta sin ícono para mensajes simples.
              </Alert>
            </Stack>
          </CardContent>
        </Card>

        {/* Cards Section */}
        <div>
          <Heading2 className="mb-6" color="secondary">Cards & Layouts</Heading2>
          
          <Stack spacing="lg">
            {/* Stat Cards */}
            <div>
              <Caption className="mb-3">Stat Cards</Caption>
              <Grid cols={4} gap="lg">
                <StatCard
                  title="Total Productos"
                  value="247"
                  icon={<Package size={20} />}
                  color="primary"
                />
                <StatCard
                  title="Stock Bajo"
                  value="12"
                  icon={<AlertTriangle size={20} />}
                  color="warning"
                  trend={{ value: "+3%", isPositive: false }}
                />
                <StatCard
                  title="Agotados"
                  value="5"
                  icon={<XCircle size={20} />}
                  color="danger"
                  trend={{ value: "-2", isPositive: true }}
                />
                <StatCard
                  title="Ventas"
                  value="$45K"
                  icon={<TrendingUp size={20} />}
                  color="success"
                  trend={{ value: "+12%", isPositive: true }}
                />
              </Grid>
            </div>

            {/* Card Elevations */}
            <div>
              <Caption className="mb-3">Elevaciones de Card</Caption>
              <Grid cols={4} gap="lg">
                <Card elevation="none" padding="md">
                  <BodyText align="center">None</BodyText>
                </Card>
                <Card elevation="sm" padding="md">
                  <BodyText align="center">Small</BodyText>
                </Card>
                <Card elevation="md" padding="md">
                  <BodyText align="center">Medium</BodyText>
                </Card>
                <Card elevation="lg" padding="md" hover>
                  <BodyText align="center">Large + Hover</BodyText>
                </Card>
              </Grid>
            </div>
          </Stack>
        </div>

        {/* Layout Section */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Layout Components</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack spacing="lg">
              {/* Stack */}
              <div>
                <Caption className="mb-3">Stack (Vertical Layout)</Caption>
                <Card padding="md" elevation="sm">
                  <Stack spacing="sm">
                    <div className="bg-[#E8F4F8] p-3 rounded">Item 1</div>
                    <div className="bg-[#E8F4F8] p-3 rounded">Item 2</div>
                    <div className="bg-[#E8F4F8] p-3 rounded">Item 3</div>
                  </Stack>
                </Card>
              </div>

              {/* Flex */}
              <div>
                <Caption className="mb-3">Flex (Horizontal Layout)</Caption>
                <Card padding="md" elevation="sm">
                  <Flex justify="between" align="center">
                    <div className="bg-[#E8F4F8] p-3 rounded flex-1 mr-2">Left</div>
                    <div className="bg-[#E8F4F8] p-3 rounded flex-1 mx-2">Center</div>
                    <div className="bg-[#E8F4F8] p-3 rounded flex-1 ml-2">Right</div>
                  </Flex>
                </Card>
              </div>

              {/* Grid */}
              <div>
                <Caption className="mb-3">Grid (Responsive 3 columnas)</Caption>
                <Card padding="md" elevation="sm">
                  <Grid cols={3} gap="md">
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <div key={num} className="bg-[#E8F4F8] p-4 rounded text-center">
                        {num}
                      </div>
                    ))}
                  </Grid>
                </Card>
              </div>
            </Stack>
          </CardContent>
        </Card>

        {/* Color Palette */}
        <Card elevation="md">
          <CardHeader divider>
            <CardTitle>Paleta de Colores</CardTitle>
          </CardHeader>
          <CardContent>
            <Grid cols={4} gap="md">
              <div className="text-center">
                <div className="w-full h-20 bg-[#76A9BB] rounded-lg mb-2" />
                <Caption>Primary</Caption>
                <Caption className="text-gray-500">#76A9BB</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#2F6C82] rounded-lg mb-2" />
                <Caption>Secondary</Caption>
                <Caption className="text-gray-500">#2F6C82</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#4CAF50] rounded-lg mb-2" />
                <Caption>Success</Caption>
                <Caption className="text-gray-500">#4CAF50</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#FF9800] rounded-lg mb-2" />
                <Caption>Warning</Caption>
                <Caption className="text-gray-500">#FF9800</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#F44336] rounded-lg mb-2" />
                <Caption>Danger</Caption>
                <Caption className="text-gray-500">#F44336</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#2196F3] rounded-lg mb-2" />
                <Caption>Info</Caption>
                <Caption className="text-gray-500">#2196F3</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#607D8B] rounded-lg mb-2" />
                <Caption>Accent</Caption>
                <Caption className="text-gray-500">#607D8B</Caption>
              </div>
              <div className="text-center">
                <div className="w-full h-20 bg-[#F7F9FB] rounded-lg mb-2 border-2 border-gray-200" />
                <Caption>Background</Caption>
                <Caption className="text-gray-500">#F7F9FB</Caption>
              </div>
            </Grid>
          </CardContent>
        </Card>

        {/* Footer */}
        <Card padding="md" elevation="sm" className="text-center">
          <BodyText color="text-secondary">
            EasyStock Foundation v1.0.0 - Sistema de diseño estandarizado
          </BodyText>
          <Caption className="mt-2">
            Material Design • Bootstrap • WCAG 2.1 AA
          </Caption>
        </Card>
      </Stack>
    </Container>
  );
}
