
import React, { useState, useMemo } from 'react';
import { Todo, Status, Priority } from '../types';
import Header from '../components/Header';
import TodoCard from '../components/TodoCard';

interface TodoListPageProps {
  todos: Todo[];
  onAddNew: () => void;
  onEdit: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const TodoListPage: React.FC<TodoListPageProps> = ({ todos, onAddNew, onEdit, onToggleStatus }) => {
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'All'>('All');

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      const statusMatch = statusFilter === 'All' || todo.status === statusFilter;
      const priorityMatch = priorityFilter === 'All' || todo.priority === priorityFilter;
      return statusMatch && priorityMatch;
    });
  }, [todos, statusFilter, priorityFilter]);

  const priorityOptions: (Priority | 'All')[] = ['All', ...Object.values(Priority)];

  return (
    <>
      <Header>
        <button 
          onClick={onAddNew}
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <span className="truncate">Add New Todo</span>
        </button>
      </Header>
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
            <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">My Tasks</h1>
            <div className="flex items-center gap-4">
                <label htmlFor="status-filter" className="text-sm font-medium text-gray-500 dark:text-text-dark-secondary">Status:</label>
                <select 
                  id="status-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as Status | 'All')}
                  className="form-select w-40 rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark placeholder:text-gray-400 dark:placeholder:text-text-dark-secondary text-base font-normal">
                    <option value="All">All</option>
                    {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-8 px-1">
          <p className="text-sm font-medium text-gray-500 dark:text-text-dark-secondary mr-2">Priority:</p>
            {priorityOptions.map(p => (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className={`flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium transition-colors ${
                  priorityFilter === p
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 dark:bg-border-dark text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-[#324d67]'
                }`}
              >
                {p}
              </button>
            ))}
        </div>
        <div className="space-y-4">
            {filteredTodos.length > 0 ? (
                filteredTodos.map(todo => <TodoCard key={todo.id} todo={todo} onEdit={onEdit} onToggleStatus={onToggleStatus} />)
            ) : (
                <div className="text-center py-16 px-6 rounded-lg border-2 border-dashed border-gray-300 dark:border-border-dark">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No tasks found.</h3>
                    <p className="mt-2 text-gray-500 dark:text-text-dark-secondary">
                        {todos.length > 0 ? "Try adjusting your filters or " : "Ready to get productive? "}
                        <button onClick={onAddNew} className="font-medium text-primary hover:underline">add a new one</button>!
                    </p>
                </div>
            )}
        </div>
      </main>
    </>
  );
};

export default TodoListPage;
