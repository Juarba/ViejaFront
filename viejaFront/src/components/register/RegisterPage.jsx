import React, { useState } from 'react';
import StepOne from './register/StepOne';
import StepTwo from './register/StepTwo';
import StepThree from './register/StepThree';
import StepConfirm from './register/StepConfirm';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    dni: '',
    email: '',
    password: '',
    repeatPassword: '',
    userName: '',
    name: '',
    lastName: '',
    birthdate: '',
    locality: '',
    nationality: '',
    gender: '',
    phoneNumber: '',
  });

  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const backStep = () => setCurrentStep((prev) => prev - 1);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne formData={formData} setFormData={setFormData} onNext={nextStep} />;
      case 2:
        return <StepTwo formData={formData} setFormData={setFormData} onNext={nextStep} onBack={backStep} />;
      case 3:
        return <StepThree formData={formData} setFormData={setFormData} onNext={nextStep} onBack={backStep} />;
      case 4:
        return <StepConfirm />;
      default:
        return <div className="p-6 text-center text-red-600">Error: Paso desconocido</div>;
    }
  };

  return (
    <div className="min-h-[100vh] bg-gradient-to-b from-white to-zinc-100 px-4 py-10">{renderStep()}</div>
  );
};

export default RegisterPage;
