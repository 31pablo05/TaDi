import { useState } from "react";

export function useUIState() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const openAssistant = () => setIsAssistantOpen(true);
  const closeAssistant = () => setIsAssistantOpen(false);

  return {
    isModalOpen,
    openModal,
    closeModal,
    isAssistantOpen,
    openAssistant,
    closeAssistant,
  };
}
