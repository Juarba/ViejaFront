import React, { useEffect, useState } from "react";
import Select from "react-select";

const StockManager = () => {
  const [comidas, setComidas] = useState([]);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stockData, setStockData] = useState({});

  const [toast, setToast] = useState({ show: false, message: "", variant: "success" });

  // Modales
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [showComidaModal, setShowComidaModal] = useState(false);
  const [showEditarModal, setShowEditarModal] = useState(false);
  const [editandoTipo, setEditandoTipo] = useState(null); // "comida" | "menu"
  const [editandoItem, setEditandoItem] = useState(null);

  const formularioMenuVacio = {
    nombre: "",
    descripcion: "",
    precio: 0,
    stock: 0,
    idRestaurante: 1,
    imagenUrl: "/images/logo-png.png",
    idComidas: [],
    activo: true,
  };

  const formularioComidaVacio = {
    comida: "",
    codComida: 0,
    precio: 0,
    stock: 0,
    activo: true,
    imagenUrl: "/images/logo-png.png",
  };

  const [nuevoMenu, setNuevoMenu] = useState(formularioMenuVacio);
  const [nuevaComida, setNuevaComida] = useState(formularioComidaVacio);

  const showToast = (message, variant = "success") => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast((prev) => ({ ...prev, show: false })), 3000);
  };

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("jwtToken");
      const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
      try {
        const [comidasRes, menusRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, { headers }),
          fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, { headers }),
        ]);
        const comidasData = comidasRes.ok ? await comidasRes.json() : [];
        const menusData = menusRes.ok ? await menusRes.json() : [];
        setComidas(comidasData);
        setMenus(menusData);

        const inicial = {};
        comidasData.forEach((c) => (inicial[`comida-${c.idComida}`] = c.stock ?? 0));
        menusData.forEach((m) => (inicial[`menu-${m.idMenu}`] = m.stock ?? 0));
        setStockData(inicial);
      } catch {
        showToast("Error al cargar datos desde el servidor", "danger");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleActivo = async (tipo, id, estadoActual) => {
    const token = localStorage.getItem("jwtToken");
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
    const endpoint =
      tipo === "comida"
        ? `${import.meta.env.VITE_API_URL}/api/Comidas/toggle-activo/${id}`
        : `${import.meta.env.VITE_API_URL}/api/Menus/toggle-activo/${id}`;
    try {
      const resp = await fetch(endpoint, { method: "PUT", headers });
      if (!resp.ok) throw new Error();
      showToast(`${tipo} ${id} ahora está ${!estadoActual ? "activo" : "inactivo"}`, "success");
      // recargar
      const [comidasRes, menusRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, { headers }),
        fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, { headers }),
      ]);
      const comidasData = comidasRes.ok ? await comidasRes.json() : [];
      const menusData = menusRes.ok ? await menusRes.json() : [];
      setComidas(comidasData);
      setMenus(menusData);
    } catch {
      showToast(`Error al cambiar estado de ${tipo}`, "danger");
    }
  };

  const eliminarItem = async (tipo, id) => {
    if (!window.confirm("¿Estás seguro de que querés eliminar este ítem?")) return;
    const token = localStorage.getItem("jwtToken");
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
    const endpoint =
      tipo === "comida"
        ? `${import.meta.env.VITE_API_URL}/api/Comidas/Delete/${id}`
        : `${import.meta.env.VITE_API_URL}/api/Menus/${id}`;
    try {
      const resp = await fetch(endpoint, { method: "DELETE", headers });
      if (!resp.ok) throw new Error();
      showToast(`${tipo === "comida" ? "Comida" : "Menú"} eliminado correctamente`, "success");
      // refrescar
      const [comidasRes, menusRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, { headers }),
        fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, { headers }),
      ]);
      if (comidasRes.ok) setComidas(await comidasRes.json());
      if (menusRes.ok) setMenus(await menusRes.json());
    } catch {
      showToast("Error al eliminar", "danger");
    }
  };

  const crearNuevoMenu = async () => {
    const { nombre, descripcion, precio, stock, idRestaurante, idComidas } = nuevoMenu;
    if (!nombre || !descripcion || !precio || !stock || !idRestaurante || idComidas.length === 0) {
      showToast("Por favor completá todos los campos requeridos", "danger");
      return;
    }
    const token = localStorage.getItem("jwtToken");
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, {
        method: "POST",
        headers,
        body: JSON.stringify(nuevoMenu),
      });
      if (!resp.ok) throw new Error();
      showToast("Menú creado correctamente", "success");
      setNuevoMenu(formularioMenuVacio);
      setShowMenuModal(false);
      const menusResp = await fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, { headers });
      if (menusResp.ok) {
        const nuevosMenus = await menusResp.json();
        setMenus(nuevosMenus);
        setStockData((prev) => {
          const copia = { ...prev };
          nuevosMenus.forEach((m) => (copia[`menu-${m.idMenu}`] = m.stock ?? 0));
          return copia;
        });
      }
    } catch {
      showToast("Error al crear el menú", "danger");
    }
  };

  const crearNuevaComida = async () => {
    if (!nuevaComida.comida.trim()) {
      showToast("El nombre de la comida es obligatorio", "danger");
      return;
    }
    const token = localStorage.getItem("jwtToken");
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/Add`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          comida: nuevaComida.comida,
          codComida: 0,
          precio: 0,
          stock: 0,
          activo: nuevaComida.activo,
          imagenUrl: "/images/logo-png.png",
        }),
      });
      if (!resp.ok) throw new Error();
      showToast("Comida creada correctamente", "success");
      setNuevaComida(formularioComidaVacio);
      setShowComidaModal(false);
      const comidasResp = await fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, { headers });
      if (comidasResp.ok) setComidas(await comidasResp.json());
    } catch {
      showToast("Error al crear comida", "danger");
    }
  };

  const abrirEditar = (tipo, item) => {
    setEditandoTipo(tipo);
    setEditandoItem({ ...item, stock: tipo === 'menu' ? (stockData[`menu-${item.idMenu}`] ?? item.stock) : item.stock });
    setShowEditarModal(true);
  };

  const guardarEdicion = async () => {
    if (!editandoItem) return;
    const token = localStorage.getItem("jwtToken");
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    try {
      if (editandoTipo === "comida") {
        const endpoint = `${import.meta.env.VITE_API_URL}/api/Comidas/Update/${editandoItem.idComida}`;
        const payload = {
          comida: editandoItem.comida,
          codComida: editandoItem.codComida ?? 0,
          activo: !!editandoItem.activo,
          precio: editandoItem.precio ?? 0,
        };
        const resp = await fetch(endpoint, { method: 'PUT', headers, body: JSON.stringify(payload) });
        if (!resp.ok) throw new Error();
      } else {
        const endpoint = `${import.meta.env.VITE_API_URL}/api/Menus/${editandoItem.idMenu}`;
        const payload = {
          idMenu: editandoItem.idMenu,
          nombre: editandoItem.nombre,
          descripcion: editandoItem.descripcion,
          precio: Number(editandoItem.precio) || 0,
          stock: parseInt(editandoItem.stock) || 0,
          idRestaurante: editandoItem.idRestaurante,
          activo: !!editandoItem.activo,
          imagenUrl: editandoItem.imagenUrl,
          idComidas: editandoItem.idComidas ?? [],
        };
        const resp = await fetch(endpoint, { method: 'PUT', headers, body: JSON.stringify(payload) });
        if (!resp.ok) throw new Error();
      }

      showToast("Actualizado", "success");
      setShowEditarModal(false);

      const [comidasRes, menusRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, { headers }),
        fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, { headers }),
      ]);
      const comidasData = comidasRes.ok ? await comidasRes.json() : [];
      const menusData = menusRes.ok ? await menusRes.json() : [];
      setComidas(comidasData);
      setMenus(menusData);

      const nuevoStock = {};
      comidasData.forEach((c) => (nuevoStock[`comida-${c.idComida}`] = c.stock ?? 0));
      menusData.forEach((m) => (nuevoStock[`menu-${m.idMenu}`] = m.stock ?? 0));
      setStockData(nuevoStock);
    } catch {
      showToast("Error al actualizar", "danger");
    }
  };

  if (loading) {
    return (
      <div className="px-4 py-10 text-center text-zinc-600">
        <span className="mr-2 inline-block h-5 w-5 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent"/>
        Cargando...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Botones superiores */}
      <div className="mb-4 flex flex-wrap justify-center gap-2">
        <button
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
          onClick={() => setShowComidaModal(true)}
        >
          Añadir Comida
        </button>
        <button
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
          onClick={() => setShowMenuModal(true)}
        >
          Añadir Menú
        </button>
      </div>

      <h3 className="mb-3 text-xl font-semibold">Administrar Stock</h3>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Comidas */}
        <div>
          <h5 className="mb-2 text-center text-lg font-medium">Comidas</h5>
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-brand text-white">
                  <th className="px-4 py-2">Nombre</th>
                  <th className="px-4 py-2">Estado</th>
                  <th className="px-4 py-2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {[...comidas]
                  .sort((a, b) => (a.activo !== b.activo ? (a.activo ? -1 : 1) : a.comida.localeCompare(b.comida)))
                  .map((c) => (
                    <tr key={`comida-${c.idComida}`} className="odd:bg-white even:bg-zinc-50">
                      <td className="px-4 py-2">{c.comida}</td>
                      <td className="px-4 py-2">{c.activo ? "Activo" : "Inactivo"}</td>
                      <td className="px-4 py-2">
                        <div className="flex flex-wrap gap-2">
                          <button
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                              c.activo ? 'border-red-600 text-red-600 hover:bg-red-50' : 'border-emerald-600 text-emerald-600 hover:bg-emerald-50'
                            }`}
                            onClick={() => toggleActivo("comida", c.idComida, c.activo)}
                          >
                            {c.activo ? "Desactivar" : "Activar"}
                          </button>
                          <button
                            className="rounded-lg border border-amber-500 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                            onClick={() => abrirEditar('comida', c)}
                          >
                            Editar
                          </button>
                          <button
                            className="rounded-lg border border-red-600 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                            onClick={() => eliminarItem("comida", c.idComida)}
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
        </div>

        {/* Menús */}
        <div>
          <h5 className="mb-2 text-center text-lg font-medium">Menús</h5>
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="bg-brand text-white">
                  <th className="px-4 py-2">Nombre</th>
                  <th className="px-4 py-2">Precio</th>
                  <th className="px-4 py-2">Stock</th>
                  <th className="px-4 py-2">Estado</th>
                  <th className="px-4 py-2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {[...menus]
                  .sort((a, b) => (a.activo !== b.activo ? (a.activo ? -1 : 1) : a.nombre.localeCompare(b.nombre)))
                  .map((m) => (
                    <tr key={`menu-${m.idMenu}`} className="odd:bg-white even:bg-zinc-50">
                      <td className="px-4 py-2">{m.nombre}</td>
                      <td className="px-4 py-2">${m.precio}</td>
                      <td className="px-4 py-2">
                        <input
                          type="number"
                          value={stockData[`menu-${m.idMenu}`] ?? 0}
                          readOnly
                          className="w-20 rounded-md border border-zinc-300 px-2 py-1 text-sm"
                        />
                      </td>
                      <td className="px-4 py-2">{m.activo ? "Activo" : "Inactivo"}</td>
                      <td className="px-4 py-2">
                        <div className="flex flex-wrap gap-2">
                          <button
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                              m.activo ? 'border-red-600 text-red-600 hover:bg-red-50' : 'border-emerald-600 text-emerald-600 hover:bg-emerald-50'
                            }`}
                            onClick={() => toggleActivo("menu", m.idMenu, m.activo)}
                          >
                            {m.activo ? "Desactivar" : "Activar"}
                          </button>
                          <button
                            className="rounded-lg border border-amber-500 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                            onClick={() => abrirEditar('menu', m)}
                          >
                            Editar
                          </button>
                          <button
                            className="rounded-lg border border-red-600 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                            onClick={() => eliminarItem("menu", m.idMenu)}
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
        </div>
      </div>

      {/* Toast */}
      {toast.show && (
        <div
          className="fixed left-1/2 top-6 z-[9999] -translate-x-1/2 rounded-lg px-4 py-2 text-sm shadow"
          style={{ backgroundColor: toast.variant === 'success' ? '#059669' : toast.variant === 'danger' ? '#DC2626' : '#27272A', color: '#fff' }}
        >
          {toast.message}
        </div>
      )}

      {/* Modal: Nuevo Menú */}
      {showMenuModal && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Nuevo Menú</h4>
              <button onClick={() => setShowMenuModal(false)} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Nombre</label>
                <input
                  value={nuevoMenu.nombre}
                  onChange={(e)=>setNuevoMenu({ ...nuevoMenu, nombre: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Descripción</label>
                <input
                  value={nuevoMenu.descripcion}
                  onChange={(e)=>setNuevoMenu({ ...nuevoMenu, descripcion: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-zinc-700">Precio</label>
                  <input
                    type="number"
                    value={nuevoMenu.precio}
                    onChange={(e)=>setNuevoMenu({ ...nuevoMenu, precio: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-zinc-700">Stock</label>
                  <input
                    type="number"
                    value={nuevoMenu.stock}
                    onChange={(e)=>setNuevoMenu({ ...nuevoMenu, stock: parseInt(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Comidas asociadas</label>
                <Select
                  isMulti
                  options={comidas.filter(c=>c.activo).map(c=>({ value:c.idComida, label:c.comida }))}
                  onChange={(selected)=>setNuevoMenu({ ...nuevoMenu, idComidas: selected.map(s=>s.value) })}
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={nuevoMenu.activo} onChange={(e)=>setNuevoMenu({ ...nuevoMenu, activo: e.target.checked })} /> Activo
              </label>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={()=>{ setNuevoMenu(formularioMenuVacio); setShowMenuModal(false); }}
                className="rounded-lg border px-3 py-1.5 text-sm"
              >
                Cancelar
              </button>
              <button
                onClick={crearNuevoMenu}
                className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Nueva Comida */}
      {showComidaModal && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Nueva Comida</h4>
              <button onClick={() => setShowComidaModal(false)} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Nombre</label>
                <input
                  value={nuevaComida.comida}
                  onChange={(e)=>setNuevaComida({ ...nuevaComida, comida: e.target.value })}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={nuevaComida.activo} onChange={(e)=>setNuevaComida({ ...nuevaComida, activo: e.target.checked })} /> Activo
              </label>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={()=>{ setNuevaComida(formularioComidaVacio); setShowComidaModal(false); }}
                className="rounded-lg border px-3 py-1.5 text-sm"
              >
                Cancelar
              </button>
              <button
                onClick={crearNuevaComida}
                className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Editar */}
      {showEditarModal && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Editar {editandoTipo === 'comida' ? 'Comida' : 'Menú'}</h4>
              <button onClick={() => setShowEditarModal(false)} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
            </div>

            {editandoItem && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-zinc-700">Nombre</label>
                  <input
                    value={editandoItem.comida ?? editandoItem.nombre}
                    onChange={(e) =>
                      setEditandoItem((prev) => ({
                        ...prev,
                        comida: editandoTipo === 'comida' ? e.target.value : undefined,
                        nombre: editandoTipo === 'menu' ? e.target.value : undefined
                      }))
                    }
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>

                {editandoTipo === 'comida' && (
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={!!editandoItem.activo}
                      onChange={(e)=>setEditandoItem((p)=>({ ...p, activo: e.target.checked }))}
                    /> Activo
                  </label>
                )}

                {editandoTipo === 'menu' && (
                  <>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-zinc-700">Descripción</label>
                      <input
                        value={editandoItem.descripcion || ''}
                        onChange={(e)=>setEditandoItem((p)=>({ ...p, descripcion: e.target.value }))}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Precio</label>
                        <input
                          type="number"
                          value={editandoItem.precio ?? 0}
                          onChange={(e)=>setEditandoItem((p)=>({ ...p, precio: parseFloat(e.target.value) || 0 }))}
                          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Stock</label>
                        <input
                          type="number"
                          value={editandoItem.stock ?? 0}
                          onChange={(e)=>setEditandoItem((p)=>({ ...p, stock: parseInt(e.target.value) || 0 }))}
                          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                        />
                      </div>
                      <div className="flex items-end">
                        <label className="inline-flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={!!editandoItem.activo}
                            onChange={(e)=>setEditandoItem((p)=>({ ...p, activo: e.target.checked }))}
                          /> Activo
                        </label>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={()=>{ setShowEditarModal(false); }}
                    className="rounded-lg border px-3 py-1.5 text-sm"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={guardarEdicion}
                    className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StockManager;
