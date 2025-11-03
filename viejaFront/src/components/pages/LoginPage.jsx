import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError("Credenciales inválidas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[100vh] items-center justify-center bg-gradient-to-b from-white to-zinc-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
        <div className="mb-5 text-center">
          <img src="/images/logo.svg" alt="LA VIEJA" className="mx-auto h-14" />
          <h1 className="mt-2 text-xl font-semibold">Bienvenido</h1>
          <p className="text-sm text-zinc-600">Ingresá con tu cuenta</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-zinc-700">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-zinc-700">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"
            />
          </div>

          <button type="submit" disabled={loading} className={`inline-flex w-full items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition ${loading ? 'bg-white text-brand ring-1 ring-brand cursor-not-allowed' : 'bg-brand text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand'}`}>
            {loading ? (
              <span className="inline-flex items-center"><span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent"/>Ingresando...</span>
            ) : (
              'Ingresar'
            )}
          </button>

          <div className="flex items-center justify-between text-sm">
            <a href="/forgot-password" className="text-hoverbrand hover:underline">¿Olvidaste tu contraseña?</a>
            <a href="/register" className="text-hoverbrand hover:underline">Crear cuenta</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
