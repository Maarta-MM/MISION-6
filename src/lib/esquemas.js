import {z} from "zod";

export const esquemaResena = z.object({
    idItem: z.string().min(1),
    tipo: z.enum(["song", "album"]), //solo puede ser uno de estos dos
    nota: z.number().int().min(1, "Mínimo 1").max(10, "Máximo 10"),
    comentario: z.string().max(500, "Máximo 500 caracteres"),
    nombre: z.string().min(1), // trackName en canciones, collectionName en álbumes
    artista: z.string().min(1),
    portada: z.string().optional(),  //puede fallar o no estar
    preview: z.string().optional(),
    enlace: z.string().optional(), // trackViewUrl en canciones, collectionViewUrl en álbumes
});