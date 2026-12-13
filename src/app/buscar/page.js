import Buscador from "@/components/Buscador";

export const metadata = { title: "Buscar · Sonora" };

export default function PaginaBuscar() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Buscar música</h1>
      <Buscador />
    </section>
  );
}