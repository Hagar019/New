import React, { useState, useEffect } from "react";
import { MessageSquare, Send, CheckCircle, Terminal, HelpCircle, Shield, Trash2 } from "lucide-react";
import { FeedbackItem } from "../types";
import { Language, translations } from "../translations";

interface SubmitFeedbackProps {
  lang?: Language;
}

export default function SubmitFeedback({ lang = "en" }: SubmitFeedbackProps) {
  const [type, setType] = useState<"calculator" | "bug" | "feature" | "other">("calculator");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("Kinematics & Gravity");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [feedbackHistory, setFeedbackHistory] = useState<FeedbackItem[]>([]);

  const t = translations[lang];
  const isAr = lang === "ar";

  const loadFeedbackHistory = () => {
    try {
      const stored = localStorage.getItem("hagar_feedback_items") || "[]";
      setFeedbackHistory(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadFeedbackHistory();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      const newItem: FeedbackItem = {
        id: "fb_" + Math.random().toString(36).substring(2, 9),
        type,
        subject: subject.trim(),
        message: message.trim(),
        category: type === "calculator" ? category : undefined,
        timestamp: new Date().toISOString()
      };

      try {
        const stored = JSON.parse(localStorage.getItem("hagar_feedback_items") || "[]");
        stored.unshift(newItem);
        localStorage.setItem("hagar_feedback_items", JSON.stringify(stored));
        setFeedbackHistory(stored);

        // Update profile stats
        const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
        stats.feedbackSubmitted = (stats.feedbackSubmitted || 0) + 1;
        localStorage.setItem("hagar_user_stats", JSON.stringify(stats));
        window.dispatchEvent(new Event("hagar_stats_updated"));
      } catch (err) {
        console.error(err);
      }

      setSubject("");
      setMessage("");

      setTimeout(() => setSuccess(false), 3000);
    }, 1200);
  };

  const handleDeleteFeedback = (id: string) => {
    try {
      const filtered = feedbackHistory.filter((item) => item.id !== id);
      localStorage.setItem("hagar_feedback_items", JSON.stringify(filtered));
      setFeedbackHistory(filtered);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6" id="submit-feedback" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-indigo-400" />
          <span>{t.tabSubmitFeedback}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {t.feedbackSub}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left Side: Feedback Submission Form */}
        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{isAr ? "صياغة الملاحظات" : "Draft Transmission"}</span>
            </h3>

            {/* Type selection */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.feedbackLabelType}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl p-2.5 focus:border-cyan-500 focus:outline-none"
              >
                <option value="calculator">{isAr ? "اقتراح معادلات حاسبة جديدة" : "Suggest New Calculator / Formula"}</option>
                <option value="bug">{isAr ? "الإبلاغ عن خلل فني" : "Report a Bug / UI Anomaly"}</option>
                <option value="feature">{isAr ? "طلب ميزة إضافية" : "Request a New Feature"}</option>
                <option value="other">{isAr ? "موضوع آخر" : "Other Comments / Support"}</option>
              </select>
            </div>

            {/* Category selection (Calculator suggestion only) */}
            {type === "calculator" && (
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  {t.feedbackLabelCalcCat}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-xl p-2.5 focus:border-cyan-500 focus:outline-none"
                >
                  <option value="Kinematics & Gravity">{isAr ? "ميكانيكا الحركة والجاذبية" : "Kinematics & Gravity"}</option>
                  <option value="Quantum Physics">{isAr ? "الفيزياء الكمية" : "Quantum Physics"}</option>
                  <option value="Relativity Constants">{isAr ? "النسبية والثوابت الكونية" : "Relativity Constants"}</option>
                  <option value="Astrobiology">{isAr ? "البيولوجيا الفلكية" : "Astrobiology"}</option>
                </select>
              </div>
            )}

            {/* Subject input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.feedbackLabelSubject}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={isAr ? "مثال: إضافة معادلات الزخم الخطي" : "e.g., Adding Momentum calculation"}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                required
              />
            </div>

            {/* Message input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.feedbackLabelMsg}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isAr ? "اكتب هنا تفاصيل الفكرة أو الخلل..." : "Describe your insights here..."}
                className="w-full h-24 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none leading-relaxed"
                required
              />
            </div>

            {success && (
              <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl text-center font-semibold">
                {t.feedbackSuccess}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-98"
            >
              {loading ? <Terminal className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{isAr ? "إرسال الملاحظات" : "Submit Feedback"}</span>
            </button>
          </form>
        </div>

        {/* Right Side: Submitted Feedback List */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
            {t.feedbackHistory}
          </h3>

          {feedbackHistory.length === 0 ? (
            <div className="cosmic-panel p-10 text-center rounded-2xl border border-slate-850 flex flex-col items-center justify-center space-y-3">
              <HelpCircle className="w-8 h-8 text-slate-600 animate-pulse" />
              <div className="space-y-0.5">
                <h4 className="text-xs text-slate-400 font-bold">{isAr ? "أرشيف ملاحظاتك فارغ" : "Archive Empty"}</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                  {isAr ? "سيتم تخزين وإدراج الملاحظات التي تقوم بإرسالها في هذا السجل المحلي تلقائياً." : "All submitted telemetry logs will populate this index."}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {feedbackHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-slate-950 rounded-xl border border-slate-900 flex justify-between gap-4 items-start hover:border-slate-850 transition-all"
                >
                  <div className="space-y-1.5 text-left flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400">
                      <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 uppercase text-[9px] font-bold">
                        {item.type}
                      </span>
                      {item.category && <span className="text-slate-500">{item.category}</span>}
                    </div>

                    <h4 className="text-xs font-bold text-slate-200 truncate">{item.subject}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.message}</p>
                    
                    <span className="text-[9px] text-slate-500 font-mono block">
                      {new Date(item.timestamp).toLocaleString(lang === "ar" ? "ar-EG" : "en-US")}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteFeedback(item.id)}
                    className="p-1.5 bg-slate-900 hover:bg-red-950/20 text-slate-500 hover:text-red-400 rounded-lg border border-slate-900 transition-all cursor-pointer shrink-0"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="p-3.5 bg-indigo-950/15 rounded-xl border border-indigo-500/10 flex gap-2 text-[10px] text-indigo-300 leading-relaxed items-start">
            <Shield className="w-4 h-4 shrink-0 text-indigo-400" />
            <p>
              <strong>{isAr ? "سجل رصد محلي:" : "Local sandbox state:"}</strong>{" "}
              {isAr
                ? "يتم تتبع وجمع ملاحظاتك محلياً لمساعدتك على تخصيص تجربة فضاء هاجر للفيزياء."
                : "Feedback entries are logged locally inside browser cache blocks to facilitate customization loops."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
