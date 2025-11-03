import React, { useEffect, useState } from "react";
import ListaComidas from "../listaComidas/ListaComidas";

const MainPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Menu`);
        if (!res.ok) throw new Error("Error al cargar el menú");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleAgregar = (item) => {
    // TODO: Integrar con contexto de carrito / pedidos
    console.log("Agregar", item);
  };

  return (
    <div className="space-y-5">
      <header className="rounded-2xl bg-gradient-to-r from-wine/90 to-brand/90 p-6 text-white shadow">
        <h2 className="text-2xl font-bold tracking-tight">Menú de Hoy</h2>
        <p className="text-sm text-white/80">Elegí tus comidas y agregalas al pedido</p>
      </header>

      {loading && (
        <div className="inline-flex items-center gap-2 text-zinc-600"><span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" /> Cargando...</div>
      )}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
      )}

      {!loading && !error && (
        <ListaComidas items={items} onAgregarAlPedido={handleAgregar} />
      )}
    </div>
  );
};

export default MainPage;
