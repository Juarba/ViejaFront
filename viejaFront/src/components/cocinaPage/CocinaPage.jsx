import React, { useEffect, useState } from "react";
import axios from "axios";

export const CocinaPage = () => {
  const [filas, setFilas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPedidos();
  }, []);

  const fetchPedidos = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/Pedido/cocina`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
          },
        }
      );
      setFilas(res.data);
    } catch (err) {
      console.error("Error al obtener pedidos", err);
      setError("Error al cargar los pedidos.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="px-4 py-8">
      <h2 className="mb-4 text-2xl font-semibold">Órdenes para Cocina</h2>
      {loading && (
        <div className="inline-flex items-center gap-2 text-zinc-600">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />{" "}
          Cargando...
        </div>
      )}
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-wine text-white">
                <th className="px-4 py-3 font-semibold">Cliente</th>
                <th className="px-4 py-3 font-semibold">Cantidad</th>
                <th className="px-4 py-3 font-semibold">Menú</th>
                <th className="px-4 py-3 font-semibold">Hora de Entrega</th>
                <th className="px-4 py-3 font-semibold">Observaciones</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((fila, index) => (
                <tr key={index} className="odd:bg-white even:bg-wine/10">
                  <td className="px-4 py-3">{fila.cliente}</td>
                  <td className="px-4 py-3">{fila.cantidad}</td>
                  <td className="px-4 py-3">{fila.menu}</td>
                  <td className="px-4 py-3">
                    {new Date(fila.horaEntrega).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-4 py-3">{fila.nota || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CocinaPage;
