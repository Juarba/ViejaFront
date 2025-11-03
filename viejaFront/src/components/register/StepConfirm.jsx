import React from 'react';
import { useNavigate } from 'react-router-dom';

const StepConfirm = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow">
        <img src="/images/logo.svg" alt="Logo" className="mx-auto mb-4 h-16"/>
        <h2 className="text-2xl font-semibold">¡Bienvenido!</h2>
        <p className="mt-1 text-sm text-zinc-600">Ya podés acceder a tu cuenta</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 w-full rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"
        >
          Acceder
        </button>
      </div>
    </div>
  );
};

export default StepConfirm;
