import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, Zap, CheckCircle2, DollarSign, X } from "lucide-react";
import { Language } from "../translations";

export interface ToastMessage {
  id: string;
  title?: string;
  message: string;
  type?: "info" | "success" | "quest" | "ad";
}

interface ToastNotificationProps {
  lang?: Language;
}

export default function ToastNotification({ lang = "en" }: ToastNotificationProps) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const isAr = lang === "ar";

  useEffect(() => {
    const handleToastEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{
        title?: string;
        message: string;
        type?: "info" | "success" | "quest" | "ad";
      }>;
      
      if (!customEvent.detail || !customEvent.detail.message) return;

      const newToast: ToastMessage = {
        id: Math.random().toString(36).substring(2, 9),
        title: customEvent.detail.title,
        message: customEvent.detail.message,
        type: customEvent.detail.type || "info",
      };

      setToasts((prev) => [...prev, newToast]);

      // Auto-remove after 4.5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4500);
    };

    window.addEventListener("hagar_toast", handleToastEvent);
    return () => {
      window.removeEventListener("hagar_toast", handleToastEvent);
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none"
      id="global-toast-container"
      style={{ direction: isAr ? "rtl" : "ltr" }}
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          let icon = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
          let borderClass = "border-emerald-500/20";
          let bgClass = "bg-slate-950/95";
          let shadowClass = "shadow-emerald-500/10";
          let glowLine = "bg-emerald-500";

          switch (toast.type) {
            case "success":
              icon = <Trophy className="w-5 h-5 text-yellow-400 animate-bounce" />;
              borderClass = "border-yellow-500/30";
              shadowClass = "shadow-yellow-500/10";
              glowLine = "bg-yellow-500";
              break;
            case "quest":
              icon = <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />;
              borderClass = "border-purple-500/30";
              shadowClass = "shadow-purple-500/10";
              glowLine = "bg-purple-500";
              break;
            case "ad":
              icon = <DollarSign className="w-5 h-5 text-cyan-400" />;
              borderClass = "border-cyan-500/30";
              shadowClass = "shadow-cyan-500/10";
              glowLine = "bg-cyan-500";
              break;
            case "info":
            default:
              icon = <Zap className="w-5 h-5 text-indigo-400" />;
              borderClass = "border-indigo-500/25";
              shadowClass = "shadow-indigo-500/10";
              glowLine = "bg-indigo-500";
              break;
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className={`pointer-events-auto flex items-start gap-3.5 p-4 rounded-xl border ${borderClass} ${bgClass} shadow-xl ${shadowClass} relative overflow-hidden backdrop-blur-md`}
              id={`toast-message-${toast.id}`}
            >
              {/* Vertical glowing loading indicator indicator bar */}
              <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${glowLine}`} />
              
              {/* Icon Container */}
              <div className="shrink-0 pt-0.5">{icon}</div>

              {/* Text Group */}
              <div className="flex-1 text-left min-w-0 pr-2">
                {toast.title && (
                  <h5 className="text-xs font-bold font-display text-white mb-0.5 tracking-wide">
                    {toast.title}
                  </h5>
                )}
                <p className="text-[11px] text-slate-300 leading-normal font-sans">
                  {toast.message}
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 text-slate-500 hover:text-white rounded-lg transition-all cursor-pointer hover:bg-slate-900 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// Global Helper to Dispatch Toast
export function showToast(message: string, title?: string, type: "info" | "success" | "quest" | "ad" = "info") {
  window.dispatchEvent(
    new CustomEvent("hagar_toast", {
      detail: { message, title, type }
    })
  );
}
