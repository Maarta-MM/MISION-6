export async function buscarApiPropia(termino, tipo, signal){
    const parametros = new URLSearchParams({termino, tipo});
    const respuesta = await fetch(`/api/buscar?${parametros}`, {signal});

    if (!respuesta.ok) throw new Error("No se pudo buscar");

    return await respuesta.json();
}