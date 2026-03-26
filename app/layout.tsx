import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Aura Commerce",
  description: "Premium watches, t-shirts, and shoes",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
