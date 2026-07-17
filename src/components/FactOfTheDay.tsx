import React, { useState, useEffect } from "react";
import { Sparkles, RefreshCw, Star, Info } from "lucide-react";
import { Fact } from "../types";
import { Language, translations } from "../translations";

interface FactOfTheDayProps {
  lang: Language;
}

export default function FactOfTheDay({ lang }: FactOfTheDayProps) {
  const [fact, setFact] = useState<Fact | null>(null);
  const [loading, setLoading] = useState(false);
  const [useAI, setUseAI] = useState(false);

  const t = translations[lang];

  const fetchFact = async (forceAI = false) => {
    // Check for owner overrides
    const customTitle = localStorage.getItem("hijr_custom_fact_title");
    const customDesc = localStorage.getItem("hijr_custom_fact_desc");
    if (customTitle && customDesc) {
      setFact({
        id: 999999,
        title: customTitle,
        category: lang === "ar" ? "حقيقة مالك الكون" : "Owner's Celestial Fact",
        text: customDesc,
        isAiGenerated: false
      });
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/fact-of-the-day?lang=${lang}&ai=${forceAI || useAI ? "true" : "false"}`);
      if (!response.ok) {
        throw new Error("Failed to load fact.");
      }
      const data = await response.json();
      setFact(data);

      // Trigger toast notification when a new daily trivia fact becomes available
      if (data && data.title) {
        const toastTitle = lang === "ar" ? "✨ حقيقة كونية جديدة متاحة!" : "✨ New Daily Fact Available!";
        const toastMsg = lang === "ar"
          ? `تم كشف حقيقة جديدة اليوم: "${data.title}"`
          : `A new daily cosmos fact is unlocked: "${data.title}"`;
        
        window.dispatchEvent(
          new CustomEvent("hagar_toast", {
            detail: { title: toastTitle, message: toastMsg, type: "info" }
          })
        );
      }
    } catch (error) {
      console.error(error);
      // Fallback in case of server failure
      setFact({
        id: Date.now(),
        title: t.factFallbackTitle,
        category: lang === "ar" ? "علم الكونيات" : "Cosmology",
        text: t.factFallbackText,
        isAiGenerated: false
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFact();

    const handleFactChange = () => {
      fetchFact();
    };
    window.addEventListener("hijr_daily_fact_changed", handleFactChange);
    return () => {
      window.removeEventListener("hijr_daily_fact_changed", handleFactChange);
    };
  }, [lang]); // Refetch if language switches so it immediately localizes

  const handleToggleAi = (checked: boolean) => {
    setUseAI(checked);
    // Fetch immediately with the new AI setting
    fetchFact(checked);
  };

  return (
    <div className="cosmic-panel p-6 rounded-2xl border border-indigo-500/20 relative overflow-hidden" id="fact-of-the-day-card">
      {/* Decorative starry backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/10 to-transparent pointer-events-none" />
      
      {/* Absolute Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 space-y-4">
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/85 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-yellow-950/40 text-yellow-400 rounded-lg border border-yellow-500/20">
              <Star className="w-4 h-4 fill-current animate-pulse" />
            </div>
            <div className="text-left">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">
                {t.factTitle}
              </h3>
              <p className="text-[10px] text-slate-400">{t.factSubtitle}</p>
            </div>
          </div>

          {/* AI Toggle */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={useAI}
                onChange={(e) => handleToggleAi(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-8 h-4 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white relative transition-all" />
              <span className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" /> {t.factToggleAi}
              </span>
            </label>

            <button
              onClick={() => fetchFact()}
              disabled={loading}
              className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg border border-slate-800 transition-all flex items-center gap-1 text-[10px] font-mono"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
              <span>{t.factRefresh}</span>
            </button>
          </div>
        </div>

        {/* Content Box */}
        {loading ? (
          <div className="py-6 flex flex-col items-center justify-center space-y-2 text-center">
            <div className="w-6 h-6 border-2 border-indigo-500/20 border-t-indigo-400 rounded-full animate-spin"></div>
            <span className="text-[11px] font-mono text-slate-400">{t.factLoading}</span>
          </div>
        ) : fact ? (
          <div className="space-y-2.5 text-left">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 bg-indigo-950/60 text-indigo-300 rounded-md border border-indigo-500/20">
                {fact.category}
              </span>
              {fact.isAiGenerated && (
                <span className="text-[10px] font-mono px-2 py-0.5 bg-cyan-950 text-cyan-300 rounded-md border border-cyan-500/20 flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5 text-yellow-400 animate-pulse" /> {lang === "ar" ? "توليد الذكاء الاصطناعي" : "Generated by AI"}
                </span>
              )}
            </div>

            <h4 className="text-md font-display font-semibold text-white tracking-wide">
              {fact.title}
            </h4>
            
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              {fact.text}
            </p>
          </div>
        ) : null}

        {/* Informative Footer banner */}
        <div className="p-2.5 bg-slate-900/30 rounded-xl border border-slate-850 text-[10px] text-indigo-300 flex items-start gap-1.5 leading-relaxed font-mono text-left">
          <Info className="w-3.5 h-3.5 shrink-0 text-cyan-400 mt-0.5" />
          <span>{t.factFooterInfo}</span>
        </div>
      </div>
    </div>
  );
}
