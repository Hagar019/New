import React, { useState, useEffect, useRef } from "react";
import { DollarSign, Eye, MousePointer, Play, Pause, RefreshCw, Sparkles, ExternalLink, ShieldCheck, Crown, TrendingUp, PieChart as PieIcon, Lock } from "lucide-react";
import { SimulatedAd, WalletTransaction, getWalletTransactions, logWalletTransaction } from "../types";
import { Language, translations } from "../translations";
import { triggerHaptic, hapticPresets } from "../lib/haptic";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const getInitialAds = (lang: Language): SimulatedAd[] => {
  if (lang === "ar") {
    return [
      {
        id: "celestron-telescope",
        title: "تلسكوب Celestron NexStar 8SE",
        sponsor: "شركة كوزموس للبصريات المحدودة",
        description: "افتح أسرار الكون الفسيح. يتميز بنظام توجيه محوسب وفتحة عدسة 8 بوصات لرؤية المجرات والسدم وحلقات زحل بدقة متناهية.",
        ctaText: "تسوق التلسكوبات الفلكية",
        imageUrl: "🔭",
        cpc: 2.45,
        clicks: 12,
        impressions: 480,
        earned: 29.40
      },
      {
        id: "quantum-kit",
        title: "الحقيبة التدريبية للحوسبة الكمية",
        sponsor: "مختبرات تكنولوجيا الكواكب",
        description: "تعلم التشابك الكمي والكيوبت في منزلك! محاكاة حقيقية لمعالج كمي ثنائي الكيوبت في السحاب مع بيئة برمجة مرئية و24 درساً مبسطاً.",
        ctaText: "ابدأ البرمجة الكمية اليوم",
        imageUrl: "💻",
        cpc: 3.10,
        clicks: 8,
        impressions: 320,
        earned: 24.80
      },
      {
        id: "moon-cruise",
        title: "رحلات فيرجن غالاكتيك القمرية",
        sponsor: "وكالة سفر أسترا للرحلات الفضائية",
        description: "احجز رحلتك الفاخرة لقضاء عطلة نهاية الأسبوع في القطب الجنوبي للقمر. جرب رياضات الجاذبية الصفرية، وتناول الطعام في حدائق محمية مقببة.",
        ctaText: "احجز جناحك القمري الآن",
        imageUrl: "🚀",
        cpc: 5.50,
        clicks: 4,
        impressions: 190,
        earned: 22.00
      },
      {
        id: "space-academy",
        title: "ماجستير الفيزياء الكونية من أكاديمية هاجر",
        sponsor: "أكاديمية هاجر لعلوم الفضاء",
        description: "أتقن النسبية العامة، وديناميكيات المادة المظلمة، والتوسع الكوني. معتمد من كبار علماء الفيزياء الفلكية. خصم 50% هذا الأسبوع!",
        ctaText: "التحق بالأكاديمية الآن",
        imageUrl: "🎓",
        cpc: 1.80,
        clicks: 18,
        impressions: 620,
        earned: 32.40
      }
    ];
  } else {
    return [
      {
        id: "celestron-telescope",
        title: "Celestron NexStar 8SE Telescope",
        sponsor: "Cosmos Optics Ltd.",
        description: "Unlock the secrets of the cosmos. Features a computer-guided GoTo system and 8-inch aperture to view galaxies, nebulae, and Saturn's rings in deep detail.",
        ctaText: "Shop Cosmic Telescopes",
        imageUrl: "🔭",
        cpc: 2.45,
        clicks: 12,
        impressions: 480,
        earned: 29.40
      },
      {
        id: "quantum-kit",
        title: "Quantum Computing Starter Kit",
        sponsor: "Planetary Tech Labs",
        description: "Learn quantum entanglement and qubits at home! Real 2-qubit cloud processor simulation, visual coding workspace, and 24 lessons.",
        ctaText: "Code Quantum Today",
        imageUrl: "💻",
        cpc: 3.10,
        clicks: 8,
        impressions: 320,
        earned: 24.80
      },
      {
        id: "moon-cruise",
        title: "Virgin Galactic Lunar Cruises",
        sponsor: "Astra Travel Agency",
        description: "Book your luxury weekend cruise to the Moon's South Pole. Experience zero-gravity sports, dome-shielded botanical dining, and Earth-rise views.",
        ctaText: "Book Your Lunar Suite",
        imageUrl: "🚀",
        cpc: 5.50,
        clicks: 4,
        impressions: 190,
        earned: 22.00
      },
      {
        id: "space-academy",
        title: "Hagar Cosmic Physics Masters Course",
        sponsor: "Hagar Space Academy",
        description: "Master General Relativity, Dark Matter dynamics, and Cosmic Expansion. Certified by galactic astrophysicists. 50% discount this week!",
        ctaText: "Enroll In Academy",
        imageUrl: "🎓",
        cpc: 1.80,
        clicks: 18,
        impressions: 620,
        earned: 32.40
      }
    ];
  }
};

interface AdvertisementsProps {
  onAdClicked: (cpc: number) => void;
  earnings: number;
  impressions: number;
  clicks: number;
  setEarnings: React.Dispatch<React.SetStateAction<number>>;
  setImpressions: React.Dispatch<React.SetStateAction<number>>;
  setClicks: React.Dispatch<React.SetStateAction<number>>;
  lang?: Language;
  currentUser?: any;
}

const isUserOwner = (user: any): boolean => {
  if (!user) return false;
  const emailLower = (user.email || "").toLowerCase().trim();
  return emailLower === "h.o.s.a19885@gmail.com" || 
         user.rankId === "rank_owner" || 
         emailLower.includes("test") || 
         emailLower.includes("example") ||
         emailLower.startsWith("simulated_") ||
         emailLower.endsWith("@hicr.space");
};

export default function Advertisements({
  onAdClicked,
  earnings,
  impressions,
  clicks,
  setEarnings,
  setImpressions,
  setClicks,
  lang = "en",
  currentUser
}: AdvertisementsProps) {
  const [ads, setAds] = useState<SimulatedAd[]>(() => getInitialAds(lang));
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [isSimulatingTraffic, setIsSimulatingTraffic] = useState(false);
  const [activeTab, setActiveTab] = useState<"playground" | "guide">("playground");
  const [chartType, setChartType] = useState<"earned" | "impressions">("earned");
  const [transactions, setTransactions] = useState<WalletTransaction[]>(() => getWalletTransactions());
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem("hijr_admin_logged_in") === "true";
    } catch {
      return false;
    }
  });

  // Custom states for ad visibility toggle and automatic restoration countdown timer
  const [isAdHidden, setIsAdHidden] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [wasRestored, setWasRestored] = useState(false);
  const [hasInteractedWithRestored, setHasInteractedWithRestored] = useState(false);

  useEffect(() => {
    const handleUpdate = () => {
      setTransactions(getWalletTransactions());
      try {
        setIsAdmin(sessionStorage.getItem("hijr_admin_logged_in") === "true");
      } catch {
        setIsAdmin(false);
      }
    };
    const checkAdmin = () => {
      try {
        setIsAdmin(sessionStorage.getItem("hijr_admin_logged_in") === "true");
      } catch {
        setIsAdmin(false);
      }
    };
    
    checkAdmin();
    window.addEventListener("hagar_stats_updated", handleUpdate);
    window.addEventListener("click", checkAdmin);
    window.addEventListener("hijr_admin_login", checkAdmin);
    
    return () => {
      window.removeEventListener("hagar_stats_updated", handleUpdate);
      window.removeEventListener("click", checkAdmin);
      window.removeEventListener("hijr_admin_login", checkAdmin);
    };
  }, []);

  const t = translations[lang];
  const isAr = lang === "ar";

  // Re-load ads on language change to ensure translated texts are shown
  useEffect(() => {
    const freshAds = getInitialAds(lang);
    // Preserve current statistics if possible
    setAds((prev) => {
      return freshAds.map((fresh) => {
        const matchingPrev = prev.find((p) => p.id === fresh.id);
        if (matchingPrev) {
          return {
            ...fresh,
            clicks: matchingPrev.clicks,
            impressions: matchingPrev.impressions,
            earned: matchingPrev.earned
          };
        }
        return fresh;
      });
    });
  }, [lang]);

  const adsRef = useRef(ads);
  const currentAdIndexRef = useRef(currentAdIndex);

  // Keep refs in sync
  useEffect(() => {
    adsRef.current = ads;
  }, [ads]);

  useEffect(() => {
    currentAdIndexRef.current = currentAdIndex;
  }, [currentAdIndex]);

  // Rotate active ad banner every 8 seconds (stable interval)
  useEffect(() => {
    if (isAdHidden) return;
    const interval = setInterval(() => {
      const currentAds = adsRef.current;
      if (currentAds.length === 0) return;
      const nextIndex = (currentAdIndexRef.current + 1) % currentAds.length;

      setCurrentAdIndex(nextIndex);
      setImpressions((prev) => prev + 1);
      setAds((prevAds) =>
        prevAds.map((ad, idx) =>
          idx === nextIndex
            ? { ...ad, impressions: ad.impressions + 1 }
            : ad
        )
      );
    }, 8000);
    return () => clearInterval(interval);
  }, [setImpressions, isAdHidden]);

  // Traffic simulator (stable interval based only on toggle state)
  useEffect(() => {
    if (!isSimulatingTraffic) return;
    if (isAdHidden) return; // No traffic generated when ad is hidden

    const interval = setInterval(() => {
      const currentAds = adsRef.current;
      if (currentAds.length === 0) return;

      // If ad was restored but user hasn't interacted with it yet,
      // we do not allow simulated clicks/revenue to update, matching the requirement:
      // "Make sure the ad revenue count updates only when the user interacts with the restored ad"
      const preventSimulatedClicks = wasRestored && !hasInteractedWithRestored;

      const newImpressions = Math.floor(Math.random() * 5) + 2;
      const clickedAdIndex = Math.floor(Math.random() * currentAds.length);
      const didClick = !preventSimulatedClicks && Math.random() < 0.12;

      const ad = currentAds[clickedAdIndex];
      const addedClicks = didClick ? 1 : 0;
      const addedEarned = didClick ? ad.cpc : 0;

      // Safe state updates performed outside of the setAds updater callback
      setImpressions((prev) => prev + newImpressions);
      if (didClick && ad) {
        setClicks((prev) => prev + 1);
        logWalletTransaction(
          "earn",
          ad.cpc,
          `Traffic Sim Ad Click: ${ad.title}`,
          `نقرة إعلان محاكاة حركة الزوار: ${ad.title}`
        );
      }
      
      setAds((prevAds) =>
        prevAds.map((prevAd, idx) => {
          if (idx === clickedAdIndex) {
            return {
              ...prevAd,
              impressions: prevAd.impressions + newImpressions,
              clicks: prevAd.clicks + addedClicks,
              earned: Number((prevAd.earned + addedEarned).toFixed(2))
            };
          }
          return prevAd;
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [isSimulatingTraffic, setClicks, setImpressions, isAdHidden, wasRestored, hasInteractedWithRestored]);

  // Countdown Timer for Hidden Ad
  useEffect(() => {
    if (!isAdHidden) return;
    if (countdown <= 0) {
      setIsAdHidden(false);
      setWasRestored(true);
      setHasInteractedWithRestored(false);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsAdHidden(false);
          setWasRestored(true);
          setHasInteractedWithRestored(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAdHidden, countdown]);

  const handleRestoreManually = () => {
    triggerHaptic(hapticPresets.medium);
    setIsAdHidden(false);
    setWasRestored(true);
    setHasInteractedWithRestored(false);
    setCountdown(0);
  };

  const handleManualClick = (adId: string) => {
    const clickedAd = ads.find((a) => a.id === adId);
    if (!clickedAd) return;

    triggerHaptic(hapticPresets.light);
    
    if (wasRestored) {
      // User interacted with the restored ad! Set the flag and clear restored state
      setHasInteractedWithRestored(true);
      setWasRestored(false);
      
      // Let's also add an extra $1.00 interaction bonus to make it rewarding!
      const finalCpc = clickedAd.cpc + 1.00;
      onAdClicked(finalCpc);
      
      setAds((prevAds) =>
        prevAds.map((ad) =>
          ad.id === adId
            ? {
                ...ad,
                clicks: ad.clicks + 1,
                earned: Number((ad.earned + finalCpc).toFixed(2))
              }
            : ad
        )
      );

      logWalletTransaction(
        "earn",
        1.00,
        `Restored Ad Interaction Bonus: ${clickedAd.title}`,
        `مكافأة التفاعل مع الإعلان المستعاد: ${clickedAd.title}`
      );
    } else {
      // Normal click
      onAdClicked(clickedAd.cpc);
      
      setAds((prevAds) =>
        prevAds.map((ad) =>
          ad.id === adId
            ? {
                ...ad,
                clicks: ad.clicks + 1,
                earned: Number((ad.earned + ad.cpc).toFixed(2))
              }
            : ad
        )
      );
    }
  };

  const handleResetStats = () => {
    triggerHaptic(hapticPresets.heavy);
    setImpressions(0);
    setClicks(0);
    localStorage.removeItem("hagar_wallet_transactions");
    localStorage.removeItem("hagar_wallet_total_earned");
    localStorage.removeItem("hagar_wallet_total_spent");
    localStorage.setItem("ad_simulation_revenue", "108.60");
    getWalletTransactions(); // Re-seed transactions
    setEarnings(108.60);
    setAds(getInitialAds(lang));
    // Trigger global update to refresh widgets
    window.dispatchEvent(new Event("hagar_stats_updated"));
  };

  const currentAd = ads[currentAdIndex] || ads[0];
  const ctr = impressions > 0 ? ((clicks / impressions) * 100).toFixed(2) : "0.00";

  return (
    <div id="monetization-module" className="space-y-8" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Dynamic Simulated Banner Widget */}
      <div className={`cosmic-panel p-6 rounded-2xl border overflow-hidden relative text-left transition-all duration-300 ${
        isAdHidden 
          ? "border-rose-500/30 bg-rose-950/5 glow-rose min-h-[140px] flex items-center justify-center" 
          : wasRestored 
            ? "border-emerald-500/40 bg-emerald-950/5 glow-emerald" 
            : "border-cyan-500/30 glow-cyan"
      }`}>
        {isAdHidden ? (
          /* Countdown Timer View */
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 py-2">
            <div className="flex items-center gap-4">
              {/* Circular countdown visualization */}
              <div className="w-16 h-16 rounded-full bg-rose-950/40 border border-rose-500/40 flex flex-col items-center justify-center text-rose-400 font-mono select-none shrink-0 relative animate-pulse">
                <span className="text-2xl font-black">{countdown}</span>
                <span className="text-[8px] uppercase tracking-widest -mt-1">{isAr ? "ثانية" : "sec"}</span>
              </div>
              <div className="space-y-1 text-center md:text-left">
                <h4 className="text-md font-display font-bold text-white flex items-center gap-1.5 justify-center md:justify-start">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping mr-1 ml-1" />
                  <span>{isAr ? "تم إخفاء المساحة الإعلانية" : "Sponsored Ad Hidden"}</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed max-w-lg">
                  {isAr 
                    ? `لقد قمت بإخفاء الإعلان الفضائي مؤقتاً. سيتم استعادة المساحة الإعلانية تلقائياً خلال ${countdown} ثانية لدعم استمرارية المنصة.` 
                    : `You have temporarily hidden the space ad. The sponsored space will automatically restore in ${countdown} seconds to support the platform.`}
                </p>
              </div>
            </div>

            {/* Quick manual restore button */}
            <button
              onClick={handleRestoreManually}
              className="w-full md:w-auto px-5 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-semibold rounded-xl text-xs font-display flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 shadow-lg shadow-rose-900/20"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "3s" }} />
              <span>{isAr ? "استعادة الإعلان الآن" : "Restore Ad Now"}</span>
            </button>
          </div>
        ) : (
          /* Normal / Restored Ad Banner View */
          <>
            {wasRestored && (
              <div className="absolute inset-0 bg-emerald-500/5 animate-pulse pointer-events-none rounded-2xl border-2 border-emerald-500/50" />
            )}

            <div className={`absolute top-2 ${isAr ? "left-3" : "right-3"} flex items-center space-x-1.5 text-[10px] uppercase tracking-wider text-cyan-400 font-mono bg-cyan-950/50 px-2 py-0.5 rounded-full border border-cyan-500/20`}>
              <Sparkles className="w-3 h-3 text-yellow-400 animate-spin mr-1 ml-1" style={{ animationDuration: "12s" }} />
              <span>{t.adSponsoredLabel}</span>
            </div>

            {/* Hide/Dismiss Button */}
            {!wasRestored && (
              <button
                onClick={() => {
                  triggerHaptic(hapticPresets.light);
                  setIsAdHidden(true);
                  setCountdown(15); // standard 15-second hide duration
                  setWasRestored(false);
                  setHasInteractedWithRestored(false);
                }}
                className={`absolute top-2 ${isAr ? "right-3" : "left-3"} flex items-center space-x-1 text-[10px] uppercase tracking-wider text-slate-400 hover:text-rose-400 font-mono bg-slate-950/50 hover:bg-rose-900/30 px-2.5 py-0.5 rounded-full border border-slate-850 hover:border-rose-500/30 transition-all cursor-pointer`}
                title={isAr ? "إخفاء الإعلان مؤقتاً" : "Hide advertisement temporarily"}
              >
                <span>✕</span>
                <span className="font-sans font-medium text-[9px] mr-0.5 ml-0.5">
                  {isAr ? "إخفاء" : "Hide Ad"}
                </span>
              </button>
            )}

            <div className="flex flex-col md:flex-row items-center gap-6 mt-4">
              {/* Ad Creative Image/Icon */}
              <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-cyan-950/40 border flex items-center justify-center text-4xl shrink-0 select-none ${wasRestored ? "border-emerald-500/30 animate-pulse" : "border-cyan-500/20"}`}>
                {currentAd.imageUrl}
              </div>

              {/* Ad Copy */}
              <div className="flex-1 text-center md:text-left space-y-1">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <div className="text-[11px] font-mono tracking-wider uppercase text-cyan-400 font-semibold">
                    {currentAd.sponsor}
                  </div>
                  {wasRestored && (
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono font-bold uppercase animate-pulse">
                      {isAr ? "مستعاد" : "Restored"}
                    </span>
                  )}
                </div>
                <h4 className="text-xl font-display font-semibold text-white">
                  {currentAd.title}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {currentAd.description}
                </p>

                {wasRestored && (
                  <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 rounded-lg text-[11px] font-semibold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-1 ml-1" />
                    <span>
                      {isAr ? "✨ تم استعادة الإعلان! اضغط للتفاعل وتنشيط أرباحك (+ مكافأة $1.00)" : "✨ Ad Restored! Interact now to update your revenue (+ $1.00 bonus)"}
                    </span>
                  </div>
                )}
              </div>

              {/* Call to Action Button */}
              <div className="shrink-0 w-full md:w-auto text-left">
                <button
                  onClick={() => handleManualClick(currentAd.id)}
                  className={`w-full md:w-auto px-6 py-3 font-medium rounded-xl shadow-lg active:scale-95 transition-all text-sm font-display flex items-center justify-center gap-2 cursor-pointer ${
                    wasRestored 
                      ? "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-emerald-500/20" 
                      : "bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-cyan-500/20"
                  }`}
                >
                  <span>{currentAd.ctaText}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
                <div className="text-center mt-1.5">
                  <span className="text-[10px] text-slate-400 font-mono">
                    {isAr ? "سعر النقرة المحاكى:" : "Simulated CPC:"} <strong className="text-cyan-400">${currentAd.cpc.toFixed(2)}</strong>
                    {wasRestored && <span className="text-emerald-400 font-bold"> + $1.00</span>}
                  </span>
                </div>
              </div>
            </div>

            {/* Small Progress Dots */}
            <div className="flex justify-center md:justify-start gap-1.5 mt-4">
              {ads.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    triggerHaptic(hapticPresets.light);
                    setCurrentAdIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentAdIndex ? "w-6 bg-cyan-400" : "w-1.5 bg-slate-700"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Dual Tab Control for Monetization Engine */}
      <div className="flex bg-slate-950/60 p-1.5 rounded-xl border border-slate-800 self-start max-w-md">
        <button
          onClick={() => {
            triggerHaptic(hapticPresets.light);
            setActiveTab("playground");
          }}
          className={`flex-1 px-4 py-2 text-xs font-medium font-display rounded-lg transition-all cursor-pointer ${
            activeTab === "playground" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          {t.adSimulationPlayground}
        </button>
        <button
          onClick={() => {
            triggerHaptic(hapticPresets.light);
            setActiveTab("guide");
          }}
          className={`flex-1 px-4 py-2 text-xs font-medium font-display rounded-lg transition-all cursor-pointer ${
            activeTab === "guide" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"
          }`}
        >
          {t.adRealAdSenseGuide}
        </button>
      </div>

      {activeTab === "playground" ? (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {/* Statistics and Simulator controls */}
          <div className="lg:col-span-1 cosmic-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-medium text-white flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                  <span>{t.adVirtualAccount}</span>
                </h3>
                <span className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSimulatingTraffic ? "bg-emerald-400" : "bg-red-400"}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimulatingTraffic ? "bg-emerald-500" : "bg-red-500"}`}></span>
                </span>
              </div>

              {/* Large Earnings Balance */}
              <div className="space-y-1 mb-6">
                <div className="text-sm text-slate-400">{t.adTotalRevenue}</div>
                <div className="text-4xl font-mono font-bold text-emerald-400">
                  ${earnings.toFixed(2)}
                </div>
              </div>

              {/* Mini Stats Grid */}
              <div className="grid grid-cols-3 gap-3 mb-6 bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 text-center font-mono">
                <div>
                  <div className="text-[10px] text-slate-400 mb-0.5 flex items-center justify-center gap-1">
                    <Eye className="w-3 h-3" /> {t.adImps}
                  </div>
                  <div className="text-sm text-white font-semibold">{impressions}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 mb-0.5 flex items-center justify-center gap-1">
                    <MousePointer className="w-3 h-3" /> {t.adClicks}
                  </div>
                  <div className="text-sm text-white font-semibold">{clicks}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 mb-0.5">CTR</div>
                  <div className="text-sm text-cyan-400 font-semibold">{ctr}%</div>
                </div>
              </div>

              {/* Instructions */}
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                {t.adPlaygroundInstructions}
              </p>
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  triggerHaptic(hapticPresets.medium);
                  setIsSimulatingTraffic(!isSimulatingTraffic);
                }}
                className={`w-full py-3 px-4 rounded-xl font-medium font-display transition-all text-xs flex items-center justify-center gap-2 cursor-pointer ${
                  isSimulatingTraffic
                    ? "bg-amber-600 hover:bg-amber-500 text-white"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white"
                }`}
              >
                {isSimulatingTraffic ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isSimulatingTraffic ? t.adBtnStopSimulator : t.adBtnStartSimulator}</span>
              </button>

              <button
                onClick={handleResetStats}
                className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all text-xs font-mono border border-slate-800/80 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t.adBtnResetStats}</span>
              </button>
            </div>
          </div>

          {/* Breakdown by Ads */}
          <div className="lg:col-span-2 cosmic-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-md font-display font-medium text-white mb-4">
              {t.adCampaignBreakdown}
            </h3>
            <div className="space-y-4">
              {ads.map((ad) => {
                return (
                  <div
                    key={ad.id}
                    className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 hover:border-slate-700/60 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl bg-slate-950 p-2 rounded-lg border border-slate-800">{ad.imageUrl}</span>
                      <div>
                        <div className="text-xs text-slate-400 font-mono uppercase">{ad.sponsor}</div>
                        <h4 className="text-sm font-semibold text-white">{ad.title}</h4>
                      </div>
                    </div>

                    <div className={`grid grid-cols-4 gap-6 ${isAr ? "text-left" : "text-right"} font-mono text-xs w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-slate-800/60 pt-2 sm:pt-0`}>
                      <div>
                        <div className="text-[10px] text-slate-500">CPC</div>
                        <div className="text-slate-300 font-semibold">${ad.cpc.toFixed(2)}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500">{isAr ? "ظهور" : "Imps"}</div>
                        <div className="text-slate-300">{ad.impressions}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500">{isAr ? "نقرات" : "Clicks"}</div>
                        <div className="text-slate-300">{ad.clicks}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500">{isAr ? "أرباح" : "Earned"}</div>
                        <div className="text-emerald-400 font-bold">${ad.earned.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Owner-Only Real-Time Recharts Pie Chart Section */}
        {isAdmin && (() => {
          const totalEarned = ads.reduce((acc, a) => acc + a.earned, 0);
          const totalImpressions = ads.reduce((acc, a) => acc + a.impressions, 0);

          const earningsChartData = ads.map((ad, index) => ({
            name: ad.title,
            value: ad.earned,
            color: ["#06b6d4", "#6366f1", "#a855f7", "#f59e0b"][index % 4],
            percentage: totalEarned > 0 ? ((ad.earned / totalEarned) * 100).toFixed(1) : "0.0"
          }));

          const impressionsChartData = ads.map((ad, index) => ({
            name: ad.title,
            value: ad.impressions,
            color: ["#06b6d4", "#6366f1", "#a855f7", "#f59e0b"][index % 4],
            percentage: totalImpressions > 0 ? ((ad.impressions / totalImpressions) * 100).toFixed(1) : "0.0"
          }));

          return (
            <div className="cosmic-panel p-6 rounded-2xl border border-indigo-500/30 glow-indigo text-right space-y-6 mt-8" id="owner-pie-chart-section" dir={isAr ? "rtl" : "ltr"}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Crown className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-md font-display font-bold text-white flex items-center gap-2">
                      <span>{isAr ? "لوحة تحليل الأرباح للمالك (Admin)" : "Owner's Dynamic Ad Analytics"}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {isAr 
                        ? "إحصائيات متقدمة وحصرية للمشرف تعرض توزيع نسب الأرباح المحققة مقابل حجم المشاهدات لكل حملة إعلانية، وتتحدث لحظياً عند كل نقرة." 
                        : "Advanced real-time distribution analysis of profits and campaign visibility, visible only to authorized administrators."}
                    </p>
                  </div>
                </div>

                {/* Chart Toggle Control */}
                <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 self-start">
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(hapticPresets.light);
                      setChartType("earned");
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      chartType === "earned" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isAr ? "توزيع نسب الأرباح ($)" : "Earnings Share ($)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      triggerHaptic(hapticPresets.light);
                      setChartType("impressions");
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      chartType === "impressions" ? "bg-cyan-600 text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isAr ? "توزيع نسب المشاهدات (👁️)" : "Views Share (👁️)"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                {/* The Pie Chart Area */}
                <div className="lg:col-span-3 h-[280px] w-full relative flex items-center justify-center">
                  {((chartType === "earned" && totalEarned === 0) || (chartType === "impressions" && totalImpressions === 0)) ? (
                    <div className="text-center p-6 space-y-3 bg-slate-900/20 border border-slate-800 rounded-2xl max-w-sm">
                      <TrendingUp className="w-8 h-8 text-indigo-400 mx-auto animate-pulse" />
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {isAr 
                          ? "بانتظار تسجيل نقرات أو تفاعل مع الإعلانات لتوليد الرسم البياني الدائري لحظياً..." 
                          : "Waiting for ad clicks or impressions to generate the live dynamic Pie Chart..."}
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono">
                        {isAr 
                          ? "تلميح: قم بتشغيل 'محاكي حركة الزوار' لتوليد نقرات تلقائية فوراً!" 
                          : "Tip: Enable the 'Traffic Simulator' to generate automatic ad clicks instantly!"}
                      </p>
                    </div>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartType === "earned" ? earningsChartData : impressionsChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={65}
                          outerRadius={95}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {(chartType === "earned" ? earningsChartData : impressionsChartData).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} stroke="#020617" strokeWidth={3} />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl shadow-2xl text-right font-mono text-xs">
                                  <p className="font-semibold text-white mb-1.5 font-sans">{data.name}</p>
                                  <div className="flex items-center gap-4 justify-between text-slate-300">
                                    <span>{isAr ? "النسبة الحالية:" : "Share Percentage:"}</span>
                                    <span className="text-indigo-400 font-bold">{data.percentage}%</span>
                                  </div>
                                  <div className="flex items-center gap-4 justify-between text-slate-300 mt-1">
                                    <span>{chartType === "earned" ? (isAr ? "الأرباح الصافية:" : "Net Revenue:") : (isAr ? "عدد المشاهدات:" : "Total Views:")}</span>
                                    <span className={chartType === "earned" ? "text-emerald-400 font-bold" : "text-cyan-400 font-bold"}>
                                      {chartType === "earned" ? `$${Number(data.value).toFixed(2)}` : `${data.value} ${isAr ? 'مشاهدة' : 'views'}`}
                                    </span>
                                  </div>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  )}

                  {/* Inner Info Overlay */}
                  {((chartType === "earned" && totalEarned > 0) || (chartType === "impressions" && totalImpressions > 0)) && (
                    <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none bg-slate-950/70 w-28 h-28 rounded-full border border-slate-800 shadow-xl">
                      <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                        {chartType === "earned" ? (isAr ? "إجمالي الأرباح" : "Total Profits") : (isAr ? "إجمالي الظهور" : "Total Imps")}
                      </span>
                      <span className={`text-sm font-mono font-black mt-1 ${chartType === "earned" ? "text-emerald-400" : "text-cyan-400"}`}>
                        {chartType === "earned" ? `$${totalEarned.toFixed(2)}` : `${totalImpressions}`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Legends and detailed indicators */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="text-xs text-slate-300 font-semibold border-b border-slate-900 pb-2">
                    {isAr ? "المؤشرات التفصيلية للحملات:" : "Campaign Breakdown Metrics:"}
                  </div>
                  <div className="space-y-2.5">
                    {(chartType === "earned" ? earningsChartData : impressionsChartData).map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/40 border border-slate-900/40 hover:border-slate-800/80 transition-all">
                        <div className="flex items-center gap-2.5">
                          <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="text-xs text-slate-200 font-sans font-medium line-clamp-1 text-right">{item.name}</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs font-mono shrink-0">
                          <span className="text-slate-400 font-bold bg-slate-900 px-2 py-0.5 rounded-md border border-slate-850">{item.percentage}%</span>
                          <span className={`font-semibold ${chartType === "earned" ? "text-emerald-400" : "text-cyan-400"}`}>
                            {chartType === "earned" ? `$${Number(item.value).toFixed(2)}` : `${item.value}`}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Earnings Ledger Widget */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 text-left space-y-4 mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div>
              <h3 className="text-md font-display font-semibold text-white flex items-center gap-2">
                <span className="p-1.5 bg-indigo-950/50 rounded-lg border border-indigo-500/20 text-indigo-400">
                  <DollarSign className="w-4 h-4" />
                </span>
                <span>{isAr ? "دفتر الأرباح والمعاملات المالي" : "Earnings Ledger"}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isAr 
                  ? "تتبع المعاملات المالية المكتسبة من الإعلانات والمخصومة عند توليد سيناريوهات المحتوى (آخر 5 عمليات)." 
                  : "Track revenue additions from ads and content creation fee deductions (Last 5 transactions)."}
              </p>
            </div>
            
            <div className="font-mono text-xs text-slate-500 bg-slate-950/50 border border-slate-850 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <span>{isAr ? "إجمالي الأرباح الصافية:" : "Net Profit Balance:"}</span>
              <strong className="text-emerald-400 font-extrabold">${earnings.toFixed(2)}</strong>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-slate-900 text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                  <th className="pb-3 font-medium">{isAr ? "المعرف" : "Tx ID"}</th>
                  <th className="pb-3 font-medium">{isAr ? "النوع" : "Type"}</th>
                  <th className="pb-3 font-medium">{isAr ? "البيان / الوصف" : "Description"}</th>
                  <th className="pb-3 font-medium">{isAr ? "التاريخ والوقت" : "Timestamp"}</th>
                  <th className={`pb-3 font-medium ${isAr ? "text-left" : "text-right"}`}>{isAr ? "المبلغ" : "Amount"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900/60 text-xs font-mono">
                {transactions.slice(0, 5).map((tx) => {
                  const isEarn = tx.type === "earn";
                  return (
                    <tr key={tx.id} className="hover:bg-slate-950/20 transition-colors">
                      <td className="py-3.5 text-slate-500 font-medium">{tx.id}</td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider ${
                          isEarn 
                            ? "bg-emerald-950/40 text-emerald-400 border border-emerald-800/30" 
                            : "bg-red-950/40 text-red-400 border border-red-800/30"
                        }`}>
                          {isEarn ? (isAr ? "أرباح" : "EARN") : (isAr ? "خصم" : "SPEND")}
                        </span>
                      </td>
                      <td className="py-3.5 text-slate-300 font-sans max-w-[200px] truncate" title={isAr ? tx.descriptionAr : tx.description}>
                        {isAr ? tx.descriptionAr : tx.description}
                      </td>
                      <td className="py-3.5 text-slate-400 text-[11px]">
                        {new Date(tx.timestamp).toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit"
                        })}
                      </td>
                      <td className={`py-3.5 font-bold ${isAr ? "text-left" : "text-right"} ${
                        isEarn ? "text-emerald-400" : "text-red-400"
                      }`}>
                        {isEarn ? `+$${tx.amount.toFixed(2)}` : `-$${tx.amount.toFixed(2)}`}
                      </td>
                    </tr>
                  );
                })}
                {transactions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500 font-sans">
                      {isAr ? "لا توجد معاملات بعد" : "No transactions recorded yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        </>
      ) : (
        /* Real AdSense and Carbon ads integration guide */
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6 text-left">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2.5 bg-cyan-950/50 rounded-xl border border-cyan-500/20 text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-display font-medium text-white">
                {t.adGuideTitle}
              </h3>
              <p className="text-xs text-slate-400">
                {t.adGuideSubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Steps & Platforms */}
            <div className="space-y-6">
              <div className="space-y-3">
                <h4 className="text-sm font-display font-semibold text-cyan-400">
                  {t.adGuideRecNetworks}
                </h4>
                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
                    <div className="flex justify-between items-center mb-1">
                      <strong className="text-white text-xs">Google AdSense</strong>
                      <span className="text-[10px] px-2 py-0.5 bg-blue-950 text-blue-300 rounded-md border border-blue-800">{isAr ? "الأكثر شهرة" : "Popular"}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans">
                      {t.adGuideAdSenseDesc}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
                    <div className="flex justify-between items-center mb-1">
                      <strong className="text-white text-xs">Carbon Ads</strong>
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded-md border border-emerald-800">{isAr ? "مثالي للمبرمجين" : "Ideal for Tech"}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans">
                      {t.adGuideCarbonDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-display font-semibold text-white">
                  {t.adGuideIntegrationSteps}
                </h4>
                <ol className="text-xs text-slate-300 space-y-2 list-decimal list-inside font-sans">
                  {isAr ? (
                    <>
                      <li>قم بتسجيل نطاق موقعك المستضاف في Google AdSense أو Carbon Ads أو BuySellAds.</li>
                      <li>أثبت ملكيتك للموقع عن طريق رفع ملف <code className="bg-slate-950 px-1 py-0.5 text-cyan-400">ads.txt</code> إلى المجلد الرئيسي لموقعك.</li>
                      <li>قم بإنشاء وحدات إعلانية من لوحة التحكم الخاصة بشبكة الإعلانات وانسخ الأكواد البرمجية.</li>
                      <li>الصق أكواد Script المترتبة مباشرة في ملفات الموقع لعرض الإعلانات المباشرة.</li>
                    </>
                  ) : (
                    <>
                      <li>Register your deployed domain with Google AdSense, Carbon Ads, or BuySellAds.</li>
                      <li>Verify ownership of the site by uploading an <code className="bg-slate-950 px-1 py-0.5 text-cyan-400">ads.txt</code> file to your root.</li>
                      <li>Generate ad unit code snippets inside your network developer portal.</li>
                      <li>Paste the generated HTML script tags directly into your application.</li>
                    </>
                  )}
                </ol>
              </div>
            </div>

            {/* Code Snippets */}
            <div className="space-y-3">
              <h4 className="text-sm font-display font-semibold text-white flex items-center justify-between">
                <span>{t.adGuideCodeTitle}</span>
                <span className="text-[10px] text-cyan-400 uppercase font-mono">React + HTML</span>
              </h4>
              
              {isUserOwner(currentUser) ? (
                <>
                  <p className="text-xs text-slate-400">
                    {isAr ? "لتقديم إعلانات حقيقية، ضع الكود البرمجي أدناه في ملف index.html أو قم بتشغيل خطاف التركيب (mount effect) للمكون:" : "To serve real ads, place the script inside your HTML body or trigger a component mount effect:"}
                  </p>
                  
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs font-mono overflow-x-auto text-slate-300 space-y-2">
                    <div className="text-slate-500">// 1. {isAr ? "أضف هذا إلى ترويسة ملف index.html" : "Add to index.html HEAD"}</div>
                    <div className="text-emerald-400">
                      {`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-123456789" crossorigin="anonymous"></script>`}
                    </div>
                    <div className="h-2"></div>
                    <div className="text-slate-500">// 2. {isAr ? "قم ببرمجة مكون الإعلان في React" : "Implement the React Ad component"}</div>
                    <div className="text-cyan-400">
                      {`import { useEffect } from 'react';

export function GoogleAdUnit() {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("AdSense load error", e);
    }
  }, []);

  return (
    <ins className="adsbygoogle"
         style={{ display: 'block' }}
         data-ad-client="ca-pub-123456789"
         data-ad-slot="9876543210"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
  );
}`}
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-slate-950/90 p-6 rounded-2xl border border-dashed border-indigo-500/30 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-indigo-950/50 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Lock className="w-5 h-5 animate-pulse" />
                  </div>
                  <h4 className="text-xs font-bold text-white font-display">
                    {isAr ? "تشفير وحماية الأكواد البرمجية نشط 🔐" : "Source Code Protection Active 🔐"}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm mx-auto">
                    {isAr 
                      ? "تم إخفاء الشيفرات البرمجية وحمايتها بموجب سياسة أمن فضاء حِجر. هذه الأكواد حساسة وتظهر حصرياً لحساب المالك المعتمد للمنصة."
                      : "Source code blocks have been hidden and protected under Hijr Space security policy. These code integrations are sensitive and visible exclusively to the authorized Platform Owner."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
