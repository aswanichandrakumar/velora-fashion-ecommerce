import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto bg-[#111111] text-[#FFFFFF] border border-[#242424] px-4 py-3.5 shadow-2xl flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 text-xs tracking-wide">
              {toast.type === 'success' && <Check className="w-4 h-4 text-[#D8C7AF] shrink-0" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-[#D8C7AF] shrink-0" />}
              {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />}
              <span className="leading-snug">{toast.message}</span>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Close notification"
              className="text-[#858585] hover:text-white transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
