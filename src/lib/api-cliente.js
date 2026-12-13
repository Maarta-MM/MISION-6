export async function buscarApiPropia(termino, tipo, signal){
    const parametros = new URLSearchParams({termino, tipo});
    const respuesta = await fetch(`/api/buscar?${parametros}`, {signal});

    if (!respuesta.ok) throw new Error("No se pudo buscar");

    return await respuesta.json();
}

export async function guardarResena(datos) {
    const respuesta = await fetch("/api/resenas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
    });

    if (!respuesta.ok) throw new Error("No se pudo guardar la reseña");

    return await respuesta.json();
}