export default function KPIs({ data }) {
  const totalEncuestas = data.length;
  const promedio = data.length ? (data.reduce((sum,d)=>sum+Number(d.valor),0)/data.length).toFixed(2) : 0;
  const valoresCount = data.reduce((acc,d)=>{ acc[d.valor]=(acc[d.valor]||0)+1; return acc; }, {});
  const valorMasVotado = Object.entries(valoresCount).sort((a,b)=>b[1]-a[1])[0]?.[0] || '-';

  return (
    <div className="flex justify-around bg-gray-100 p-4 rounded-lg mb-6">
      <div>Total Encuestas: <b>{totalEncuestas}</b></div>
      <div>Promedio Satisfacción: <b>{promedio}</b></div>
      <div>Valor Más Votado: <b>{valorMasVotado}</b></div>
    </div>
  );
}
