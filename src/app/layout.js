import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Sonora",
  description: "Puntúa y comenta canciones y álbumes",
};

export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-4xl items-center gap-6 p-4">
            <Link href="/" className="text-xl font-bold">
              Sonora
            </Link>
            <Link href="/buscar" className="hover:underline">
              Buscar
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl p-4">{children}</main>
      </body>
    </html>
  )
}