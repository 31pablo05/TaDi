import { useEffect, useRef, useState } from "react";

/**
 * useTaskAlerts
 * Hook para detectar tareas próximas, por vencer y vencidas, y generar avisos proactivos.
 * @param {Array} tasks - Lista de tareas (de useTasks)
 * @param {Object} options - Configuración opcional
 *   - upcomingMinutes: minutos antes para avisar de tarea próxima (default: 10)
 *   - checkInterval: ms entre chequeos (default: 30000)
 *
 * Retorna:
 *   - alerts: array de avisos activos [{ type, task, message }]
 *   - lastAlert: último aviso generado (para disparar acciones)
 */
export function useTaskAlerts(tasks, options = {}) {
  const upcomingMinutes = options.upcomingMinutes || 10;
  const checkInterval = options.checkInterval || 30000;
  const [alerts, setAlerts] = useState([]);
  const [lastAlert, setLastAlert] = useState(null);
  const alertedTaskIdsRef = useRef({});

  useEffect(() => {
    const interval = setInterval(() => {
      checkTasks();
    }, checkInterval);
    checkTasks(); // Primer chequeo inmediato
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, [tasks]);

  function checkTasks() {
    const now = new Date();
    const newAlerts = [];
    let newLastAlert = null;
    tasks.forEach((task) => {
      if (task.completed) return;
      if (!task.date || !task.startTime || !task.endTime) return;
      const start = new Date(`${task.date}T${task.startTime}:00`);
      const end = new Date(`${task.date}T${task.endTime}:00`);
      const minutesToStart = (start - now) / 60000;
      const minutesToEnd = (end - now) / 60000;
      // Próxima a empezar
      if (
        minutesToStart > 0 &&
        minutesToStart <= upcomingMinutes &&
        !alertedTaskIdsRef.current[`upcoming-${task.id}`]
      ) {
        const msg = `La tarea "${task.title}" comienza en ${Math.round(
          minutesToStart
        )} minutos.`;
        newAlerts.push({ type: "upcoming", task, message: msg });
        newLastAlert = { type: "upcoming", task, message: msg };
        alertedTaskIdsRef.current[`upcoming-${task.id}`] = true;
      }
      // Por vencer (termina pronto)
      if (
        minutesToEnd > 0 &&
        minutesToEnd <= upcomingMinutes &&
        !alertedTaskIdsRef.current[`ending-${task.id}`]
      ) {
        const msg = `La tarea "${task.title}" termina en ${Math.round(
          minutesToEnd
        )} minutos.`;
        newAlerts.push({ type: "ending", task, message: msg });
        newLastAlert = { type: "ending", task, message: msg };
        alertedTaskIdsRef.current[`ending-${task.id}`] = true;
      }
      // Vencida
      if (
        minutesToEnd <= 0 &&
        !alertedTaskIdsRef.current[`overdue-${task.id}`]
      ) {
        const msg = `La tarea "${task.title}" ha vencido.`;
        newAlerts.push({ type: "overdue", task, message: msg });
        newLastAlert = { type: "overdue", task, message: msg };
        alertedTaskIdsRef.current[`overdue-${task.id}`] = true;
      }
    });
    if (newAlerts.length > 0) {
      setAlerts((prev) => [...prev, ...newAlerts]);
      setLastAlert(newLastAlert);
    }
  }

  // Limpiar alertas de tareas completadas o eliminadas
  useEffect(() => {
    const activeIds = new Set(tasks.filter((t) => !t.completed).map((t) => t.id));
    Object.keys(alertedTaskIdsRef.current).forEach((key) => {
      const [, id] = key.split("-");
      if (!activeIds.has(Number(id))) {
        delete alertedTaskIdsRef.current[key];
      }
    });
  }, [tasks]);

  return { alerts, lastAlert };
}
