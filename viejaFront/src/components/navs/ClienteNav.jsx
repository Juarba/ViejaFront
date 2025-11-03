import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const ClienteNav = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogoutClick = () => {
    navigate("/");
    logout();
  };

  const linkBase =
    "px-3 py-2 text-sm font-medium text-zinc-800 transition-transform duration-150 hover:font-semibold hover:scale-105 hover:text-[hoverbrand]";

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/main" className="flex items-center gap-2">
            <img src="/images/logo.svg" alt="LA VIEJA" className="h-10" />
          </a>

          <div className="hidden lg:flex items-center gap-1">
            <a className={linkBase} href="/cuenta-corriente">
              Mi Cuenta Corriente
            </a>
            <a className={linkBase} href="/menu">
              Menú
            </a>
            <button
              onClick={handleLogoutClick}
              className="ml-3 inline-flex items-center rounded-xl bg-[brand] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[brand] hover:ring-1 hover:ring-[brand] focus:outline-none"
            >
              Cerrar sesión
            </button>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-700 hover:bg-zinc-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-zinc-200">
          <div className="space-y-1 px-4 py-3">
            <a className={linkBase + " block"} href="/cuenta-corriente">
              Mi Cuenta Corriente
            </a>
            <a className={linkBase + " block"} href="/menu">
              Menú
            </a>
            <button
              onClick={handleLogoutClick}
              className="mt-2 w-full rounded-xl bg-[brand] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-[brand] hover:ring-1 hover:ring-[brand] focus:outline-none"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default ClienteNav;
