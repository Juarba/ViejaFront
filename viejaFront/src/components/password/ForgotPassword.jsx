import React, { useState } from 'react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Correo enviado a:', email);
  };

  return (
    <div className="flex min-h-[100vh] items-center justify-center bg-gradient-to-b from-white to-zinc-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-2 text-2xl font-bold">¿Ha olvidado su contraseña?</h2>
        <p className="mb-4 text-sm text-zinc-600">
          Introduzca su dirección de correo electrónico y le enviaremos un código de confirmación para restablecer su contraseña.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">Correo electrónico</label>
            <input
              type="email"
              placeholder="Ingrese su correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>
          <button type="submit" className="w-full rounded-full bg-brand px-4 py-2 font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">
            Continuar
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;