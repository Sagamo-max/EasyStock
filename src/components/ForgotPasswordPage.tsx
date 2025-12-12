import { useState } from "react";
import { ArrowLeft, Mail, CheckCircle } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  PrimaryButton,
  Input,
  Heading2,
  Heading3,
  BodyText,
} from "../foundation/components";

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

export function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el email de recuperación
    setEmailSent(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#76A9BB] to-[#2F6C82] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card elevation="lg" padding="lg">
          <CardHeader>
            <button
              onClick={onBackToLogin}
              className="flex items-center gap-2 text-[#76A9BB] hover:text-[#2F6C82] transition-colors w-fit mb-4 focus:outline-none focus:underline"
              type="button"
            >
              <ArrowLeft size={20} />
              <span className="text-sm">Volver al inicio de sesión</span>
            </button>
            <div className="text-center">
              <Heading2 gutterBottom color="secondary">
                ¿Olvidaste tu contraseña?
              </Heading2>
              <BodyText color="text-secondary">
                {emailSent
                  ? "Te hemos enviado las instrucciones"
                  : "Ingresa tu correo electrónico para recuperarla"}
              </BodyText>
            </div>
          </CardHeader>
          <CardContent>
            {!emailSent ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  type="email"
                  label="Correo electrónico"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail size={20} />}
                  size="lg"
                  fullWidth
                  required
                />

                <PrimaryButton
                  type="submit"
                  size="lg"
                  fullWidth
                >
                  Enviar instrucciones
                </PrimaryButton>

                <div className="text-center">
                  <p className="text-sm text-gray-500">
                    Recibirás un correo con un enlace para restablecer tu contraseña
                  </p>
                </div>
              </form>
            ) : (
              <div className="space-y-6 text-center py-6">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Heading3 color="secondary">Correo enviado</Heading3>
                  <BodyText color="text-secondary">
                    Hemos enviado las instrucciones para restablecer tu contraseña a:
                  </BodyText>
                  <p className="text-[#76A9BB]">{email}</p>
                </div>

                <div className="bg-[#F7F9FB] p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">
                    Si no recibes el correo en los próximos minutos, revisa tu carpeta de spam o correo no deseado.
                  </p>
                </div>

                <PrimaryButton
                  onClick={onBackToLogin}
                  size="lg"
                  fullWidth
                >
                  Volver al inicio de sesión
                </PrimaryButton>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}