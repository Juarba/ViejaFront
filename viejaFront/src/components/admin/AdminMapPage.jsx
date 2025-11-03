import React from "react";
import AdminMap from "./AdminMap";


const AdminMapPage = () => {
  return (
    <main className="w-full min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-7xl">
        <header className="mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-100">
            Mapa de Ubicación de Deliverys
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Vista en tiempo casi real (actualiza cada 5 segundos)
          </p>
        </header>

        <section className="rounded-2xl border border-zinc-800/60 bg-zinc-900/50 shadow-xl overflow-hidden">
          <div className="w-full">
            <AdminMap />
          </div>
        </section>
      </div>
    </main>
  );
};

export default AdminMapPage;
