import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import TasksPage from './pages/TasksPage';
import TaskDetailPage from './pages/TaskDetailPage';
import CreateTaskPage from './pages/CreateTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import Header from './components/Header';
import Navbar from './components/Navbar';

const PrivateRoute = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" replace />;

const Layout = ({ children }) => {
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar dark={dark} setDark={setDark} />
      <main className="ml-56 flex-1 p-6 overflow-auto">
        <Header />
        {children}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={<PrivateRoute><Layout><DashboardPage /></Layout></PrivateRoute>}
        />
        <Route
          path="/tasks"
          element={<PrivateRoute><Layout><TasksPage /></Layout></PrivateRoute>}
        />
        <Route
          path="/tasks/new"
          element={<PrivateRoute><Layout><CreateTaskPage /></Layout></PrivateRoute>}
        />
        <Route
          path="/tasks/:id"
          element={<PrivateRoute><Layout><TaskDetailPage /></Layout></PrivateRoute>}
        />
        <Route
          path="/tasks/:id/edit"
          element={<PrivateRoute><Layout><EditTaskPage /></Layout></PrivateRoute>}
        />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
