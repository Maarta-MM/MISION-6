import { normalize, string, z } from "zod";
import { esquemaCancionItunes, esquemaAlbumItunes, esquemaArtistaItunes } from "./esquemas";

const URL_API = "https://itunes.apple.com/search";
const URL_LOOKUP = "https://itunes.apple.com/lookup";
const LIMITE = "20";
const PAIS = "ES";

const TIPOS = {
    cancion: {
        entity: "song",
        esquema: esquemaCancionItunes,
        normalizar: (c) => ({
            id: String(c.trackId),
            tipo: "cancion",
            nombre: c.trackName,
            subtitulo: c.artistName,
            portada: c.artworkUrl100,
            preview: c.previewUrl,
            enlace: c.trackViewUrl,
        }),
    },
    album: {
        entity: "album",
        hijos: "cancion",
        esquema: esquemaAlbumItunes,
        normalizar: (a) => ({
            id: String(a.collectionId),
            tipo: "album",
            nombre: a.collectionName,
            subtitulo: a.artistName,
            portada: a.artworkUrl100,
            enlace: a.collectionViewUrl,
        }),
    },
    artista: {
        entity: "musicArtist",
        hijos: "album",
        esquema: esquemaArtistaItunes,
        normalizar: (a) => ({
            id: String(a.artistId),
            tipo: "artista",
            nombre: a.artistName,
            subtitulo: a.primaryGenreName ?? "",
            enlace: a.artistLinkUrl,
        }),
    },
};

export async function buscarContenido(termino, tipo){
    const config = TIPOS[tipo];
    const url = new URL(URL_API);

    const parametros = ({
        term: termino,
        media: "music",
        entity: config.entity,
        limit: LIMITE,
        country: PAIS
    });

    url.search = new URLSearchParams(parametros);

    const respuesta = await fetch(url);

    if(!respuesta.ok){
        throw new Error("iTunes no respondió correctamente");
    }

    const datos = await respuesta.json();

    const resultado = z.array(config.esquema).safeParse(datos.results);

    if (!resultado.success) {
        throw new Error("Respuesta de iTunes con formato inesperado");
    }

    return resultado.data.map(config.normalizar);
}

export async function buscarPorId(tipo, id){
    if(Number.isNaN(Number(id))) return null; //el id ha de ser un numero

    const config = TIPOS[tipo];
    const configHijos = config.hijos ? TIPOS[config.hijos] : null; //si hay hijo, asignale el tipo si no null

    const url = new URL(URL_LOOKUP);
    const parametros = { id, country: PAIS};
    if (configHijos) parametros.entity = configHijos.entity;
    url.search = new URLSearchParams(parametros);

    const respuesta = await fetch(url);
    if(!respuesta.ok) throw new Error("iTunes no respondió correctamente");

    const datos = await respuesta.json();
    //separa la lista en dos: el primero y el resto, el nombre del album saldrá primero y es lo q separamos de la lista de canciones
    const [primero, ...resto] = datos.results; 

    //comprobamos que el primero es el tipo que esperabamos
    const principal = config.esquema.safeParse(primero);
    if(!principal.success) return null;

    //lista con canciones si el padre es un album
    let hijos = [];
    if(configHijos){
        const validados = z.array(configHijos.esquema).safeParse(resto);
        if(!validados.success){
            throw new Error("Respuesta de iTunes en formato incorrecto");
        }
        hijos = validados.data.map(configHijos.normalizar);
    }

    return {principal: config.normalizar(principal.data), hijos};
}