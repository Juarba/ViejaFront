import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const DeliveryPedidosPage = () => {
  const { user } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState(null);

  const fetchPedidos = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/PedidoDelivery/${user.id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Error HTTP:", res.status, errorText);
        setMensaje({ texto: "No se pudieron cargar los pedidos", tipo: "danger" });
        return;
      }
      const data = await res.json();
      setPedidos(data);
    } catch (error) {
      console.error("Error al obtener pedidos:", error);
      setMensaje({ texto: "Error de red o del servidor", tipo: "danger" });
    } finally {
      setLoading(false);
    }
  };

  const marcarEntregado = async (idPedido) => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PedidoDelivery/entregar/${idPedido}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (!response.ok) {
        const texto = await response.text();
        console.error("Error al marcar como entregado:", texto);
        setMensaje({ texto: "No se pudo marcar como entregado", tipo: "danger" });
        return;
      }
      await fetchPedidos();
      setMensaje({ texto: "Pedido marcado como entregado", tipo: "success" });
      setTimeout(() => setMensaje(null), 3000);
    } catch (error) {
      console.error("Error marcando como entregado:", error);
      setMensaje({ texto: "Error de red", tipo: "danger" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (user && user.id && user.token) fetchPedidos();
    }, 15000);
    return () => clearInterval(intervalo);
  }, [user]);

  useEffect(() => { if (user && user.id && user.token) fetchPedidos(); }, [user]);

  if (!user) return <p className="px-4 py-6">Cargando usuario...</p>;
  if (loading) return <div className="px-4 py-6"><span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />Cargando...</div>;

  return (
    <div className="mx-auto mt-6 max-w-5xl px-4">
      <h2 className="mb-3 text-2xl font-semibold">Mis Pedidos</h2>
      {mensaje && (
        <div className={`mb-3 rounded-lg p-3 text-sm ${mensaje.tipo === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'} border`}>
          {mensaje.texto}
        </div>
      )}

      {pedidos.length === 0 ? (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-blue-700">No tenés pedidos asignados.</div>
      ) : (
        <div className="space-y-3">
          {pedidos.map((pedido) => (
            <details key={pedido.idPedido} className="group rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <div className="font-medium">{pedido.clienteNombre} - Total: ${pedido.total.toFixed(2)}</div>
                <span className="text-zinc-400 transition group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-3 space-y-2 text-sm text-zinc-700">
                <p><strong>Dirección:</strong> {pedido.direccion}</p>
                <p><strong>Teléfono:</strong> {pedido.telefono}</p>
                {pedido.estado === 3 ? (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700">Pedido ya entregado</div>
                ) : (
                  <button onClick={() => marcarEntregado(pedido.idPedido)} className="inline-flex items-center rounded-xl bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700">
                    Marcar como entregado
                  </button>
                )}
              </div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
};

export default DeliveryPedidosPage;
