import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Sparkles, Send, CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { showToast } from "./ToastNotification";

interface NewsletterSubscriptionProps {
  lang: "en" | "ar" | "ku_ba" | "ku_so";
}

export default function NewsletterSubscription({ lang }: NewsletterSubscriptionProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.trim()) {
      const emptyError = lang === "ar"
        ? "يرجى كتابة البريد الإلكتروني أولاً!"
        : "Please enter your email address first!";
      setErrorMessage(emptyError);
      showToast(emptyError, lang === "ar" ? "حقل فارغ" : "Empty Field", "info");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      const formatError = lang === "ar"
        ? "صيغة البريد الإلكتروني غير صالحة. يرجى التحقق من العنوان."
        : "Invalid email format. Please verify the address.";
      setErrorMessage(formatError);
      showToast(formatError, lang === "ar" ? "خطأ في الصيغة" : "Format Error", "info");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email.trim() })
      });

      const data = await res.json();

      if (res.ok) {
        setSubscribed(true);
        const successMsg = lang === "ar" ? data.message : data.en;
        setMessage(successMsg);
        showToast(
          successMsg,
          lang === "ar" ? "تم الاشتراك بنجاح 🪐" : "Subscription Successful 🪐",
          "success"
        );
        setEmail("");
      } else {
        const errorMsg = lang === "ar" ? data.error : data.en;
        setErrorMessage(errorMsg);
        showToast(errorMsg, lang === "ar" ? "تنبيّه" : "Notice", "info");
      }
    } catch (err) {
      console.error("Newsletter submission error:", err);
      const networkError = lang === "ar"
        ? "حدث خطأ في الاتصال بالشبكة الكونية. يرجى المحاولة لاحقاً."
        : "Cosmic transmission failed. Please check your connection and try again.";
      setErrorMessage(networkError);
      showToast(networkError, "Connection Failed", "info");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="bg-slate-950/75 border border-slate-900/95 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden shadow-xl transition-all duration-500" 
      id="newsletter-subscription-container"
    >
      {/* Decorative background laser lines representing cosmic strings */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-indigo-500 via-cyan-400/40 to-transparent" />

      <div className={`flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10 ${isRtl ? "text-right" : "text-left"}`}>
        {/* Copywriting / Marketing Segment */}
        <div className="flex-1 space-y-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500/15 border border-indigo-500/30 p-1.5 rounded-xl text-indigo-400 shrink-0">
              <Mail className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-slate-400">
              {lang === "ar" ? "🪐 النشرة الكونية للمحتوى العلمي 🪐" : "🪐 Cosmic Content Newsletter 🪐"}
            </span>
          </div>

          <h3 className="text-xl font-bold font-sans text-slate-100 tracking-tight leading-snug">
            {lang === "ar" ? (
              <>
                أسرار الإنتاج الفيزيائي <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">ذات النقرة العالية</span>
              </>
            ) : (
              <>
                Curated Secrets for <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">High-Impact Physics Creators</span>
              </>
            )}
          </h3>

          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            {lang === "ar" ? (
              "اشترك لتلقي نصائح أسبوعية حصرية مبنية على خبرات حقيقية في تبسيط علوم الفيزياء والكونيات. نغطي تقنيات المحاكاة الفيزيائية المتقدمة، برامج الأنيميشن ثلاثي الأبعاد، أدوات المونتاج بالذكاء الاصطناعي، ومعدات الاستوديو الاحترافية لتصدر نتائج البحث وجذب أعلى الإعلانات قيمة (High CPC)."
            ) : (
              "Subscribe to receive premium weekly guides on astronomical and astrophysical content production. We explore real-time physics simulators, 3D render optimizations, AI editing software, studio microphone setups, and high-CPC SEO keywords for education creators."
            )}
          </p>
        </div>

        {/* Input Form Segment */}
        <div className="w-full lg:w-auto lg:min-w-[400px] shrink-0">
          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.form 
                key="subscription-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubscribe} 
                className="space-y-3"
              >
                <div className="flex flex-col sm:flex-row gap-2 relative">
                  <div className="relative flex-1">
                    <Mail className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 ${isRtl ? "right-3" : "left-3"}`} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={lang === "ar" ? "ادخل بريدك الإلكتروني الأكاديمي..." : "Enter your scientific email address..."}
                      disabled={isSubmitting}
                      className={`w-full bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 focus:border-indigo-500 text-xs rounded-xl py-3 text-white placeholder-slate-500 focus:outline-none transition-all duration-300 font-mono ${isRtl ? "pr-10 pl-4 text-right" : "pl-10 pr-4 text-left"}`}
                      autoComplete="email"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-xl px-5 py-3 text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-95 disabled:opacity-50 min-w-[120px]"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>{lang === "ar" ? "إرسال..." : "Sending..."}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>{lang === "ar" ? "اشترك الآن" : "Subscribe"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Auxiliary Error/Status text */}
                <AnimatePresence>
                  {errorMessage && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`flex items-start gap-1.5 text-[11px] text-red-400 font-sans mt-1 bg-red-950/20 p-2.5 rounded-lg border border-red-900/30 ${isRtl ? "flex-row-reverse" : "flex-row"}`}
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.form>
            ) : (
              <motion.div 
                key="subscription-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-indigo-950/20 border border-indigo-500/30 rounded-2xl p-4 text-slate-100 flex items-start gap-3"
              >
                <div className="bg-cyan-500/10 p-2 rounded-xl text-cyan-400 shrink-0 self-center">
                  <CheckCircle className="w-6 h-6 animate-bounce" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold font-sans text-cyan-400">
                    {lang === "ar" ? "تهانينا! تم تسجيل اشتراكك بنجاح" : "Congratulations! Subscribed Successfully"}
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {message}
                  </p>
                  <button 
                    onClick={() => setSubscribed(false)}
                    className="text-[10px] font-mono font-bold text-indigo-400 hover:text-cyan-400 underline cursor-pointer pt-1"
                  >
                    {lang === "ar" ? "تسجيل بريد إلكتروني آخر" : "Subscribe another email"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
