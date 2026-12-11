"use client";

import { useEffect, useRef } from "react";

export type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
  message: string;
  variant: ToastVariant;
  onClose: () => void;
  duration?: number;
}

const variantStyles: Record<ToastVariant, { container: string; icon: string; label: string }> = {
  success: {
    container: "border-green-700 bg-green-50 text-green-900",
    icon: "bg-green-700 text-white",
    label: "Sucesso",
  },
  error: {
    container: "border-red-700 bg-red-50 text-red-900",
    icon: "bg-red-700 text-white",
    label: "Erro",
  },
  warning: {
    container: "border-yellow-600 bg-yellow-50 text-yellow-900",
    icon: "bg-yellow-500 text-white",
    label: "Aviso",
  },
  info: {
    container: "border-sky-600 bg-sky-50 text-sky-900",
    icon: "bg-sky-600 text-white",
    label: "Informação",
  },
};

const variantIcons: Record<ToastVariant, string> = {
  success: "✓",
  error: "!",
  warning: "!",
  info: "i",
};

export function Toast({ message, variant, onClose, duration = 5000 }: ToastProps) {
  // Guarda o onClose mais recente sem reiniciar o cronômetro a cada renderização
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // O cronômetro só reinicia quando o toast muda
  useEffect(() => {
    const timeoutId = window.setTimeout(() => onCloseRef.current(), duration);
    return () => window.clearTimeout(timeoutId);
  }, [duration, message, variant]);

  const styles = variantStyles[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={`fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-md items-start gap-3 rounded-lg border-l-4 p-4 shadow-lg ${styles.container}`}
    >
      <span
        aria-hidden="true"
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-bold ${styles.icon}`}
      >
        {variantIcons[variant]}
      </span>
      <div className="flex-1">
        <p className="font-semibold">{styles.label}</p>
        <p className="mt-1 text-sm">{message}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar notificação"
        className="rounded p-1 text-lg leading-none opacity-70 transition hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}
