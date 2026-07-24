"use client";

import { X } from "lucide-react";
import { createContext, useContext, useEffect, useState } from "react";

type Toast = { id: number; message: string; isExiting?: boolean };
type ToastContextValue = { showToast: (message: string) => void };

const ToastContext = createContext<ToastContextValue>({ showToast: () => undefined });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismissToast = (id: number) => {
    setToasts((current) => current.map((toast) => toast.id === id ? { ...toast, isExiting: true } : toast));
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 180);
  };

  useEffect(() => {
    const timers = toasts.filter((toast) => !toast.isExiting).map((toast) => window.setTimeout(() => dismissToast(toast.id), 3000));
    return () => timers.forEach(window.clearTimeout);
  }, [toasts]);

  return <ToastContext.Provider value={{ showToast: (message) => setToasts((current) => [...current.slice(-2), { id: Date.now(), message }]) }}>
    {children}
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => <div key={toast.id} role="status" className={`pointer-events-auto flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-3.5 py-3 text-sm text-[var(--color-brand-forest)] shadow-[var(--shadow-soft)] transition-all duration-200 ${toast.isExiting ? "translate-y-[-0.25rem] opacity-0" : "translate-y-0 opacity-100"}`}>
        <span className="mt-1 size-2 shrink-0 rounded-full bg-[var(--color-brand-moss)]" aria-hidden="true" />
        <span className="min-w-0 flex-1 leading-5">{toast.message}</span>
        <button type="button" onClick={() => dismissToast(toast.id)} aria-label="Cerrar notificación" className="-mr-1 -mt-1 grid size-7 shrink-0 place-items-center rounded-full text-[var(--color-brand-forest)] hover:bg-[var(--color-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><X aria-hidden="true" size={16} /></button>
      </div>)}
    </div>
  </ToastContext.Provider>;
}

export function useToast() {
  return useContext(ToastContext);
}
