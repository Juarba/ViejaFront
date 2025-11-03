import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CrearProveedor = () => {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('jwtToken');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nombre, telefono, direccion }),
      });
      if (!res.ok) throw new Error(await res.text());
      navigate('/proveedores');
    } catch (err) {
      alert('Error al crear proveedor: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h2 className="mb-4 text-center text-2xl font-semibold text-brand">Crear Proveedor</h2>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Nombre</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Teléfono</label>
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Dirección</label>
          <input
            type="text"
            value={direccion}
            onChange={(e) => setDireccion(e.target.value)}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          />
        </div>

        <div className="flex justify-between pt-2">
          <button
            type="button"
            onClick={() => navigate('/proveedores')}
            className="rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${loading ? 'bg-white text-brand ring-1 ring-brand cursor-not-allowed' : 'bg-brand text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand'}`}
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CrearProveedor;
