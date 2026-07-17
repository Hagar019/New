import React, { useState, useEffect, useRef } from "react";
import { HelpCircle, Sparkles, RefreshCw, ChevronLeft, ChevronRight, CheckCircle2, Star, ThumbsUp, HelpCircle as QuestionIcon, Flame, Clock } from "lucide-react";
import { Language } from "../translations";
import { logWalletTransaction } from "../types";

import { COSMIC_QA_DATABASE, QAItem } from "../data/cosmicQuestions";

interface CosmicQuickQAProps {
  lang: Language;
}

export default function CosmicQuickQA({ lang }: CosmicQuickQAProps) {
  const isAr = lang === "ar";
  
  // States
  const [activeItem, setActiveItem] = useState<QAItem>(COSMIC_QA_DATABASE[0]);
  const [revealed, setRevealed] = useState(false);
  const [voted, setVoted] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<{ minutes: number; seconds: number }>({ minutes: 15, seconds: 0 });
  const [revealTrigger, setRevealTrigger] = useState(0);

  // Simulated wallet balance state to allow instant refresh/swap for $5
  const [walletBalance, setWalletBalance] = useState<number>(() => {
    const stored = localStorage.getItem("ad_simulation_revenue");
    return stored ? parseFloat(stored) : 108.60;
  });

  // Track global state updates of simulated wallet balance
  useEffect(() => {
    const handleStatsUpdate = () => {
      const stored = localStorage.getItem("ad_simulation_revenue");
      if (stored) {
        setWalletBalance(parseFloat(stored));
      }
    };
    window.addEventListener("hagar_stats_updated", handleStatsUpdate);
    return () => {
      window.removeEventListener("hagar_stats_updated", handleStatsUpdate);
    };
  }, []);

  // Audio synthesize function for cosmic vibe
  const playCosmicSound = (freq: number, duration: number, type: OscillatorType = "sine") => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      // Pitch slide for cosmic/laser effect
      if (type === "sine") {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + duration);
      } else {
        osc.frequency.exponentialRampToValueAtTime(freq / 2, ctx.currentTime + duration);
      }

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context blocked or not supported yet:", e);
    }
  };

  // Instant Swap / Manual Question Swap for $5
  const handleManualSwitch = () => {
    const cost = 5.00;
    if (walletBalance < cost) {
      // Play a diagnostic/error warning buzz sound
      playCosmicSound(200, 0.35, "sawtooth");
      // Toast notice
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: {
            title: isAr ? "⚠️ رصيدك الكوني غير كافٍ!" : "⚠️ Insufficient Cosmic Balance!",
            message: isAr 
              ? `يتطلب التبديل الفوري $${cost.toFixed(2)}. رصيدك الحالي هو $${walletBalance.toFixed(2)}. يمكنك كسب الدولارات بمشاهدة الإعلانات الممولة أو محاكاة تفاعل الإعلانات!`
              : `Instant Q&A bypass requires $${cost.toFixed(2)}. Your wallet holds $${walletBalance.toFixed(2)}. Watch sponsored sponsor ads or click ads to earn simulated funds!`,
            type: "warning"
          }
        })
      );
      return;
    }

    // Spend simulated wallet credits
    logWalletTransaction(
      "spend",
      cost,
      "Instant Cosmic Q&A Switch",
      "تبديل فوري وسلس للسؤال الكوني السريع"
    );

    // Pick a random question that is not the current one
    const currentIndex = COSMIC_QA_DATABASE.findIndex(q => q.id === activeItem.id);
    let newIndex = currentIndex;
    if (COSMIC_QA_DATABASE.length > 1) {
      while (newIndex === currentIndex) {
        newIndex = Math.floor(Math.random() * COSMIC_QA_DATABASE.length);
      }
    } else {
      newIndex = 0;
    }

    const nextItem = COSMIC_QA_DATABASE[newIndex];
    setActiveItem(nextItem);
    setRevealed(false);
    setVoted(null);

    // Play successful teleportation laser swoop sound
    playCosmicSound(800, 0.45, "sine");

    // Toast success notice
    window.dispatchEvent(
      new CustomEvent("hagar_toast", {
        detail: {
          title: isAr ? "✨ تم التبديل الفوري بنجاح!" : "✨ Instant Quantum Warp Success!",
          message: isAr 
            ? `تم خصم $5.00 من رصيدك وعرض سؤال عشوائي جديد مدهش.`
            : `Spent $5.00 from your secure wallet. A new random cosmic question has been summoned.`,
          type: "success"
        }
      })
    );
  };

  // Determine active item based on 15 minute interval of current time
  const getIndexFromTime = () => {
    const minutesSinceEpoch = Math.floor(Date.now() / (1000 * 60));
    const fifteenMinuteIntervals = Math.floor(minutesSinceEpoch / 15);
    const index = fifteenMinuteIntervals % COSMIC_QA_DATABASE.length;
    return COSMIC_QA_DATABASE[index];
  };

  useEffect(() => {
    // Initial load
    const currentItem = getIndexFromTime();
    setActiveItem(currentItem);

    // Calculate time left in current 15 minute interval
    const updateCountdown = () => {
      const now = Date.now();
      const fifteenMinutesMs = 15 * 60 * 1000;
      const msPassedInCurrentInterval = now % fifteenMinutesMs;
      const msLeft = fifteenMinutesMs - msPassedInCurrentInterval;
      
      const totalSecondsLeft = Math.floor(msLeft / 1000);
      const minutes = Math.floor(totalSecondsLeft / 60);
      const seconds = totalSecondsLeft % 60;

      setTimeLeft({ minutes, seconds });

      // If transition point occurs
      if (minutes === 14 && seconds === 59) {
        const nextItem = getIndexFromTime();
        setActiveItem(nextItem);
        setRevealed(false);
        setVoted(null);
        // Dispatch custom toast event to notify user of new question
        window.dispatchEvent(
          new CustomEvent("hagar_toast", {
            detail: {
              title: isAr ? "✨ سؤال كوني جديد تحرر!" : "✨ New Cosmic Question Unlocked!",
              message: isAr 
                ? "تجدد السؤال العشوائي السلس في فضاء حجر للفيزياء الآن."
                : "The quick cosmic physics question has renewed for the next 15 minutes.",
              type: "info"
            }
          })
        );
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [isAr]);

  const handleReveal = () => {
    if (!revealed) {
      playCosmicSound(440, 0.25, "sine");
      setRevealed(true);
      setRevealTrigger(prev => prev + 1);
    } else {
      playCosmicSound(300, 0.15, "triangle");
      setRevealed(false);
    }
  };

  const handleVote = (type: string) => {
    playCosmicSound(650, 0.1, "sine");
    setVoted(type);
    
    // Save locally
    try {
      localStorage.setItem(`hagar_qa_vote_${activeItem.id}`, type);
    } catch (e) {
      console.error(e);
    }
  };

  // Check if voted previously for this question
  useEffect(() => {
    try {
      const savedVote = localStorage.getItem(`hagar_qa_vote_${activeItem.id}`);
      if (savedVote) {
        setVoted(savedVote);
      } else {
        setVoted(null);
      }
    } catch {
      setVoted(null);
    }
  }, [activeItem]);

  return (
    <div 
      className="cosmic-panel p-6 rounded-2xl border border-indigo-500/20 relative overflow-hidden bg-slate-950/60 shadow-[0_0_20px_rgba(99,102,241,0.05)]"
      id="cosmic-quick-qa-card"
    >
      {/* Absolute glow decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* Header containing the renew timer info */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-3" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-950/40 text-indigo-400 rounded-lg border border-indigo-500/25">
              <QuestionIcon className="w-4 h-4 animate-pulse" />
            </div>
            <div className={isAr ? "text-right" : "text-left"}>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display flex items-center gap-1.5">
                {isAr ? "سؤال وجواب كوني سريع" : "Cosmic Q&A Hub"}
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              </h4>
              <p className="text-[9px] text-slate-400">
                {isAr ? "تبسيط علمي سلس يتجدد كل ربع ساعة" : "Accessible science, renews every 15 mins"}
              </p>
            </div>
          </div>

          {/* Controls right side */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Instant switch button */}
            <button
              onClick={handleManualSwitch}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-purple-950/60 to-indigo-950/60 hover:from-purple-900/80 hover:to-indigo-900/80 border border-purple-500/30 hover:border-purple-400/60 rounded-lg text-[10px] font-mono font-bold text-purple-300 hover:text-white transition-all cursor-pointer shadow-sm hover:shadow-[0_0_10px_rgba(168,85,247,0.2)] active:scale-95 select-none"
              title={isAr ? "بدل السؤال فوراً بـ $5.00" : "Switch question instantly for $5.00"}
            >
              <RefreshCw className="w-2.5 h-2.5 animate-spin-slow text-purple-400" />
              <span>{isAr ? "تبديل فوري ($5)" : "Instant Swap ($5)"}</span>
            </button>

            {/* Time Countdown */}
            <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-900/80 rounded-lg border border-slate-800 text-[10px] font-mono font-bold text-cyan-400 select-none" title={isAr ? "تجديد مجاني تلقائي كل 15 دقيقة" : "Free automatic rotation every 15 mins"}>
              <Clock className="w-3 h-3 animate-spin-slow text-cyan-400" />
              <span>
                {timeLeft.minutes.toString().padStart(2, "0")}:{timeLeft.seconds.toString().padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>

        {/* Content Box */}
        <div className="space-y-3" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] uppercase font-mono font-black px-2 py-0.5 bg-indigo-950/60 text-indigo-300 rounded border border-indigo-500/15">
              {isAr ? activeItem.categoryAr : activeItem.category}
            </span>
            <span className="text-[8.5px] font-mono px-1.5 py-0.5 bg-cyan-950/50 text-cyan-400 rounded border border-cyan-500/10 uppercase font-bold animate-pulse">
              {isAr ? "نشط حالياً" : "ACTIVE NOW"}
            </span>
          </div>

          <div className={isAr ? "text-right" : "text-left"}>
            <p className="text-sm font-bold text-slate-100 font-sans leading-relaxed">
              {isAr ? activeItem.questionAr : activeItem.question}
            </p>
          </div>

          {/* Expandable Answer Box with a cool backdrop transition */}
          <div 
            className={`transition-all duration-350 ease-in-out overflow-hidden ${
              revealed 
                ? "max-h-[500px] opacity-100 mt-3" 
                : "max-h-0 opacity-0 pointer-events-none"
            }`}
          >
            <div className="p-4 rounded-xl border border-indigo-500/15 bg-gradient-to-br from-indigo-950/20 via-slate-900/40 to-slate-950/80 space-y-3 relative">
              <div className="absolute top-2 right-2 flex items-center gap-1 text-[8.5px] font-mono text-cyan-400">
                <Sparkles className="w-2.5 h-2.5 text-yellow-400 animate-bounce" />
                <span>{isAr ? "التبسيط الكوني" : "Cosmic Answer"}</span>
              </div>
              
              <p className="text-[11.5px] text-slate-200 font-sans leading-relaxed pt-1">
                {isAr ? activeItem.answerAr : activeItem.answer}
              </p>

              {/* Interaction Feedback block inside the answer */}
              <div className="pt-2 border-t border-slate-900/60 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                <span className="text-[9px] font-mono text-slate-400 font-medium">
                  {isAr ? "هل كان الشرح مرناً وسلساً بالنسبة لك؟" : "Was this explanation clear & smooth for you?"}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleVote("excellent")}
                    disabled={voted !== null}
                    className={`px-2.5 py-1 rounded-lg border text-[9.5px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      voted === "excellent"
                        ? "bg-emerald-950/60 border-emerald-500 text-emerald-400"
                        : voted !== null
                          ? "opacity-40 bg-slate-950 border-slate-900 text-slate-500"
                          : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    <ThumbsUp className="w-2.5 h-2.5 shrink-0" />
                    <span>{isAr ? "ممتاز وبسيط ✦" : "Excellent ✦"}</span>
                  </button>

                  <button
                    onClick={() => handleVote("need_more")}
                    disabled={voted !== null}
                    className={`px-2.5 py-1 rounded-lg border text-[9.5px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1 ${
                      voted === "need_more"
                        ? "bg-amber-950/60 border-amber-500 text-amber-400"
                        : voted !== null
                          ? "opacity-40 bg-slate-950 border-slate-900 text-slate-500"
                          : "bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{isAr ? "أريد تفصيلاً أكثر" : "Need details"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Reveal Button */}
        <div className="pt-2 border-t border-slate-900" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <button
            onClick={handleReveal}
            className={`w-full py-2.5 rounded-xl text-xs font-bold font-display transition-all cursor-pointer flex items-center justify-center gap-2 ${
              revealed 
                ? "bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800" 
                : "bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg shadow-indigo-500/10 active:scale-98"
            }`}
          >
            {revealed ? (
              <>
                <span>{isAr ? "إخفاء الجواب الكوني" : "Hide Cosmic Answer"}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-300" />
                <span>{isAr ? "كشف الجواب الكوني السلس ✦" : "Reveal Smooth Cosmic Answer ✦"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
