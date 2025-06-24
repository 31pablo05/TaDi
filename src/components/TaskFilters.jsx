// src/components/TaskFilters.jsx
import React from 'react';

const TaskFilters = ({ searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  return (
    <div className="mb-4 flex gap-4 items-center">
      <label htmlFor="task-search" className="sr-only">Buscar tareas</label>
      <div className="relative flex-grow">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">🔍</span>
        <input
          id="task-search"
          type="text"
          placeholder="Buscar tareas..."
          className="border rounded pl-9 pr-3 py-2 w-full bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoComplete="off"
        />
      </div>
      <label htmlFor="task-filter" className="sr-only">Filtrar tareas</label>
      <select
        id="task-filter"
        className="border rounded px-3 py-2 bg-white text-gray-900 dark:bg-gray-800 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="Todas">Todas</option>
        <option value="Pendientes">Pendientes</option>
        <option value="Completadas">Completadas</option>
      </select>
    </div>
  );
};

export default TaskFilters;
