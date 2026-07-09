import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurora — Next.js File Conventions",
  description:
    "Демо двух разделов с полным набором специальных файлов App Router: layout, template, page, loading, error, not-found, default.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-30 border-b border-card-border/70 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-white">
                A
              </span>
              Aurora
            </Link>
            <div className="flex items-center gap-1 text-sm">
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-1.5 text-muted transition-colors hover:bg-card hover:text-foreground"
              >
                Dashboard
              </Link>
              <Link
                href="/products"
                className="rounded-lg px-3 py-1.5 text-muted transition-colors hover:bg-card hover:text-foreground"
              >
                Products
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-card-border/70 px-6 py-6 text-center text-sm text-muted">
          Собрано на Next.js 16 App Router · специальные файлы-конвенции
        </footer>
      </body>
    </html>
  );
}
