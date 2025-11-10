import { useState } from "react";
import { useEncuestas } from "./hooks/useEncuestas";
import GraficoValores from "./components/GraficoValores";
import GraficoFechas from "./components/GraficoFechas";
import Heatmap from "./components/Heatmap";
import KPIs from "./components/KPIs";
import Insights from "./components/Insights";
import Filtros from "./components/Filtros";

export default function App() {
  const [fechaInicio, setFechaInicio] = useState(null);
  const [fechaFin, setFechaFin] = useState(null);

  const { data, loading } = useEncuestas(fechaInicio, fechaFin);

  if (loading) return <div className="p-4">Cargando encuestas...</div>;

  return (
  <div className="p-6 bg-gray-100 min-h-screen w-4/5 mx-auto grid grid-cols-2 gap-6">
  <Filtros setFechaInicio={setFechaInicio} setFechaFin={setFechaFin} />
  <KPIs data={data} />
  <GraficoValores data={data} />
  <GraficoFechas data={data} />
  <Heatmap data={data} />
  <Insights data={data} />
</div>
  );
}
