import { useMemo } from "react";

export default function Insights({ data }) {
  const { diaMasVotos, horaMasVotos, tendencia } = useMemo(() => {
    if (!data.length) return { diaMasVotos: "-", horaMasVotos: "-", tendencia: "-" };

    // Día con más votos
    const votosPorDia = {};
    data.forEach((item) => {
      votosPorDia[item.fecha] = (votosPorDia[item.fecha] || 0) + 1;
    });
    const diaMasVotos = Object.entries(votosPorDia).sort((a, b) => b[1] - a[1])[0][0];

    // Hora con más votos
    const votosPorHora = {};
    data.forEach((item) => {
      const hour = new Date(item.fecha + "T" + item.hora).getHours();
      votosPorHora[hour] = (votosPorHora[hour] || 0) + 1;
    });
    const horaMasVotos = Object.entries(votosPorHora).sort((a, b) => b[1] - a[1])[0][0];

    // Tendencia de satisfacción
    const sortedData = [...data].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    const primerValor = Number(sortedData[0].valor);
    const ultimoValor = Number(sortedData[sortedData.length - 1].valor);
    let tendencia = "-";
    if (ultimoValor > primerValor) tendencia = "Subiendo 📈";
    else if (ultimoValor < primerValor) tendencia = "Bajando 📉";
    else tendencia = "Estable ➖";

    return { diaMasVotos, horaMasVotos, tendencia };
  }, [data]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mt-6">
      <h2 className="text-lg font-bold mb-2">Insights Automáticos</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          <b>Día con más votos:</b> {diaMasVotos}
        </li>
        <li>
          <b>Hora con más votos:</b> {horaMasVotos}:00
        </li>
        <li>
          <b>Tendencia de satisfacción:</b> {tendencia}
        </li>
      </ul>
    </div>
  );
}
