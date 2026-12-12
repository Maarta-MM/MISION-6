export default function TarjetaResena({ resena }) {
    return (
        <article className="flex gap-4 rounded-lg border bg-white p-4 shadow-sm">
            {resena.portada && (
                <img
                    src={resena.portada}
                    alt={`Portada de ${resena.nombre}`}
                    className="h-24 w-24 rounded"
                />
            )}
            <div>
                <h2 className="font-semibold">{resena.nombre}</h2>
                <p className="text-sm text-gray-600">
                    {resena.artista} · {resena.tipo === "cancion" ? "Canción" : "Álbum"}
                </p>
                <p className="text-yellow-600">
                    {"★".repeat(resena.nota)}
                    {"☆".repeat(5 - resena.nota)}
                </p>
                {resena.comentario && <p className="mt-1">{resena.comentario}</p>}
                <p className="mt-2 text-sm text-gray-500">Por {resena.autor}</p>
            </div>
        </article>
    );
}