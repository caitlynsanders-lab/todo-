import React, { useState, useCallback, useEffect } from 'react';
import { Todo, Status } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import TodoListPage from './pages/TodoListPage';
import TodoEditorPage from './pages/TodoEditorPage';
import DeleteModal from './components/DeleteModal';

const App: React.FC = () => {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [deletingTodo, setDeletingTodo] = useState<Todo | null>(null);
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleAddNew = () => {
    window.location.hash = '#/new';
  };

  const handleEdit = (id: string) => {
    window.location.hash = `#/edit/${id}`;
  };

  const handleCancel = () => {
    window.location.hash = '#/';
  };

  const handleSave = (todoToSave: Omit<Todo, 'id'> & { id?: string }) => {
    if (todoToSave.id) {
      // Update
      setTodos(prevTodos =>
        prevTodos.map(todo => (todo.id === todoToSave.id ? { ...todo, ...todoToSave } as Todo : todo))
      );
    } else {
      // Create
      setTodos(prevTodos => [
        ...prevTodos,
        { ...todoToSave, id: new Date().toISOString() } as Todo,
      ]);
    }
    window.location.hash = '#/';
  };
  
  const requestDelete = useCallback((todo: Todo) => {
    setDeletingTodo(todo);
  }, []);

  const confirmDelete = () => {
    if (deletingTodo) {
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== deletingTodo.id));
      setDeletingTodo(null);
      window.location.hash = '#/'; // Go back to list view
    }
  };

  const cancelDelete = () => {
    setDeletingTodo(null);
  };

  const handleToggleStatus = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo => {
        if (todo.id === id) {
          const newStatus = todo.status === Status.Completed ? Status.InProgress : Status.Completed;
          return { ...todo, status: newStatus };
        }
        return todo;
      })
    );
  };
  
  const renderPage = () => {
    if (currentPath.startsWith('#/edit/')) {
        const id = currentPath.split('/')[2];
        const editingTodo = todos.find(t => t.id === id);
        return <TodoEditorPage 
                todo={editingTodo} 
                onSave={handleSave} 
                onCancel={handleCancel}
                onDelete={requestDelete}
              />;
    }

    if (currentPath === '#/new') {
        return <TodoEditorPage 
                onSave={handleSave} 
                onCancel={handleCancel}
                onDelete={requestDelete} // Will not be used as delete button is hidden
              />;
    }
    
    // Default to list page
    return <TodoListPage 
                todos={todos} 
                onAddNew={handleAddNew} 
                onEdit={handleEdit}
                onToggleStatus={handleToggleStatus}
              />;
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 sm:px-8 md:px-20 lg:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1 bg-background-light dark:bg-card-dark rounded-xl shadow-lg">
            {renderPage()}
          </div>
        </div>
      </div>
      {deletingTodo && (
        <DeleteModal
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
};

export default App;
