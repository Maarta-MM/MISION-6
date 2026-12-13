import {z} from "zod";

export const esquemaBusqueda = z.object({
    termino: z.string().trim().min(1, "Busca algo"),
    tipo: z.enum(["cancion", "album", "artista"]),
});

const campoAutor = z.string().trim()
        .min(2, "El nombre del autor debe tener mínimo 2 caracteres")
        .max(20, "El nombre del autor no puede tener más de 20 caracteres");

const campoNota = z.coerce
        .number({ error: "La nota debe ser un número" })
        .int("La nota debe ser un número entero")
        .min(1, "Mínimo 1")
        .max(5, "Máximo 5");
    
const campoComentario = z.string().max(500, "Máximo 500 caracteres");

export const esquemaFormularioResena = z.object({
    autor: campoAutor,
    nota: campoNota,
    comentario: campoComentario,
});

export const esquemaResena = z.object({
    autor: campoAutor,
    idItem: z.string().min(1),
    tipo: z.enum(["cancion", "album"]), //solo puede ser uno de estos dos
    nota: campoNota,
    comentario: campoComentario,
    nombre: z.string().min(1), // trackName en canciones, collectionName en álbumes
    artista: z.string().min(1),
    portada: z.string().optional(),  //puede fallar o no estar
    preview: z.string().optional(),
    enlace: z.string().optional(), // trackViewUrl en canciones, collectionViewUrl en álbumes
});

export const esquemaCancionItunes = z.object({
    trackId: z.number(),
    trackName: z.string(),
    artistName: z.string(),
    artworkUrl100: z.string().optional(),
    previewUrl: z.string().optional(),
    trackViewUrl: z.string().optional(),
});

export const esquemaAlbumItunes = z.object({
    collectionId: z.number(),
    collectionName: z.string(),
    artistName: z.string(),
    artworkUrl100: z.string().optional(),
    collectionViewUrl: z.string().optional(),
});

export const esquemaArtistaItunes = z.object({
    artistId: z.number(),
    artistName: z.string(),
    primaryGenreName: z.string().optional(),
    artistLinkUrl: z.string().optional(),
});