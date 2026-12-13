"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { esquemaBusqueda } from "@/lib/esquemas";

const estiloCampo = "rounded-lg border border-borde bg-superficie px-3 py-2 text-texto";

export default function Busqueda({onBuscar}){
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(esquemaBusqueda),
        defaultValues: {termino: "", tipo: "cancion"},
        shouldFocusError: true,
    });

    function onSubmit({termino, tipo}){
        onBuscar({termino, tipo});
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} role="search" noValidate className="flex flex-wrap gap-2">
            <select 
                className={estiloCampo}
                aria-label="Tipo de búsqueda"
                {...register("tipo")}
            >
                <option value="cancion">Canción</option>
                <option value="album">Álbum</option>
                <option value="artista">Artista</option>
            </select>

            <input 
                className={estiloCampo}
                type="search" 
                aria-label="Buscar canción, álbum o artista"
                placeholder="Buscar canción, álbum o artista"
                aria-invalid={!!errors.termino}
                aria-describedby={errors.termino ? "error-termino": undefined} //Se lee: “si hay error, apunta a error-termino; si no, no pongas el atributo”.
                {...register("termino")}
            />

            <button className="rounded-lg bg-marca-fuerte px-4 py-2 text-white hover:opacity-90" type = "submit">
                Buscar
            </button>

            {errors.termino && (
                <p id="error-termino" role="alert" className="w-full text-sm text-peligro">
                    {errors.termino.message}
                </p>
            )}
        </form>
    );
}