// src/utils/gemini.js

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function enviarConsultaGemini(mensaje) {
  if (!GEMINI_API_KEY) {
    throw new Error("API Key de Gemini no está definida. Verifica tu archivo .env");
  }

  // Usar el modelo gemini-2.0-flash según tu acceso
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: mensaje }] }]
    })
  });

  if (!response.ok) {
    throw new Error(`Error en la llamada a Gemini: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No se pudo obtener una respuesta válida de Gemini."
  );
}
