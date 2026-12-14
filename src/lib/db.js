const URL_FAVORITAS = "http://localhost:3001/resenas";

export async function agregarResena(datos) {
    const respuesta = await fetch(URL_FAVORITAS, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    });

    if(!respuesta.ok){
        throw new Error("No se pudo guardar la reseña");
    }

    return await respuesta.json();
}

export async function obtenerResenas() {
    //cache: pide los datos frescos cada peticion, asi no despliega reseñas antiguas
    const respuesta = await fetch(URL_FAVORITAS, {cache: "no-store"}); 
    if (!respuesta.ok) throw new Error("No se pudieron cargar las reseñas");
    return await respuesta.json();
}

export async function obtenerResenasItem(idItem) {
    const parametros = new URLSearchParams({ idItem });
    const respuesta = await fetch(`${URL_FAVORITAS}?${parametros}`, {cache: "no-store"});
    if (!respuesta.ok) throw new Error("No se pudieron cargar las reseñas");
    return await respuesta.json();
}

export async function obtenerResenasAutor(autor){
    const todas = await obtenerResenas();
    return todas.filter((r) => r.autor.toLowerCase() === autor.toLowerCase());
}