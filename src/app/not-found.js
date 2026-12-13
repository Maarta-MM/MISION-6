import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="space-y-3 text-center">
      <h1 className="text-2xl font-bold">No encontramos eso</h1>
      <p className="text-suave">
        Esa página no existe o ya no está disponible.
      </p>
      <Link href="/buscar" className="text-marca hover:underline">
        Volver a buscar
      </Link>
    </div>
  );
}