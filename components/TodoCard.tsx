
import React from 'react';
import { Todo, Priority, Status } from '../types';

interface TodoCardProps {
  todo: Todo;
  onEdit: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const priorityColors: Record<Priority, string> = {
  [Priority.High]: 'bg-red-500/20 text-red-400 border border-red-500/30',
  [Priority.Medium]: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  [Priority.Low]: 'bg-green-500/20 text-green-400 border border-green-500/30',
};

const statusColors: Record<Status, string> = {
  [Status.NotStarted]: 'bg-gray-500/20 text-gray-400 border border-gray-500/30',
  [Status.InProgress]: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
  [Status.Completed]: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
};


const Badge: React.FC<{ text: string; className: string }> = ({ text, className }) => (
  <span className={`px-2 py-1 text-xs font-medium rounded-full ${className}`}>
    {text}
  </span>
);

const TodoCard: React.FC<TodoCardProps> = ({ todo, onEdit, onToggleStatus }) => {
  const isCompleted = todo.status === Status.Completed;
  
  return (
    <div className={`bg-background-light dark:bg-card-dark p-4 rounded-lg border border-gray-200 dark:border-border-dark flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-200 ${isCompleted ? 'opacity-60' : 'hover:border-primary/50'}`}>
      <div className="flex items-start gap-4 flex-1">
        <div className="pt-1">
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={() => onToggleStatus(todo.id)}
              className="h-5 w-5 rounded-md border-gray-300 dark:border-border-dark border-2 bg-transparent text-primary cursor-pointer focus:ring-primary focus:ring-offset-2 focus:ring-offset-card-dark"
              aria-label={`Mark task "${todo.title}" as ${isCompleted ? 'in progress' : 'completed'}`}
            />
        </div>
        <div className="flex-1">
            <h3 className={`text-lg font-bold text-gray-900 dark:text-text-dark-primary ${isCompleted ? 'line-through text-gray-500 dark:text-gray-400' : ''}`}>
            {todo.title}
            </h3>
            {todo.description && (
            <p className="text-sm text-gray-500 dark:text-text-dark-secondary mt-1 max-w-prose truncate">
                {todo.description}
            </p>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-sm">
            <Badge text={todo.priority} className={priorityColors[todo.priority]} />
            <Badge text={todo.status} className={statusColors[todo.status]} />
            {todo.dueDate && (
                <div className="flex items-center gap-1 text-gray-500 dark:text-text-dark-secondary">
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>calendar_today</span>
                    <span>{todo.dueDate}</span>
                </div>
            )}
            </div>
        </div>
      </div>
      <button 
        onClick={() => onEdit(todo.id)}
        className="flex items-center justify-center gap-2 h-9 px-3 rounded-md bg-gray-200 dark:bg-border-dark text-gray-800 dark:text-text-dark-primary text-sm font-bold hover:bg-gray-300 dark:hover:bg-[#324d67] transition-colors"
      >
        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>edit</span>
        Edit
      </button>
    </div>
  );
};

export default TodoCard;
