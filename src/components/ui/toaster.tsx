"use client";

import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => dismiss(toast.id), toast.duration ?? 4000),
    );
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts, dismiss]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "rounded-2xl border border-slate-800/70 bg-slate-900/90 p-4 shadow-xl backdrop-blur",
            toast.variant === "destructive" && "border-red-500/80 text-red-100",
          )}
        >
          {toast.title && <p className="text-sm font-semibold">{toast.title}</p>}
          {toast.description && (
            <p className="mt-1 text-xs text-slate-300">{toast.description}</p>
          )}
          {toast.action && <div className="mt-2">{toast.action}</div>}
        </div>
      ))}
    </div>
  );
}
