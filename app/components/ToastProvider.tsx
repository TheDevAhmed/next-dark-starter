"use client";

import { createContext, useCallback, useContext, useState } from "react";

type ToastContextValue = {
  notify: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue>({ notify: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setMessage(msg);
    window.setTimeout(() => {
      setMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      {message && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-[var(--accent)]/60 bg-[#141414]/95 px-4 py-2.5 text-xs font-medium text-[#f5f5f5] shadow-lg backdrop-blur"
        >
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}