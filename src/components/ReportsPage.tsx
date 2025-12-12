import {
  Container,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Heading1,
  Heading3,
  BodyText,
  PrimaryButton,
} from "../foundation/components";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, TrendingUp, Package, DollarSign } from "lucide-react";

export function ReportsPage() {
  const topSellingData = [
    { name: "Aceite Vegetal", sales: 45 },
    { name: "Arroz", sales: 38 },
    { name: "Azúcar", sales: 32 },
    { name: "Papel Higiénico", sales: 28 },
    { name: "Detergente", sales: 25 },
    { name: "Leche", sales: 18 },
  ];

  const categoryData = [
    { name: "Abarrotes", value: 35, color: "#76A9BB" },
    { name: "Granos", value: 22, color: "#2F6C82" },
    { name: "Aseo hogar", value: 18, color: "#607D8B" },
    { name: "Lácteos", value: 15, color: "#FF9800" },
    { name: "Bebidas", value: 10, color: "#F44336" },
  ];

  const lowRotationData = [
    { name: "Sal de Mesa", quantity: 45 },
    { name: "Vinagre", quantity: 38 },
    { name: "Bicarbonato", quantity: 35 },
    { name: "Gelatina", quantity: 30 },
    { name: "Colorante", quantity: 25 },
  ];

  const stats = [
    {
      title: "Ingresos del mes",
      value: "$45,230",
      icon: DollarSign,
      color: "bg-green-500",
      change: "+12.5%",
      trend: "up"
    },
    {
      title: "Productos vendidos",
      value: "186",
      icon: Package,
      color: "bg-[#76A9BB]",
      change: "+8.2%",
      trend: "up"
    },
    {
      title: "Rotación promedio",
      value: "15 días",
      icon: TrendingUp,
      color: "bg-[#FF9800]",
      change: "-3 días",
      trend: "up"
    },
  ];

  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6 sm:mb-8">
        <div>
          <Heading1 gutterBottom color="secondary">Reportes</Heading1>
          <BodyText color="text-secondary">Análisis de ventas y rotación de inventario</BodyText>
        </div>
        <PrimaryButton 
          leftIcon={<Download size={20} />}
          size="lg"
          className="w-full sm:w-auto"
        >
          Exportar reporte
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} elevation="md" padding="md">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded">
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <h3 className="text-[#2F6C82]">{stat.value}</h3>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <CardTitle>Productos más vendidos</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Últimos 30 días</p>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topSellingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sales" fill="#76A9BB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <CardTitle>Distribución por categoría</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Porcentaje del inventario</p>
          </CardHeader>
          <CardContent className="p-4 sm:p-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card elevation="md" padding="none">
        <CardHeader divider className="px-6 pt-6">
          <CardTitle>Productos de baja rotación</CardTitle>
          <p className="text-sm text-gray-600 mt-1">Productos con menos movimiento en los últimos 60 días</p>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={lowRotationData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" tick={{ fill: '#6B7280', fontSize: 12 }} />
              <YAxis 
                dataKey="name" 
                type="category" 
                tick={{ fill: '#6B7280', fontSize: 12 }}
                width={120}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="quantity" fill="#FF9800" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Container>
  );
}