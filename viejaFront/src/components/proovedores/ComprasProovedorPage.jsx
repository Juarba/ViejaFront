import React, { useState, useEffect } from "react";

const ComprasProveedorPage = () => {
  const [proveedores, setProveedores] = useState([]);
  const [idProveedor, setIdProveedor] = useState("");
  const [detalle, setDetalle] = useState("");
  const [monto, setMonto] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setProveedores(data);
      } catch (err) {
        setError("No se pudieron cargar los proveedores.");
      }
    };
    fetchProveedores();
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/CompraProveedor`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          idProveedor: parseInt(idProveedor),
          detalle,
          monto: parseFloat(monto),
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Error al registrar compra.");

      setMensaje("Compra registrada exitosamente.");
      setIdProveedor("");
      setDetalle("");
      setMonto("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto mt-6 max-w-4xl px-4">
      <h2 className="mb-4 text-2xl font-semibold">Registrar Compra a Proveedor</h2>

      {mensaje && (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">{mensaje}</div>
      )}
      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label className="mb-1 block text-sm font-medium text-zinc-700">Proveedor</label>
            <select
              value={idProveedor}
              onChange={(e) => setIdProveedor(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            >
              <option value="">Seleccione un proveedor</option>
              {proveedores.map((prov) => (
                <option key={prov.idProveedor} value={prov.idProveedor}>
                  {prov.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="mb-1 block text-sm font-medium text-zinc-700">Monto</label>
            <input
              type="number"
              step="0.01"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>

          <div className="md:col-span-3">
            <label className="mb-1 block text-sm font-medium text-zinc-700">Detalle</label>
            <input
              type="text"
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>
        </div>

        <div className="mt-4">
          <button
            type="submit"
            className="inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
          >
            Registrar Compra
          </button>
        </div>
      </form>
    </div>
  );
};

export default ComprasProveedorPage;
