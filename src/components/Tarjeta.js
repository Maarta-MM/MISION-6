const ETIQUETAS = {cancion: "Canción", album: "Álbum", artista: "Artista"};

export default function Tarjeta({item, children}) {
    
    return (
        <article className="flex gap-4 rounded-xl border border-borde bg-superficie p-4 shadow-sm">
            {item.portada && (
                <img 
                    src = {item.portada} 
                    alt = {`Portada de ${item.nombre}`} 
                    className="h-24 w-24 rounded-lg"
                />
            )}

            <div className="min-w-0 flex-1">
                <h3 className="font-semibold">
                    {item.nombre}
                </h3>
                
                <p className="text-sm text-suave">{item.subtitulo} · {ETIQUETAS[item.tipo]}</p> 

                {item.preview && (
                    <audio 
                        controls 
                        preload="none"
                        src = {item.preview}
                        className="mt-2 w-full"
                    />
                )}
                
                {children}
            </div>
        </article>
    );
}


