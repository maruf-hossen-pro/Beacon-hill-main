// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";

export const metadata: Metadata = {
  title: "Beacon Hill",
  description: "Medical Supplies",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />   {/* ✅ Navbar appears once, globally */}
        {children}
      </body>
    </html>
  );
}
