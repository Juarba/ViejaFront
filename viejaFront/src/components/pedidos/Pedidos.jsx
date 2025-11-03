import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import ItemCard from '../itemCard/ItemCard';
import { FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Pedidos = () => {
  const [comidas, setComidas] = useState([]);
  const [menus, setMenus] = useState([]);
  const [pedido, setPedido] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [deliverySeleccionado, setDeliverySeleccionado] = useState(null);
  const [horaEntrega, setHoraEntrega] = useState(null);
  const [deliverys, setDeliverys] = useState([]);
  const [mostrarFormularioCliente, setMostrarFormularioCliente] = useState(false);
  const [notaModal, setNotaModal] = useState({ show:false, index:null, nota:'' });
  const [popup, setPopup] = useState({ show:false, message:'', variant:'success' });
  const [modalDireccionesVisible, setModalDireccionesVisible] = useState(false);
  const [direccionesCliente, setDireccionesCliente] = useState([]);
  const [direccionSeleccionada, setDireccionSeleccionada] = useState(null);
  const [nuevaDireccion, setNuevaDireccion] = useState('');
  const [metodoPagoSeleccionado, setMetodoPagoSeleccionado] = useState(null);
  const [nuevoCliente, setNuevoCliente] = useState({ nombre:'', apellido:'', direccion1:'', telefono:'', esProveedor:false });
  const navigate = useNavigate();

  const generarOpcionesHorario = () => {
    const opts = [];
    let h = 20, m = 0;
    while (h < 23 || (h === 23 && m === 0)) {
      const t = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
      opts.push({ value:t, label:t });
      m += 15; if (m === 60) { m = 0; h++; }
    }
    return opts;
  };

  const showPopup = (message, variant='success') => {
    setPopup({ show:true, message, variant });
    setTimeout(()=>setPopup({ show:false, message:'', variant }), 3000);
  };

  const fetchMenus = async () => {
    const token = localStorage.getItem('jwtToken');
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Menus`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
    });
    if (!res.ok) throw new Error('Error al cargar menús');
    return await res.json();
  };

  const fetchComidas = async () => {
    const token = localStorage.getItem('jwtToken');
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Comidas/GetAll`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
    });
    if (!res.ok) throw new Error('Error al cargar comidas');
    return await res.json();
  };

  const fetchClientesYDeliverys = async () => {
    const token = localStorage.getItem('jwtToken');
    const resClientes = await fetch(`${import.meta.env.VITE_API_URL}/api/Client/GetAll`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type':'application/json' }
    });
    if (!resClientes.ok) throw new Error('Error al cargar clientes');
    const clientesData = await resClientes.json();
    setClientes(clientesData);

    const resDeliverys = await fetch(`${import.meta.env.VITE_API_URL}/api/DeliveryActivo`, {
      headers: { Authorization: `Bearer ${token}`, 'Content-Type':'application/json' }
    });
    if (!resDeliverys.ok) throw new Error('Error al cargar deliverys activos');
    const dData = await resDeliverys.json();
    setDeliverys(dData.map(d=>({ idUsuario: d.idUsuarioDelivery, userName: d.userName })));
  };

  useEffect(()=>{ (async()=>{
    try {
      setLoading(true);
      const [m, c] = await Promise.all([fetchMenus(), fetchComidas()]);
      setMenus(m);
      setComidas(c);
      await fetchClientesYDeliverys();
    } catch(e) {
      console.error(e);
      setError('No se pudieron cargar menús o comidas.');
    } finally { setLoading(false); }
  })(); }, []);

  const agregarAlPedido = (item) => {
    if (!item || typeof item.precio !== 'number') return;
    setPedido((prev)=>[...prev, item]);
    if (item.tipo==='comida') setComidas((prev)=>prev.map((x)=> x.idComida===item.id && x.stock>0 ? { ...x, stock:x.stock-1 } : x));
    if (item.tipo==='menu') setMenus((prev)=>prev.map((x)=> x.idMenu===item.id && x.stock>0 ? { ...x, stock:x.stock-1 } : x));
  };
  const eliminarDelPedido = (idx) => setPedido((prev)=>prev.filter((_,i)=>i!==idx));
  const subtotal = pedido.reduce((s, it)=> typeof it?.precio==='number' ? s+it.precio : s, 0);

  const obtenerNombreCliente = (id) => {
    const c = clientes.find((x)=>x.idCliente===id);
    return c ? `${c.nombre} ${c.apellido}` : '';
  };

  const cargarDireccionesCliente = async (idCliente) => {
    try {
      const token = localStorage.getItem('jwtToken');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Client/${idCliente}/direcciones`, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type':'application/json' }
      });
      if(!res.ok) throw new Error('Error al obtener direcciones');
      const data = await res.json();
      setDireccionesCliente(data);
    } catch {
      showPopup('No se pudieron cargar las direcciones', 'danger');
    }
  };

  const cargarPedido = async () => {
    if (pedido.length===0) return showPopup('Debes agregar al menos una comida o menú.', 'danger');
    if (!clienteSeleccionado) return showPopup('Debes seleccionar un cliente.', 'danger');
    if (!deliverySeleccionado) return showPopup('Debes seleccionar un delivery.', 'danger');
    if (!horaEntrega) return showPopup('Debes seleccionar un horario de entrega.', 'danger');

    const now = new Date();
    const [h,m] = horaEntrega.split(':');
    const fechaEntrega = new Date(); fechaEntrega.setHours(parseInt(h), parseInt(m), 0, 0);
    const dto = {
      FechaPedido: now.toLocaleString('sv-SE').replace(' ','T'),
      HoraPedido: now.toLocaleString('sv-SE').replace(' ','T'),
      HoraEntrega: fechaEntrega.toLocaleString('sv-SE').replace(' ','T'),
      idCliente: clienteSeleccionado,
      DeliveryIdUsuario: deliverySeleccionado,
      direccionEntrega: direccionSeleccionada,
      Estado: 1,
      MetodoEntrega: 1,
      MetodoPago: metodoPagoSeleccionado,
      detallesPedidos: pedido.map((it)=>({ idMenu: it.tipo==='menu' ? it.id : null, idComida: it.tipo==='comida' ? it.id : null, nota: it.nota || '' }))
    };

    try {
      const token = localStorage.getItem('jwtToken');
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Pedido/Add`, {
        method:'POST',
        headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'application/json' },
        body: JSON.stringify(dto)
      });
      if(!res.ok) throw new Error(await res.text());
      showPopup('Pedido cargado con éxito', 'success');
      setPedido([]);
      navigate('/admin/Admincocina');
    } catch (err){
      showPopup('Error al cargar el pedido: ' + err.message, 'danger');
    }
  };

  if (loading) return (
    <div className="px-4 py-6 text-zinc-600">
      <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent"/>
      Cargando...
    </div>
  );
  if (error) return (
    <div className="mx-auto my-5 max-w-5xl rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
  );

  const comidasActivas = comidas.filter((c)=> c.activo===true || c.activo===1);
  const menusActivos = menus.filter((m)=> m.activo===true || m.activo===1);

  return (
    <div className="mx-auto mt-4 max-w-[1200px] px-4">
      <h2 className="mb-4 text-center text-2xl font-semibold text-brand">Realizar Pedido</h2>
      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
        {/* Listas */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="bg-brand px-4 py-2 font-semibold text-white">Menús Disponibles</div>
            <div className="p-4">
              {menusActivos.length === 0 ? (
                <div className="text-sm text-zinc-500">No hay menús activos.</div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {menusActivos.map((menu)=>(
                    <ItemCard
                      key={menu.idMenu}
                      item={{ id:menu.idMenu, nombre:menu.nombre, precio:menu.precio ?? 0, imagenUrl:menu.imagenUrl, stock:menu.stock }}
                      onAgregarAlPedido={()=>agregarAlPedido({ id:menu.idMenu, nombre:menu.nombre ?? 'Sin nombre', precio:menu.precio ?? 0, tipo:'menu' })}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <div className="bg-brand px-4 py-2 font-semibold text-white">Comidas Disponibles</div>
            <div className="p-4">
              {comidasActivas.length === 0 ? (
                <div className="text-sm text-zinc-500">No hay comidas activas.</div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {comidasActivas.map((c)=> (
                    <ItemCard
                      key={c.idComida}
                      item={{ id:c.idComida, nombre:c.comida, precio:c.precio ?? 0, imagenUrl:c.imagenUrl, stock:c.stock }}
                      onAgregarAlPedido={()=>agregarAlPedido({ id:c.idComida, nombre:c.comida ?? 'Sin nombre', precio:c.precio ?? 0, tipo:'comida' })}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panel derecho */}
        <div className="space-y-4">
          {/* Cliente */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow">
            <div className="bg-brand px-4 py-2 font-semibold text-white">Cliente</div>
            <div className="p-4">
              <Select
                options={[...clientes.map(c=>({ value:c.idCliente, label:`${c.nombre} ${c.apellido}` })), { value:'nuevo', label:'Agregar nuevo cliente' }]}
                placeholder="Seleccionar..."
                onChange={(option)=>{
                  if(!option) return;
                  if(option.value==='nuevo'){
                    setMostrarFormularioCliente(true);
                  } else {
                    setClienteSeleccionado(option.value);
                    setMostrarFormularioCliente(false);
                    cargarDireccionesCliente(option.value);
                    setModalDireccionesVisible(true);
                  }
                }}
                value={clienteSeleccionado ? { value:clienteSeleccionado, label:obtenerNombreCliente(clienteSeleccionado) } : null}
              />

              {/* Modal simple crear cliente */}
              {mostrarFormularioCliente && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
                  <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-lg font-semibold">Agregar Nuevo Cliente</h4>
                      <button onClick={()=>setMostrarFormularioCliente(false)} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
                    </div>
                    <div className="space-y-2">
                      {['nombre','apellido','direccion1','telefono'].map((f)=>(
                        <input
                          key={f}
                          type="text"
                          placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
                          value={nuevoCliente[f]}
                          onChange={(e)=>setNuevoCliente({ ...nuevoCliente, [f]:e.target.value })}
                          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                        />
                      ))}
                    </div>
                    <div className="mt-4 flex justify-end gap-2">
                      <button onClick={()=>setMostrarFormularioCliente(false)} className="rounded-lg border px-3 py-1.5 text-sm">Cancelar</button>
                      <button
                        onClick={async()=>{
                          try{
                            const token=localStorage.getItem('jwtToken');
                            const res=await fetch(`${import.meta.env.VITE_API_URL}/api/Client/Add`, {
                              method:'POST',
                              headers:{ 'Content-Type':'application/json', Authorization:`Bearer ${token}` },
                              body: JSON.stringify(nuevoCliente)
                            });
                            if(!res.ok) throw new Error(await res.text());
                            const nuevo = await res.json();
                            showPopup('Cliente creado correctamente');
                            await fetchClientesYDeliverys();
                            setClienteSeleccionado(nuevo.idCliente);
                            setMostrarFormularioCliente(false);
                            setNuevoCliente({ nombre:'', apellido:'', direccion1:'', telefono:'', esProveedor:false });
                          } catch(err){
                            showPopup('Error al crear cliente: '+err.message,'danger');
                          }
                        }}
                        className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
                      >
                        Guardar Cliente
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Método de Pago */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow">
            <div className="bg-brand px-4 py-2 font-semibold text-white">Método de Pago</div>
            <div className="p-4">
              <Select
                options={[{ value:1, label:'Efectivo / Transferencia' }, { value:2, label:'Cuenta Corriente' }]}
                placeholder="Seleccionar método de pago..."
                onChange={async (option)=>{
                  if(!option) return;
                  if(option.value===2){
                    if(!clienteSeleccionado){ showPopup('Debes seleccionar un cliente antes de elegir cuenta corriente','danger'); return; }
                    try{
                      const token=localStorage.getItem('jwtToken');
                      const res=await fetch(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/existe/${clienteSeleccionado}`, {
                        headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'application/json' }
                      });
                      if(!res.ok) throw new Error('No se pudo verificar la cuenta corriente');
                      const tiene=await res.json();
                      if(!tiene){
                        showPopup('El cliente no tiene cuenta corriente activa','danger');
                        setMetodoPagoSeleccionado(null);
                        return;
                      }
                    } catch {
                      showPopup('Error al verificar cuenta corriente','danger');
                      setMetodoPagoSeleccionado(null);
                      return;
                    }
                  }
                  setMetodoPagoSeleccionado(option.value);
                }}
                value={metodoPagoSeleccionado ? { value:metodoPagoSeleccionado, label: metodoPagoSeleccionado===1 ? 'Efectivo / Transferencia' : 'Cuenta Corriente' } : null}
              />
            </div>
          </div>

          {/* Delivery y Horario */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow">
              <div className="bg-brand px-4 py-2 font-semibold text-white">Delivery</div>
              <div className="p-4">
                <div className="flex flex-wrap justify-center gap-2">
                  {deliverys.map((d)=> (
                    <button
                      key={d.idUsuario}
                      type="button"
                      onClick={()=>setDeliverySeleccionado(d.idUsuario)}
                      className={`min-w-[100px] flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${deliverySeleccionado===d.idUsuario ? 'bg-brand text-white border-white' : 'bg-white text-zinc-900 border-brand hover:bg-brand hover:text-white'}`}
                    >
                      {d.userName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow">
              <div className="bg-brand px-4 py-2 font-semibold text-white">Horario de Entrega</div>
              <div className="p-4">
                <Select
                  options={generarOpcionesHorario()}
                  placeholder="Seleccionar horario..."
                  onChange={(o)=>setHoraEntrega(o?.value)}
                  value={horaEntrega ? { value:horaEntrega, label:horaEntrega } : null}
                />
              </div>
            </div>
          </div>

          {/* Resumen */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow">
            <div className="bg-brand px-4 py-2 font-semibold text-white">Resumen del Pedido</div>
            <div className="max-h-[500px] overflow-y-auto p-4">
              {pedido.length===0 ? (
                <p className="text-sm text-zinc-500">No hay comidas ni menús en el pedido.</p>
              ) : (
                <ul className="space-y-2">
                  {pedido.map((item, idx)=> (
                    <li key={`${item.id}-${idx}`} className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2">
                      <div><strong>{item.nombre}</strong> (${item.precio.toFixed(2)})</div>
                      <div className="flex gap-2">
                        <button
                          onClick={()=>setNotaModal({ show:true, index:idx, nota:item.nota||'' })}
                          className="rounded-lg border px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                        >
                          Nota
                        </button>
                        <button
                          onClick={()=>eliminarDelPedido(idx)}
                          className="rounded-lg border px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          ×
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-zinc-200 p-4">
              <div className="flex items-center justify-between">
                <strong>Total:</strong>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <button
                onClick={cargarPedido}
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
              >
                <FaShoppingCart className="mr-2"/> Cargar Pedido
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Direcciones */}
      {modalDireccionesVisible && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Direcciones del Cliente</h4>
              <button onClick={()=>setModalDireccionesVisible(false)} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-medium text-zinc-700">Direcciones registradas:</div>
              <div className="space-y-2">
                {direccionesCliente.length>0 ? (
                  direccionesCliente.map((dir, idx)=> (
                    <label key={idx} className="flex items-center gap-2 text-sm">
                      <input type="radio" name="direccion" value={dir} checked={direccionSeleccionada===dir} onChange={()=>setDireccionSeleccionada(dir)} /> {dir}
                    </label>
                  ))
                ) : (
                  <p className="text-sm text-zinc-500">No hay direcciones registradas.</p>
                )}
              </div>
              <hr className="my-2"/>
              <div className="space-y-2">
                <div className="text-sm font-medium text-zinc-700">Agregar nueva dirección:</div>
                <input
                  type="text"
                  placeholder="Nueva dirección"
                  value={nuevaDireccion}
                  onChange={(e)=>setNuevaDireccion(e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                />
                <button
                  onClick={()=>{
                    if(nuevaDireccion.trim()!==''){
                      const nuevas=[...direccionesCliente, nuevaDireccion.trim()];
                      setDireccionesCliente(nuevas);
                      setDireccionSeleccionada(nuevaDireccion.trim());
                      setNuevaDireccion('');
                    }
                  }}
                  className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
                >
                  Añadir dirección
                </button>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={()=>setModalDireccionesVisible(false)} className="rounded-lg border px-3 py-1.5 text-sm">Cancelar</button>
              <button
                onClick={()=>setModalDireccionesVisible(false)}
                disabled={!direccionSeleccionada}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${direccionSeleccionada? 'bg-brand text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand' : 'bg-zinc-200 text-zinc-500'}`}
              >
                Confirmar dirección
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Nota */}
      {notaModal.show && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Agregar Nota</h4>
              <button onClick={()=>setNotaModal({ show:false, index:null, nota:'' })} className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100">✕</button>
            </div>
            <textarea
              rows={3}
              value={notaModal.nota}
              onChange={(e)=>setNotaModal({ ...notaModal, nota:e.target.value })}
              className="h-28 w-full resize-none rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={()=>setNotaModal({ show:false, index:null, nota:'' })} className="rounded-lg border px-3 py-1.5 text-sm">Cancelar</button>
              <button
                onClick={()=>{ setPedido((prev)=>prev.map((it, i)=> i===notaModal.index ? { ...it, nota: notaModal.nota } : it)); setNotaModal({ show:false, index:null, nota:'' }); }}
                className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
              >
                Guardar Nota
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {popup.show && (
        <div
          className="fixed left-1/2 top-6 z-[9999] -translate-x-1/2 rounded-lg px-4 py-2 text-sm shadow"
          style={{ backgroundColor: popup.variant==='success' ? '#059669' : popup.variant==='danger' ? '#DC2626' : '#27272A', color:'#fff' }}
        >
          {popup.message}
        </div>
      )}
    </div>
  );
};

export default Pedidos;
