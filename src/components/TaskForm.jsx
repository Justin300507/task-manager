import React from 'react';
import { Plus, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TaskForm = ({ initialData = { title: '', description: '', is_complete: false }, onSubmit, isSubmitting, submitButtonText }) => {
  const [title, setTitle] = React.useState(initialData.title);
  const [description, setDescription] = React.useState(initialData.description);
  const [isComplete, setIsComplete] = React.useState(initialData.is_complete);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, description, is_complete: isComplete });
  };

  const isFormValid = title.trim() !== '';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <label htmlFor="title" className="text-xs font-medium text-slate-700 dark:text-slate-300">Title <span className="text-red-500">*</span></label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Launch Q3 marketing campaign"
          className="input"
          required
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="description" className="text-xs font-medium text-slate-700 dark:text-slate-300">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="e.g. Prepare slides, coordinate with sales team, set up ad campaigns."
          rows="4"
          className="input"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          id="isComplete"
          type="checkbox"
          checked={isComplete}
          onChange={e => setIsComplete(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:checked:bg-indigo-600"
        />
        <label htmlFor="isComplete" className="text-sm font-medium text-slate-700 dark:text-slate-300">Mark as Complete</label>
      </div>
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={() => navigate('/tasks')}
          className="btn-secondary flex items-center gap-1.5"
          disabled={isSubmitting}
        >
          <X size={16} /> Cancel
        </button>
        <button
          type="submit"
          className="btn-primary flex items-center gap-1.5"
          disabled={isSubmitting || !isFormValid}
        >
          {isSubmitting ? (
            <LoadingSpinner size={16} />
          ) : submitButtonText === 'Create Task' ? (
            <Plus size={16} />
          ) : (
            <Save size={16} />
          )}
          {isSubmitting ? 'Saving...' : submitButtonText}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
