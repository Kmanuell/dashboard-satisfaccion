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

export default function GraficoValores({ data }) {
  // Contar cantidad de votos por valor
  const votosPorValor = data.reduce((acc, item) => {
    acc[item.valor] = (acc[item.valor] || 0) + 1;
    return acc;
  }, {});

  const valores = Object.keys(votosPorValor).sort();
  const counts = valores.map(v => votosPorValor[v]);

  const chartData = {
    labels: valores,
    datasets: [
      {
        label: "Cantidad de votos",
        data: counts,
        backgroundColor: "rgba(16, 185, 129, 0.7)", // verde Tailwind
      }
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Distribución de votos por valor" },
    },
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <Bar data={chartData} options={options} />
    </div>
  );
}
