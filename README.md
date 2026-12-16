# MISION 6

Sonora es una web inspirada en IMDb, donde gracias a la API de iTunes puedes buscar canciones, álbumes o artistas, escuchar estractos de dichas canciones y dejar reseñas a tu nombre (o usuario). Al buscar un álbum o artista se despliegan todas sus canciones bajo las cuales puedes dejar una nota (del uno al cinco) y un comentario explicando dicha nota y publicarlo para que lo vean el resto de usuarios. 

## Uso de IA - Claude

Al principio, la aplicación cuando buscabas un álbum en la applicación web no te permitía ver todas sus canciones. Para ello le pregunté a la IA como podía hacer para que al buscar un álbum me salieran todas sus canciones, el prompt que utilicé fue:

"Si yo estoy haciendo una web con la api de iTunes y quiero hacer paginas donde se despliegue la información de cada cancion, en el caso de que sea un album se desplieguen sus canciones y en el caso de que sea un artista se desplieguen sus albumes (que despues puedan desplegar sus canciones). Como lo puedo hacer en una función aparte?  

este es mi archivo api-itunes.js (aquí le introduje el archivo previo de api-itunes que es basicamente igual que el actual pero sin las variables hijos en TIPOS y sin la función buscarPorId
)"

Ante esto, la IA me devolvió una función larguísima, donde se repetía código dependiendo de si era álbum o artista:

```javascript
export async function obtenerDetalle(id, tipo) {
    if (!id || !TIPOS[tipo]) {
        throw new Error("Parámetros inválidos para obtener el detalle");
    }

    const url = new URL(URL_LOOKUP);
    const parametros = {
        id: String(id),
        country: PAIS,
    };

    if (tipo === "album") {
        parametros.entity = "song";
    } else if (tipo === "artista") {
        parametros.entity = "album";
    }

    url.search = new URLSearchParams(parametros);

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error("iTunes no respondió correctamente al consultar el detalle");
    }

    const datos = await respuesta.json();
    const resultados = Array.isArray(datos.results) ? datos.results : [];

    if (resultados.length === 0) {
        throw new Error("No se encontró el elemento solicitado");
    }

    if (tipo === "cancion") {
        const cancionValidada = esquemaCancionItunes.safeParse(resultados[0]);
        if (!cancionValidada.success) {
            throw new Error("Formato de canción inesperado");
        }
        return {
            detalle: normalizarCancion(cancionValidada.data),
        };
    }

    if (tipo === "album") {
        const albumRaw = resultados.find((item) => item.wrapperType === "collection");
        const cancionesRaw = resultados.filter((item) => item.wrapperType === "track");

        const albumValidado = esquemaAlbumItunes.safeParse(albumRaw);
        const cancionesValidadas = z.array(esquemaCancionItunes).safeParse(cancionesRaw);

        if (!albumValidado.success || !cancionesValidadas.success) {
            throw new Error("Formato de álbum o canciones inesperado");
        }

        return {
            detalle: normalizarAlbum(albumValidado.data),
            canciones: cancionesValidadas.data.map(normalizarCancion),
        };
    }

    if (tipo === "artista") {
        const artistaRaw = resultados.find((item) => item.wrapperType === "artist");
        const albumesRaw = resultados.filter((item) => item.wrapperType === "collection");

        const artistaValidado = esquemaArtistaItunes.safeParse(artistaRaw);
        const albumesValidados = z.array(esquemaAlbumItunes).safeParse(albumesRaw);

        if (!artistaValidado.success || !albumesValidados.success) {
            throw new Error("Formato de artista o álbumes inesperado");
        }

        return {
            detalle: normalizarArtista(artistaValidado.data),
            albumes: albumesValidados.data.map(normalizarAlbum),
        };
    }
}
```

Ante esto, le introduje otro prompt:

"no sería más facil especificar previamente que las canciones son hijas de albumes y demás? rollo poniendoles una variable mas que sea hijos: cancion"

Donde ya me devolvió que añadiera las variables hijos que vemos en el código actual y el siguiente código:

```javascript
export async function obtenerDetalle(id, tipo) {
    const config = TIPOS[tipo];
    if (!id || !config) {
        throw new Error("Parámetros inválidos para obtener el detalle");
    }

    const configHijo = config.hijos ? TIPOS[config.hijos] : null;
    const url = new URL(URL_LOOKUP);

    url.search = new URLSearchParams({
        id: String(id),
        country: PAIS,
        ...(configHijo ? { entity: configHijo.entity } : {}),
    });

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error("iTunes no respondió correctamente al consultar el detalle");
    }

    const datos = await respuesta.json();
    const resultados = Array.isArray(datos.results) ? datos.results : [];

    const padreRaw = resultados.find((item) => item.wrapperType === config.wrapperType);
    const padreValidado = config.esquema.safeParse(padreRaw);

    if (!padreValidado.success) {
        throw new Error("Formato del elemento principal inesperado");
    }

    const respuestaFormateada = {
        detalle: config.normalizar(padreValidado.data),
        hijos: [],
    };

    if (configHijo) {
        const hijosRaw = resultados.filter(
            (item) => item.wrapperType === configHijo.wrapperType
        );
        const hijosValidados = z.array(configHijo.esquema).safeParse(hijosRaw);

        if (!hijosValidados.success) {
            throw new Error("Formato de elementos hijos inesperado");
        }

        respuestaFormateada.hijos = hijosValidados.data.map(configHijo.normalizar);
    }

    return respuestaFormateada;
}

```

Cómo se puede ver es muy parecido a lo que vemos actualmente en el código, cambie variables, quité cosas como el wrapperType y añadí comentarios para mi entendimiento principalmente. Además también le pedí que me explicara que era /lookup que basicamente lo que hace es buscar por id, que devuelve un array donde el primer elemento es el padre (collection para álbum y artist para los artistas) y el resto son los hijos (las canciones o albumes, track o collection).

## Autopsia

Una decisión discutible fue leer los datos de la ruta dinamica [slug] directamente en el servidor y usar notFound() para los errores en lugar de usar la mini api del route handler porque le da más vueltas de las necesarias y puede dar problemas. Decidí mantenerlo más simple leyendo directamente del servidor y dejar el route handler para las partes del cliente y la api propia.

La segunda decisón discutible fue usar los componentes cliente 'use client' con fetch (usando Zod, react hook form y tanstack query) para hablar con el route handler porque añade muchos componentes que manejar. Se descartó usar useEffect o poner 'use server' en el formulario porque useEffect puede generar código repetido y el server action no me permitía una validación buena con zod, ya que se salta el route handler, que quería introducir de la unidad 4.

