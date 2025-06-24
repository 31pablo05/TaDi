// preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // ✅ Escuchar eventos del proceso principal
  onNotify: (callback) => ipcRenderer.on('notify', callback),

  // ✅ Enviar mensajes al proceso principal
  sendToMain: (channel, data) => ipcRenderer.send(channel, data),

  // ✅ Exponer si hay soporte para Speech Recognition
  tieneSpeechRecognition:
    'SpeechRecognition' in window || 'webkitSpeechRecognition' in window,
});
