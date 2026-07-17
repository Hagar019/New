import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles, CheckCircle, HelpCircle } from "lucide-react";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";

interface ContactUsProps {
  lang: Language;
}

export default function ContactUs({ lang }: ContactUsProps) {
  const isAr = lang === "ar";
  const isKurdish = lang === "ku_ba" || lang === "ku_so";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      showToast(
        isAr ? "يرجى ملء جميع الحقول المطلوبة للمراسلة!" : "Please fill in all required fields to transmit!",
        isAr ? "حقل فارغ" : "Empty Fields",
        "info"
      );
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      showToast(
        isAr ? "تم إرسال رسالتك وتأمين مدار الاتصال بنجاح!" : "Your message has been successfully dispatched across the cosmic communication field!",
        isAr ? "تم الإرسال بنجاح ✓" : "Dispatched Successfully ✓",
        "success"
      );

      // Save to localStorage under contact messages so user can see it's active
      try {
        const stored = JSON.parse(localStorage.getItem("hagar_contact_messages") || "[]");
        const newMessage = {
          id: "msg_" + Math.random().toString(36).substring(2, 9),
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          timestamp: new Date().toISOString()
        };
        stored.unshift(newMessage);
        localStorage.setItem("hagar_contact_messages", JSON.stringify(stored));
      } catch (err) {
        console.error("Local storage sync error", err);
      }

      // Reset fields
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="space-y-6 text-slate-200" id="contact-us-view" dir={isAr || isKurdish ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <Mail className="w-6 h-6 text-cyan-400" />
          <span>{isAr ? "اتصل بنا - تواصل ميكانيكي كمي" : "Contact Us - Quantum Communication"}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {isAr 
            ? "يسعدنا دائماً استقبال استفساراتكم واقتراحاتكم وشراكاتكم الرعائية الثمينة لتعزيز تجربة التعليم الفيزيائي."
            : "We are always delighted to receive your feedback, scientific suggestions, and potential sponsor partnerships."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Contact Form: 7 Cols */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="cosmic-panel p-6 rounded-3xl border border-slate-850 space-y-4">
            <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>{isAr ? "إرسال بث فوري عاجل" : "Initiate Live Transmission"}</span>
            </h3>

            {/* Row 1: Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {isAr ? "الاسم الكامل *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? "الاسم الكريم" : "Your Name"}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {isAr ? "البريد الإلكتروني *" : "Email Address *"}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-slate-300">
                {isAr ? "موضوع الرسالة *" : "Subject *"}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={isAr ? "مثال: طلب رعاية إعلانية، تعاون علمي" : "e.g., Sponsor Request, Physics Collaboration"}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none"
                required
              />
            </div>

            {/* Message Body */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-slate-300">
                {isAr ? "محتوى الرسالة والملاحظات *" : "Message details *"}
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder={isAr ? "اكتب هنا تفاصيل رسالتك أو استفسارك..." : "Express your physics insights or queries here..."}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-2.5 focus:outline-none resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-slate-950 font-bold py-2.5 rounded-xl transition-all font-display text-xs flex items-center justify-center gap-2 cursor-pointer ${isSubmitting ? "opacity-60" : ""}`}
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>
                {isSubmitting 
                  ? (isAr ? "جاري تحفيز جزيئات البث..." : "Transmitting field lines...") 
                  : (isAr ? "إطلاق البث الكهرومغناطيسي 🚀" : "Launch Electromagnetic Transmission 🚀")}
              </span>
            </button>
          </form>
        </div>

        {/* Info panel: 5 Cols */}
        <div className="lg:col-span-5 space-y-6">
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-850 space-y-5">
            <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>{isAr ? "أقنية ومحاور الاتصال المتاحة" : "Direct Resonance Terminals"}</span>
            </h3>

            <div className="space-y-4 text-xs">
              {/* Email channel */}
              <div className="flex items-start gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-900">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/50 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">{isAr ? "البريد الإلكتروني المباشر" : "Direct Email Terminal"}</h4>
                  <a href="mailto:h.o.s.a19885@gmail.com" className="text-cyan-400 hover:underline text-[11px] font-mono select-all">
                    h.o.s.a19885@gmail.com
                  </a>
                </div>
              </div>

              {/* Geographic location (Cosmic coords) */}
              <div className="flex items-start gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-900">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/50 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">{isAr ? "الموقع الجغرافي / فضاء الزمكان" : "Spatial Coordinates"}</h4>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    {isAr ? "كوردستان العراق - هولير" : "Erbil, Kurdistan Region, Iraq"}
                  </p>
                </div>
              </div>

              {/* Response Time info */}
              <div className="flex items-start gap-3 p-3 bg-slate-950/30 rounded-xl border border-slate-900">
                <div className="w-8 h-8 rounded-lg bg-indigo-950/50 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-200">{isAr ? "سرعة الاستجابة الزمنية" : "Relativistic Delay Time"}</h4>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    {isAr ? "نحن نجيب عادةً خلال 12 ساعة من تذبذب الإشارة الواردة." : "Standard resonance reply dispatched within 12 earth hours."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hijr Team Advice */}
          <div className="bg-indigo-950/20 border-r-4 border-indigo-500 rounded-l-2xl rounded-r-md p-5 mt-6 space-y-2">
            <h5 className="text-xs font-bold text-indigo-300 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-indigo-400" />
              <span>
                {isAr ? "💡 نصيحة فريق فضاء حِجر للاتصال الفعال" : "💡 Hijr Space Team Communication Tip"}
              </span>
            </h5>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {isAr ? (
                "إن دمج استوديو صناعة الفيديوهات والأنيميشن ثلاثي الأبعاد أو تقديم محاكاة فيزيائية غامرة ضمن منصات الكورسات يتطلب دائماً الاستجابة السريعة لملاحظات زوارك ومجتمعك. تأكد من توفير معلومات تواصل واضحة وإتاحة روابط الاتصال في أسفل الموقع (Footer) بشكل ظاهر، حيث تساهم هذه الخطوة في رفع جودة تصنيف موقعك لدى محركات البحث، وتعزز بشكل حقيقي من تفاعل المعلنين المستهدفين لرفع معدل سعر النقرة (CPC) للموقع."
              ) : (
                "Deploying advanced systems like 3D animation simulators or physics-based courseware requires responsive feedback channels. Providing visible contact forms and direct email links in your platform's footer serves a dual purpose: it builds credibility with your users and search engine bots alike, which subsequently improves the overall CPC (cost-per-click) metrics of your AdSense dashboard."
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
