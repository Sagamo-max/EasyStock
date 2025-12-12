import { Package, AlertTriangle, XCircle, Plus } from "lucide-react";
import {
  Container,
  Grid,
  Flex,
  StatCard,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Heading1,
  BodyText,
  PrimaryButton,
  GhostButton,
  StatusBadge,
} from "../foundation/components";

interface DashboardProps {
  onNavigate: (page: string) => void;
  onAddProduct: () => void;
}

export function Dashboard({ onNavigate, onAddProduct }: DashboardProps) {
  const recentProducts = [
    { name: "Aceite Vegetal 1L", code: "AB-001", stock: 15, status: "normal" as const },
    { name: "Arroz x 500g", code: "GR-042", stock: 3, status: "bajo" as const },
    { name: "Papel Higiénico x4", code: "AS-089", stock: 0, status: "agotado" as const },
    { name: "Azúcar x 1Kg", code: "AB-023", stock: 8, status: "normal" as const },
    { name: "Leche Entera 1L", code: "LA-015", stock: 2, status: "bajo" as const },
  ];

  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      {/* Header Section */}
      <Flex justify="between" align="start" gap="md" className="mb-6 sm:mb-8 flex-col sm:flex-row">
        <div>
          <Heading1 gutterBottom color="secondary">Dashboard</Heading1>
          <BodyText color="text-secondary">
            Bienvenido al sistema de gestión de inventario
          </BodyText>
        </div>
        <PrimaryButton 
          onClick={onAddProduct}
          leftIcon={<Plus size={20} />}
          size="lg"
          className="w-full sm:w-auto"
        >
          Agregar producto
        </PrimaryButton>
      </Flex>

      {/* Stats Grid */}
      <Grid cols={3} gap="lg" className="mb-6 sm:mb-8">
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
        <StatCard
          title="Agotados"
          value="5"
          icon={<XCircle size={20} />}
          color="danger"
        />
      </Grid>

      {/* Recent Products Table */}
      <Card elevation="md" padding="none">
        <CardHeader divider className="px-4 sm:px-6 pt-4 sm:pt-6">
          <Flex justify="between" align="center" className="flex-col sm:flex-row gap-3">
            <CardTitle>Productos recientes</CardTitle>
            <GhostButton 
              onClick={() => onNavigate('inventory')}
              className="w-full sm:w-auto"
            >
              Ver todos
            </GhostButton>
          </Flex>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Producto</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Código</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600 hidden sm:table-cell">Stock</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentProducts.map((product, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 sm:px-6 py-4 text-sm sm:text-base">{product.name}</td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600 text-sm">{product.code}</td>
                    <td className="px-4 sm:px-6 py-4 hidden sm:table-cell">{product.stock}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <StatusBadge status={product.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </Container>
  );
}