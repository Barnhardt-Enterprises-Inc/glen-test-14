import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Next.js App",
  description: "A simple Next.js application with Home and About pages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="flex items-center justify-between p-4 border-b bg-white">
          <div className="font-bold text-xl">My App</div>
          <nav className="flex gap-4">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
