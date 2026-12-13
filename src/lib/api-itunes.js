import { normalize, string, z } from "zod";
import { esquemaCancionItunes, esquemaAlbumItunes, esquemaArtistaItunes } from "./esquemas";

const URL_API = "https://itunes.apple.com/search";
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
        esquema: esquemaAlbumItunes,
        normalizar: (a) => ({
            id: String(a.collectionId),
            tipo: "album",
            nombre: a.collectionName,
            subtitulo: a.artworkUrl100,
            enlace: a.collectionViewUrl,
        }),
    },
    artista: {
        entity: "musicArtist",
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
