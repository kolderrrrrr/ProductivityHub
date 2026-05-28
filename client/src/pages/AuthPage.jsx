import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const auth = useAuth();
  const toast = useToast();
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await auth[isRegister ? 'register' : 'login'](values);
      toast.push(isRegister ? 'Workspace created' : 'Welcome back');
      navigate('/');
    } catch (error) {
      toast.push(error.response?.data?.message || 'Authentication failed', 'info');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen bg-[linear-gradient(135deg,#f8fafc,#eef2ff_55%,#ecfeff)] p-4 lg:grid-cols-[1.05fr_0.95fr] dark:bg-[linear-gradient(135deg,#0f172a,#111827,#042f2e)]">
      <section className="hidden items-center justify-center p-10 lg:flex">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-bold shadow-card dark:bg-white/10">
            <Sparkles size={16} /> ProductivityHub
          </div>
          <h1 className="text-6xl font-extrabold leading-tight tracking-normal text-ink dark:text-white">One calm place for your workday.</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">Notes, tasks, calendar, planner and habits in a focused dashboard built for daily use.</p>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {['Plan', 'Focus', 'Track'].map((item) => <div key={item} className="glass-panel rounded-3xl p-5 text-center font-bold">{item}</div>)}
          </div>
        </motion.div>
      </section>
      <section className="flex items-center justify-center">
        <motion.form onSubmit={submit} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel w-full max-w-md rounded-[2rem] p-6 sm:p-8">
          <p className="mb-2 text-sm font-bold text-brand">{isRegister ? 'Create account' : 'Sign in'}</p>
          <h2 className="text-3xl font-extrabold">{isRegister ? 'Start your hub' : 'Welcome back'}</h2>
          <div className="mt-8 grid gap-4">
            {isRegister && <input className="input" placeholder="Name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} />}
            <input className="input" type="email" placeholder="Email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
            <input className="input" type="password" placeholder="Password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
            <button className="button-primary w-full" disabled={submitting}>
              {submitting ? 'Please wait...' : isRegister ? 'Create workspace' : 'Enter dashboard'} <ArrowRight size={18} />
            </button>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            {isRegister ? 'Already have an account?' : 'New to ProductivityHub?'}{' '}
            <Link className="font-bold text-brand" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link>
          </p>
        </motion.form>
      </section>
    </div>
  );
}
