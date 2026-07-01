import React from 'react';

const Header = () => {
  const displayName = localStorage.getItem('display_name') || 'User';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Hello, {displayName}!</h1>
      <p className="text-slate-500 dark:text-slate-400 mt-1">{today}</p>
    </div>
  );
};

export default Header;
