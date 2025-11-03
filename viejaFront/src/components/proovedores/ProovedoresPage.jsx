import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProveedoresPage = () => {
  const [proveedores, setProveedores] = useState([]);
  const [filtroNombre, setFiltroNombre] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setProveedores(data);
      } catch (err) {
        setError("Error al cargar proveedores.");
      } finally {
        setLoading(false);
      }
    };
    fetchProveedores();
  }, []);

  const proveedoresFiltrados = proveedores.filter((p) =>
    (p.nombre || '').toLowerCase().includes(filtroNombre.toLowerCase())
  );

  return (
    <div className="mx-auto my-4 max-w-7xl px-4">
      <h2 className="mb-4 text-center text-2xl font-semibold text-brand">
        Gestión de Proveedores
      </h2>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-200 bg-brand px-4 py-3 text-white">
          <div className="grid items-center gap-3 md:grid-cols-[1fr_auto]">
            <input
              type="text"
              placeholder="Buscar por nombre"
              value={filtroNombre}
              onChange={(e) => setFiltroNombre(e.target.value)}
              className="w-full rounded-lg border border-white/30 bg-white/10 px-3 py-2 text-sm placeholder:text-white/70 outline-none focus:bg-white focus:text-zinc-900 focus:ring-2 focus:ring-white"
            />
            <button
              onClick={() => navigate('/proveedores/crear')}
              className="justify-self-end rounded-lg border border-white bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand"
            >
              Agregar Proveedor
            </button>
          </div>
        </div>

        {error && (
          <div className="border-b border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
        )}

        {loading ? (
          <div className="p-6 text-center text-zinc-600">
            <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />
            Cargando...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-brand text-white">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Teléfono</th>
                  <th className="px-4 py-3">Dirección</th>
                  <th className="px-4 py-3 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {proveedoresFiltrados.map((p) => (
                  <tr key={p.idProveedor} className="odd:bg-white even:bg-zinc-50">
                    <td className="px-4 py-3">{p.idProveedor}</td>
                    <td className="px-4 py-3">{p.nombre}</td>
                    <td className="px-4 py-3">{p.telefono}</td>
                    <td className="px-4 py-3">{p.direccion}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => navigate(`/proveedores/editar/${p.idProveedor}`)}
                          className="rounded-lg border px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                        >
                          Editar
                        </button>
                        <button
                          onClick={async () => {
                            const ok = window.confirm('¿Eliminar proveedor?');
                            if (!ok) return;
                            try {
                              const token = localStorage.getItem('jwtToken');
                              const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor/${p.idProveedor}`, {
                                method: 'DELETE',
                                headers: { Authorization: `Bearer ${token}` },
                              });
                              if (!res.ok) throw new Error(await res.text());
                              setProveedores((prev) => prev.filter((prov) => prov.idProveedor !== p.idProveedor));
                            } catch (err) {
                              alert('Error al eliminar proveedor: ' + err.message);
                            }
                          }}
                          className="rounded-lg border px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProveedoresPage;