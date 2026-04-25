import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YachAI · Sesiones diferenciadas para el aula multigrado rural",
  description:
    "Sistema multi-agente de IA que diseña sesiones de aprendizaje diferenciadas por ciclo (III, IV, V) para docentes unidocentes y multigrado del Perú rural.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-black text-white antialiased">{children}</body>
    </html>
  );
}
