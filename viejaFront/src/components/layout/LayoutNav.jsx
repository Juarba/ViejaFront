import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const LayoutNav = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const linkBase = "px-3 py-2 text-sm font-medium text-zinc-800 transition-transform duration-150 hover:font-semibold hover:scale-105 hover:text-hoverbrand";

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/images/logo.svg" alt="LA VIEJA" className="h-10" />
          <span className="hidden text-base font-semibold md:inline">LA VIEJA</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 md:flex">
          <Link className={linkBase} to="/">Inicio</Link>
          <Link className={linkBase} to="/menu">Menú</Link>
          {user?.role === "Admin" && (
            <>
              <Link className={linkBase} to="/admin/pedidos">Pedidos</Link>
              <Link className={linkBase} to="/admin/cocina">Cocina</Link>
              <Link className={linkBase} to="/admin/caja">Caja</Link>
              <Link className={linkBase} to="/admin/cuenta-corriente">Cta Cte</Link>
              <Link className={linkBase} to="/admin/compras">Compras</Link>
              <Link className={linkBase} to="/admin/mapa">Mapa</Link>
            </>
          )}
          {user?.role === "Delivery" && (
            <Link className={linkBase} to="/delivery/pedidos">Mis Pedidos</Link>
          )}
          {!user ? (
            <Link to="/login" className="ml-3 inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Iniciar sesión</Link>
          ) : (
            <button onClick={logout} className="ml-3 inline-flex items-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Cerrar sesión</button>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(v=>!v)} className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 hover:bg-zinc-100 md:hidden" aria-label="Toggle navigation">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-zinc-200 md:hidden">
          <div className="space-y-1 px-4 py-3">
            <Link className={linkBase + ' block'} to="/" onClick={()=>setOpen(false)}>Inicio</Link>
            <Link className={linkBase + ' block'} to="/menu" onClick={()=>setOpen(false)}>Menú</Link>
            {user?.role === "Admin" && (
              <>
                <Link className={linkBase + ' block'} to="/admin/pedidos" onClick={()=>setOpen(false)}>Pedidos</Link>
                <Link className={linkBase + ' block'} to="/admin/cocina" onClick={()=>setOpen(false)}>Cocina</Link>
                <Link className={linkBase + ' block'} to="/admin/caja" onClick={()=>setOpen(false)}>Caja</Link>
                <Link className={linkBase + ' block'} to="/admin/cuenta-corriente" onClick={()=>setOpen(false)}>Cta Cte</Link>
                <Link className={linkBase + ' block'} to="/admin/compras" onClick={()=>setOpen(false)}>Compras</Link>
                <Link className={linkBase + ' block'} to="/admin/mapa" onClick={()=>setOpen(false)}>Mapa</Link>
              </>
            )}
            {user?.role === "Delivery" && (
              <Link className={linkBase + ' block'} to="/delivery/pedidos" onClick={()=>setOpen(false)}>Mis Pedidos</Link>
            )}
            {!user ? (
              <Link to="/login" onClick={()=>setOpen(false)} className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Iniciar sesión</Link>
            ) : (
              <button onClick={() => {logout(); setOpen(false);}} className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Cerrar sesión</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default LayoutNav;
