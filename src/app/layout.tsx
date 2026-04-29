import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProcuraEscola — Comparador de Cursos Superiores em Portugal",
  description:
    "Compara cursos universitarios e politecnicos em Portugal. Notas de corte, empregabilidade, propinas, vagas e provas de ingresso. Dados DGES.",
  keywords: [
    "universidades Portugal",
    "cursos superiores",
    "notas de corte",
    "DGES",
    "candidatura ensino superior",
    "empregabilidade cursos",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
