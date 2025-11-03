import React from 'react';

const StepThree = ({ formData, setFormData, onNext, onBack }) => {
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleNext = () => {
    const { name, lastName, birthdate, locality, nationality, gender, phoneNumber } = formData;
    if (!name || !lastName || !birthdate || !locality || !nationality || !gender || !phoneNumber) return alert('Por favor completa todos los campos');
    onNext();
  };

  return (
    <div className="flex min-h-[90vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white/90 p-6 shadow">
        <h2 className="mb-4 text-center text-2xl font-semibold">Datos personales</h2>

        <div className="space-y-3">
          <input name="name" type="text" placeholder="Nombre" value={formData.name} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>
          <input name="lastName" type="text" placeholder="Apellido" value={formData.lastName} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>
          <input name="birthdate" type="date" placeholder="Fecha de nacimiento" value={formData.birthdate} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>
          <input name="locality" type="text" placeholder="Localidad" value={formData.locality} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>
          <input name="nationality" type="text" placeholder="Nacionalidad" value={formData.nationality} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>

          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400">
            <option value="">Género</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
          </select>

          <input name="phoneNumber" type="text" placeholder="N° de teléfono" value={formData.phoneNumber} onChange={handleChange} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-400"/>

          <div className="mt-2 flex items-center gap-2">
            <button onClick={onBack} className="rounded-lg border border-zinc-300 bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-200">←</button>
            <button onClick={handleNext} className="flex-1 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand">Guardar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepThree;
