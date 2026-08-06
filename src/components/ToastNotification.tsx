import React, { useEffect } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

interface ToastNotificationProps {
  message: string | null;
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-[#121212] text-white border border-[#D4AF37] px-5 py-3.5 shadow-2xl flex items-center gap-3 max-w-md">
        <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
        <span className="text-xs font-semibold tracking-wide text-white">
          {message}
        </span>
        <button
          onClick={onClose}
          className="text-white/60 hover:text-white p-1 ml-2"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
