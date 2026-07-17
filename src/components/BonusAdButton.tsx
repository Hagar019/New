import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X, Tv, Gift, Hourglass, Film, Clock, AlertCircle } from "lucide-react";
import { Language } from "../translations";
import { logWalletTransaction } from "../types";
import { triggerHaptic, hapticPresets } from "../lib/haptic";

interface BonusAdButtonProps {
  lang?: Language;
}

export default function BonusAdButton({ lang = "en" }: BonusAdButtonProps) {
  const [isOpen, setIsOpen] = useState(false); // is ad modal open
  const [adCountdown, setAdCountdown] = useState(6); // ad duration
  const [adSponsor, setAdSponsor] = useState<any>(null);
  const [isManuallyHidden, setIsManuallyHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem("hagar_bonus_ad_manually_hidden") === "true";
    } catch {
      return false;
    }
  });

  const isAr = lang === "ar";

  const sponsors = [
    {
      name: "Cosmic Stream VR",
      nameAr: "البث الكوني للواقع الافتراضي",
      tagline: "Immersive subatomic exploration through the event horizon.",
      taglineAr: "استكشاف فلكي غامر ثلاثي الأبعاد عبر أفق الحدث للثقب الأسود.",
      reward: 20.00
    },
    {
      name: "Quantum Compute Labs",
      nameAr: "مختبرات الحوسبة الكمية",
      tagline: "Simulate entire galaxy collisions in less than five milliseconds.",
      taglineAr: "محاكاة اصطدامات المجرات الكاملة في أقل من خمسة أجزاء من الثانية.",
      reward: 20.00
    },
    {
      name: "Nebula Fusion Thrusters",
      nameAr: "محركات الاندماج السديمي",
      tagline: "Propelling content creators into orbit since solar cycle 84.",
      taglineAr: "دفع سفن رواد الفضاء إلى مدارات مستقرة منذ الدورة الشمسية 84.",
      reward: 20.00
    }
  ];

  // Cooldown calculation: 5 minutes = 300,000 milliseconds
  const COOLDOWN_MS = 5 * 60 * 1000;

  const [lastClaimTime, setLastClaimTime] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_last_ad_claim_time");
      return stored ? parseInt(stored, 10) : 0;
    } catch {
      return 0;
    }
  });

  const [cooldownRemaining, setCooldownRemaining] = useState<number>(0);

  useEffect(() => {
    const updateCooldown = () => {
      const now = Date.now();
      const elapsed = now - lastClaimTime;
      const remaining = Math.max(0, COOLDOWN_MS - elapsed);
      setCooldownRemaining(remaining);
    };

    updateCooldown();
    const interval = setInterval(updateCooldown, 1000);
    return () => clearInterval(interval);
  }, [lastClaimTime]);

  useEffect(() => {
    if (cooldownRemaining === 0 && isManuallyHidden) {
      setIsManuallyHidden(false);
      try {
        localStorage.removeItem("hagar_bonus_ad_manually_hidden");
      } catch (e) {
        console.error(e);
      }
    }
  }, [cooldownRemaining, isManuallyHidden]);

  const handleHideCooldown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsManuallyHidden(true);
    try {
      localStorage.setItem("hagar_bonus_ad_manually_hidden", "true");
    } catch (e) {
      console.error(e);
    }
    window.dispatchEvent(
      new CustomEvent("hagar_toast", {
        detail: {
          title: isAr ? "⏳ تم إخفاء العداد مؤقتاً" : "⏳ Timer hidden temporarily",
          message: isAr
            ? "تم إخفاء زر الإعلان الممول بنجاح. سيظهر الزر تلقائياً فور انتهاء وقت الانتظار لتتمكن من مشاهدته والحصول على المكافأة!"
            : "The sponsor ad button has been hidden. It will automatically reappear as soon as the cooldown timer finishes!",
          type: "info"
        }
      })
    );
  };

  // Handle countdown for the fullscreen ad itself
  useEffect(() => {
    if (!isOpen) return;

    if (adCountdown <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setAdCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isOpen, adCountdown]);

  const handleButtonClick = () => {
    if (cooldownRemaining > 0) {
      triggerHaptic(hapticPresets.error);
      // Show warning/toast that ad is on cooldown
      const minutes = Math.floor(cooldownRemaining / 60000);
      const seconds = Math.floor((cooldownRemaining % 60000) / 1000);
      
      const title = isAr ? "⏳ الإعلان قيد الانتظار" : "⏳ Ad on Cooldown";
      const message = isAr
        ? `يرجى الانتظار ${minutes} دقيقة و ${seconds} ثانية حتى يصبح الإعلان التالي جاهزاً!`
        : `Please wait ${minutes}m ${seconds}s until the next ad is available!`;

      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { title, message, type: "info" }
        })
      );
      return;
    }

    triggerHaptic(hapticPresets.medium);
    // Select a random sponsor
    const randomSponsor = sponsors[Math.floor(Math.random() * sponsors.length)];
    setAdSponsor(randomSponsor);
    setAdCountdown(6);
    setIsOpen(true);
  };

  const handleClaim = () => {
    if (!adSponsor) return;

    try {
      const rewardAmount = 20.00;

      // Reward the user: log transaction
      logWalletTransaction(
        "earn",
        rewardAmount,
        `Watched Sponsor Ad: ${adSponsor.name}`,
        `شاهد إعلان الراعي: ${adSponsor.nameAr}`
      );

      // Save last claim time
      const now = Date.now();
      localStorage.setItem("hagar_last_ad_claim_time", now.toString());
      setLastClaimTime(now);

      // Trigger beautiful toast notification
      const toastTitle = isAr ? "💰 تم كسب $20.00 بنجاح!" : "💰 Earned $20.00 Successfully!";
      const toastMsg = isAr
        ? `شكرًا لمشاهدة إعلان "${adSponsor.nameAr}". تم إضافة $20.00 إلى محفظتك!`
        : `Thank you for watching "${adSponsor.name}". Added $20.00 to your wallet!`;
      
      window.dispatchEvent(
        new CustomEvent("hagar_toast", {
          detail: { title: toastTitle, message: toastMsg, type: "success" }
        })
      );
      triggerHaptic(hapticPresets.success);
    } catch (e) {
      console.error(e);
    }

    setIsOpen(false);
  };

  const handleCloseModal = () => {
    triggerHaptic(hapticPresets.light);
    setIsOpen(false);
  };

  // Format cooldown remaining time as MM:SS
  const formatCooldown = (ms: number) => {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const isOnCooldown = cooldownRemaining > 0;

  return (
    <>
      {/* Floating interactive button (always present unless manually hidden by user) */}
      {!(isManuallyHidden && isOnCooldown) && (
        <div className="fixed bottom-24 right-6 z-45 pointer-events-auto" id="bonus-ad-floating-container">
          {isOnCooldown ? (
            <div className="relative group/ad flex items-center">
              <button
                onClick={handleButtonClick}
                className="p-3 pl-10 bg-slate-900/95 hover:bg-slate-850/95 text-slate-400 rounded-2xl shadow-xl border border-slate-800 flex items-center gap-2 cursor-pointer transition-all active:scale-95 font-sans backdrop-blur-sm"
                title={isAr ? "الإعلان قيد الانتظار حالياً - انقر لعرض تفاصيل العداد" : "Ad is currently on cooldown - click to view details"}
              >
                <Clock className="w-4 h-4 text-indigo-400 animate-pulse" />
                <div className="text-left font-mono text-[10.5px] leading-tight">
                  <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-semibold font-sans">
                    {isAr ? "الإعلان القادم" : "Next Ad"}
                  </span>
                  <span className="text-indigo-300 font-bold">
                    {formatCooldown(cooldownRemaining)}
                  </span>
                </div>
              </button>
              {/* Dismiss X button inside the card on the left */}
              <button
                onClick={handleHideCooldown}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg cursor-pointer transition-all z-10"
                title={isAr ? "إخفاء العداد مؤقتاً" : "Hide timer temporarily"}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleButtonClick}
              className="relative p-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-extrabold rounded-2xl shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer border border-amber-400 focus:outline-none animate-bounce font-sans"
              title={isAr ? "شاهد إعلان مكافأة لكسب $20.00 فوراً!" : "Watch a short sponsor ad to earn $20.00 instantly!"}
            >
              {/* Pulsing indicator */}
              <div className="absolute inset-0 rounded-2xl border-2 border-slate-950/10 pointer-events-none" />
              
              <Film className="w-4 h-4 animate-pulse text-slate-950" />
              <span className="text-xs font-mono font-black uppercase tracking-wider">
                {isAr ? "إعلان مكافأة +$20" : "Bonus Ad +$20"}
              </span>
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-slate-950" />
            </button>
          )}
        </div>
      )}

      {/* Ad Interactive Overlay Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-6 backdrop-blur-md"
            id="bonus-ad-overlay-modal"
          >
            <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-6 relative overflow-hidden shadow-2xl" style={{ direction: isAr ? "rtl" : "ltr" }}>
              {/* Background ambient lighting */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

              {/* Close button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white bg-slate-950/40 hover:bg-slate-850 rounded-full border border-slate-800/40 cursor-pointer transition-all"
                title={isAr ? "إغلاق" : "Close"}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex justify-center">
                <div className="p-4 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 animate-pulse">
                  <Tv className="w-10 h-10" />
                </div>
              </div>

              <div className="space-y-2 text-center">
                <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-950/30 px-3 py-1 rounded-full border border-amber-500/20 uppercase tracking-widest inline-block">
                  {isAr ? "راعي فضاء هاجر للفيزياء" : "Hagar Physics Space Sponsor"}
                </span>
                <h3 className="text-2xl font-bold font-sans text-white mt-2 text-center">
                  {isAr ? adSponsor?.nameAr : adSponsor?.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto font-sans text-center">
                  {isAr ? adSponsor?.taglineAr : adSponsor?.tagline}
                </p>
              </div>

              {/* Visual Simulated Ad Progress Stream */}
              <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-850/60 font-mono text-left space-y-2 text-xs relative text-left">
                <div className="flex justify-between items-center text-slate-500 text-[10px] border-b border-slate-900 pb-1.5">
                  <span>{isAr ? "تغذية البث الكهرومغناطيسي" : "ELECTROMAGNETIC STREAM FEED"}</span>
                  <span>{adCountdown > 0 ? (isAr ? "يتم البث" : "STREAMING") : (isAr ? "مستقر" : "STABILIZED")}</span>
                </div>
                
                <div className="space-y-1 text-left">
                  <div className="text-[11px] text-cyan-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                    <span>{isAr ? "توليد كبسولات الجاذبية..." : "Simulating gravity wave capsules..."}</span>
                  </div>
                  <div className="text-[11px] text-indigo-400">
                    {isAr ? "✓ فك تشفير المدارات المستقرة" : "✓ Decoding stable Keplerian orbits"}
                  </div>
                  <div className="text-[11px] text-emerald-400">
                    {isAr ? `الأرباح المكتسبة عند الاكتمال: +$20.00` : `Reward yield on completion: +$20.00`}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mt-3">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${((6 - adCountdown) / 6) * 100}%` }}
                    transition={{ ease: "linear", duration: 1 }}
                    className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                {adCountdown > 0 ? (
                  <div className="flex items-center justify-center gap-2 py-3 text-slate-400 text-sm font-mono font-bold">
                    <Hourglass className="w-4 h-4 animate-spin text-amber-500" />
                    <span>{isAr ? `انتظر ${adCountdown}ث للحصول على المكافأة...` : `Hold on ${adCountdown}s for rewards...`}</span>
                  </div>
                ) : (
                  <motion.button
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={handleClaim}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 text-sm font-extrabold font-sans rounded-2xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                  >
                    <Gift className="w-5 h-5" />
                    <span>{isAr ? `استلام $20.00 نقود محاكاة` : `Claim $20.00 Simulated Coins`}</span>
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
