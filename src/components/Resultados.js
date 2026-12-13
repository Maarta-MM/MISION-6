"use client";

import { useQuery } from "@tanstack/react-query";
import { buscarApiPropia } from "@/lib/api-cliente";
import Mensaje from "@/components/Mensaje"
import Tarjeta from "@/components/Tarjeta"
import Link from "next/link";

export default function Resultados({consulta}) {
    const {data, isLoading, isError} = useQuery({
        queryKey: ["busqueda", consulta?.tipo, consulta?.termino], //si algo cambia tanstack entiende que es otra busqueda y vuelve a pedir
        queryFn: ({ signal }) => 
            buscarApiPropia(consulta?.termino, consulta?.tipo, signal), //llama a buscarContenido, cancela peticiones viejas con signal
        enabled: !!consulta,
    });

    if (!consulta) return <Mensaje>Busca algo para empezar</Mensaje>
    if(isLoading) return <Mensaje>Cargando...</Mensaje>
    if (isError) return <Mensaje clase = "error">No se pudo buscar, buélvelo a intentar</Mensaje>
    if (data.length === 0) return <Mensaje>No encontramos resultados</Mensaje>

    return (
        <section className="space-y-4">
            {data.map((item) => (
                <Tarjeta key={item.id} item={item}>
                    <Link
                        href={`/${item.tipo}/${item.id}`}
                        className="mt-3 inline-block text-marca hover:underline"
                    >
                        → Ver detalle 
                    </Link>
                </Tarjeta>
            ))}
        </section>       
    ); 
}

    