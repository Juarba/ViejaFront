import React, { useEffect, useState } from "react";

const CuentaCorrienteCliente = () => {
  const [movimientos, setMovimientos] = useState([]);
  const [saldo, setSaldo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tieneCuenta, setTieneCuenta] = useState(true);

  const apiMovimientos = `${import.meta.env.VITE_API_URL}/api/CuentaCorriente/movimientos`;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("jwtToken");
        const headers = { Authorization: `Bearer ${token}` };
        const response = await fetch(apiMovimientos, { headers });
        if (!response.ok) {
          setTieneCuenta(false);
          throw new Error("Aun no tienes una cuenta corriente.");
        }
        const data = await response.json();
        setMovimientos(data.movimientos);
        setSaldo(data.saldo);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="mx-auto mt-6 max-w-5xl px-4">
      <h3 className="text-xl font-semibold">Mi Cuenta Corriente</h3>

      {loading && (
        <div className="inline-flex items-center gap-2 text-zinc-600"><span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" /> Cargando...</div>
      )}
      {error && <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>}

      {!tieneCuenta && !loading && (
        <div className="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-800">Aún no tienes una cuenta corriente asignada.</div>
      )}

      {tieneCuenta && saldo !== null && (
        <>
          <div className={`mb-3 rounded-lg p-3 text-sm ${saldo >= 0 ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"} border`}>
            {saldo >= 0 ? `Tienes saldo a favor de $${saldo.toFixed(2)}` : `Tienes una deuda de $${Math.abs(saldo).toFixed(2)}`}
          </div>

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
                  movimientos.map((mov, i) => (
                    <tr key={i} className="odd:bg-white even:bg-wine/10">
                      <td className="px-4 py-3">{new Date(mov.fecha).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{mov.concepto}</td>
                      <td className="px-4 py-3">${mov.monto.toFixed(2)}</td>
                      <td className="px-4 py-3">{mov.tipo === "Haber" ? "Haber (a tu favor)" : "Debe (tu deuda)"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default CuentaCorrienteCliente;
