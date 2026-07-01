import React from 'react';
import { Link } from 'react-router-dom';

const AuthForm = ({ title, subtitle, buttonText, onSubmit, children, error, status, isSubmitting, footerText, footerLinkText, footerLinkTo }) => (
  <div className="w-full max-w-sm">
    <div className="text-center mb-8">
      <div className="w-12 h-12 rounded-2xl bg-indigo-600 mx-auto mb-3 flex items-center justify-center">
        <span className="text-white font-bold text-xl">T</span>
      </div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
      <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{subtitle}</p>
    </div>
    <form onSubmit={onSubmit} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 space-y-4">
      {children}
      {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      {status && <p className="text-indigo-600 text-sm text-center">{status}</p>}
      <button type="submit" className="btn-primary w-full justify-center" disabled={isSubmitting}>
        {isSubmitting ? 'Loading...' : buttonText}
      </button>
    </form>
    {footerText && footerLinkText && footerLinkTo && (
      <p className="text-center text-sm text-slate-500 mt-4">
        {footerText} <Link to={footerLinkTo} className="text-indigo-600 font-medium hover:underline">{footerLinkText}</Link>
      </p>
    )}
  </div>
);

export default AuthForm;
