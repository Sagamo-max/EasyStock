import React, { useState } from 'react';
import {
  Container,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  Stack,
  Flex,
  Input,
  PrimaryButton,
  OutlineButton,
  Alert,
  Heading2,
  BodyText,
} from '../components';
import { Package, DollarSign, Hash, Search } from 'lucide-react';

/**
 * Ejemplo de formulario usando EasyStock Foundation
 * Demuestra el uso de componentes estandarizados con validación y accesibilidad
 */

export function FormExample() {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    price: '',
    stock: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre del producto es obligatorio';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'El código del producto es obligatorio';
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'El precio debe ser mayor a 0';
    }

    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'El stock debe ser un número válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulación de guardado
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setShowSuccess(true);
    
    // Reset form
    setFormData({ name: '', code: '', price: '', stock: '' });
    
    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <Container maxWidth="md" className="py-8">
      <Stack spacing="lg">
        {/* Header */}
        <div>
          <Heading2 gutterBottom color="secondary">
            Ejemplo de Formulario
          </Heading2>
          <BodyText color="text-secondary">
            Este ejemplo demuestra el uso de componentes foundation con validación y estados.
          </BodyText>
        </div>

        {/* Success Alert */}
        {showSuccess && (
          <Alert
            variant="success"
            title="¡Éxito!"
            dismissible
            onDismiss={() => setShowSuccess(false)}
          >
            El producto se ha guardado correctamente.
          </Alert>
        )}

        {/* Form Card */}
        <Card elevation="md">
          <form onSubmit={handleSubmit}>
            <CardHeader divider>
              <CardTitle>Agregar Producto</CardTitle>
            </CardHeader>

            <CardContent>
              <Stack spacing="lg">
                {/* Product Name */}
                <Input
                  label="Nombre del producto"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ej: Arroz x 1kg"
                  error={errors.name}
                  required
                  leftIcon={<Package size={18} />}
                  size="lg"
                  fullWidth
                />

                {/* Product Code */}
                <Input
                  label="Código del producto"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="Ej: GR-042"
                  error={errors.code}
                  required
                  leftIcon={<Hash size={18} />}
                  size="lg"
                  fullWidth
                />

                {/* Price and Stock in a row */}
                <Flex gap="md" className="flex-col sm:flex-row">
                  <Input
                    label="Precio"
                    name="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    error={errors.price}
                    required
                    leftIcon={<DollarSign size={18} />}
                    size="lg"
                    fullWidth
                    helperText="Precio en pesos"
                  />

                  <Input
                    label="Stock"
                    name="stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="0"
                    error={errors.stock}
                    required
                    leftIcon={<Search size={18} />}
                    size="lg"
                    fullWidth
                    helperText="Cantidad disponible"
                  />
                </Flex>

                {/* Info Alert */}
                <Alert variant="info" icon={false}>
                  <BodyText className="text-sm">
                    Todos los campos marcados con <span className="text-red-600">*</span> son obligatorios.
                  </BodyText>
                </Alert>
              </Stack>
            </CardContent>

            <CardFooter divider>
              <Flex justify="end" gap="md" className="flex-col sm:flex-row">
                <OutlineButton 
                  type="button" 
                  size="lg"
                  fullWidth
                  className="sm:w-auto"
                  onClick={() => setFormData({ name: '', code: '', price: '', stock: '' })}
                >
                  Cancelar
                </OutlineButton>
                <PrimaryButton 
                  type="submit" 
                  size="lg"
                  loading={isLoading}
                  fullWidth
                  className="sm:w-auto"
                >
                  Guardar Producto
                </PrimaryButton>
              </Flex>
            </CardFooter>
          </form>
        </Card>

        {/* Form State Info */}
        <Card padding="md" elevation="sm">
          <Stack spacing="sm">
            <BodyText weight="semibold">Estado del formulario:</BodyText>
            <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
              {JSON.stringify(formData, null, 2)}
            </pre>
          </Stack>
        </Card>
      </Stack>
    </Container>
  );
}
