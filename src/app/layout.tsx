import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Права A и B в Абхазии с сопровождением — быстро, просто, экспресс",
  description: "Помогаем получить водительское удостоверение в Абхазии (категории A и B). В РФ сдаётся только теория + медсправка, без практического экзамена. Экспресс-вариант. Пакет сопровождения — 50 000 ₽.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
