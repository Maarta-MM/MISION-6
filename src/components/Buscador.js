"use client";

import { useState } from "react";
import Busqueda from "@/components/Busqueda";
import Resultados from "@/components/Resultados";

export default function Buscador() {
  const [consulta, setConsulta] = useState(null);

  return (
    <div className="space-y-6">
      <Busqueda onBuscar={setConsulta} />
      <Resultados consulta={consulta} />
    </div>
  );
}