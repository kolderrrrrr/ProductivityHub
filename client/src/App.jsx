import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './context/AuthContext.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Calendar from './pages/Calendar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Habits from './pages/Habits.jsx';
import Notes from './pages/Notes.jsx';
import Planner from './pages/Planner.jsx';
import Profile from './pages/Profile.jsx';
import Todos from './pages/Todos.jsx';

function Protected({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-mist text-sm">Готовим рабочее пространство...</div>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

function Page({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.22 }}>
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/" element={<Protected><AppLayout /></Protected>}>
          <Route index element={<Page><Dashboard /></Page>} />
          <Route path="notes" element={<Page><Notes /></Page>} />
          <Route path="todos" element={<Page><Todos /></Page>} />
          <Route path="calendar" element={<Page><Calendar /></Page>} />
          <Route path="planner" element={<Page><Planner /></Page>} />
          <Route path="habits" element={<Page><Habits /></Page>} />
          <Route path="profile" element={<Page><Profile /></Page>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}
