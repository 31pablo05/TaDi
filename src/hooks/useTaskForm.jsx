import { useState } from "react";

export function useTaskForm({ setTasks, calcularEndTime, sortTasksByDateTime, closeModal }) {
  const [formTaskId, setFormTaskId] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskDuration, setNewTaskDuration] = useState(5);
  const [newTaskDate, setNewTaskDate] = useState("");
  const [newTaskStartTime, setNewTaskStartTime] = useState("");
  const [error, setError] = useState("");

  // Limpia el formulario
  const resetForm = () => {
    setFormTaskId(null);
    setNewTaskTitle("");
    setNewTaskDescription("");
    setNewTaskDuration(5);
    setNewTaskDate("");
    setNewTaskStartTime("");
    setError("");
  };

  // Llama esto al cerrar el modal
  const handleCloseModal = () => {
    resetForm();
    if (closeModal) closeModal();
  };

  const openModalForEdit = (task) => {
    setFormTaskId(task.id);
    setNewTaskTitle(task.title);
    setNewTaskDescription(task.description);
    setNewTaskDuration(task.duration);
    setNewTaskDate(task.date || "");
    setNewTaskStartTime(task.startTime || "");
    setError("");
  };

  const openModalForNew = () => {
    resetForm();
  };

  // Construye la tarea (evita repetición)
  const buildTask = (base = {}) => ({
    ...base,
    title: newTaskTitle,
    description: newTaskDescription,
    duration: Number(newTaskDuration),
    date: newTaskDate,
    startTime: newTaskStartTime,
    endTime: calcularEndTime(newTaskStartTime, Number(newTaskDuration)),
  });

  const handleSubmitTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return setError("El título es obligatorio");
    if (!newTaskDate) return setError("La fecha es obligatoria");
    if (!newTaskStartTime) return setError("La hora de inicio es obligatoria");

    if (formTaskId) {
      // editar
      setTasks((prevTasks) =>
        sortTasksByDateTime(
          prevTasks.map((task) =>
            task.id === formTaskId ? buildTask({ ...task }) : task
          )
        )
      );
    } else {
      // nueva
      const newTask = buildTask({ id: Date.now(), completed: false });
      setTasks((prev) => sortTasksByDateTime([...prev, newTask]));
    }
    handleCloseModal();
  };

  return {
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
    openModalForEdit,
    openModalForNew,
    handleSubmitTask,
    handleCloseModal,
    error,
  };
}
