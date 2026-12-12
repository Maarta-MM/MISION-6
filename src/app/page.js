import { obtenerResenas } from "@/lib/db";
import TarjetaResena from "@/components/TarjetaResena";

export default async function Inicio(){
  const resenas = await obtenerResenas();
  const recientes = [...resenas].reverse();

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Últimas reseñas</h1>

      {recientes.length === 0 ? (
        <p>Aún no hay reseñas.</p>
      ) : (
        <ul className="space-y-4">
          {recientes.map((resena) => (
            <li key={resena.id}>
              <TarjetaResena resena={resena} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}