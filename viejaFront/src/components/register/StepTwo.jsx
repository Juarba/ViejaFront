import React from 'react';

const StepTwo = ({ formData, setFormData, onNext, onBack }) => {
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleNext = () => {
    const { userName, email } = formData;
    if (!userName || !email) return alert('Por favor completa todos los campos');
    onNext();
  };

  return (
    <div className="flex min-h-[90vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white/90 p-6 shadow">
        <h2 className="mb-4 text-center text-2xl font-semibold">Datos de usuario</h2>

        <div className="space-y-3">
          <input name="userName" type="text" placeholder="Nombre de usuario" value={formData.userName} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>
          <input name="email" type="email" placeholder="Correo electrónico" value={formData.email} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>

          <div className="mt-2 flex items-center gap-2">
            <button onClick={onBack} className="rounded-lg border border-zinc-300 bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200">←</button>
            <button onClick={handleNext} className="flex-1 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepTwo;
