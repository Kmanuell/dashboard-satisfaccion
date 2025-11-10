import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

/**
 * Hook para traer encuestas desde Supabase
 * - data: arreglo de encuestas
 * - loading: booleano de carga
 * - error: error de consulta
 * @param {string|null} fechaInicio - "YYYY-MM-DD"
 * @param {string|null} fechaFin - "YYYY-MM-DD"
 */
export function useEncuestas(fechaInicio = null, fechaFin = null) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        console.log("Consultando encuestas con:", { fechaInicio, fechaFin });

        // Consulta básica
        let query = supabase.from("satisfaccion_clientes").select("*");

        // Filtros de fecha
        if (fechaInicio) query = query.gte("fecha", fechaInicio);
        if (fechaFin) query = query.lte("fecha", fechaFin);

        const { data: encuestas, error } = await query;

        if (error) {
          console.error("Error Supabase:", error);
          setError(error);
          setData([]);
        } else if (!encuestas || encuestas.length === 0) {
          console.warn("No se encontraron encuestas");
          setData([]);
        } else {
          // Mapear datos asegurando tipos correctos
          const mappedData = encuestas.map((item) => ({
            id: item.id, // uuid
            valor: Number(item.valor), // int2 a Number
            fecha: item.fecha,          // date como string
            hora: item.hora,            // time como string
          }));

          console.log("Encuestas obtenidas:", mappedData);
          setData(mappedData);
        }
      } catch (err) {
        console.error("Error inesperado:", err);
        setError(err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [fechaInicio, fechaFin]);

  return { data, loading, error };
}
