
import React, { useState, useEffect } from 'react';
import { Todo, Priority, Status } from '../types';
import Header from '../components/Header';
import { generateDescriptionForTask } from '../services/geminiService';

interface TodoEditorPageProps {
  todo?: Todo;
  onSave: (todo: Omit<Todo, 'id'> & { id?: string }) => void;
  onCancel: () => void;
  onDelete: (todo: Todo) => void;
}

const TodoEditorPage: React.FC<TodoEditorPageProps> = ({ todo, onSave, onCancel, onDelete }) => {
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: Priority.Medium,
    status: Status.NotStarted,
  });
  const [errors, setErrors] = useState({ title: false, priority: false, status: false });
  const [isGenerating, setIsGenerating] = useState(false);

  const isEditMode = !!todo;

  useEffect(() => {
    if (todo) {
      setFormState({
        title: todo.title,
        description: todo.description,
        dueDate: todo.dueDate,
        priority: todo.priority,
        status: todo.status,
      });
    }
  }, [todo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
        setErrors(prev => ({ ...prev, [name]: false}));
    }
  };

  const validate = (): boolean => {
    const newErrors = {
        title: !formState.title.trim(),
        priority: !formState.priority,
        status: !formState.status,
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };
  
  const handleSave = () => {
    if (validate()) {
      onSave({ ...formState, id: todo?.id });
    }
  };

  const handleGenerateDescription = async () => {
    if (!formState.title.trim()) {
        setErrors(prev => ({...prev, title: true}));
        return;
    }
    setIsGenerating(true);
    const generatedDesc = await generateDescriptionForTask(formState.title);
    setFormState(prev => ({ ...prev, description: generatedDesc }));
    setIsGenerating(false);
  }

  return (
    <>
      <Header>
         <button onClick={handleSave} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <span className="truncate">Save</span>
         </button>
         <button onClick={onCancel} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-gray-200 dark:bg-border-dark text-gray-800 dark:text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-[#324d67]">
            <span className="truncate">Cancel</span>
         </button>
         <button onClick={onCancel} className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-gray-200 dark:bg-border-dark text-gray-800 dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-gray-300 dark:hover:bg-[#324d67]">
            <span className="material-symbols-outlined text-gray-800 dark:text-white" style={{ fontSize: '20px' }}>arrow_back</span>
         </button>
      </Header>
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="flex flex-wrap justify-between gap-3 mb-8">
            <div className="flex min-w-72 flex-col gap-3">
                <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">{isEditMode ? "Edit Todo" : "Create New Todo"}</p>
                <p className="text-gray-500 dark:text-text-dark-secondary text-base font-normal leading-normal">{isEditMode ? "Update the details of your task." : "Fill in the details below to create a new task."}</p>
            </div>
        </div>
        <div className="space-y-6">
            <div>
                <label htmlFor="title" className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2 block">Title <span className="text-red-500">*</span></label>
                <input id="title" name="title" value={formState.title} onChange={handleChange} className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark h-14 placeholder:text-gray-400 dark:placeholder:text-text-dark-secondary p-[15px] text-base font-normal leading-normal" placeholder="e.g., Design the new landing page" />
                {errors.title && <p className="text-red-500 text-sm mt-1">Title is required.</p>}
            </div>
             <div>
                <div className="flex justify-between items-center pb-2">
                    <label htmlFor="description" className="text-gray-800 dark:text-white text-base font-medium leading-normal">Description</label>
                    <button onClick={handleGenerateDescription} disabled={isGenerating} className="flex items-center gap-1.5 text-sm font-semibold text-primary disabled:opacity-50 disabled:cursor-not-allowed">
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{isGenerating ? 'hourglass_top' : 'auto_awesome'}</span>
                        {isGenerating ? 'Generating...' : 'Auto-generate'}
                    </button>
                </div>
                <textarea id="description" name="description" value={formState.description} onChange={handleChange} className="form-input flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark min-h-36 placeholder:text-gray-400 dark:placeholder:text-text-dark-secondary p-[15px] text-base font-normal leading-normal" placeholder="Add more details about the task..."></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label htmlFor="dueDate" className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2 block">Due Date</label>
                    <input id="dueDate" name="dueDate" type="date" value={formState.dueDate} onChange={handleChange} className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark h-14 placeholder:text-gray-400 dark:placeholder:text-text-dark-secondary p-[15px] text-base font-normal leading-normal" />
                </div>
                <div>
                    <label htmlFor="priority" className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2 block">Priority <span className="text-red-500">*</span></label>
                    <select id="priority" name="priority" value={formState.priority} onChange={handleChange} className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark h-14 p-[15px] text-base font-normal leading-normal">
                       {Object.values(Priority).map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    {errors.priority && <p className="text-red-500 text-sm mt-1">Priority is required.</p>}
                </div>
                 <div>
                    <label htmlFor="status" className="text-gray-800 dark:text-white text-base font-medium leading-normal pb-2 block">Status <span className="text-red-500">*</span></label>
                    <select id="status" name="status" value={formState.status} onChange={handleChange} className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-border-dark bg-white dark:bg-card-dark h-14 p-[15px] text-base font-normal leading-normal">
                       {Object.values(Status).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.status && <p className="text-red-500 text-sm mt-1">Status is required.</p>}
                </div>
            </div>
        </div>
      </main>
      {isEditMode && todo && (
          <footer className="p-4 sm:p-6 md:p-10 mt-auto">
              <div className="flex justify-start">
                  <button onClick={() => onDelete(todo)} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-red-600 text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">
                      <span className="truncate">Delete</span>
                  </button>
              </div>
          </footer>
      )}
    </>
  );
};

export default TodoEditorPage;
