"use client";

export default function Error({ reset }) {
  return (
    <div className="rounded border border-red-300 bg-red-50 p-4">
      <h2 className="font-semibold text-red-700">Algo ha fallado</h2>
      <p>No pudimos cargar los datos. ¿Está arrancado json-server (npm run api)?</p>
      <button onClick={reset} className="mt-2 underline">
        Reintentar
      </button>
    </div>
  );
}