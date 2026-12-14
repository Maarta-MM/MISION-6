import { notFound } from "next/navigation";
import { obtenerResenasAutor } from "@/lib/db";
import TarjetaResena from "@/components/TarjetaResena";

export async function generateMetadata({params}) {
    const {autor} = await params;
    return {title: `${decodeURIComponent(autor)} · Sonora`};
}

export default async function Perfil({params}) {
    const {autor} = await params;
    const nombre = decodeURIComponent(autor);
    
    const resenas = await obtenerResenasAutor(nombre);
    if (resenas.length === 0) notFound();

    const media = resenas.reduce((total, r) => total + r.nota, 0) / resenas.length;
    const recientes = [...resenas].reverse();

    return (
    <article className="space-y-6">
        <header>
            <h1 className="text-3xl font-bold">{nombre}</h1>
            <p className="text-suave">
            {resenas.length} {resenas.length === 1 ? "reseña" : "reseñas"} · Nota
            media: {media.toFixed(1)} / 5
            </p>
        </header>

        <ul className="space-y-4">
            {recientes.map((resena) => (
            <li key={resena.id}>
                <TarjetaResena resena={resena} />
            </li>
            ))}
        </ul>
        </article>
    );
}