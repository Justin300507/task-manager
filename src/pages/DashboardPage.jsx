import React from 'react';
import { CheckSquare, Clock, ListTodo, Zap, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import API from '../api';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage = () => {
  const [stats, setStats] = React.useState(null);
  const [recentTasks, setRecentTasks] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const statsRes = await API.get('/stats/summary');
        setStats(statsRes.data);

        const tasksRes = await API.get('/tasks?limit=5');
        setRecentTasks(tasksRes.data.items || []);
      } catch (err) {
        setError('Failed to fetch dashboard data. Please try again.');
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const chartData = stats ? [
    { month: 'Jan', tasks: Math.floor(stats.total_tasks * 0.7) },
    { month: 'Feb', tasks: Math.floor(stats.total_tasks * 0.6) },
    { month: 'Mar', tasks: Math.floor(stats.total_tasks * 0.9) },
    { month: 'Apr', tasks: Math.floor(stats.total_tasks * 0.8) },
    { month: 'May', tasks: stats.total_tasks },
    { month: 'Jun', tasks: Math.floor(stats.total_tasks * 1.1) },
  ] : [];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="h-80 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
        <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Tasks</p>
            <div className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-lg">
              <ListTodo size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.total_tasks || 0}</p>
          <p className="text-xs text-indigo-600 mt-1">All tasks created</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed Tasks</p>
            <div className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-lg">
              <CheckSquare size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.completed_tasks || 0}</p>
          <p className="text-xs text-emerald-600 mt-1">{stats?.total_tasks ? ((stats.completed_tasks / stats.total_tasks) * 100).toFixed(0) : 0}% completion rate</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Pending Tasks</p>
            <div className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-lg">
              <Clock size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.pending_tasks || 0}</p>
          <p className="text-xs text-amber-600 mt-1">Still in progress</p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Productivity Score</p>
            <div className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-lg">
              <Zap size={18} className="text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats?.productivity_score || 0}</p>
          <p className="text-xs text-indigo-600 mt-1 flex items-center gap-1">
            <TrendingUp size={12} /> +5% this week
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Monthly Task Overview</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#f1f5f9' }} />
            <Area type="monotone" dataKey="tasks" stroke="#6366f1" strokeWidth={2} fill="url(#colorTasks)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-5">
        <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Recent Tasks</h3>
        <div className="space-y-3">
          {recentTasks.length > 0 ? (
            recentTasks.map(task => (
              <div key={task.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                    {task.is_complete ? <CheckSquare className="text-indigo-600" size={16} /> : <Clock className="text-indigo-600" size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{task.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{task.description || 'No description'}</p>
                  </div>
                </div>
                {task.is_complete ? (
                  <span className="badge bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Complete</span>
                ) : (
                  <span className="badge bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">Pending</span>
                )}
              </div>
            ))
          ) : (
            <p className="text-slate-500 dark:text-slate-400 text-sm">No recent tasks found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
