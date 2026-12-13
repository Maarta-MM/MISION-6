import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarPorId } from "@/lib/api-itunes";
import { obtenerResenasItem } from "@/lib/db";
import TarjetaResena from "@/components/TarjetaResena";
import Tarjeta from "@/components/Tarjeta";
import FormularioResena from "@/components/FormularioResena";

const TIPOS_VALIDOS = ["cancion", "album", "artista"];
const ETIQUETAS = {cancion: "Canción", album: "Álbum", artista: "Artista"};

export default async function PaginaDetalle({params}) {
    const {tipo, id} = await params;

    if(!TIPOS_VALIDOS.includes(tipo)) notFound();

    const datos = await buscarPorId(tipo, id);
    if(!datos) notFound();

    const {principal, hijos} = datos;
    const resenas = tipo === "artista" ? [] : await obtenerResenasItem(id);
    const media = resenas.length > 0 ? resenas.reduce((total, r) => total + r.nota, 0) / resenas.length : 0;

    return (
        <article className="space-y-8">
            <Link href="/buscar" className="text-sm text-suave hover:text-texto">
                ← Volver a buscar
            </Link>

            <header className="flex flex-wrap gap-6">
                {principal.portada && (
                    <img
                        src={principal.portada.replace("100x100", "400x400")}
                        alt={`Portada de ${principal.nombre}`}
                        className="h-40 w-40 rounded-xl"
                    />
                )}
                <div className="min-w-0 flex-1">
                    <p className="text-sm text-suave">{ETIQUETAS[tipo]}</p>
                    <h1 className="text-3xl font-bold">{principal.nombre}</h1>
                    <p className="text-suave">{principal.subtitulo}</p>
                    {principal.preview && (
                        <audio controls preload="none" src={principal.preview} className="mt-3 w-full" />
                    )}
                    {principal.enlace && (
                        <a
                            href={principal.enlace}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-3 inline-block text-marca hover:underline"
                        >
                            → Ver en Apple Music
                        </a>
                    )}
                </div>
            </header>

            {hijos.length > 0 && (
                <section>
                    <h2 className="mb-3 text-xl font-semibold">
                        {tipo === "album" ? "Canciones" : "Álbumes"}
                    </h2>
                    <ul className="space-y-3">
                        {hijos.map((hijo) => (
                            <li key={hijo.id}>
                            <Tarjeta
                                item={tipo === "album" ? { ...hijo, portada: undefined } : hijo}
                            >
                                <Link
                                href={`/${hijo.tipo}/${hijo.id}`}
                                className="mt-2 inline-block text-marca hover:underline"
                                >
                                Ver detalle y reseñar →
                                </Link>
                            </Tarjeta>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {tipo !== "artista" && (
                <section>
                    <h2 className="mb-3 text-xl font-semibold">Reseñas</h2>
                    <FormularioResena key={resenas.length} item={principal} />
                    {resenas.length === 0 ? (
                        <p className="text-suave">Aún no hay reseñas. ¡Sé la primera!</p>
                    ) : (
                        <>
                            <p className="mb-3 text-suave">
                                Nota media: {media.toFixed(1)} / 5 · {resenas.length}{" "}
                                {resenas.length === 1 ? "reseña" : "reseñas"}
                            </p>
                            <ul className="space-y-4">
                                {resenas.map((resena) => (
                                    <li key={resena.id}>
                                        <TarjetaResena resena={resena} />
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </section>
            )}
        </article>
    );
}