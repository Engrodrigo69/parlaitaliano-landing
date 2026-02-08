import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Landing Page",
  description: "Landing page criada em Next.js + Tailwind",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}