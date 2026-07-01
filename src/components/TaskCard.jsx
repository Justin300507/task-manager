import React from 'react';
import { CheckSquare, Clock, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const TaskCard = ({ task, onToggleComplete, onDelete }) => {
  const statusBadge = task.is_complete
    ? <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Complete</span>
    : <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Pending</span>;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-4 flex items-center justify-between hover:shadow-sm transition-shadow">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
          {task.is_complete ? <CheckSquare className="text-indigo-600" size={18} /> : <Clock className="text-indigo-600" size={18} />}
        </div>
        <div>
          <Link to={`/tasks/${task.id}`} className="text-sm font-semibold text-slate-900 dark:text-white hover:underline">
            {task.title}
          </Link>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{task.description || 'No description'}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {statusBadge}
        <button
          onClick={() => onToggleComplete(task.id, !task.is_complete)}
          className={`p-2 rounded-lg transition-colors ${task.is_complete ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200' : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'} dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600`}
          title={task.is_complete ? 'Mark Incomplete' : 'Mark Complete'}
        >
          <CheckSquare size={16} />
        </button>
        <Link
          to={`/tasks/${task.id}/edit`}
          className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600 transition-colors"
          title="Edit Task"
        >
          <Pencil size={16} />
        </Link>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
          title="Delete Task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
