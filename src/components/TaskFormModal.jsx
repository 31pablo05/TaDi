import React from 'react';
import Modal from './Modal';

const TaskFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  formTaskId,
  newTaskTitle,
  setNewTaskTitle,
  newTaskDescription,
  setNewTaskDescription,
  newTaskDuration,
  setNewTaskDuration,
  newTaskDate,
  setNewTaskDate,
  newTaskStartTime,
  setNewTaskStartTime,
  error, // nuevo prop para mostrar error
  handleCloseModal, // nuevo prop para limpiar y cerrar
}) => {
  // Calcular hora de finalización
  let endTime = '';
  const hoursValue = newTaskDuration > 0 ? String(Math.floor(newTaskDuration / 60)) : '';
  const minutesValue = newTaskDuration > 0 ? String(newTaskDuration % 60) : '';
  if (newTaskStartTime && newTaskDuration) {
    const [h, m] = newTaskStartTime.split(':').map(Number);
    const startDate = new Date(0, 0, 0, h, m);
    startDate.setMinutes(startDate.getMinutes() + Number(newTaskDuration));
    endTime = `${String(startDate.getHours()).padStart(2, '0')}:${String(startDate.getMinutes()).padStart(2, '0')}`;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCloseModal || onClose}
      title={formTaskId ? 'Editar tarea' : 'Agregar nueva tarea'}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-2 animate-pulse">
            {error}
          </div>
        )}
        <div>
          <label className="block font-semibold mb-1 text-gray-800" htmlFor="title">
            Título
          </label>
          <input
            id="title"
            type="text"
            className="w-full border rounded px-3 py-2 text-gray-900"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            required
            placeholder="Ej: Llamar a Juan"
            autoFocus
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-800" htmlFor="description">
            Descripción
          </label>
          <textarea
            id="description"
            className="w-full border rounded px-3 py-2 text-gray-900"
            rows="3"
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
            placeholder="Ej: Recordar temas importantes para la reunión"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-800" htmlFor="duration">
            Duración
          </label>
          <div className="flex gap-2">
            <div className="relative w-1/2">
              <input
                id="duration-hours"
                type="number"
                min=""
                max="12"
                className="w-full border rounded px-3 py-2 text-gray-900 pr-10"
                value={hoursValue}
                onChange={e => {
                  const val = e.target.value;
                  const hours = val === '' ? 0 : Number(val);
                  const minutes = minutesValue ? Number(minutesValue) : 0;
                  setNewTaskDuration((isNaN(hours) ? 0 : hours) * 60 + minutes);
                }}
                placeholder=""
                autoComplete="off"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 select-none">hs</span>
            </div>
            <div className="relative w-1/2">
              <input
                id="duration-minutes"
                type="number"
                min=""
                max="59"
                className="w-full border rounded px-3 py-2 text-gray-900 pr-12"
                value={minutesValue}
                onChange={e => {
                  const val = e.target.value;
                  let mins = val === '' ? 0 : Number(val);
                  if (mins > 59) mins = 59;
                  const hours = hoursValue ? Number(hoursValue) : 0;
                  setNewTaskDuration(hours * 60 + (isNaN(mins) ? 0 : mins));
                }}
                placeholder=""
                autoComplete="off"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 select-none">min</span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">Ej: 1 hs 30 min</div>
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-800" htmlFor="date">
            Fecha
          </label>
          <input
            id="date"
            type="date"
            className="w-full border rounded px-3 py-2 text-gray-900"
            value={newTaskDate}
            onChange={(e) => setNewTaskDate(e.target.value)}
            required
            placeholder="Ej: 2025-06-24"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-800" htmlFor="startTime">
            Hora de Inicio
          </label>
          <input
            id="startTime"
            type="time"
            className="w-full border rounded px-3 py-2 text-gray-900"
            value={newTaskStartTime}
            onChange={(e) => setNewTaskStartTime(e.target.value)}
            required
            placeholder="Ej: 14:30"
          />
        </div>

        {/* Detalles de la tarea */}
        <div className="bg-blue-50 border border-blue-200 rounded p-3 text-blue-900">
          <div className="mb-1">
            <strong>Detalles:</strong>
          </div>
          <div>
            <span className="font-semibold">Horario:</span>{' '}
            {newTaskStartTime ? `${newTaskStartTime} - ${endTime || '--:--'}` : '--:--'}
          </div>
          <div>
            <span className="font-semibold">Duración:</span>{' '}
            {newTaskDuration ? `${newTaskDuration} minutos` : '--'}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={handleCloseModal || onClose}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {formTaskId ? 'Guardar cambios' : 'Agregar'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskFormModal;
