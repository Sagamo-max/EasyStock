import { AlertTriangle, XCircle, RefreshCw, Eye } from "lucide-react";
import {
  Container,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Heading1,
  Heading3,
  BodyText,
  PrimaryButton,
  OutlineButton,
} from "../foundation/components";

export function AlertsPage() {
  const alerts = [
    { 
      id: 1, 
      name: "Arroz x 500g", 
      code: "GR-042", 
      category: "Granos",
      currentStock: 3, 
      minStock: 10, 
      type: "bajo",
      lastUpdate: "Hace 2 horas"
    },
    { 
      id: 2, 
      name: "Papel Higiénico x4", 
      code: "AS-089", 
      category: "Aseo hogar",
      currentStock: 0, 
      minStock: 5, 
      type: "agotado",
      lastUpdate: "Hace 1 día"
    },
    { 
      id: 3, 
      name: "Café Molido 250g", 
      code: "BE-034", 
      category: "Bebidas",
      currentStock: 0, 
      minStock: 8, 
      type: "agotado",
      lastUpdate: "Hace 3 días"
    },
    { 
      id: 4, 
      name: "Leche Entera 1L", 
      code: "LA-015", 
      category: "Lácteos",
      currentStock: 2, 
      minStock: 15, 
      type: "bajo",
      lastUpdate: "Hace 5 horas"
    },
    { 
      id: 5, 
      name: "Jabón de Baño x3", 
      code: "AP-034", 
      category: "Aseo personal",
      currentStock: 4, 
      minStock: 20, 
      type: "bajo",
      lastUpdate: "Hace 1 hora"
    },
  ];

  const lowStockAlerts = alerts.filter(a => a.type === "bajo");
  const outOfStockAlerts = alerts.filter(a => a.type === "agotado");

  const getAlertIcon = (type: string) => {
    if (type === "agotado") {
      return <XCircle className="text-red-500" size={24} />;
    }
    return <AlertTriangle className="text-orange-500" size={24} />;
  };

  const AlertCard = ({ alert }: { alert: any }) => (
    <div className="p-4 border-l-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
         style={{ borderLeftColor: alert.type === "agotado" ? "#F44336" : "#FF9800" }}>
      <div className="flex items-start gap-4">
        <div className="mt-1">
          {getAlertIcon(alert.type)}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2 flex-col sm:flex-row gap-2">
            <div>
              <h4 className="text-[#2F6C82]">{alert.name}</h4>
              <p className="text-sm text-gray-600 mt-1">Código: {alert.code} • {alert.category}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
              alert.type === "agotado" 
                ? "bg-red-100 text-red-700" 
                : "bg-orange-100 text-orange-700"
            }`}>
              {alert.type === "agotado" ? "Agotado" : "Stock bajo"}
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm text-gray-600 mb-3">
            <span>Stock actual: <strong className={alert.currentStock === 0 ? "text-red-600" : "text-orange-600"}>{alert.currentStock}</strong></span>
            <span>Stock mínimo: <strong>{alert.minStock}</strong></span>
            <span className="hidden sm:inline">•</span>
            <span className="text-xs">{alert.lastUpdate}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <PrimaryButton size="sm" leftIcon={<RefreshCw size={16} />}>
              Actualizar stock
            </PrimaryButton>
            <OutlineButton size="sm" leftIcon={<Eye size={16} />}>
              Ver detalles
            </OutlineButton>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <Heading1 gutterBottom color="secondary">Alertas de Inventario</Heading1>
        <BodyText color="text-secondary">Productos que requieren atención inmediata</BodyText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <Card elevation="md" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <AlertTriangle className="text-orange-500" size={24} />
            </div>
            <div>
              <p className="text-3xl text-orange-600">{lowStockAlerts.length}</p>
              <p className="text-sm text-gray-600 mt-1">Productos con stock bajo</p>
            </div>
          </div>
        </Card>

        <Card elevation="md" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="text-red-500" size={24} />
            </div>
            <div>
              <p className="text-3xl text-red-600">{outOfStockAlerts.length}</p>
              <p className="text-sm text-gray-600 mt-1">Productos agotados</p>
            </div>
          </div>
        </Card>
      </div>

      {outOfStockAlerts.length > 0 && (
        <div className="mb-6 sm:mb-8">
          <Heading3 gutterBottom color="secondary">
            Productos agotados ({outOfStockAlerts.length})
          </Heading3>
          <div className="space-y-3">
            {outOfStockAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}

      {lowStockAlerts.length > 0 && (
        <div>
          <Heading3 gutterBottom color="secondary">
            Stock bajo ({lowStockAlerts.length})
          </Heading3>
          <div className="space-y-3">
            {lowStockAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}