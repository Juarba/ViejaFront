import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ResumenCaja = () => {
  const [cajas, setCajas] = useState([]);
  const [filtro, setFiltro] = useState("dia");
  const [fecha, setFecha] = useState(new Date());
  const [desde, setDesde] = useState(new Date());
  const [hasta, setHasta] = useState(new Date());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const apiUrl = `${import.meta.env.VITE_API_URL}/api/Caja`;

  const fetchCaja = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("jwtToken");
      const headers = {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      };

      let response, text, data;

      if (filtro === "dia") {
        const fechaStr = fecha.toISOString().split("T")[0];
        response = await fetch(`${apiUrl}/dia/por-fecha?fecha=${fechaStr}`, { headers });
        if (!response.ok) throw new Error("Error al cargar resumen diario");
        text = await response.text();
        data = text ? JSON.parse(text) : null;
        setCajas(data ? [data] : []);
      } else if (filtro === "semana") {
        const fechaHasta = new Date(fecha);
        const fechaDesde = new Date(fecha);
        fechaDesde.setDate(fechaDesde.getDate() - 6);
        const desdeStr = fechaDesde.toISOString();
        const hastaStr = fechaHasta.toISOString();
        response = await fetch(`${apiUrl}/rango?desde=${desdeStr}&hasta=${hastaStr}`, { headers });
        if (!response.ok) throw new Error("Error al cargar resumen semanal");
        text = await response.text();
        data = text ? JSON.parse(text) : [];
        setCajas(data);
      } else if (filtro === "mes") {
        const mes = fecha.toISOString().slice(0, 7);
        response = await fetch(`${apiUrl}/ResumenMensual?mes=${mes}`, { headers });
        if (!response.ok) throw new Error("Error al cargar resumen mensual");
        text = await response.text();
        data = text ? JSON.parse(text) : null;
        setCajas(data ? [data] : []);
      } else if (filtro === "anio") {
        const anio = fecha.getFullYear();
        response = await fetch(`${apiUrl}/ResumenAnual?anio=${anio}`, { headers });
        if (!response.ok) throw new Error("Error al cargar resumen anual");
        text = await response.text();
        data = text ? JSON.parse(text) : null;
        setCajas(data ? [data] : []);
      } else if (filtro === "rango") {
        const desdeStr = desde.toISOString();
        const hastaStr = hasta.toISOString();
        response = await fetch(`${apiUrl}/rango?desde=${desdeStr}&hasta=${hastaStr}`, { headers });
        if (!response.ok) throw new Error("Error al cargar resumen por rango");
        text = await response.text();
        data = text ? JSON.parse(text) : [];
        setCajas(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaja();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtro, fecha, desde, hasta]);

  const exportarPDF = async () => {
    try {
      const token = localStorage.getItem("jwtToken");
      const headers = { ...(token && { Authorization: `Bearer ${token}` }) };

      let url = "";
      if (filtro === "dia") {
        const fechaStr = fecha.toISOString().split("T")[0];
        url = `${apiUrl}/exportar-resumen-dia?fecha=${fechaStr}`;
      } else if (filtro === "semana") {
        const fechaHasta = new Date(fecha);
        const fechaDesde = new Date(fecha);
        fechaDesde.setDate(fechaDesde.getDate() - 6);
        url = `${apiUrl}/exportar-pdf-semana?desde=${fechaDesde.toISOString()}&hasta=${fechaHasta.toISOString()}`;
      } else if (filtro === "mes") {
        const mes = fecha.toISOString().slice(0, 7);
        url = `${apiUrl}/exportar-pdf-mes?mes=${mes}`;
      } else if (filtro === "anio") {
        url = `${apiUrl}/exportar-pdf-anio?anio=${fecha.getFullYear()}`;
      } else if (filtro === "rango") {
        url = `${apiUrl}/exportar-pdf-semana?desde=${desde.toISOString()}&hasta=${hasta.toISOString()}`;
      }

      const response = await fetch(url, { headers });
      if (!response.ok) throw new Error("Error al exportar PDF");

      const blob = await response.blob();
      const pdfUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = pdfUrl;
      let nombreArchivo = "ResumenCaja.pdf";
      if (filtro === "dia") nombreArchivo = `ResumenCaja_${fecha.toISOString().split("T")[0]}.pdf`;
      else if (filtro === "mes") nombreArchivo = `ResumenCaja_${fecha.toISOString().slice(0, 7)}.pdf`;
      else if (filtro === "anio") nombreArchivo = `ResumenCaja_${fecha.getFullYear()}.pdf`;
      link.download = nombreArchivo;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      alert("Hubo un error al exportar el PDF.");
    }
  };

  const verDetalles = (f) => {
    const fechaStr = new Date(f).toISOString().split("T")[0];
    navigate(`/admin/caja/detalle?fecha=${fechaStr}`);
  };

  return (
    <div className="mx-auto mt-6 max-w-7xl px-4">
      <h2 className="mb-4 text-2xl font-semibold text-brand">Resumen de Caja</h2>

      {/* Filtros */}
      <div className="mb-4 grid gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow md:grid-cols-[auto_auto_1fr] md:items-end">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Filtro</label>
        <select
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-40 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          >
            <option value="dia">Día</option>
            <option value="semana">Semana</option>
            <option value="mes">Mes</option>
            <option value="anio">Año</option>
            <option value="rango">Rango</option>
          </select>
        </div>

        {(filtro === "dia" || filtro === "semana") && (
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Fecha</label>
            <input
              type="date"
              value={fecha.toISOString().slice(0, 10)}
              onChange={(e) => setFecha(new Date(e.target.value))}
              className="w-44 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>
        )}

        {filtro === "mes" && (
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Mes</label>
            <input
              type="month"
              value={fecha.toISOString().slice(0, 7)}
              onChange={(e) => {
                const [y, m] = e.target.value.split("-");
                setFecha(new Date(Number(y), Number(m) - 1, 1));
              }}
              className="w-44 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>
        )}

        {filtro === "anio" && (
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Año</label>
            <input
              type="number"
              value={fecha.getFullYear()}
              onChange={(e) => {
                const y = Math.max(1970, Math.min(3000, Number(e.target.value) || fecha.getFullYear()));
                setFecha(new Date(y, 0, 1));
              }}
              className="w-32 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>
        )}

        {filtro === "rango" && (
          <div className="grid grid-cols-2 gap-3 md:col-span-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">Desde</label>
              <input
                type="date"
                value={desde.toISOString().slice(0, 10)}
                onChange={(e) => setDesde(new Date(e.target.value))}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">Hasta</label>
              <input
                type="date"
                value={hasta.toISOString().slice(0, 10)}
                onChange={(e) => setHasta(new Date(e.target.value))}
                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
              />
            </div>
          </div>
        )}

        <div className="md:justify-self-end">
          <button
            onClick={exportarPDF}
            className="mt-1 inline-flex items-center rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-red-600 hover:ring-1 hover:ring-red-600"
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
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
      )}

      {!loading && !error && (
        <>
          {cajas.length > 1 && (
            <div className="mb-3 rounded-lg border border-sky-200 bg-sky-50 p-3 text-sm text-sky-900">
              <strong>Totales Generales:</strong>
              <div>
                Ingresos: $
                {cajas.reduce((acc, c) => acc + (c.totalIngresos || 0), 0).toFixed(2)} {" | "}
                Egresos: $
                {cajas.reduce((acc, c) => acc + (c.totalEgresos || 0), 0).toFixed(2)} {" | "}
                Neto: $
                {cajas
                  .reduce((acc, c) => acc + ((c.totalIngresos || 0) - (c.totalEgresos || 0)), 0)
                  .toFixed(2)}
              </div>
            </div>
          )}

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-brand text-white">
                  {cajas.length > 1 && <th className="px-4 py-3">IdCaja</th>}
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-4 py-3">Ingresos (Bruto)</th>
                  <th className="px-4 py-3">Egresos</th>
                  <th className="px-4 py-3">Neto</th>
                  <th className="px-4 py-3">Detalles</th>
                </tr>
              </thead>
              <tbody>
                {cajas.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center italic text-zinc-500">
                      No hay datos para mostrar para la fecha seleccionada.
                    </td>
                  </tr>
                ) : (
                  cajas.map((caja, index) => (
                    <tr key={index} className="odd:bg-white even:bg-zinc-50">
                      {cajas.length > 1 && <td className="px-4 py-3">{caja.idCaja ?? "-"}</td>}
                      <td className="px-4 py-3">{caja.fecha ? new Date(caja.fecha).toLocaleDateString() : "-"}</td>
                      <td className="px-4 py-3">${(caja.totalIngresos ?? 0).toFixed(2)}</td>
                      <td className="px-4 py-3">${(caja.totalEgresos ?? 0).toFixed(2)}</td>
                      <td className="px-4 py-3">${((caja.totalIngresos ?? 0) - (caja.totalEgresos ?? 0)).toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => verDetalles(caja.fecha)}
                          className="rounded-lg border border-sky-600 px-3 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-50"
                        >
                          Ver Detalles
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ResumenCaja;
