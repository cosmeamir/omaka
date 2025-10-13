"use client";

import * as React from "react";

export type Toast = {
  id: string;
  title?: string;
  description?: string;
  action?: React.ReactNode;
  duration?: number;
  variant?: "default" | "destructive";
};

const ToastContext = React.createContext<{
  toasts: Toast[];
  setToasts: React.Dispatch<React.SetStateAction<Toast[]>>;
} | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  return <ToastContext.Provider value={{ toasts, setToasts }}>{children}</ToastContext.Provider>;
};

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error("useToast deve ser usado dentro de ToastProvider");

  const toast = ({ id = crypto.randomUUID(), ...rest }: Omit<Toast, "id"> & { id?: string }) => {
    context.setToasts((current) => [...current, { id, ...rest }]);
    return id;
  };

  const dismiss = (id: string) =>
    context.setToasts((current) => current.filter((toast) => toast.id !== id));

  return {
    ...context,
    toast,
    dismiss,
  };
};
