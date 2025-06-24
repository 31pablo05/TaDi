import React from 'react';

const getSaludo = () => {
  const hora = new Date().getHours();
  if (hora < 6) return "Buenas noches";
  if (hora < 12) return "Buen día";
  if (hora < 19) return "Buenas tardes";
  return "Buenas noches";
};

const Header = () => {
  const fecha = new Date().toLocaleDateString('es-AR', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-2 sm:gap-0">
      <div className="flex items-center gap-3">
        <span className="text-3xl animate-bounce">📋</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white drop-shadow">Mis Tareas</h1>
      </div>
      <div className="flex flex-col sm:items-end items-start">
        <span className="text-base font-semibold text-blue-700 dark:text-blue-300 animate-fade-in">
          {getSaludo()}, Pablo
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-300">{fecha.charAt(0).toUpperCase() + fecha.slice(1)}</span>
      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.7s; }
      `}</style>
    </div>
  );
};

export default Header;
