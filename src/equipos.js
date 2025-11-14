import { useState } from "react";

export function useEquipos() {
  const [equipos, setEquipos] = useState([
    { nombre: "EquipoA", ex: 18 },
    { nombre: "EquipoB", ex: 15 },
    { nombre: "EquipoC", ex: 20 },
    { nombre: "EquipoD", ex: 12 },
    { nombre: "EquipoE", ex: 22 },
    { nombre: "EquipoF", ex: 17 },
    { nombre: "EquipoG", ex: 19 },
    { nombre: "EquipoH", ex: 13 },
    { nombre: "EquipoI", ex: 25 },
    { nombre: "EquipoJ", ex: 10 },
    { nombre: "EquipoK", ex: 14 },
    { nombre: "EquipoL", ex: 11 },
    { nombre: "EquipoM", ex: 16 },
    { nombre: "EquipoN", ex: 21 },
    { nombre: "EquipoO", ex: 9 },
    { nombre: "EquipoP", ex: 8 },
  ]);

  return [equipos, setEquipos];
}
