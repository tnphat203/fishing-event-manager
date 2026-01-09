import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fishing Event Manager",
  description: "Spin wheel for seat allocation and event management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
