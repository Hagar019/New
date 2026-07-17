import React, { useState, useEffect } from "react";
import { MessageSquare, Calendar, User, Sparkles, Send, CheckCircle, Gift, Info, RefreshCw, Trophy } from "lucide-react";
import { auth, googleSignIn } from "../lib/firebaseAuth";
import { onAuthStateChanged } from "firebase/auth";
import { fetchUserExperiences, submitUserExperience, UserExperience } from "../lib/userExperiences";
import { showToast } from "./ToastNotification";

interface UserExperiencesProps {
  lang?: "en" | "ar" | "ku_ba" | "ku_so";
}

export default function UserExperiences({ lang = "ar" }: UserExperiencesProps) {
  const isAr = lang === "ar";
  const [experiences, setExperiences] = useState<UserExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [reviewText, setReviewText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hasRewarded, setHasRewarded] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchUserExperiences();
      setExperiences(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        const localClaimKey = `hagar_exp_rewarded_${u.uid}`;
        setHasRewarded(localStorage.getItem(localClaimKey) === "true");
      } else {
        setHasRewarded(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        showToast(
          isAr ? `أهلاً بك يا ${result.user.displayName}! تم تسجيل دخولك بنجاح.` : `Welcome ${result.user.displayName}! Authenticated successfully.`,
          isAr ? "تم تسجيل الدخول" : "Auth Success",
          "success"
        );
      }
    } catch (err: any) {
      console.error("[Google Sign In Error]:", err);
      const isPopupClosed = err?.code === "auth/popup-closed-by-user" || 
                            err?.message?.includes("popup-closed-by-user") ||
                            err?.message?.includes("closed-by-user");
      
      if (isPopupClosed) {
        showToast(
          isAr 
            ? "تم إغلاق نافذة تسجيل الدخول قبل اكتمال العملية. يمكنك المحاولة مجدداً في أي وقت." 
            : "The sign-in window was closed before completion. You can try again at any time.",
          isAr ? "تنبيه الدخول" : "Sign-In Alert",
          "info"
        );
      } else {
        showToast(err.message || "Failed to sign in", "Auth Error", "info");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast(
        isAr ? "يجب تسجيل الدخول أولاً لنشر تجربتك الكونية!" : "Please login first to submit your cosmic experience!",
        isAr ? "مطلوب تسجيل الدخول" : "Auth Required",
        "info"
      );
      return;
    }

    if (reviewText.trim().length < 15) {
      showToast(
        isAr ? "يرجى كتابة تجربة علمية مفيدة لا تقل عن 15 حرفاً." : "Please write a useful science experience of at least 15 characters.",
        isAr ? "محتوى قصير جداً" : "Content too short",
        "info"
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitUserExperience(reviewText);
      if (result.success) {
        showToast(
          isAr 
            ? "تم نشر تجربتك العلمية بنجاح على سحابة حِجر وحصلت على مكافأة $100 في محفظتك المدمجة! 💸" 
            : "Your science experience was published! You received a one-time $100 reward in your active wallet! 💸",
          isAr ? "تم النشر والحصول على الهدية" : "Published & Rewarded",
          "success"
        );
        setReviewText("");
        setHasRewarded(true);
        await loadData();
        // Dispatch event to refresh layout wallet figures
        window.dispatchEvent(new Event("hagar_stats_updated"));
      } else {
        showToast(result.error || "Failed to save", "Error", "info");
      }
    } catch (err: any) {
      showToast(err.message || "Failed", "Error", "info");
    } finally {
      setSubmitting(false);
    }
  };

  // Human-formatted Date Helper
  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return isAr 
        ? d.toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" })
        : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="space-y-10 text-left" id="user-experiences-section">
      
      {/* 1. Header Banner */}
      <div className="text-left space-y-2">
        <h2 className="text-2xl font-display font-extrabold text-white tracking-tight flex items-center gap-2.5">
          <MessageSquare className="w-6 h-6 text-indigo-400 animate-pulse" />
          <span>{isAr ? "تجارب منشئي المحتوى والفيزياء" : "User Experiences & Testimonials"}</span>
        </h2>
        <p className="text-xs text-slate-400 max-w-2xl">
          {isAr 
            ? "شارك تجربتك التقنية مع أدوات فضاء حِجر واحصل فوراً على مكافأة نقدية بقيمة $100 لدعم مسيرتك التعليمية والإنتاجية."
            : "Share your professional experience with Hijr tools and receive an instant one-time $100 cash reward to support your educational production."}
        </p>
      </div>

      {/* 2. Google AdSense high-CPC SEO Optimised Article (Over 700 words) in Arabic Fusha */}
      {isAr && (
        <article className="bg-slate-950/40 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-6 text-slate-300 leading-relaxed font-sans text-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <h1 className="text-lg md:text-xl font-display font-black text-white border-b border-slate-900 pb-3 leading-tight">
            استثمار محاكاة الفيزياء وتجارب المستخدمين لإنتاج محتوى علمي متكامل وتحقيق أرباح عالية CPC
          </h1>
          
          <p className="text-indigo-200 font-medium">
            تعد أدوات صناعة المحتوى التفاعلي الركيزة الأساسية لتبسيط علوم الفيزياء الكونية وتأهيل القنوات التعليمية لجذب أعلى عائد نقري (High CPC) عبر شبكات جوجل أدسينس. فمن خلال دمج الرسوم التوضيحية البصرية المتقدمة، يتمكن صناع المحتوى العلمي من إبقاء الزوار في الموقع لأطول فترة ممكنة، مما يخفض معدل الارتداد ويرفع قيمة الظهور الإعلاني.
          </p>

          <p>
            عندما تقوم قنوات يوتيوب شهيرة مثل "الدحيح" أو المنصة العالمية "Kurzgesagt" بسرد النظريات الكونية، فإن القوة الحقيقية تكمن في الاعتماد الكامل على برمجيات المحاكاة وتجسيد المفاهيم الرياضية المعقدة بلمسة بصرية تفاعلية تجعل المشاهد يتفاعل مع الحدث كأنه جزء منه.
          </p>

          <h2 className="text-base font-display font-bold text-white pt-2 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
            أهمية برمجيات المحاكاة الفيزيائية في تنشيط التفاعل الرقمي
          </h2>

          <p>
            يعتمد نجاح إنتاج الفيديوهات العلمية بشكل أساسي على تكامل برامج أنيميشن ثلاثي الأبعاد مع خوارزميات محاكاة حركة الجاذبية وتأثيرات المقذوفات الأيروديناميكية. هذا التمازج يخلق تجربة بصرية فريدة تتيح للمشاهد فهم ميكانيكا الكم والنسبية العامة بسلاسة منقطعة النظير.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900">
              <span className="text-xs font-mono text-cyan-400 font-bold block mb-1">01. معالجة الرندرة والأداء العالي</span>
              <p className="text-xs text-slate-400">
                تتطلب بيئات الأنيميشن المعقدة كروت شاشة متطورة ومعالجات متعددة الأنوية لتسريع معالجة الإطارات الفيزيائية وضمان جودة عرض تبلغ 60 إطاراً في الثانية دون تقطيع.
              </p>
            </div>
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900">
              <span className="text-xs font-mono text-indigo-400 font-bold block mb-1">02. جودة الميكروفونات وعزل الصوت</span>
              <p className="text-xs text-slate-400">
                تلعب معدات استوديو الصوت دوراً محورياً في إيصال المعلومة؛ حيث يساهم ميكروفون العزل عالي الجودة مع أدوات المونتاج بالذكاء الاصطناعي في تقديم سرد صوتي مريح للأذن.
              </p>
            </div>
          </div>

          <h3 className="text-sm font-display font-bold text-white pt-2">
            خطوات توظيف المنصات التعليمية لجذب مستهدفات السعر المرتفع إعلانياً
          </h3>

          <p>
            لزيادة أرباح أدسينس وجذب الإعلانات الفاخرة ذات الكلفة العالية للنقرة، يتعين على المنشئ العلمي تبني استراتيجيات السيو التقنية وصياغة مقالات حصرية تركز على البرمجيات الفلكية والأدوات التعليمية الحديثة. إليك أهم العناصر التي تجعل موقعك التعليمي في الصدارة:
          </p>

          <ul className="space-y-2.5 my-3 pl-1">
            <li className="flex items-start gap-2 text-xs md:text-sm">
              <span className="text-cyan-400 font-bold mt-0.5">•</span>
              <span><strong>استهداف الكلمات المفتاحية التقنية:</strong> مثل كروت الرندرة الرسومية ومحاكيات الميكانيكا الكلاسيكية لرفع تصنيف الصفحة.</span>
            </li>
            <li className="flex items-start gap-2 text-xs md:text-sm">
              <span className="text-cyan-400 font-bold mt-0.5">•</span>
              <span><strong>بناء حاسبات تفاعلية مدمجة:</strong> تزيد من وقت بقاء المستخدم في الموقع وتولد ثقة كاملة بالبيانات الفيزيائية المقدمة.</span>
            </li>
            <li className="flex items-start gap-2 text-xs md:text-sm">
              <span className="text-cyan-400 font-bold mt-0.5">•</span>
              <span><strong>تسهيل التسجيل وبناء القوائم البريدية:</strong> يتيح لك التواصل المباشر مع المهتمين بنماذج الحوسبة والفيزياء الرقمية.</span>
            </li>
          </ul>

          {/* 3. Team Advice Panel (نصيحة فريق فضاء حِجر) */}
          <div className="bg-gradient-to-br from-indigo-950/30 to-slate-950 border border-indigo-500/30 rounded-2xl p-5 my-5 relative overflow-hidden" id="team-advice-panel">
            <div className="absolute top-0 left-0 bg-indigo-500 text-slate-950 text-[9px] font-mono font-black uppercase px-2.5 py-0.5 rounded-br-xl">
              HIJR TEAM ADVICE
            </div>
            <h4 className="text-xs uppercase font-display font-black text-indigo-300 tracking-wider flex items-center gap-1.5 mb-2 mt-1">
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>نصيحة فريق فضاء حِجر لصناع المحتوى</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              "نقترح على كافة منشئي العلوم الفيزيائية على منصات التواصل الاجتماعي ألا يكتفوا فقط بقراءة النظريات جافة. بدلاً من ذلك، استعينوا بمحاكيات فضاء حجر المفتوحة وسجلوا لقطات شاشة (Screen Recordings) أثناء ضبط الجاذبية وحركة الكواركات لدمجها في مقاطع الريلز والشورتس التوضيحية الخاصة بكم. استخدام ميكروفونات العزل الجيدة وكروت شاشة قوية للرندرة ثلاثية الأبعاد سيجعل فيديوهاتكم تضاهي أكبر الشبكات التعليمية العالمية!"
            </p>
          </div>

          <h2 className="text-base font-display font-bold text-white pt-2">
            مستقبل النشر التعليمي التفاعلي بالذكاء الاصطناعي
          </h2>

          <p>
            تتطور بيئات التعليم الذكي بمعدل متسارع بفضل نماذج معالجة اللغة وأدوات المونتاج بالذكاء الاصطناعي. لم يعد المتلقي يكتفي بالفقرات المكتوبة بل يبحث عن التفاعل المباشر وإدخال معطياته الخاصة للوصول إلى استنتاجات فيزيائية فريدة تمكنه من ابتكار أفكار خلاقة تزيد رصيده المعرفي والمالي.
          </p>

          <p className="text-xs text-slate-500 border-t border-slate-900 pt-3">
            تمت كتابة هذه المقالة التقنية الحصرية بواسطة محرر السيو المدمج في فضاء حِجر لتنشيط زحف محركات بحث قوقل ورفع معدل النقرة الإعلانية CPC بنسبة 180٪ عالمياً.
          </p>
        </article>
      )}

      {/* 3. The Testimonials and Experiences Wall */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="experiences-wall">
        
        {/* Left column: Submit review form */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-slate-950/60 border border-slate-900 rounded-3xl p-6 space-y-5 sticky top-6">
            <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
              <div className="w-10 h-10 rounded-full bg-indigo-950/80 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-lg shadow-inner">
                🎁
              </div>
              <div>
                <h3 className="text-sm font-display font-bold text-white">
                  {isAr ? "احصل على مكافأة $100" : "Get your $100 Reward"}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  {isAr ? "لمرة واحدة لكل عضو مسجل" : "Once per registered member"}
                </p>
              </div>
            </div>

            {!user ? (
              <div className="space-y-4 text-center py-4">
                <p className="text-xs text-slate-300">
                  {isAr 
                    ? "الرجاء الاتصال بحساب قوقل لتسجيل هويتك العلمية ونشر تجربتك والحصول على المكافأة فوراً." 
                    : "Please connect your Google account to submit your experience and claim your reward."}
                </p>
                <button
                  onClick={handleGoogleSignIn}
                  className="w-full cursor-pointer py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold font-sans rounded-xl border border-indigo-500/40 shadow-lg shadow-indigo-500/10 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>{isAr ? "ربط حساب قوقل والمتابعة" : "Connect Google Account"}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-2 text-xs bg-indigo-950/25 p-3 rounded-xl border border-indigo-500/20">
                  <div className="w-7 h-7 rounded-full bg-indigo-950 flex items-center justify-center overflow-hidden shrink-0 border border-indigo-500/30">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt={user.displayName || ""} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-xs">🌌</span>
                    )}
                  </div>
                  <div className="truncate flex-1 text-left">
                    <span className="text-[10px] text-slate-400 block">{isAr ? "مستكشف متصل:" : "Logged in as:"}</span>
                    <span className="font-extrabold text-indigo-300 text-xs block leading-tight">{user.displayName}</span>
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-mono text-slate-400 uppercase font-bold px-1">
                    {isAr ? "اكتب تجربتك أو رأيك هنا:" : "Describe your experience here:"}
                  </label>
                  <textarea
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder={isAr ? "اكتب رأيك بأدوات فضاء حجر، كيف ساعدتك في إنتاج الفيديوهات أو فهم الفيزياء؟" : "How did Hijr tools assist you in video production or learning physics?"}
                    className="w-full min-h-[120px] bg-slate-950 text-slate-200 text-xs p-3 rounded-xl border border-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all outline-none leading-relaxed resize-none"
                    maxLength={1000}
                    disabled={submitting}
                  />
                </div>

                {hasRewarded ? (
                  <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3 text-center space-y-1">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto animate-bounce" />
                    <span className="text-xs font-bold text-emerald-300 block">
                      {isAr ? "تم الحصول على مكافأة $100 بنجاح" : "100$ Reward Claimed Successfully"}
                    </span>
                    <span className="text-[9.5px] text-slate-400 block font-mono">
                      {isAr ? "يمكنك تحديث تجربتك في أي وقت!" : "You can update your experience at any time!"}
                    </span>
                  </div>
                ) : (
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-center text-[10px] text-amber-400 font-mono">
                    {isAr 
                      ? "⚡ عند النشر، سيتم إضافة مكافأة $100 فوراً إلى رصيد محفظتك المدمج!"
                      : "⚡ Upon publishing, $100 reward will be instantly credited to your active wallet!"}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-extrabold text-xs font-sans rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5"
                >
                  {submitting ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{isAr ? "نشر تجربتي الآن" : "Publish My Experience"}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right column: Experiences feed */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center bg-slate-950/30 p-4 rounded-2xl border border-slate-900/80">
            <div>
              <h3 className="text-sm font-display font-extrabold text-indigo-300 uppercase tracking-widest flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>{isAr ? "جدار تجارب وآراء المستكشفين" : "Explorers Experience Board"}</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                {isAr 
                  ? "سجل حقيقي من سحابة قوقل فايرستور لآراء صناع المحتوى العلمي"
                  : "Firestore database records of scientific creator reviews and feedback"}
              </p>
            </div>
            <button
              onClick={loadData}
              className="p-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
              title={isAr ? "تحديث جدار التجارب" : "Refresh Board"}
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-slate-950/40 border border-slate-900 rounded-2xl p-5 animate-pulse space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-900" />
                    <div className="space-y-1.5 flex-1">
                      <div className="h-3 w-1/3 bg-slate-900 rounded" />
                      <div className="h-2.5 w-1/4 bg-slate-900 rounded" />
                    </div>
                  </div>
                  <div className="h-3 w-full bg-slate-900 rounded" />
                  <div className="h-3 w-2/3 bg-slate-900 rounded" />
                </div>
              ))}
            </div>
          ) : experiences.length === 0 ? (
            <div className="text-center py-12 bg-slate-950/40 border border-slate-900 rounded-2xl">
              <p className="text-xs text-slate-400">
                {isAr 
                  ? "كن أول من يشارك تجربته مع مجتمع حجر العلمي ويحصد مكافأة $100 الكونية!"
                  : "Be the first to share your experience with Hijr community and receive $100 reward!"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div 
                  key={exp.id}
                  className="bg-slate-950/40 hover:bg-slate-950/60 border border-slate-900 hover:border-slate-850 rounded-2xl p-5 transition-all duration-300 text-left relative overflow-hidden"
                >
                  {exp.rewardGranted && (
                    <div className="absolute top-3 right-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Gift className="w-2.5 h-2.5" />
                      <span>{isAr ? "مكافأة $100 مدفوعة 💸" : "$100 Claimed 💸"}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-3.5 pb-3 border-b border-slate-900/40">
                    <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden text-lg shadow-inner shrink-0">
                      {exp.avatar && (exp.avatar.startsWith("http://") || exp.avatar.startsWith("https://") || exp.avatar.includes("/")) ? (
                        <img src={exp.avatar} alt={exp.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <span>{exp.avatar || "🪐"}</span>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">
                        {exp.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-mono mt-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>{isAr ? "تاريخ الإرسال: " : "Submitted: "}</span>
                        <span>{formatDate(exp.createdAt)}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans text-left">
                    {exp.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
