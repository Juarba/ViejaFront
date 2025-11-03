import React, { useEffect, useState } from "react";
import Select from "react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CuentaCorrienteAdmin = () => {
  const [clientes, setClientes] = useState([]);
  const [clienteSeleccionado, setClienteSeleccionado] = useState("");
  const [movimientos, setMovimientos] = useState([]);
  const [saldo, setSaldo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tieneCuenta, setTieneCuenta] = useState(true);

  const [mostrarResumen, setMostrarResumen] = useState(false);
  const [resumen, setResumen] = useState({ debe: 0, haber: 0 });

  const [fechaDesde, setFechaDesde] = useState(null);
  const [fechaHasta, setFechaHasta] = useState(null);

  const [montoPago, setMontoPago] = useState("");
  const [toast, setToast] = useState({ show: false, message: "", variant: "success" });

  const mostrarToast = (message, variant = "success") => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 3000);
  };

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        const headers = { Authorization: `Bearer ${token}` };
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/Client/GetAll`, { headers });
        const data = await res.json();
        setClientes(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchClientes();
  }, []);

  const handleChangeCliente = async (idCliente) => {
    setClienteSeleccionado(idCliente);
    if (!idCliente) return;
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("jwtToken");
      const headers = { Authorization: `Bearer ${token}` };

      const resMov = await fetch(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/movimientos/${idCliente}`, { headers });
      const resSaldo = await fetch(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/saldo/${idCliente}`, { headers });

      if (!resMov.ok || !resSaldo.ok) {
        setTieneCuenta(false);
        setMovimientos([]);
        setSaldo(null);
        return;
      }

      const movimientosData = await resMov.json();
      const saldoData = await resSaldo.json();
      setMovimientos(movimientosData);
      setSaldo(saldoData.saldo);
      setTieneCuenta(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const crearCuentaCorriente = async () => {
    if (!clienteSeleccionado) return;
    try {
      const token = localStorage.getItem("jwtToken");
      const headers = { Authorization: `Bearer ${token}` };
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/crear/${clienteSeleccionado}`, { method: "POST", headers });
      if (!res.ok) throw new Error("No se pudo crear la cuenta");
      mostrarToast("Cuenta creada exitosamente.", "success");
      handleChangeCliente(clienteSeleccionado);
    } catch (err) {
      mostrarToast("Error: " + err.message, "danger");
    }
  };

  const calcularResumen = () => {
    let debe = 0, haber = 0;
    movimientos.forEach((m) => (m.esHaber ? (haber += m.monto) : (debe += m.monto)));
    setResumen({ debe, haber });
    setMostrarResumen(true);
  };

  const exportarPDF = () => {
    if (!clienteSeleccionado) return;
    if (fechaDesde && fechaHasta && fechaDesde > fechaHasta) {
      mostrarToast("La fecha desde no puede ser mayor a la fecha hasta.", "danger");
      return;
    }
    const token = localStorage.getItem("jwtToken");
    const params = new URLSearchParams();
    if (fechaDesde) params.append("desde", fechaDesde.toISOString());
    if (fechaHasta) params.append("hasta", fechaHasta.toISOString());
    params.append("token", token);
    window.open(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/exportar-pdf/${clienteSeleccionado}?${params.toString()}`, "_blank");
  };

  const pagarParcial = async () => {
    const monto = parseFloat(montoPago);
    if (isNaN(monto) || monto <= 0) return mostrarToast("Ingrese un monto válido.", "danger");
    try {
      const token = localStorage.getItem("jwtToken");
      const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/CuentaCorriente/pagar-parcial/${clienteSeleccionado}`, { method: "POST", headers, body: JSON.stringify({ monto }) });
      if (!res.ok) throw new Error("No se pudo registrar el pago.");
      mostrarToast("Pago registrado correctamente.", "success");
      setMontoPago("");
      handleChangeCliente(clienteSeleccionado);
    } catch (err) { mostrarToast("Error: " + err.message, "danger"); }
  };

  const clienteOptions = clientes.map((c) => ({ value: c.idCliente, label: `${c.nombre} ${c.apellido}` }));

  return (
    <div className="mx-auto mt-6 max-w-6xl px-4">
      <h3 className="text-xl font-semibold">Cuenta Corriente de Clientes</h3>

      <div className="my-3">
        <label className="mb-1 block text-sm font-medium text-zinc-700">Seleccionar cliente</label>
        <Select
          value={clienteOptions.find((opt) => opt.value === clienteSeleccionado) || null}
          onChange={(opcion) => handleChangeCliente(opcion ? opcion.value : "")}
          options={clienteOptions}
          placeholder="-- Seleccione --"
          isClearable
          classNames={{ control: () => "!rounded-lg !border-zinc-300 !shadow-none" }}
        />
      </div>

      {loading && (
        <div className="inline-flex items-center gap-2 text-zinc-600"><span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" /> Cargando...</div>
      )}
      {error && <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}

      {!tieneCuenta && clienteSeleccionado && (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-800">
          Este cliente aún no tiene cuenta corriente.
          <button className="ml-3 inline-flex rounded-xl bg-brand px-3 py-1.5 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand" onClick={crearCuentaCorriente}>
            Crear Cuenta Corriente
          </button>
        </div>
      )}

      {tieneCuenta && saldo !== null && (
        <div className={`mb-3 rounded-lg p-3 text-sm ${saldo >= 0 ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"} border`}>
          {saldo >= 0 ? `Saldo a favor del cliente: $${saldo.toFixed(2)}` : `El cliente debe: $${Math.abs(saldo).toFixed(2)}`}
        </div>
      )}

      {tieneCuenta && movimientos.length > 0 && (
        <button className="mb-3 inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand" onClick={calcularResumen}>
          Ver Resumen
        </button>
      )}

      {tieneCuenta && (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="bg-wine text-white">
                <th className="px-4 py-3 font-semibold">Fecha</th>
                <th className="px-4 py-3 font-semibold">Concepto</th>
                <th className="px-4 py-3 font-semibold">Monto</th>
                <th className="px-4 py-3 font-semibold">Tipo</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-zinc-500">Sin movimientos</td>
                </tr>
              ) : (
                movimientos.map((mov, idx) => (
                  <tr key={idx} className="odd:bg-white even:bg-wine/10">
                    <td className="px-4 py-3">{new Date(mov.fecha).toLocaleDateString()}</td>
                    <td className="px-4 py-3">{mov.descripcion}</td>
                    <td className="px-4 py-3">${mov.monto.toFixed(2)}</td>
                    <td className="px-4 py-3">{mov.esHaber ? "Haber" : "Debe"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Resumen */}
      {mostrarResumen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-4xl rounded-2xl bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-lg font-semibold">Resumen de Cuenta Corriente</h4>
              <button className="rounded-md p-1 text-zinc-600 hover:bg-zinc-100" onClick={() => setMostrarResumen(false)}>✕</button>
            </div>

            <div className="mb-4 grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Desde</label>
                <DatePicker selected={fechaDesde} onChange={(date) => setFechaDesde(date)} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400" placeholderText="Fecha desde" dateFormat="yyyy-MM-dd" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700">Hasta</label>
                <DatePicker selected={fechaHasta} onChange={(date) => setFechaHasta(date)} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400" placeholderText="Fecha hasta" dateFormat="yyyy-MM-dd" />
              </div>
              <div className="flex items-end">
                <button className="inline-flex w-full items-center justify-center rounded-xl bg-zinc-800 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700" onClick={exportarPDF}>Exportar PDF</button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="bg-zinc-100 text-zinc-800">
                    <th className="px-4 py-3 font-semibold">Fecha</th>
                    <th className="px-4 py-3 font-semibold">Descripción</th>
                    <th className="px-4 py-3 font-semibold">Debe</th>
                    <th className="px-4 py-3 font-semibold">Haber</th>
                  </tr>
                </thead>
                <tbody>
                  {movimientos.map((mov, idx) => (
                    <tr key={idx} className="odd:bg-white even:bg-zinc-50">
                      <td className="px-4 py-3">{new Date(mov.fecha).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{mov.descripcion}</td>
                      <td className="px-4 py-3">{mov.esHaber ? "-" : `$${mov.monto.toFixed(2)}`}</td>
                      <td className="px-4 py-3">{mov.esHaber ? `$${mov.monto.toFixed(2)}` : "-"}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-zinc-100">
                    <th className="px-4 py-3" colSpan={2}>Totales</th>
                    <th className="px-4 py-3">${resumen.debe.toFixed(2)}</th>
                    <th className="px-4 py-3">${resumen.haber.toFixed(2)}</th>
                  </tr>
                  <tr className="bg-zinc-100">
                    <th className="px-4 py-3" colSpan={2}>Saldo final</th>
                    <th className={`px-4 py-3 text-left ${resumen.haber - resumen.debe >= 0 ? "text-emerald-600" : "text-red-600"}`} colSpan={2}>
                      ${ (resumen.haber - resumen.debe).toFixed(2) }
                    </th>
                  </tr>
                </tfoot>
              </table>
            </div>

            {saldo < 0 && (
              <div className="mt-4 grid items-end gap-3 md:grid-cols-[1fr_auto]">
                <input
                  type="number"
                  placeholder="Monto a pagar"
                  value={montoPago}
                  onChange={(e) => setMontoPago(e.target.value)}
                  min="0"
                  step="0.01"
                  className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
                />
                <button className="inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand" onClick={pagarParcial}>
                  Registrar Pago
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div className={`fixed left-1/2 top-6 z-[9999] -translate-x-1/2 rounded-lg px-4 py-2 text-sm shadow ${toast.variant === "success" ? "bg-emerald-600 text-white" : toast.variant === "danger" ? "bg-red-600 text-white" : "bg-zinc-800 text-white"}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default CuentaCorrienteAdmin;
