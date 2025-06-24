import { useEffect, useState } from "react";

const sortTasksByDateTime = (tasks) => {
  return [...tasks].sort((a, b) => {
    const dateTimeA = new Date(`${a.date}T${a.startTime}`);
    const dateTimeB = new Date(`${b.date}T${b.startTime}`);
    return dateTimeA - dateTimeB;
  });
};

const calcularEndTime = (startTime, duration) => {
  if (!startTime) return null;
  const [hours, minutes] = startTime.split(":").map(Number);
  const startDate = new Date(0, 0, 0, hours, minutes);
  startDate.setMinutes(startDate.getMinutes() + duration);
  return `${startDate.getHours().toString().padStart(2, "0")}:${startDate
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
};

const isTaskOverdue = (task) => {
  if (task.completed) return false;
  if (!task.date || !task.endTime) return false;
  const now = new Date();
  const taskEndDateTime = new Date(`${task.date}T${task.endTime}:00`);
  return taskEndDateTime < now;
};

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    const initialTasks = saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Entregar informe mensual",
            description: "Preparar y enviar el informe antes de las 18hs",
            duration: 10,
            date: "2025-06-19",
            startTime: "10:00",
            completed: false,
          },
          {
            id: 2,
            title: "Actualizar base de datos",
            description: "Agregar nuevos registros de clientes",
            duration: 5,
            date: "2025-06-19",
            startTime: "11:00",
            completed: true,
          },
        ];
    const tasksWithEndTime = initialTasks.map((task) => ({
      ...task,
      endTime: calcularEndTime(task.startTime, task.duration),
    }));
    return sortTasksByDateTime(tasksWithEndTime);
  });

  const [currentTaskIndex, setCurrentTaskIndex] = useState(() => {
    const savedIndex = localStorage.getItem("currentTaskIndex");
    return savedIndex !== null ? Number(savedIndex) : 0;
  });

  // Guarda tareas en localStorage solo cuando cambian realmente
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("currentTaskIndex", currentTaskIndex.toString());
  }, [currentTaskIndex]);

  // Alterna el estado de completado de una tarea
  const toggleCompleteTask = (id) => {
    setTasks((prevTasks) =>
      sortTasksByDateTime(
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      )
    );
  };

  // Elimina una tarea y ajusta el índice si es necesario
  const deleteTask = (id) => {
    setTasks((prevTasks) => {
      const filtered = prevTasks.filter((task) => task.id !== id);
      return sortTasksByDateTime(filtered);
    });
    setCurrentTaskIndex((prevIndex) => {
      const newTasksLength = tasks.length - 1;
      if (prevIndex >= newTasksLength) {
        return newTasksLength - 1 >= 0 ? newTasksLength - 1 : 0;
      }
      return prevIndex;
    });
  };

  // Posponer una tarea al día siguiente (útil para lógica de Home)
  const postponeTaskToTomorrow = (id) => {
    setTasks((prevTasks) => {
      const updated = prevTasks.map((task) => {
        if (task.id === id) {
          const nextDay = new Date(task.date);
          nextDay.setDate(nextDay.getDate() + 1);
          return {
            ...task,
            date: nextDay.toISOString().slice(0, 10),
            completed: false,
          };
        }
        return task;
      });
      return sortTasksByDateTime(updated);
    });
  };

  // Editar fecha/hora manualmente
  const adjustTaskManually = (id, newDate, newStart, newEnd) => {
    setTasks((prevTasks) => {
      const updated = prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              date: newDate,
              startTime: newStart,
              endTime: newEnd,
              completed: false,
            }
          : task
      );
      return sortTasksByDateTime(updated);
    });
  };

  return {
    tasks,
    setTasks,
    currentTaskIndex,
    setCurrentTaskIndex,
    toggleCompleteTask,
    deleteTask,
    calcularEndTime,
    sortTasksByDateTime,
    isTaskOverdue,
    postponeTaskToTomorrow,
    adjustTaskManually,
  };
}
