import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl flex items-center gap-3">
      <AlertCircle size={20} />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};

export default ErrorMessage;
