import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Delivery App",
  description: "Gestão simples de entregas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
