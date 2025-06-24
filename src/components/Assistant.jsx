import React, { useState, useRef, useEffect } from "react";
import { enviarConsultaGemini } from "../utils/gemini";
import { useTasks } from "../hooks/useTasks";
import { useTaskAlerts } from "../hooks/useTaskAlerts";

const Assistant = () => {
  const [input, setInput] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const voicesRef = useRef([]);

  useEffect(() => {
    const loadVoices = () => {
      voicesRef.current = speechSynthesis.getVoices();
    };
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const sintetizarVoz = (texto) => {
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-AR";
    voz.rate = 0.9;
    voz.pitch = 0.8;
    const vozMasculina = voicesRef.current.find((v) =>
      v.lang.startsWith("es") && v.name.toLowerCase().includes("male")
    );
    if (vozMasculina) {
      voz.voice = vozMasculina;
    }
    speechSynthesis.speak(voz);
  };

  const manejarEnvio = async () => {
    setError("");
    if (!input.trim()) {
      setError("Por favor, escribe tu consulta.");
      return;
    }
    setCargando(true);
    try {
      const res = await enviarConsultaGemini(input);
      const respuestaFinal = `TaDi dice: ${res}`;
      setRespuesta(respuestaFinal);
      sintetizarVoz(respuestaFinal);
    } catch (error) {
      setRespuesta("");
      setError("Error al obtener la respuesta. Intenta nuevamente.");
      console.error(error);
    } finally {
      setCargando(false);
      setInput("");
    }
  };

  const manejarVoz = () => {
    setError("");
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Tu navegador no soporta reconocimiento de voz");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "es-AR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const textoEscuchado = event.results[0][0].transcript;
      setInput(textoEscuchado);
      manejarEnvio();
    };
    recognition.onerror = (event) => {
      setError("Error de reconocimiento de voz: " + event.error);
      console.error("Error de reconocimiento:", event.error);
    };
    recognition.start();
    recognitionRef.current = recognition;
  };

  // Integración de tareas y avisos proactivos
  const { tasks } = useTasks();
  const { lastAlert } = useTaskAlerts(tasks, {
    upcomingMinutes: 10,
    checkInterval: 30000,
  });

  // Aviso proactivo por voz y visual
  useEffect(() => {
    if (lastAlert && lastAlert.message) {
      sintetizarVoz(lastAlert.message);
      setRespuesta(lastAlert.message);
    }
    // eslint-disable-next-line
  }, [lastAlert]);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        <textarea
          rows="3"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribí algo o usá el micrófono..."
          className="w-full p-2 mt-2 border rounded-md text-sm resize-none dark:bg-gray-700 dark:text-white text-gray-900 focus:ring-2 focus:ring-blue-400"
          disabled={cargando}
        />
        <button
          onClick={manejarVoz}
          className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-md text-lg mt-2 shadow"
          title="Hablar"
          disabled={cargando}
        >
          🎤
        </button>
      </div>
      <div className="flex gap-2 mt-2">
        <button
          onClick={manejarEnvio}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-semibold shadow"
          disabled={cargando}
        >
          {cargando ? "Pensando..." : "Enviar"}
        </button>
        <button
          onClick={() => {
            setInput("");
            setRespuesta("");
            setError("");
          }}
          className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md text-sm font-semibold shadow"
          disabled={cargando && !input}
        >
          Limpiar
        </button>
      </div>
      {error && (
        <div className="mt-3 p-2 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm animate-pulse">
          {error}
        </div>
      )}
      {respuesta && (
        <div className="mt-3 p-2 bg-gray-100 dark:bg-gray-700 rounded-md text-sm text-gray-800 dark:text-gray-100 animate-fade-in">
          <strong>{respuesta}</strong>
        </div>
      )}
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.4s; }
      `}</style>
    </div>
  );
};

export default Assistant;
