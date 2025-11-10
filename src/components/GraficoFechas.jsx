import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function GraficoFechas({ data }) {
  // Contar cantidad de votos por fecha
  const votosPorFecha = data.reduce((acc, item) => {
    acc[item.fecha] = (acc[item.fecha] || 0) + 1;
    return acc;
  }, {});

  const fechas = Object.keys(votosPorFecha).sort();
  const valores = fechas.map(fecha => votosPorFecha[fecha]);

  const chartData = {
    labels: fechas,
    datasets: [
      {
        label: "Votos por Fecha",
        data: valores,
        backgroundColor: "rgba(59, 130, 246, 0.7)", // azul Tailwind
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Distribución de votos por fecha" },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <Bar data={chartData} options={options} />
    </div>
  );
}
