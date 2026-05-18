import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus HR | Premium Human Resources",
  description: "Sistema central de gestão de recursos humanos e departamento pessoal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
