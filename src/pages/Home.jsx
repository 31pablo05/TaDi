import React, { useState, useEffect } from "react";

// Componentes
import Header from "../components/Header";
import Notification from "../components/Notification";
import Timer from "../components/Timer";
import TaskFilters from "../components/TaskFilters";
import TaskList from "../components/TaskList";
import TaskFormModal from "../components/TaskFormModal";
import Modal from "../components/Modal";
import Assistant from "../components/Assistant"; // ✅ Esta línea es fundamental

// Hooks
import { useTasks } from "../hooks/useTasks";
import { useTaskForm } from "../hooks/useTaskForm";
import { useUIState } from "../hooks/useUIState";

const Home = () => {
  const {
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
  } = useTasks();

  const {
    isModalOpen,
    openModal,
    closeModal,
    isAssistantOpen,
    openAssistant,
    closeAssistant,
  } = useUIState();

  const {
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
  } = useTaskForm({
    setTasks,
    calcularEndTime,
    sortTasksByDateTime,
    closeModal,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Todas");
  const [notification, setNotification] = useState(null); // Para notificaciones interactivas

  // Función para manejar el fin de una tarea (timer)
  const handleTaskTimerEnd = () => {
    const currentTask = tasks[currentTaskIndex];
    if (!currentTask || currentTask.completed) return;
    setNotification({
      message: `La tarea "${currentTask.title}" ha finalizado. ¿Qué deseas hacer?`,
      type: "warning",
      actions: [
        {
          label: "Completar",
          onClick: () => {
            toggleCompleteTask(currentTask.id);
            setCurrentTaskIndex((prev) => (prev + 1 < tasks.length ? prev + 1 : prev));
            setNotification(null);
          },
          style: "bg-green-600 hover:bg-green-700 text-white",
        },
        {
          label: "Posponer (mañana)",
          onClick: () => {
            // Posponer la tarea al día siguiente en el mismo horario
            const nextDay = new Date(currentTask.date);
            nextDay.setDate(nextDay.getDate() + 1);
            const updatedTasks = tasks.map((task, idx) =>
              idx === currentTaskIndex
                ? {
                    ...task,
                    date: nextDay.toISOString().slice(0, 10),
                    completed: false,
                  }
                : task
            );
            setTasks(sortTasksByDateTime(updatedTasks));
            setCurrentTaskIndex((prev) => (prev + 1 < tasks.length ? prev + 1 : prev));
            setNotification(null);
          },
          style: "bg-yellow-500 hover:bg-yellow-600 text-white",
        },
      ],
      onClose: () => setNotification(null),
    });
  };

  // Detectar tareas vencidas y mostrar notificación si corresponde
  useEffect(() => {
    // Solo mostrar la notificación si no hay una activa y la tarea actual está vencida
    if (!notification) {
      const overdueTask = tasks[currentTaskIndex];
      if (overdueTask && isTaskOverdue(overdueTask) && !overdueTask.completed) {
        setNotification({
          message: `La tarea "${overdueTask.title}" está vencida. ¿Qué deseas hacer?`,
          type: "error",
          actions: [
            {
              label: "Completar",
              onClick: () => {
                toggleCompleteTask(overdueTask.id);
                setCurrentTaskIndex((prev) => (prev + 1 < tasks.length ? prev + 1 : prev));
                setNotification(null);
              },
              style: "bg-green-600 hover:bg-green-700 text-white",
            },
            {
              label: "Posponer (mañana)",
              onClick: () => {
                const nextDay = new Date(overdueTask.date);
                nextDay.setDate(nextDay.getDate() + 1);
                const updatedTasks = tasks.map((task, idx) =>
                  idx === currentTaskIndex
                    ? {
                        ...task,
                        date: nextDay.toISOString().slice(0, 10),
                        completed: false,
                      }
                    : task
                );
                setTasks(sortTasksByDateTime(updatedTasks));
                setCurrentTaskIndex((prev) => (prev + 1 < tasks.length ? prev + 1 : prev));
                setNotification(null);
              },
              style: "bg-yellow-500 hover:bg-yellow-600 text-white",
            },
          ],
          onClose: () => setNotification(null),
        });
      }
    }
  }, [tasks, currentTaskIndex, notification, toggleCompleteTask, setTasks, setCurrentTaskIndex, isTaskOverdue, sortTasksByDateTime]);

  // Notificación de bienvenida solo una vez
  useEffect(() => {
    setNotification({
      message: "Bienvenido, Pablo. Estas son tus tareas de hoy.",
      type: "info",
      onClose: () => setNotification(null),
    });
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "Todas" ||
      (filterStatus === "Pendientes" && !task.completed) ||
      (filterStatus === "Completadas" && task.completed);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 min-h-screen bg-gradient-to-r from-[#8A2BE2] to-[#00BFFF] text-white w-full max-w-screen-2xl mx-auto">
      <div className="bg-transparent p-4 rounded-xl shadow-[0_0_20px_#8A2BE2]">
        <Header />
      </div>
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          actions={notification.actions}
          onClose={notification.onClose}
        />
      )}
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => {
            openModalForNew();
            openModal();
          }}
          className="mb-4 px-4 py-2 rounded font-bold 
                     bg-[#00BFFF] text-gray-900 hover:bg-[#8A2BE2] hover:text-white 
                     transition-colors duration-300 shadow-[0_0_10px_#00BFFF]"
        >
          ➕ Nueva Tarea
        </button>
        <button
          onClick={openAssistant}
          className="mb-4 px-4 py-2 rounded font-bold 
                     bg-[#22c55e] text-gray-900 hover:bg-[#16a34a] hover:text-white 
                     transition-colors duration-300 shadow-[0_0_10px_#22c55e]"
        >
          🧠 Abrir Asistente
        </button>
      </div>
      <TaskFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />
      <Timer
        currentTask={tasks[currentTaskIndex]}
        nextTask={tasks[currentTaskIndex + 1]}
        onComplete={handleTaskTimerEnd}
      />
      <div className="rounded-xl mt-4 p-4 shadow-[0_0_20px_#8A2BE2]">
        <TaskList
          tasks={filteredTasks}
          currentTaskIndex={currentTaskIndex}
          onToggleComplete={toggleCompleteTask}
          onDelete={deleteTask}
          onEdit={(task) => {
            openModalForEdit(task);
            openModal();
            setTimeout(() => {
              document.getElementById('title')?.focus();
            }, 100);
          }}
          onPostpone={postponeTaskToTomorrow}
          onManualAdjust={adjustTaskManually}
        />
      </div>
      <TaskFormModal
        isOpen={isModalOpen}
        onClose={closeModal}
        formTaskId={formTaskId}
        newTaskTitle={newTaskTitle}
        setNewTaskTitle={setNewTaskTitle}
        newTaskDescription={newTaskDescription}
        setNewTaskDescription={setNewTaskDescription}
        newTaskDuration={newTaskDuration}
        setNewTaskDuration={setNewTaskDuration}
        newTaskDate={newTaskDate}
        setNewTaskDate={setNewTaskDate}
        newTaskStartTime={newTaskStartTime}
        setNewTaskStartTime={setNewTaskStartTime}
        onSubmit={handleSubmitTask}
      />
      {/* Modal Asistente GPT solo si está abierto */}
      {isAssistantOpen && (
        <Modal isOpen={isAssistantOpen} onClose={closeAssistant} title="Asistente GPT">
          <Assistant />
        </Modal>
      )}
    </div>
  );
};

export default Home;
