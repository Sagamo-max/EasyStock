import { useState } from "react";
import { Edit, Trash2, Search, Plus } from "lucide-react";
import {
  Container,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Heading1,
  BodyText,
  PrimaryButton,
  GhostButton,
  Input,
  StatusBadge,
} from "../foundation/components";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface InventoryPageProps {
  onAddProduct: () => void;
  onEditProduct: (product: any) => void;
}

export function InventoryPage({ onAddProduct, onEditProduct }: InventoryPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const products = [
    { id: 1, name: "Aceite Vegetal 1L", code: "AB-001", category: "Abarrotes", quantity: 15, status: "normal" as const, price: "$4.50" },
    { id: 2, name: "Arroz x 500g", code: "GR-042", category: "Granos", quantity: 3, status: "bajo" as const, price: "$2.20" },
    { id: 3, name: "Papel Higiénico x4", code: "AS-089", category: "Aseo hogar", quantity: 0, status: "agotado" as const, price: "$5.99" },
    { id: 4, name: "Azúcar x 1Kg", code: "AB-023", category: "Abarrotes", quantity: 8, status: "normal" as const, price: "$2.80" },
    { id: 5, name: "Leche Entera 1L", code: "LA-015", category: "Lácteos", quantity: 2, status: "bajo" as const, price: "$3.50" },
    { id: 6, name: "Detergente 500g", code: "AS-067", category: "Aseo hogar", quantity: 12, status: "normal" as const, price: "$6.20" },
    { id: 7, name: "Café Molido 250g", code: "BE-034", category: "Bebidas", quantity: 0, status: "agotado" as const, price: "$8.50" },
    { id: 8, name: "Pasta Espagueti 500g", code: "AB-091", category: "Abarrotes", quantity: 20, status: "normal" as const, price: "$1.80" },
    { id: 9, name: "Atún en Lata", code: "AB-105", category: "Abarrotes", quantity: 18, status: "normal" as const, price: "$2.50" },
    { id: 10, name: "Jabón de Baño x3", code: "AP-034", category: "Aseo personal", quantity: 5, status: "bajo" as const, price: "$4.20" },
    { id: 11, name: "Frijol x 500g", code: "GR-056", category: "Granos", quantity: 14, status: "normal" as const, price: "$2.60" },
    { id: 12, name: "Galletas Saladas", code: "AB-078", category: "Abarrotes", quantity: 22, status: "normal" as const, price: "$1.50" },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6 sm:mb-8">
        <div>
          <Heading1 gutterBottom color="secondary">Inventario</Heading1>
          <BodyText color="text-secondary">Administra tus productos</BodyText>
        </div>
        <PrimaryButton 
          onClick={onAddProduct}
          leftIcon={<Plus size={20} />}
          size="lg"
          className="w-full sm:w-auto"
        >
          Agregar producto
        </PrimaryButton>
      </div>

      {/* Search and Filter Card */}
      <Card elevation="md" padding="md" className="mb-6">
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Buscar producto o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search size={20} />}
              size="lg"
              fullWidth
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-64 h-12 rounded-lg border-gray-300">
              <SelectValue placeholder="Categoría" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las categorías</SelectItem>
              <SelectItem value="Abarrotes">Abarrotes</SelectItem>
              <SelectItem value="Granos">Granos</SelectItem>
              <SelectItem value="Aseo hogar">Aseo hogar</SelectItem>
              <SelectItem value="Lácteos">Lácteos</SelectItem>
              <SelectItem value="Bebidas">Bebidas</SelectItem>
              <SelectItem value="Aseo personal">Aseo personal</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Products Table Card */}
      <Card elevation="md" padding="none">
        <CardHeader divider className="px-4 sm:px-6 pt-4 sm:pt-6">
          <CardTitle>Productos ({filteredProducts.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Producto</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600 hidden md:table-cell">Código</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600 hidden lg:table-cell">Categoría</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600 hidden sm:table-cell">Cantidad</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600 hidden xl:table-cell">Precio</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Estado</th>
                  <th className="px-4 sm:px-6 py-4 text-left text-sm text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 sm:px-6 py-4 text-sm sm:text-base">{product.name}</td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600 text-sm hidden md:table-cell">{product.code}</td>
                    <td className="px-4 sm:px-6 py-4 text-gray-600 text-sm hidden lg:table-cell">{product.category}</td>
                    <td className="px-4 sm:px-6 py-4 hidden sm:table-cell">{product.quantity}</td>
                    <td className="px-4 sm:px-6 py-4 hidden xl:table-cell">{product.price}</td>
                    <td className="px-4 sm:px-6 py-4">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex gap-2">
                        <GhostButton
                          size="sm"
                          onClick={() => onEditProduct(product)}
                          className="text-[#76A9BB] hover:text-[#2F6C82]"
                        >
                          <Edit size={18} />
                        </GhostButton>
                        <GhostButton
                          size="sm"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </GhostButton>
                      </div>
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