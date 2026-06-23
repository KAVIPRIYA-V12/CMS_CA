import React from 'react';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, title, children, fullScreen = false }) => {
  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center ${fullScreen ? 'left-64 p-0 sm:p-0' : 'p-4 sm:p-6'}`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
        aria-hidden="true"
      ></div>

      {/* Modal Content */}
      <div className={`relative bg-white shadow-2xl flex flex-col overflow-hidden transform transition-all ${
        fullScreen 
          ? 'w-full h-full max-w-none max-h-none rounded-none' 
          : 'w-full max-w-3xl max-h-[90vh] rounded-xl'
      }`}>
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50/50 flex-shrink-0">
          <h3 className="text-xl font-bold text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none">
            <FiX className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
