"use client";

export default function Error({ reset }) {
  return (
    <div className="rounded-xl border border-peligro bg-superficie p-4">
      <h2 className="font-semibold text-peligro">Algo ha fallado</h2>
      <p className="text-suave">
        No pudimos cargar los datos. ¿Está arrancado json-server (npm run api)?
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