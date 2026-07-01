import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckSquare, Clock, Pencil, Trash2 } from 'lucide-react';
import API from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const TaskDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [toast, setToast] = React.useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  React.useEffect(() => {
    const fetchTask = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await API.get(`/tasks/${id}`);
        setTask(res.data);
      } catch (err) {
        setError('Failed to fetch task details. It might not exist or you don\'t have permission.');
        console.error('Task detail fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id]);

  const handleToggleComplete = async () => {
    try {
      const newStatus = !task.is_complete;
      await API.patch(`/tasks/${id}/${newStatus ? 'complete' : 'incomplete'}`);
      setTask(prev => ({ ...prev, is_complete: newStatus }));
      showToast(`Task marked as ${newStatus ? 'complete' : 'incomplete'}.`, 'success');
    } catch (err) {
      showToast('Failed to update task status.', 'error');
      console.error('Toggle complete error:', err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        showToast('Task deleted successfully.', 'success');
        navigate('/tasks');
      } catch (err) {
        showToast('Failed to delete task.', 'error');
        console.error('Delete task error:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6" />
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
        <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
        <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  if (!task) {
    return <ErrorMessage message="Task not found." />;
  }

  const statusBadge = task.is_complete
    ? <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Complete</span>
    : <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Pending</span>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/tasks')} className="text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Task Details</h2>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{task.title}</h3>
          {statusBadge}
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{task.description || 'No description provided for this task.'}</p>

        <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={handleToggleComplete}
            className={`btn-secondary flex items-center gap-1.5 ${task.is_complete ? 'text-emerald-600 hover:bg-emerald-50' : 'text-indigo-600 hover:bg-indigo-50'} dark:hover:bg-slate-700`}
          >
            {task.is_complete ? <Clock size={16} /> : <CheckSquare size={16} />}
            {task.is_complete ? 'Mark Incomplete' : 'Mark Complete'}
          </button>
          <Link to={`/tasks/${task.id}/edit`} className="btn-secondary flex items-center gap-1.5">
            <Pencil size={16} /> Edit Task
          </Link>
          <button
            onClick={handleDelete}
            className="btn-secondary text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center gap-1.5"
          >
            <Trash2 size={16} /> Delete Task
          </button>
        </div>
      </div>

      {toast && (
        <div className={`fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${}`
          toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
        }`}>`
          {toast.msg}
        </div>
      )}
    </div>
  );
};

export default TaskDetailPage;
