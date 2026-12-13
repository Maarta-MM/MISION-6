import Link from "next/link";

export default function TarjetaResena({ resena }) {
    return (
        <article className="flex gap-4 rounded-xl border border-borde bg-superficie p-4 shadow-sm">
            {resena.portada && (
            <img
                src={resena.portada}
                alt={`Portada de ${resena.nombre}`}
                className="h-24 w-24 rounded-lg"
            />
            )}
            <div>
            <h2 className="font-semibold">
                <Link
                    href={`/${resena.tipo}/${resena.idItem}`}
                    className="hover:underline"
                >
                    {resena.nombre}
                </Link>
            </h2>
            <p className="text-sm text-suave">
                {resena.artista} · {resena.tipo === "cancion" ? "Canción" : "Álbum"}
            </p>
            <p className="text-estrella" aria-label={`Nota: ${resena.nota} de 5`}>
                {"★".repeat(resena.nota)}
                {"☆".repeat(5 - resena.nota)}
            </p>
            {resena.comentario && <p className="mt-1">{resena.comentario}</p>}
            <p className="mt-2 text-sm text-suave">
                Por{" "}
                <Link
                    href={`/critico/${encodeURIComponent(resena.autor)}`}
                    className="text-marca hover:underline"
                >
                    {resena.autor}
                </Link>
            </p>
            </div>
        </article>
    );
}