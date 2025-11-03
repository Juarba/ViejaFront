import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const DetalleCaja = () => {
  const [searchParams] = useSearchParams();
  const fecha = searchParams.get("fecha");
  const navigate = useNavigate();

  const [movimientos, setMovimientos] = useState([]);
  const [ingresos, setIngresos] = useState(0);
  const [egresos, setEgresos] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cajaInexistente, setCajaInexistente] = useState(false);

  const apiUrl = `${import.meta.env.VITE_API_URL}/api/Caja/dia/por-fecha`;

  useEffect(() => {
    const fetchMovimientos = async () => {
      try {
        setLoading(true);
        setError(null);
        setCajaInexistente(false);

        const token = localStorage.getItem("jwtToken");
        const headers = {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        };

        const response = await fetch(`${apiUrl}?fecha=${fecha}`, { headers });
        if (!response.ok) {
          if (response.status === 404) {
            setCajaInexistente(true);
            return;
          }
          throw new Error("No se pudo cargar la caja");
        }

        const data = await response.json();
        if (!data || !data.movimientos) {
          setCajaInexistente(true);
          return;
        }

        setMovimientos(data.movimientos || []);
        setIngresos(data.totalIngresos || 0);
        setEgresos(data.totalEgresos || 0);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (fecha) fetchMovimientos();
  }, [fecha]);

  const exportarPDF = () => {
    window.open(
      `${import.meta.env.VITE_API_URL}/api/Caja/exportar-resumen-dia?fecha=${fecha}`,
      "_blank"
    );
  };

  return (
    <div className="mx-auto mt-6 max-w-6xl px-4">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h3 className="text-2xl font-semibold text-brand">Detalle de Caja</h3>
          <p className="text-sm text-zinc-600">
            Fecha: {fecha ? new Date(fecha).toLocaleDateString() : "-"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/admin/caja")}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Volver a Caja
          </button>
          <button
            onClick={exportarPDF}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
          >
            Exportar PDF
          </button>
        </div>
      </div>

      {loading && (
        <div className="my-8 text-center text-zinc-600">
          <span className="mr-2 inline-block h-5 w-5 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />
          Cargando...
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && cajaInexistente && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-800">
          No hay caja registrada para esta fecha.
        </div>
      )}

      {!loading && !error && !cajaInexistente && (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-brand text-white">
                <th className="px-4 py-3">Fecha/Hora</th>
                <th className="px-4 py-3">Concepto</th>
                <th className="px-4 py-3">Debe</th>
                <th className="px-4 py-3">Haber</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-6 text-center italic text-zinc-500"
                  >
                    No hay movimientos para esta fecha.
                  </td>
                </tr>
              ) : (
                movimientos.map((mov, idx) => (
                  <tr key={idx} className="odd:bg-white even:bg-zinc-50">
                    <td className="px-4 py-3">
                      {new Date(mov.fecha).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">{mov.concepto}</td>
                    <td className="px-4 py-3">
                      {!mov.esIngreso ? `$${mov.monto.toFixed(2)}` : "-"}
                    </td>
                    <td className="px-4 py-3">
                      {mov.esIngreso ? `$${mov.monto.toFixed(2)}` : "-"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot>
              <tr className="bg-zinc-50 font-semibold">
                <th colSpan={2} className="px-4 py-3">
                  Totales
                </th>
                <th className="px-4 py-3">${egresos.toFixed(2)}</th>
                <th className="px-4 py-3">${ingresos.toFixed(2)}</th>
              </tr>
              <tr className="bg-zinc-100 font-semibold">
                <th colSpan={2} className="px-4 py-3">
                  Saldo final
                </th>
                <th
                  colSpan={2}
                  className={`px-4 py-3 ${
                    ingresos - egresos >= 0
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  ${(ingresos - egresos).toFixed(2)}
                </th>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
};

export default DetalleCaja;
