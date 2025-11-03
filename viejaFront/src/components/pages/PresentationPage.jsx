import React from 'react';

const PresentationPage = () => {
  return (
    <div className="flex min-h-[100vh] items-center justify-center px-4">
      <div className="flex h-[600px] w-[600px] flex-col items-center justify-center rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-6 px-6 text-center text-2xl font-semibold text-hoverbrand">
          Bienvenidos al sistema. Inicie sesión para continuar.
        </h2>
        <img src="/images/logo.svg" alt="logo" className="max-h-full max-w-full" />
      </div>
    </div>
  );
};

export default PresentationPage;