import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function Filtros({ setFechaInicio, setFechaFin }) {
  const [inicio, setInicio] = useState(null);
  const [fin, setFin] = useState(null);

  const aplicarFiltros = () => {
    setFechaInicio(inicio ? inicio.toISOString().split("T")[0] : null);
    setFechaFin(fin ? fin.toISOString().split("T")[0] : null);
  };

  const limpiarFiltros = () => {
    setInicio(null);
    setFin(null);
    setFechaInicio(null);
    setFechaFin(null);
  };

  return (
    <div className="flex  flex-col sm:flex-row items-center gap-4 mb-4 bg-white p-4 rounded-lg shadow-md">
      <div>
        <label className="block text-sm font-medium mb-1">Fecha Inicio:</label>
        <DatePicker
          selected={inicio}
          onChange={(date) => setInicio(date)}
          dateFormat="yyyy-MM-dd"
          className="border p-2 rounded"
          placeholderText="Selecciona fecha inicio"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Fecha Fin:</label>
        <DatePicker
          selected={fin}
          onChange={(date) => setFin(date)}
          dateFormat="yyyy-MM-dd"
          className="border p-2 rounded"
          placeholderText="Selecciona fecha fin"
        />
      </div>
      <div className="flex gap-2 mt-2 sm:mt-6">
        <button
          onClick={aplicarFiltros}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Aplicar
        </button>
        <button
          onClick={limpiarFiltros}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
        >
          Limpiar
        </button>
      </div>
    </div>
  );
}
