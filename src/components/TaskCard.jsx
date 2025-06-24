import React, { useState } from "react";

const TaskCard = ({
  id,
  title,
  description,
  date,
  startTime,
  endTime,
  completed,
  onToggleComplete,
  onDelete,
  onEdit,
  isActive,
  onPostpone,
  onManualAdjust
}) => {
  const [showManualAdjust, setShowManualAdjust] = useState(false);
  const [manualDate, setManualDate] = useState(date || "");
  const [manualStart, setManualStart] = useState(startTime || "");
  const [manualEnd, setManualEnd] = useState(endTime || "");

  // Detectar si la tarea está vencida
  const isOverdue = (() => {
    if (completed || !date || !endTime) return false;
    const endDateTime = new Date(`${date}T${endTime}`);
    return endDateTime < new Date();
  })();

  const handlePostpone = () => {
    if (onPostpone) {
      const nextDay = new Date(date);
      nextDay.setDate(nextDay.getDate() + 1);
      onPostpone(id, nextDay.toISOString().slice(0, 10), startTime, endTime);
    }
  };

  const handleManualAdjust = (e) => {
    e.preventDefault();
    if (onManualAdjust) {
      onManualAdjust(id, manualDate, manualStart, manualEnd);
      setShowManualAdjust(false);
    }
  };

  // Mejor feedback visual para tarea activa y vencida
  const cardClass = `p-4 mb-4 rounded-lg shadow-lg border transition-shadow duration-300 relative
    ${completed
      ? "bg-green-900 bg-opacity-70 border-green-400 text-green-200"
      : "bg-[#1e1e3f] bg-opacity-70 border-[#6a5acd] text-[#d0d6f9]"}
    ${isActive ? "ring-4 ring-[#00bfff] scale-[1.03] z-10" : ""}
    ${isOverdue && !completed ? "animate-pulse border-red-500" : ""}
  `;

  return (
    <div className={cardClass}>
      {/* Etiqueta de tarea activa */}
      {isActive && !completed && (
        <span className="absolute top-2 right-4 bg-[#00bfff] text-white text-xs px-2 py-1 rounded shadow animate-fade-in">Tarea actual</span>
      )}
      <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
        {title}
        {isOverdue && !completed && <span className="text-red-400 text-xs font-bold animate-bounce">VENCIDA</span>}
      </h2>
      <p className="text-sm mb-2">{description}</p>
      <div className="flex justify-between text-sm mb-3 text-[#a0bfff]">
        <span>📅 {date || "Sin fecha"}</span>
        <span>
          ⏰ {startTime || "--:--"} - {endTime || "--:--"}
        </span>
      </div>
      <div className={`font-bold mb-3 ${completed ? "text-green-400" : "text-red-400"}`}>
        {completed ? "✔ Completada" : "Pendiente"}
      </div>
      {/* Cartel de tarea vencida */}
      {isOverdue && !completed && (
        <div className="mb-3 p-2 bg-red-800 bg-opacity-80 text-white rounded animate-fade-in">
          <div className="font-bold mb-2">⚠ Tarea vencida</div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => onToggleComplete(id)}
              className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded shadow"
            >
              Completar
            </button>
            <button
              onClick={handlePostpone}
              className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded shadow"
            >
              Posponer (mañana)
            </button>
            <button
              onClick={() => setShowManualAdjust((v) => !v)}
              className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded shadow"
            >
              Ajustar manual
            </button>
          </div>
          {showManualAdjust && (
            <form className="mt-2 flex flex-col gap-2 animate-fade-in" onSubmit={handleManualAdjust}>
              <input
                type="date"
                value={manualDate}
                onChange={e => setManualDate(e.target.value)}
                className="p-1 rounded text-black"
                required
              />
              <input
                type="time"
                value={manualStart}
                onChange={e => setManualStart(e.target.value)}
                className="p-1 rounded text-black"
                required
              />
              <input
                type="time"
                value={manualEnd}
                onChange={e => setManualEnd(e.target.value)}
                className="p-1 rounded text-black"
                required
              />
              <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white rounded px-2 py-1 mt-1">Guardar</button>
            </form>
          )}
        </div>
      )}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => onToggleComplete(id)}
          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded transition shadow"
        >
          {completed ? "Desmarcar" : "Completar"}
        </button>
        <button
          onClick={() => onEdit(id)}
          className="px-3 py-1 bg-[#6a5acd] hover:bg-[#7b6bdd] text-white rounded transition shadow"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(id)}
          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition shadow"
        >
          Eliminar
        </button>
      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.4s; }
      `}</style>
    </div>
  );
};

export default TaskCard;
