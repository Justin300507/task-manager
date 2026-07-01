import React from 'react';
import { Plus, Search, ListTodo } from 'lucide-react';
import { Link } from 'react-router-dom';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import API from '../api';
import ErrorMessage from '../components/ErrorMessage';

const TasksPage = () => {
  const [tasks, setTasks] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState('all'); // 'all', 'complete', 'incomplete'
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [toast, setToast] = React.useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchTasks = React.useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {
        page: currentPage,
        limit: 10,
        search: searchQuery || undefined,
        is_complete: filterStatus === 'all' ? undefined : filterStatus === 'complete',
      };
      const res = await API.get('/tasks', { params });
      setTasks(res.data.items || []);
      setTotalPages(Math.ceil(res.data.total / 10));
    } catch (err) {
      setError('Failed to fetch tasks. Please try again.');
      console.error('Tasks fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchQuery, filterStatus]);

  React.useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleToggleComplete = async (id, isComplete) => {
    try {
      await API.patch(`/tasks/${id}/${isComplete ? 'complete' : 'incomplete'}`);
      showToast(`Task marked as ${isComplete ? 'complete' : 'incomplete'}.`, 'success');
      fetchTasks();
    } catch (err) {
      showToast('Failed to update task status.', 'error');
      console.error('Toggle complete error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await API.delete(`/tasks/${id}`);
        showToast('Task deleted successfully.', 'success');
        fetchTasks();
      } catch (err) {
        showToast('Failed to delete task.', 'error');
        console.error('Delete task error:', err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Tasks</h2>
        <Link to="/tasks/new" className="btn-primary flex items-center gap-1.5">
          <Plus size={16} /> Add Task
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search tasks by title or description..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            className="input pl-10 w-full"
          />
        </div>
        <div className="relative">
          <select
            value={filterStatus}
            onChange={e => { setFilterStatus(e.target.value); setCurrentPage(1); }}
            className="input appearance-none pr-10"
          >
            <option value="all">All Statuses</option>
            <option value="complete">Complete</option>
            <option value="incomplete">Pending</option>
          </select>
          <ChevronRight size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 rotate-90 pointer-events-none" />
        </div>
      </div>

      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggleComplete={handleToggleComplete}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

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

export default TasksPage;
