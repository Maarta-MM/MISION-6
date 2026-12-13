import Link from "next/link";
import { obtenerResenas } from "@/lib/db";

export default async function LayoutPerfiles({children}) {
    const resenas = await obtenerResenas();
    const autores = [...new Set(resenas.map((r) => r.autor))]; //quita dupes

    return (
        <div className="flex flex-col gap-6 md:flex-row">
            <aside className="md:w-56 md:shrink-0">
                <h2 className="mb-3 text-lg font-semibold">Críticos</h2>
                <ul className="space-y-1">
                {autores.map((autor) => (
                    <li key={autor}>
                    <Link
                        href={`/critico/${encodeURIComponent(autor)}`} //"María José" pasa a "Mar%C3%ADa%20Jos%C3%A9"
                        className="block rounded-lg px-3 py-2 text-suave hover:bg-superficie hover:text-texto"
                    >
                        {autor}
                    </Link>
                    </li>
                ))}
                </ul>
            </aside>

            <section className="min-w-0 flex-1">{children}</section>
        </div>
    );
}