import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gestión de Servicio Social | TecNM",
  description:
    "Portal base para gestionar el Servicio Social del TecNM: requisitos, lineamientos y seguimiento de horas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="bg-[#0c356a] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 text-sm font-semibold">
            <Link href="/" className="hover:underline">
              TecNM · Servicio Social
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-white/30 px-3 py-1 text-xs font-semibold hover:bg-white/10"
            >
              ← Regresar
            </Link>
          </div>
        </div>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
