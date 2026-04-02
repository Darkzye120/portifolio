import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DevNexus Soluções Digitais | Desenvolvimento de Sistemas e Aplicações Web",
  description: "Especialistas em desenvolvimento de sistemas sob medida, aplicações web escaláveis e automação de processos. Transformamos tecnologia em lucro para seu negócio.",
  keywords: ["desenvolvimento web", "sistemas personalizados", "APIs", "automação", "software em nuvem", "tecnologia corporativa"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
