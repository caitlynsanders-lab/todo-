
import React from 'react';

interface DeleteModalProps {
  onConfirm: () => void;
  onCancel: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative m-4 w-full max-w-md rounded-xl bg-background-light dark:bg-background-dark shadow-lg border border-gray-200 dark:border-border-dark">
        <div className="flex flex-col p-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Delete Task?</h3>
          <p className="mt-2 text-gray-500 dark:text-text-dark-secondary">Are you sure you want to delete this task? This action cannot be undone.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button 
              onClick={onCancel}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-border-dark text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-[#324d67]">
              <span className="truncate">Cancel</span>
            </button>
            <button 
              onClick={onConfirm}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-red-600 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-red-700">
              <span className="truncate">Confirm Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
