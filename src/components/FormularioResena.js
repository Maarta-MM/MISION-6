"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { esquemaFormularioResena } from "@/lib/esquemas";
import { guardarResena } from "@/lib/api-cliente";

const estiloCampo = "w-full rounded-lg border border-borde bg-fondo px-3 py-2 text-texto";

export default function FormularioResena({item}){
    const router = useRouter();

    const {register, handleSubmit, reset, formState: {errors}} = useForm({
        resolver: zodResolver(esquemaFormularioResena),
        defaultValues: {
            autor: "", 
            nota: "", 
            comentario: ""
        },
    });

    const mutacion = useMutation({
        mutationFn: guardarResena,
        onSuccess: () => {
            reset();
            router.refresh();
        },
    });

    function onSubmit(datos) {
        mutacion.mutate({
            ...datos,
            idItem: item.id,
            tipo: item.tipo,
            nombre: item.nombre,
            artista: item.subtitulo,
            portada: item.portada,
            preview: item.preview,
            enlace: item.enlace,
        });
    }

    // guarda en "titulo", RHF lo leerá cuando haga falta
    // noValidate hace que le diga al nav q deja a RHF y a Zod hacer las validaciones
    // !! convierte a bool
    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mb-6 space-y-4 rounded-xl border border-borde bg-superficie p-4">
            <h3 className="font-semibold">Escribe tu reseña</h3>

            <div>
                <label htmlFor="autor" className="mb-1 block text-sm text-suave">
                    Tu usuario
                </label>
                <input 
                    id="autor"
                    className={estiloCampo}
                    aria-invalid={!!errors.titulo}
                    aria-describedby={errors.titulo ? "error-autor": undefined}
                    {...register("autor")}
                /> 
                {errors.autor && (
                    <p id="error-autor" role="alert" className="mt-1 text-sm text-peligro">{errors.autor.message}</p>
                )}
            </div>
            <div>
                <label htmlFor="nota" className="mb-1 block text-sm text-suave">
                    Nota (1-5)
                </label>
                <select 
                    id="nota"
                    className={estiloCampo}
                    aria-invalid={!!errors.nota}
                    aria-describedby={errors.nota ? "error-nota": undefined}
                    {...register("nota")}
                >
                    <option value="">Elige una nota</option>
                    {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>
                        {"★".repeat(n)} ({n})
                        </option>
                    ))}
                </select>

                {errors.nota && (
                    <p id="error-nota" role="alert" className="mt-1 text-sm text-peligro">
                        {errors.nota.message}
                    </p>
                )}
            </div>
            <div>
                <label htmlFor="comentario" className="mb-1 block text-sm text-suave">
                    Comentario (opcional)
                </label>
                <textarea 
                    id="comentario"
                    rows={3}
                    className={estiloCampo}
                    aria-invalid={!!errors.comentario}
                    aria-describedby={errors.comentario ? "error-comentario": undefined} 
                    {...register("comentario")}
                />
                {errors.comentario && (
                    <p id="error-comentario" role="alert">{errors.comentario.message}</p>
                )}
            </div>
            
            <button type="submit" disabled={mutacion.isPending} className="rounded-lg bg-marca-fuerte px-4 py-2 text-white hover:opacity-90 disabled:opacity-50">
                {mutacion.isPending ? "Guardando…" : "Guardar"}
            </button>

            {mutacion.isSuccess && (
                <p role="status" className="text-marca">
                ¡Reseña guardada!
                </p>
            )}

            {mutacion.isError && (
                <p role="alert">{mutacion.error.message}</p>
            )}
        </form>
    );
}