import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TERADESK — Sistem Manajemen Organisasi",
  description:
    "TERADESK adalah sistem manajemen organisasi berbasis web untuk mengelola surat menyurat, proposal, LPJ, arsip digital, dan alur kerja persetujuan organisasi.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      style={{
        fontFamily: "var(--font-inter)",
      }}
    >
      <body className="min-h-screen bg-[var(--color-neutral-50)] text-[var(--color-neutral-700)] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
