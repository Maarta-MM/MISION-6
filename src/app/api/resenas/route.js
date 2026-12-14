import { NextResponse } from "next/server";
import { obtenerResenas, agregarResena } from "@/lib/db";
import { esquemaResena } from "@/lib/esquemas";

export async function GET(){
    try {
        const resenas = await obtenerResenas();
        return NextResponse.json(resenas);
    } catch (error){
        console.error("Error al cargar las reseñas:", error);
        return NextResponse.json(
            { error: "No se pudieron cargar las reseñas" },
            {status: 500}
        );
    }
}

export async function POST(request) {
    //leer
    let cuerpo;
    try{
        cuerpo = await request.json();
    } catch (error) {
        console.error("JSON malformado en POST /api/resenas:", error);
        return NextResponse.json(
            { error: "El cuerpo de la petición no es un JSON válido" },
            {status: 400}
        );
    }

    //validar
    const resultado = esquemaResena.safeParse(cuerpo);

    if(!resultado.success){
        return NextResponse.json(
            {error: resultado.error.issues[0].message}, //recoge de zod el error (minimos, max, ...)
            {status: 400}
        );
    }

    //guardar
    try {
        const creada = await agregarResena(resultado.data);
        return NextResponse.json(creada, {status: 201});
    } catch (error){
        console.error("Error al guardar la reseña:", error);
        return NextResponse.json(
            {error: "No se pudo guardar la reseña"},
            {status: 500}
        );
    }
}

