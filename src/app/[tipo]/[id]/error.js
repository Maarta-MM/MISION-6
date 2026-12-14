"use client";

export default function ErrorDetalle({ reset }) {
  return (
    <div role="alert" className="rounded-xl border border-peligro bg-superficie p-4">
      <h2 className="font-semibold text-peligro">No pudimos cargar este detalle</h2>
      <p className="text-suave">
        Puede que iTunes no responda o que json-server (npm run api) no esté
        arrancado. Inténtalo de nuevo en unos segundos.
      </p>
      <button
        onClick={reset}
        className="mt-3 rounded-lg bg-marca-fuerte px-4 py-2 text-white hover:opacity-90"
      >
        Reintentar
      </button>
    </div>
  );
}