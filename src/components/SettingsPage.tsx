import { LogOut, Bell, Globe, Shield, Database } from "lucide-react";
import {
  Container,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Heading1,
  BodyText,
  OutlineButton,
  DangerButton,
} from "../foundation/components";
import { Switch } from "./ui/switch";

interface SettingsPageProps {
  onLogout: () => void;
}

export function SettingsPage({ onLogout }: SettingsPageProps) {
  return (
    <Container maxWidth="xl" className="py-6 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <Heading1 gutterBottom color="secondary">Configuración</Heading1>
        <BodyText color="text-secondary">Administra las preferencias del sistema</BodyText>
      </div>

      <div className="max-w-4xl space-y-4 sm:space-y-6">
        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#76A9BB] rounded-lg">
                <Bell className="text-white" size={20} />
              </div>
              <CardTitle>Notificaciones</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Alertas de stock bajo</label>
                <p className="text-sm text-gray-600">
                  Recibir notificaciones cuando un producto tenga stock bajo
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Alertas de productos agotados</label>
                <p className="text-sm text-gray-600">
                  Recibir notificaciones cuando un producto se agote
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Notificaciones por email</label>
                <p className="text-sm text-gray-600">
                  Enviar resumen diario de alertas al correo electrónico
                </p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#2F6C82] rounded-lg">
                <Globe className="text-white" size={20} />
              </div>
              <CardTitle>Preferencias generales</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Idioma del sistema</label>
                <p className="text-sm text-gray-600">
                  Idioma actual: Español
                </p>
              </div>
              <OutlineButton size="sm">
                Cambiar
              </OutlineButton>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Zona horaria</label>
                <p className="text-sm text-gray-600">
                  GMT-5 (Hora de Colombia)
                </p>
              </div>
              <OutlineButton size="sm">
                Cambiar
              </OutlineButton>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Formato de moneda</label>
                <p className="text-sm text-gray-600">
                  Dólar estadounidense (USD)
                </p>
              </div>
              <OutlineButton size="sm">
                Cambiar
              </OutlineButton>
            </div>
          </CardContent>
        </Card>

        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#607D8B] rounded-lg">
                <Shield className="text-white" size={20} />
              </div>
              <CardTitle>Seguridad</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Cambiar contraseña</label>
                <p className="text-sm text-gray-600">
                  Última actualización hace 30 días
                </p>
              </div>
              <OutlineButton size="sm">
                Actualizar
              </OutlineButton>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Autenticación de dos factores</label>
                <p className="text-sm text-gray-600">
                  Mayor seguridad para tu cuenta
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Sesiones activas</label>
                <p className="text-sm text-gray-600">
                  Gestiona tus sesiones abiertas
                </p>
              </div>
              <OutlineButton size="sm">
                Ver sesiones
              </OutlineButton>
            </div>
          </CardContent>
        </Card>

        <Card elevation="md" padding="none">
          <CardHeader divider className="px-6 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500 rounded-lg">
                <Database className="text-white" size={20} />
              </div>
              <CardTitle>Datos y almacenamiento</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Exportar datos</label>
                <p className="text-sm text-gray-600">
                  Descarga una copia de todos tus datos
                </p>
              </div>
              <OutlineButton size="sm">
                Exportar
              </OutlineButton>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Respaldo automático</label>
                <p className="text-sm text-gray-600">
                  Crear copias de seguridad diarias
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card elevation="md" padding="none" className="border-2 border-red-200">
          <CardHeader divider className="px-6 pt-6 border-red-200">
            <CardTitle className="text-red-600">Zona de peligro</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
              <div className="space-y-1 flex-1">
                <label className="block text-sm font-medium text-[#4A4A4A]">Cerrar sesión</label>
                <p className="text-sm text-gray-600">
                  Salir de tu cuenta en este dispositivo
                </p>
              </div>
              <DangerButton 
                onClick={onLogout}
                size="sm"
                leftIcon={<LogOut size={18} />}
              >
                Cerrar sesión
              </DangerButton>
            </div>
          </CardContent>
        </Card>
      </div>
    </Container>
  );
}