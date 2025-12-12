import { useState } from "react";
import { X, Save } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  PrimaryButton,
  OutlineButton,
  Input,
  GhostButton,
} from "../foundation/components";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface ProductFormProps {
  product?: any;
  onClose: () => void;
  onSave: () => void;
}

export function ProductForm({ product, onClose, onSave }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    code: product?.code || "",
    category: product?.category || "",
    quantity: product?.quantity || "",
    price: product?.price || "",
    minStock: "",
    supplier: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card elevation="lg" padding="none">
          <CardHeader divider className="sticky top-0 bg-white z-10 rounded-t-xl px-6 pt-6">
            <div className="flex items-center justify-between">
              <CardTitle>
                {product ? "Editar producto" : "Agregar nuevo producto"}
              </CardTitle>
              <GhostButton
                size="sm"
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </GhostButton>
            </div>
          </CardHeader>
          
          <CardContent className="px-6 pb-6">
            <form onSubmit={handleSubmit} className="space-y-6 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Input
                    type="text"
                    label="Nombre del producto"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Ej: Aceite Vegetal 1L"
                    size="lg"
                    fullWidth
                    required
                  />
                </div>

                <Input
                  type="text"
                  label="Código"
                  value={formData.code}
                  onChange={(e) => handleChange("code", e.target.value)}
                  placeholder="Ej: AB-001"
                  size="lg"
                  fullWidth
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-[#4A4A4A] mb-1.5">
                    Categoría <span className="text-[#F44336]">*</span>
                  </label>
                  <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                    <SelectTrigger className="h-12 rounded-lg border-gray-300">
                      <SelectValue placeholder="Selecciona categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Abarrotes">Abarrotes</SelectItem>
                      <SelectItem value="Granos">Granos</SelectItem>
                      <SelectItem value="Aseo hogar">Aseo hogar</SelectItem>
                      <SelectItem value="Lácteos">Lácteos</SelectItem>
                      <SelectItem value="Bebidas">Bebidas</SelectItem>
                      <SelectItem value="Aseo personal">Aseo personal</SelectItem>
                      <SelectItem value="Panadería">Panadería</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Input
                  type="number"
                  label="Cantidad"
                  value={formData.quantity}
                  onChange={(e) => handleChange("quantity", e.target.value)}
                  placeholder="0"
                  size="lg"
                  fullWidth
                  required
                  min="0"
                />

                <Input
                  type="text"
                  label="Precio"
                  value={formData.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                  placeholder="$0.00"
                  size="lg"
                  fullWidth
                  required
                />

                <Input
                  type="number"
                  label="Stock mínimo"
                  value={formData.minStock}
                  onChange={(e) => handleChange("minStock", e.target.value)}
                  placeholder="0"
                  size="lg"
                  fullWidth
                  required
                  min="0"
                />

                <div className="md:col-span-2">
                  <Input
                    type="text"
                    label="Proveedor"
                    value={formData.supplier}
                    onChange={(e) => handleChange("supplier", e.target.value)}
                    placeholder="Nombre del proveedor"
                    size="lg"
                    fullWidth
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t border-gray-200">
                <OutlineButton
                  type="button"
                  onClick={onClose}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Cancelar
                </OutlineButton>
                <PrimaryButton
                  type="submit"
                  size="lg"
                  leftIcon={<Save size={20} />}
                  className="w-full sm:w-auto"
                >
                  Guardar producto
                </PrimaryButton>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}