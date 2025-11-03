import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const EditarProveedor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', telefono: '', direccion: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProveedor = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setForm(data);
      } catch (err) {
        alert('Error al cargar proveedor: ' + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProveedor();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('jwtToken');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Proveedor/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(await res.text());
      navigate('/proveedores');
    } catch (err) {
      alert('Error al guardar proveedor: ' + err.message);
    }
  };

  if (loading) return <div className="p-6 text-center text-zinc-600">Cargando...</div>;

  return (
    <div className="mx-auto max-w-lg px-4 py-6">
      <h2 className="mb-4 text-center text-2xl font-semibold text-brand">Editar Proveedor</h2>
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow">
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Nombre</label>
          <input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Teléfono</label>
          <input
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">Dirección</label>
          <input
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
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
            className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
          >
            Guardar cambios
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditarProveedor;
