import { createContext, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const value = useMemo(() => ({
    push(message, type = 'success') {
      const id = crypto.randomUUID();
      setToasts((items) => [...items, { id, message, type }]);
      setTimeout(() => setToasts((items) => items.filter((toast) => toast.id !== id)), 3200);
    }
  }), []);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 space-y-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              className="glass-panel flex min-w-72 items-center gap-3 rounded-2xl px-4 py-3 text-sm"
            >
              {toast.type === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} />}
              <span className="flex-1">{toast.message}</span>
              <button onClick={() => setToasts((items) => items.filter((item) => item.id !== toast.id))}>
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
