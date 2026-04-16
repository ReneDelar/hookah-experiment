import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Кальянный кейтеринг — Доставка кальянов на мероприятия",
  description:
    "Кальянный кейтеринг для вашего мероприятия. Кальяны, табаки, пакеты обслуживания. Доставка и обслуживание на свадьбах, корпоративах, днях рождения.",
  keywords: [
    "кальянный кейтеринг",
    "кальян на мероприятие",
    "доставка кальянов",
    "кальян на свадьбу",
    "кальян на корпоратив",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
