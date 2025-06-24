import React, { useEffect, useState, useRef } from 'react';

const Timer = ({ currentTask, nextTask, onComplete }) => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [waitingTime, setWaitingTime] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false); // Para evitar doble notificación
  const intervalRef = useRef(null);
  const waitingRef = useRef(null);

  // Actualizar reloj cada segundo
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  // Calcular waitingTime y seconds cuando cambia la tarea
  useEffect(() => {
    if (!currentTask) {
      setSeconds(0);
      setIsRunning(false);
      setWaitingTime(0);
      setHasCompleted(false);
      return;
    }
    setHasCompleted(false);
    const startDateTime = new Date(`${currentTask.date}T${currentTask.startTime}`);
    const now = new Date();
    const diff = Math.floor((startDateTime.getTime() - now.getTime()) / 1000);
    if (diff > 0) {
      setWaitingTime(diff);
      setIsRunning(false);
      setSeconds(currentTask.duration * 60);
    } else {
      setWaitingTime(0);
      setSeconds(currentTask.duration * 60);
      setIsRunning(true);
    }
  }, [currentTask]);

  // Countdown para waitingTime
  useEffect(() => {
    if (waitingTime <= 0) return;
    if (waitingRef.current) clearInterval(waitingRef.current);
    waitingRef.current = setInterval(() => {
      setWaitingTime((prev) => {
        if (prev <= 1) {
          clearInterval(waitingRef.current);
          setIsRunning(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(waitingRef.current);
  }, [waitingTime]);

  // Countdown para duración de la tarea
  useEffect(() => {
    if (!isRunning || hasCompleted) return;
    if (seconds <= 0) {
      setIsRunning(false);
      setHasCompleted(true);
      onComplete && onComplete();
      return;
    }
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, seconds, hasCompleted, onComplete]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const segs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  };

  const handlePause = () => setIsRunning(false);
  const handleResume = () => {
    if (waitingTime === 0) setIsRunning(true);
  };
  const handleReset = () => {
    if (currentTask) {
      setWaitingTime(0);
      setSeconds(currentTask.duration * 60);
      setIsRunning(true);
      setHasCompleted(false);
    }
  };
  const handleSkip = () => {
    setIsRunning(false);
    setWaitingTime(0);
    setHasCompleted(true);
    onComplete && onComplete();
  };

  // Chequeo defensivo: si la tarea está completada o vencida, no mostrarla
  const isTaskInactive =
    !currentTask || currentTask.completed ||
    (currentTask.endTime && new Date(`${currentTask.date}T${currentTask.endTime}:00`) < new Date());

  return (
    <div className="mb-4 p-6 border-2 border-blue-400 rounded-xl bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white text-center shadow-xl relative">
      <h2 className="text-2xl font-bold mb-2 drop-shadow">🕒 {currentTime.toLocaleTimeString()}</h2>
      {isTaskInactive ? (
        <p className="text-blue-100">No hay tarea activa</p>
      ) : (
        <>
          <h3 className="text-lg font-semibold mb-3">📝 {currentTask.title}</h3>
          {waitingTime > 0 ? (
            <div className="flex flex-col items-center mb-2">
              <span className="text-lg font-medium text-yellow-200">Comienza en</span>
              <span className="text-4xl font-mono font-bold text-yellow-300 animate-pulse">{formatTime(waitingTime)}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center mb-2">
              <span className="text-lg font-medium text-green-200">Tiempo restante</span>
              <span className={`text-5xl font-mono font-bold ${seconds < 60 ? 'text-red-400 animate-pulse' : 'text-green-300'}`}>{formatTime(seconds)}</span>
            </div>
          )}
        </>
      )}
      {nextTask && (
        <div className="mt-3 text-sm text-blue-200">
          Próxima tarea: <strong>{nextTask.title}</strong> a las {nextTask.startTime || '--:--'}
        </div>
      )}
      <div className="flex justify-center gap-3 mt-5">
        {isRunning ? (
          <button
            onClick={handlePause}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 shadow"
          >
            ⏸ Pausar
          </button>
        ) : (
          <button
            onClick={handleResume}
            className={`bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 shadow ${waitingTime > 0 && 'opacity-50 cursor-not-allowed'}`}
            disabled={waitingTime > 0}
          >
            ▶ Reanudar
          </button>
        )}
        <button
          onClick={handleReset}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 shadow"
        >
          🔁 Reiniciar
        </button>
        <button
          onClick={handleSkip}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 shadow"
        >
          ⏭ Saltar
        </button>
      </div>
      {hasCompleted && !isTaskInactive && (
        <div className="absolute top-2 right-2 bg-green-700 text-white px-3 py-1 rounded shadow-lg animate-bounce">
          ¡Tarea finalizada!
        </div>
      )}
    </div>
  );
};

export default Timer;
