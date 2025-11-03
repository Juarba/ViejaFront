import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProveedorComprasPage = () => {
  const { id } = useParams();
  const [compras, setCompras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCompras = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Compra/proveedor/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setCompras(data);
      } catch (err) {
        setError('Error al cargar las compras del proveedor');
      } finally {
        setLoading(false);
      }
    };
    fetchCompras();
  }, [id]);

  return (
    <div className="mx-auto my-4 max-w-6xl px-4">
      <h2 className="mb-4 text-center text-2xl font-semibold text-brand">Compras del Proveedor</h2>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}

      {loading ? (
        <div className="text-center text-zinc-600">
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" /> Cargando...
        </div>
      ) : compras.length === 0 ? (
        <p className="text-center text-sm text-zinc-600">No hay compras registradas para este proveedor.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Método de Pago</th>
              </tr>
            </thead>
            <tbody>
              {compras.map((c) => (
                <tr key={c.idCompra} className="odd:bg-white even:bg-zinc-50">
                  <td className="px-4 py-3">{c.idCompra}</td>
                  <td className="px-4 py-3">{new Date(c.fecha).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-semibold">${c.total?.toFixed(2)}</td>
                  <td className="px-4 py-3">{c.metodoPago || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProveedorComprasPage;
