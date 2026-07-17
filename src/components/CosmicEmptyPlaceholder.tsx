import React from "react";
import { Sparkles, Orbit, Plus, HelpCircle, ArrowDown } from "lucide-react";

interface CosmicEmptyPlaceholderProps {
  isOwner: boolean;
  lang: string;
  showManager: boolean;
  onToggleManager: () => void;
}

export default function CosmicEmptyPlaceholder({
  isOwner,
  lang,
  showManager,
  onToggleManager,
}: CosmicEmptyPlaceholderProps) {
  const isAr = lang === "ar";

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/40 border border-slate-900/85 rounded-xl space-y-6 relative overflow-hidden my-4">
      {/* Absolute ambient lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Main SVG Quantum Orbit Illustration */}
      <div className="relative w-48 h-48 flex items-center justify-center animate-pulse-slow">
        {/* Orbit Background Circle 1 */}
        <svg className="absolute w-full h-full" viewBox="0 0 100 100">
          {/* Outer dashed orbit */}
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="url(#orbitGradient1)"
            strokeWidth="0.75"
            strokeDasharray="3 3"
            className="animate-spin-slow opacity-40"
          />
          {/* Inner solid orbit */}
          <circle
            cx="50"
            cy="50"
            r="28"
            fill="none"
            stroke="url(#orbitGradient2)"
            strokeWidth="0.5"
            className="opacity-25"
          />
          {/* Core accretion disk ellipse 1 */}
          <ellipse
            cx="50"
            cy="50"
            rx="45"
            ry="12"
            fill="none"
            stroke="url(#orbitGradient3)"
            strokeWidth="0.5"
            transform="rotate(-30 50 50)"
            className="opacity-30"
          />
          {/* Core accretion disk ellipse 2 */}
          <ellipse
            cx="50"
            cy="50"
            rx="45"
            ry="12"
            fill="none"
            stroke="url(#orbitGradient1)"
            strokeWidth="0.5"
            transform="rotate(45 50 50)"
            className="opacity-20"
          />

          {/* Glowing Gradients Definition */}
          <defs>
            <linearGradient id="orbitGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="orbitGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="orbitGradient3" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central Core Gravitational Singularity (Waiting for particles) */}
        <div className="absolute w-20 h-20 rounded-full border border-indigo-500/20 bg-indigo-950/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-1 rounded-full border border-dashed border-cyan-500/30 animate-spin-slow" />
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-950/90 to-purple-950/90 border border-indigo-500/40 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <Orbit className="w-5 h-5 text-indigo-400 animate-spin-slow" />
          </div>
        </div>

        {/* Orbiting Quantum Dust particles */}
        <div className="absolute top-4 left-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
        <div className="absolute bottom-6 right-12 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_6px_#a855f7] animate-ping" />
        <div className="absolute top-1/2 left-6 w-2.5 h-2.5 rounded-full bg-indigo-400/80 shadow-[0_0_10px_#6366f1] animate-bounce" />
        <div className="absolute top-10 right-8 w-1 h-1 rounded-full bg-pink-400 shadow-[0_0_4px_#f472b6] animate-pulse" />
      </div>

      {/* Informative description text */}
      <div className="max-w-md space-y-2.5 z-10">
        <h4 className="text-sm font-sans font-extrabold text-slate-100 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
          <span>
            {isAr
              ? "مدار الجاذبية الشرفي فارغ حالياً"
              : "Gravitational Honors Orbit is Currently Empty"}
          </span>
        </h4>
        <p className="text-xs text-slate-400 font-sans leading-relaxed">
          {isAr
            ? "لم يتم رصد أي جسيمات شرفية أو شركاء كونيين في هذا المدار بعد. بصفتك مالك المنصة، يمكنك تخليق وتوليف أولى الجسيمات الكمية الآن."
            : "No honor scholars or cosmic alliance partners have entered this orbit yet. As the platform architect, you can synthesize the very first quantum entities."}
        </p>
      </div>

      {/* Active action triggers */}
      <div className="relative z-10 pt-2">
        {isOwner ? (
          <button
            onClick={onToggleManager}
            className={`px-5 py-2.5 font-sans font-bold text-xs rounded-xl border flex items-center gap-2 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer shadow-[0_4px_20px_rgba(99,102,241,0.25)] ${
              showManager
                ? "bg-slate-900 border-indigo-500/60 text-indigo-300"
                : "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 border-indigo-400/50 text-white"
            }`}
          >
            <Plus className="w-4 h-4 animate-pulse" />
            <span>
              {showManager
                ? isAr
                  ? "أغلق لوحة التخليق"
                  : "Close Synthesis Panel"
                : isAr
                ? "تخليق أول جسيم كوني الآن"
                : "Synthesize First Particle"}
            </span>
            {!showManager && <ArrowDown className="w-3.5 h-3.5 animate-bounce" />}
          </button>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/60 border border-slate-850 rounded-xl text-[10.5px] font-mono text-slate-400">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>
              {isAr
                ? "في انتظار قيام إدارة فضاء حجر بتخليق الجسيمات الشرفية الأولى..."
                : "Awaiting Hagar Space administration to release the first honor orbits..."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
