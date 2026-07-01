import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ListTodo, Plus, LogOut, Sun, Moon } from 'lucide-react';

const Navbar = ({ dark, setDark }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    ['token', 'display_name', 'user_id', 'user_email'].forEach(k => localStorage.removeItem(k));
    navigate('/login');
  };

  return (
    <aside className="w-56 bg-slate-900 text-slate-200 flex flex-col px-3 py-4 fixed h-full">
      <div className="flex items-center gap-2 px-2 mb-6">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">T</span>
        </div>
        <span className="font-bold text-white text-sm">TaskForge</span>
      </div>
      <nav className="flex-1 space-y-0.5">
        <NavLink to="/dashboard" className={({isActive}) => `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
          <LayoutDashboard size={16} /> Dashboard
        </NavLink>
        <NavLink to="/tasks" className={({isActive}) => `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
          <ListTodo size={16} /> Tasks
        </NavLink>
        <NavLink to="/tasks/new" className={({isActive}) => `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
          <Plus size={16} /> Create Task
        </NavLink>
      </nav>
      <div className="mt-auto space-y-0.5">
        <button
          onClick={() => setDark(d => !d)}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800 hover:text-white w-full"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />} {dark ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-slate-400 hover:bg-slate-800 hover:text-white w-full"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Navbar;
