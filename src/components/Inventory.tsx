import { useState } from "react";
import { Search, Edit, Trash2, Plus } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface InventoryProps {
  onAddProduct: () => void;
  onEditProduct: (id: string) => void;
}

export function Inventory({ onAddProduct, onEditProduct }: InventoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const products = [
    {
      id: "1",
      name: "Laptop Dell XPS 13",
      code: "LPT-001",
      category: "Electrónica",
      quantity: 3,
      status: "Bajo",
    },
    {
      id: "2",
      name: "Mouse Logitech MX",
      code: "ACC-015",
      category: "Accesorios",
      quantity: 0,
      status: "Agotado",
    },
    {
      id: "3",
      name: "Monitor LG 27\"",
      code: "MON-008",
      category: "Electrónica",
      quantity: 15,
      status: "Normal",
    },
    {
      id: "4",
      name: "Teclado Mecánico RGB",
      code: "ACC-022",
      category: "Accesorios",
      quantity: 2,
      status: "Bajo",
    },
    {
      id: "5",
      name: "Silla Ergonómica Pro",
      code: "MOB-045",
      category: "Mobiliario",
      quantity: 8,
      status: "Normal",
    },
    {
      id: "6",
      name: "Impresora HP LaserJet",
      code: "OFC-012",
      category: "Oficina",
      quantity: 5,
      status: "Normal",
    },
    {
      id: "7",
      name: "Webcam Logitech C920",
      code: "ACC-033",
      category: "Accesorios",
      quantity: 12,
      status: "Normal",
    },
    {
      id: "8",
      name: "Disco Duro Externo 2TB",
      code: "STR-019",
      category: "Almacenamiento",
      quantity: 1,
      status: "Bajo",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Agotado":
        return <Badge className="bg-destructive text-destructive-foreground">Agotado</Badge>;
      case "Bajo":
        return <Badge className="bg-[#FF8C42] text-white">Stock Bajo</Badge>;
      default:
        return <Badge className="bg-secondary text-secondary-foreground">Normal</Badge>;
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Inventario</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona todos tus productos
          </p>
        </div>
        <Button onClick={onAddProduct} className="bg-primary hover:bg-secondary">
          <Plus className="w-4 h-4 mr-2" />
          Agregar Producto
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Buscar por nombre o código..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-48 bg-card">
            <SelectValue placeholder="Filtrar categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorías</SelectItem>
            <SelectItem value="Electrónica">Electrónica</SelectItem>
            <SelectItem value="Accesorios">Accesorios</SelectItem>
            <SelectItem value="Mobiliario">Mobiliario</SelectItem>
            <SelectItem value="Oficina">Oficina</SelectItem>
            <SelectItem value="Almacenamiento">Almacenamiento</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-card rounded-lg shadow-md border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Producto</TableHead>
              <TableHead>Código</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Cantidad</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.name}</TableCell>
                <TableCell className="text-muted-foreground">{product.code}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>{getStatusBadge(product.status)}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditProduct(product.id)}
                      className="text-primary hover:text-secondary hover:bg-primary/10"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-between items-center text-muted-foreground">
        <p>Mostrando {filteredProducts.length} de {products.length} productos</p>
      </div>
    </div>
  );
}
