import { useMemo } from "react";

// Este componente muestra una "heatmap" simple usando Tailwind, no requiere librerías extra
export default function Heatmap({ data }) {
  // Crear matriz de 24 horas x 7 días
  const heatData = useMemo(() => {
    const matrix = Array.from({ length: 24 }, () => Array(7).fill(0));

    data.forEach((item) => {
      const date = new Date(item.fecha + "T" + item.hora); // convertir a Date
      const day = date.getDay(); // 0=domingo, 1=lunes...
      const hour = date.getHours();
      matrix[hour][day] += 1;
    });

    return matrix;
  }, [data]);

  const maxCount = Math.max(...heatData.flat(), 1); // para normalizar colores

  return (
    <div className="overflow-x-auto p-4 rounded-lg shadow-md">
      <h2 className="text-lg bg-sky-100 font-bold mb-2">Heatmap de votos por hora y día</h2>
      <table className="border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-1">Hora/Día</th>
            {["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"].map((d) => (
              <th key={d} className="border p-1">{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {heatData.map((row, hour) => (
            <tr key={hour}>
              <td className="border p-1">{hour}:00</td>
              {row.map((count, day) => {
                const intensity = Math.round((count / maxCount) * 255);
                return (
                  <td
                    key={day}
                    className="border p-1 text-center"
                    style={{ backgroundColor: `rgb(59,130,246, ${count / maxCount})` }}
                  >
                    {count}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
