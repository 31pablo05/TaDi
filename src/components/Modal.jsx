// src/components/Modal.jsx
import React, { useEffect, useRef } from 'react';

const Modal = ({ isOpen, onClose, children, title }) => {
  const modalRef = useRef(null);

  // Cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Foco automático al abrir
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusable = modalRef.current.querySelector('input, button, textarea, select');
      if (focusable) focusable.focus();
    }
    // Evitar scroll de fondo
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Fondo oscuro */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity z-40"
        onClick={onClose}
        aria-label="Cerrar modal"
      />
      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50">
        <div
          ref={modalRef}
          className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative animate-fade-in scale-in"
          onClick={e => e.stopPropagation()} // Evitar cerrar modal si clickeo dentro
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold" id="modal-title">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-900 transition"
              aria-label="Cerrar modal"
            >
              ✖
            </button>
          </div>
          {/* Contenido dinámico */}
          <div>{children}</div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.95); }
          to { transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease forwards;
        }
        .scale-in {
          animation: scale-in 0.3s ease forwards;
        }
      `}</style>
    </>
  );
};

export default Modal;
