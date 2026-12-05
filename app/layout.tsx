import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نبراس | نضيء طريق المعرفة",
  description: "منصة تعليمية للمنهج السوداني",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
