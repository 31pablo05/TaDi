// src/components/Notification.jsx
import React from 'react';

const getTypeStyle = (type) => {
  switch (type) {
    case 'success':
      return 'bg-green-100 border-green-400 text-green-700';
    case 'warning':
      return 'bg-yellow-100 border-yellow-400 text-yellow-700';
    case 'error':
      return 'bg-red-100 border-red-400 text-red-700';
    default:
      return 'bg-blue-100 border-blue-400 text-blue-700';
  }
};

const Notification = ({
  message,
  type = 'info',
  onClose,
  actions = [], // [{label, onClick, style}]
}) => {
  return (
    <div
      className={`border-l-4 p-4 rounded-md shadow-lg mb-4 ${getTypeStyle(type)} animate-fade-in-up transition-all duration-500`}
      style={{ minWidth: 320, maxWidth: 400, position: 'relative' }}
    >
      <div className="flex justify-between items-start gap-2">
        <div>
          <p className="text-base font-medium mb-1 flex items-center gap-2">
            {type === 'success' && <span>✅</span>}
            {type === 'warning' && <span>⚠️</span>}
            {type === 'error' && <span>❌</span>}
            {type === 'info' && <span>ℹ️</span>}
            {message}
          </p>
          {actions.length > 0 && (
            <div className="flex gap-2 mt-2">
              {actions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={action.onClick}
                  className={`px-3 py-1 rounded font-semibold shadow transition-all duration-200 ${action.style || 'bg-blue-500 text-white hover:bg-blue-600'}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-lg text-gray-600 hover:text-black ml-2 font-bold"
            title="Cerrar"
          >
            ✖
          </button>
        )}
      </div>
    </div>
  );
};

// Animación fade-in-up
// Agrega esto a tu CSS global o tailwind.config.js:
// .animate-fade-in-up { animation: fadeInUp 0.5s; }
// @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: none; } }

export default Notification;
