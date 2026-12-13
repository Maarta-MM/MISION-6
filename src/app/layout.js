import Link from "next/link";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata = {
  title: "Sonora",
  description: "Puntúa y comenta canciones y álbumes",
};

export default function RootLayout({ children }){
  return (
    <html lang="es">
      <body className="bg-fondo text-texto">
        <header className="border-b border-borde bg-superficie">
          <nav className="mx-auto flex max-w-4xl items-center gap-6 p-4">
            <Link href="/" className="text-xl font-bold text-marca">
              Sonora
            </Link>
            <Link href="/buscar" className="text-suave hover:text-texto">
              Buscar
            </Link>
            <Link href="/perfil" className="text-suave hover:text-texto">
              Perfiles
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl p-4">
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}