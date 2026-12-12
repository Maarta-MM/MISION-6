import {z} from "zod";

export const esquemaRegistro = z.object({
    usuario: z.string()
        .min(5, "El usuario debe tener mínimo 5 caracteres")
        .max(20, "El usuario no puede tener más de 20 caracteres"),
    contrasena: z.string().min(5, "La contraseña debe tener mínimo 5 caracteres"),
});

export const esquemaLogin = z.object({
    usuario: z.string().min(1, "Escribe tu usuario"),
    contrasena: z.string().min(1, "Escribe tu contrseña"),
});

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