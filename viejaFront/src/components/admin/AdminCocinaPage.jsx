import React, { useEffect, useState } from "react";
import axios from "axios";

export const AdminCocinaPage = () => {
  const [filas, setFilas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    if (mensaje) {
      const timer = setTimeout(() => setMensaje(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [mensaje]);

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

  const marcarDetalleComoListo = async (idDetalle) => {
    try {
      await axios.put(
        `${
          import.meta.env.VITE_API_URL
        }/api/marcar-detalle-listo}/${idDetalle}`,
        null,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("jwtToken")}`,
          },
        }
      );
      setMensaje("Detalle marcado como listo.");
      setFilas((prev) => prev.filter((fila) => fila.idDetalle !== idDetalle));
    } catch (err) {
      console.error("Error al marcar detalle como listo", err);
      setError("No se pudo marcar el detalle como listo.");
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      fetchPedidos();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const obtenerNombreMetodoPago = (valor) => {
    if (valor === "EfectivoTransferencia") return "Efectivo / Transferencia";
    if (valor === "CuentaCorriente") return "Cuenta Corriente";
    return "-";
  };
  return (
    <div className="px-4 py-8">
      <h2 className="mb-4 text-2xl font-semibold">
        Órdenes en Cocina - Administrador
      </h2>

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
      {mensaje && (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
          {mensaje}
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
                <th className="px-4 py-3 font-semibold">Metodo de pago</th>
                <th className="px-4 py-3 font-semibold">Acción</th>
              </tr>
            </thead>
            <tbody>
              {filas.map((fila) => (
                <tr
                  key={fila.idDetalle}
                  className="odd:bg-white even:bg-wine/10"
                >
                  <td className="px-4 py-3 text-center">{fila.cliente}</td>
                  <td className="px-4 py-3">{fila.cantidad}</td>
                  <td className="px-4 py-3">{fila.menu}</td>
                  <td className="px-4 py-3">
                    {new Date(fila.horaEntrega).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    {obtenerNombreMetodoPago(fila.metodoPago)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => marcarDetalleComoListo(fila.idDetalle)}
                      className="inline-flex items-center rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                    >
                      Marcar como Listo
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminCocinaPage;
