import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

interface ToastNotificationProps {
  toast: { id: number; title: string; subtitle: string; isStar?: boolean } | null;
  onDismiss: () => void;
}

export function ToastNotification({ toast, onDismiss }: ToastNotificationProps) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 w-[92vw] max-w-sm -translate-x-1/2 lg:bottom-6"
        >
          <div className="flex items-center gap-3 rounded-2xl border border-[#F4C453]/60 bg-[#1D3B2A]/95 px-4 py-3 text-[#F5EEDB] shadow-2xl backdrop-blur-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F4C453] to-[#EE7B73] text-[#1D3B2A] shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold leading-tight text-[#FCF9F2]">
                {toast.title}
              </p>
              <p className="mt-0.5 text-xs text-[#F7C5C2]">{toast.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#F5EEDB]/70 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
