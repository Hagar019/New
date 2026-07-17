import React, { useState } from "react";
import { Info, Send, ShieldAlert, Check, Globe, Cpu, Server, PhoneCall, Clock } from "lucide-react";
import { Language, translations } from "../translations";

interface AboutPhysicsSpaceProps {
  lang?: Language;
}

export default function AboutPhysicsSpace({ lang = "en" }: AboutPhysicsSpaceProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const t = translations[lang];
  const isAr = lang === "ar";

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      
      // Save feedback submitted count to stats
      try {
        const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
        stats.feedbackSubmitted = (stats.feedbackSubmitted || 0) + 1;
        localStorage.setItem("hagar_user_stats", JSON.stringify(stats));
        window.dispatchEvent(new Event("hagar_stats_updated"));
      } catch (err) {
        console.warn(err);
      }

      setTimeout(() => setSuccess(false), 4000);
    }, 1500);
  };

  const techStack = [
    { name: "Gemini 3.5 Flash", desc: isAr ? "تحليل وتوليد النصوص الفيزيائية" : "AI reasoning engine powering video scripts.", icon: Cpu },
    { name: "React 19 & TypeScript", desc: isAr ? "بناء الواجهات التفاعلية الآمنة" : "Modular scalable client-side UI foundations.", icon: Globe },
    { name: "Tailwind CSS", desc: isAr ? "تنسيق كوني متجاوب وسريع" : "Cosmic slate styles and eye-safe design layouts.", icon: Server },
  ];

  return (
    <div className="space-y-6" id="about-physics-space" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <Info className="w-6 h-6 text-indigo-400" />
          <span>{t.tabAbout}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {isAr ? "تعرف على أهداف المنصة وكيف نوحد الفيزياء الفلكية مع أدوات الإعلام الرقمي." : "Discover our cosmic trajectory in unifying advanced mathematical physics with viral media crafting."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left Side: Mission Statement & Tech Stack */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mission statement */}
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t.aboutMissionTitle}</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {t.aboutMissionDesc}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
              {isAr
                ? "هاجر فضاء الفيزياء تقدم لطلاب المعارف والأساتذة ومعدي المحتوى محطة متكاملة تمكنهم من سبر أغوار قوانين نيوتن والنسبية العامة وإمكانية صياغتها في نصوص سريعة الانتشار لدعم الثقافة العلمية في الوطن العربي والعالم."
                : "Hagar Physics Space provides students, astrophysicists, and creators with a secure terminal to compute orbits, translate relativistic mass, and produce engaging scientific content directly to active grids."}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider">
              {t.aboutTechTitle}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {techStack.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div key={idx} className="p-4 bg-slate-950 rounded-xl border border-slate-900 space-y-2">
                    <div className="p-1.5 bg-indigo-950/40 border border-indigo-500/10 text-indigo-400 rounded-lg w-fit">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-200">{tech.name}</h4>
                      <p className="text-[10px] text-slate-500 leading-relaxed">{tech.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Contact / Beam Transmission form */}
        <div className="lg:col-span-5">
          <form onSubmit={handleContactSubmit} className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 bg-cyan-950/30 text-cyan-400 border border-cyan-500/10 rounded-lg">
                <PhoneCall className="w-4 h-4" />
              </div>
              <div className="text-left">
                <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider">
                  {t.aboutContactTitle}
                </h3>
                <p className="text-[10px] text-slate-500">{t.aboutContactDesc}</p>
              </div>
            </div>

            {/* Name input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.aboutContactName}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                required
              />
            </div>

            {/* Email input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.aboutContactEmail}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                required
              />
            </div>

            {/* Message input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.aboutContactMsg}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full h-24 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none leading-relaxed"
                required
              />
            </div>

            {success && (
              <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl text-center font-semibold">
                {t.aboutContactSuccess}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-98"
            >
              {loading ? <Clock className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>{t.aboutContactSubmit}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
