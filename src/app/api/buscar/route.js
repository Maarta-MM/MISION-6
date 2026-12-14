import { NextResponse } from "next/server";
import { buscarContenido } from "@/lib/api-itunes";
import { esquemaBusqueda } from "@/lib/esquemas";

export async function GET(request) {
    //leer
    const url = new URL(request.url);
    const searchParams = url.searchParams; //sacar los parametros

    //validar
    const resultado = esquemaBusqueda.safeParse({
        termino: searchParams.get("termino"),
        tipo:searchParams.get("tipo"),
    });

    if(!resultado.success){
        return NextResponse.json({error: "Búsqueda no válida"}, {status: 400});
    }

    //hacer y responder
    try{
        const items = await buscarContenido(resultado.data.termino, resultado.data.tipo);
        return NextResponse.json(items);
    } catch (error){
        console.error("Error al consultar iTunes:", error);
        return NextResponse.json({error: "No se pudo consultar iTunes"}, {status: 502});
    }
}