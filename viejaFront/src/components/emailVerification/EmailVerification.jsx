import React, { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const EmailVerification = () => {
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const [timer, setTimer] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  useEffect(() => {
    if (secondsLeft === 0 && timer) {
      clearInterval(timer);
      setTimer(null);
      setIsButtonDisabled(false);
    }
  }, [secondsLeft, timer]);

  const startTimer = () => {
    setIsButtonDisabled(true);
    setSecondsLeft(30);
    const newTimer = setInterval(() => setSecondsLeft((prev) => prev - 1), 1000);
    setTimer(newTimer);
  };

  const formatTime = (secs) => {
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return;
    e.target.value = value;
    if (value && index < 5) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) inputRefs.current[index - 1].focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = inputRefs.current.map((input) => input.value).join("");
    console.log("Código ingresado:", code);
    startTimer();
  };

  const handleBack = () => navigate("/forgot-password");

  return (
    <div className="flex min-h-[100vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow">
        <div className="mb-3 flex items-center text-center">
          <button onClick={handleBack} className="mr-2 inline-flex items-center text-zinc-700 hover:text-zinc-900">
            <FontAwesomeIcon icon={faArrowLeft} size="lg" />
          </button>
          <h5 className="mb-0 font-semibold">Verificación</h5>
        </div>

        <h2 className="mb-2 text-2xl font-bold">Verificación Email</h2>
        <p className="mb-3 text-sm text-zinc-600">Introduzca el código de verificación que le enviamos:<br /><strong>Alberts******@gmail.com</strong></p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 grid grid-cols-6 gap-2">
            {[...Array(6)].map((_, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                ref={(el) => (inputRefs.current[i] = el)}
                onChange={(e) => handleChange(e, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="h-12 w-full rounded border-2 border-zinc-300 text-center text-xl outline-none focus:ring-2 focus:ring-zinc-400"
              />
            ))}
          </div>

          <div className="mb-2 text-center text-sm text-zinc-600">
            ¿No ha recibido el código? <span className="cursor-pointer text-hoverbrand">Vuelva a enviar</span>
          </div>

          {secondsLeft > 0 && (
            <div className="mb-4 text-center text-sm text-zinc-600">⏱ {formatTime(secondsLeft)}</div>
          )}

          <button
            type="submit"
            className={`w-full rounded-full px-4 py-2 font-semibold transition ${isButtonDisabled ? "bg-white text-brand ring-1 ring-brand cursor-not-allowed" : "bg-brand text-white hover:bg-white hover:text-brand hover:ring-1 hover:ring-brand"}`}
            disabled={false}
            onClick={!isButtonDisabled ? handleSubmit : undefined}
          >
            {isButtonDisabled ? (
              <span className="inline-flex items-center justify-center"><span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-transparent" />Espere...</span>
            ) : (
              "Continuar"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmailVerification;
