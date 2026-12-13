import Link from "next/link";

export default function PerfilNoEncontrado() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Ese perfil no tiene reseñas</h1>
      <p className="text-suave">
        Puede que el nombre esté mal escrito. Elige uno de la lista.
      </p>
      <Link href="/perfil" className="text-marca hover:underline">
        Ver todos los perfiles →
      </Link>
    </div>
  );
}