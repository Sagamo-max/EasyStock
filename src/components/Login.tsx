import { useState } from "react";
import { Package } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-xl shadow-lg p-8 border border-border">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-primary p-4 rounded-xl mb-4">
              <Package className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-primary">EasyStock</h1>
            <p className="text-muted-foreground mt-2">Sistema de Gestión de Inventario</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Usuario</Label>
              <Input
                id="username"
                type="text"
                placeholder="Ingrese su usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-input-background border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input-background border-border"
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-secondary">
              Iniciar sesión
            </Button>

            <div className="text-center">
              <button
                type="button"
                className="text-primary hover:text-secondary transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </form>
        </div>

        <p className="text-center text-muted-foreground mt-4">
          © 2025 EasyStock. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}
