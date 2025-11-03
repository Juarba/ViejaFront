import React from "react";

const LayoutFooter = () => {
  return (
    <footer className="mt-8 border-t border-zinc-200 bg-white/50">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 md:flex-row">
        <p className="text-sm text-zinc-600">© {new Date().getFullYear()} La Vieja — Todos los derechos reservados.</p>
        <div className="flex items-center gap-4 text-sm text-zinc-600">
          <a href="/terminos" className="hover:text-hoverbrand">Términos</a>
          <a href="/privacidad" className="hover:text-hoverbrand">Privacidad</a>
          <a href="/contacto" className="hover:text-hoverbrand">Contacto</a>
        </div>
      </div>
    </footer>
  );
};

export default LayoutFooter;
