import React from "react";
import { Shield, Lock, Eye, FileText, CheckCircle } from "lucide-react";
import { Language } from "../translations";

interface PrivacyPolicyProps {
  lang: Language;
}

export default function PrivacyPolicy({ lang }: PrivacyPolicyProps) {
  const isAr = lang === "ar";
  const isKurdish = lang === "ku_ba" || lang === "ku_so";

  return (
    <div className="cosmic-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-8 animate-fade-in text-slate-200" id="privacy-policy-view" dir={isAr || isKurdish ? "rtl" : "ltr"}>
      {/* Header section */}
      <div className="border-b border-slate-800/80 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-indigo-950/60 text-indigo-400 text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border border-indigo-500/20">
            <Shield className="w-3.5 h-3.5 animate-pulse" />
            <span>{isAr ? "الخصوصية والأمان" : "Privacy & Security"}</span>
          </div>
          <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">
            {isAr ? "سياسة الخصوصية وملفات تعريف الارتباط" : "Privacy Policy & Cookies"}
          </h2>
          <p className="text-xs text-slate-400">
            {isAr 
              ? "وثيقة معتمدة ومتوافقة تماماً مع شروط ومتطلبات جوجل أدسنس (Google AdSense) وسياسات الخصوصية العالمية."
              : "Certified document fully compliant with Google AdSense requirements and global privacy regulations."}
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 bg-slate-950/40 px-3 py-1.5 rounded-lg border border-slate-900/60 shrink-0 self-start md:self-center">
          {isAr ? "آخر تحديث: يوليو 2026" : "Last Updated: July 2026"}
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6 text-xs leading-relaxed text-slate-300">
        
        {/* Paragraph 1: Intro */}
        <p>
          {isAr ? (
            "مرحباً بك في منصة فضاء حِجر للفيزياء (Hijr Physics Space). نحن نولي اهتماماً كبيراً لخصوصية زوارنا ومستخدمينا. تهدف هذه الاتفاقية إلى توضيح نوعية البيانات الشخصية التي نجمعها وكيفية معالجتها لتقديم تجربة تعليمية برمجية تفاعلية فائقة تشمل المحاكاة الفيزيائية وتصميم الرسوم المتحركة والأنيميشن ثلاثي الأبعاد."
          ) : (
            "Welcome to Hijr Physics Space. We hold your privacy in the highest regard. This Privacy Policy documents the types of personal data we collect and process to provide an outstanding educational and programming simulator experience, including physics simulations, interactive calculators, and 3D animations."
          )}
        </p>

        {/* AdSense Compliance Block */}
        <div className="bg-indigo-950/15 border border-indigo-500/20 rounded-2xl p-5 space-y-3">
          <h4 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
            <Lock className="w-4 h-4 text-indigo-400" />
            <span>{isAr ? "متطلبات جوجل أدسنس وملفات تعريف الارتباط (AdSense & Cookies)" : "Google AdSense & DoubleClick DART Cookies"}</span>
          </h4>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {isAr ? (
              "• تستخدم شركات الإعلانات الخارجية، وعلى رأسها شركة جوجل (Google)، ملفات تعريف الارتباط (Cookies) لخدمة وعرض الإعلانات المخصصة بناءً على زيارات المستخدم السابقة لمنصتنا ومواقع الويب الأخرى على الإنترنت."
            ) : (
              "• Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to our website or other websites on the internet."
            )}
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {isAr ? (
              "• استخدام جوجل لملف تعريف الارتباط DART يُمكّنها ومشركيها من عرض الإعلانات المناسبة لاهتمامات مستخدمينا بناءً على زيارتهم لموقعنا والمواقع الأخرى."
            ) : (
              "• Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our sites and/or other sites on the Internet."
            )}
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {isAr ? (
              "• يمكن للمستخدمين إلغاء تفعيل استخدام الإعلانات المخصصة عبر زيارة إعدادات الإعلانات في حساباتهم على جوجل من خلال الرابط الرسمي لخصوصية إعلانات جوجل."
            ) : (
              "• Users may opt out of personalized advertising by visiting Google's Ad Settings."
            )}
          </p>
        </div>

        {/* Detailed Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          
          <div className="space-y-2 bg-slate-950/20 p-4 rounded-xl border border-slate-900">
            <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
              <span className="text-indigo-400">01.</span>
              {isAr ? "البيانات التي نجمعها" : "Information We Collect"}
            </h5>
            <p className="text-slate-400 leading-relaxed">
              {isAr ? (
                "نقوم بجمع معلومات تسجيل الدخول الاختيارية عبر جوجل وحسابات فيسبوك لتوفير مزامنة سحابية لبيانات الحساب ومستكشف المحاكاة الفيزيائية. كما نجمع بيانات الاستخدام التقنية مثل إحصائيات المعالجة والرندرة وسرعة كروت الشاشة لتهيئة الألعاب التعليمية والأنيميشن ثلاثي الأبعاد."
              ) : (
                "We collect optional authentication details (via Google Auth) to synchronize progress across active devices. We also monitor technical telemetry such as simulation logs, 3D rendering speeds, and viewport capacities to optimize performance."
              )}
            </p>
          </div>

          <div className="space-y-2 bg-slate-950/20 p-4 rounded-xl border border-slate-900">
            <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
              <span className="text-indigo-400">02.</span>
              {isAr ? "ملفات سجلات النظام" : "Log Files"}
            </h5>
            <p className="text-slate-400 leading-relaxed">
              {isAr ? (
                "مثل معظم خوادم الويب القياسية، يستخدم فضاء حِجر ملفات السجلات لتحليل الاتجاهات وإدارة المنصة. وتشمل هذه الملفات: عناوين بروتوكول الإنترنت (IP)، نوع المتصفح، مزود خدمة الإنترنت (ISP)، طابع الوقت والتاريخ، ومعدل النقرات لتحسين توزيع منصات الكورسات الفيزيائية الفخمة."
              ) : (
                "Like standard web applications, we maintain system log files. This includes IP addresses, browser types, Internet Service Providers (ISP), date/time stamps, and referral paths to study trends, secure the servers, and manage high-CPC ad metrics."
              )}
            </p>
          </div>

          <div className="space-y-2 bg-slate-950/20 p-4 rounded-xl border border-slate-900">
            <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
              <span className="text-indigo-400">03.</span>
              {isAr ? "حقوق المستخدم والتحكم" : "User Control & Choices"}
            </h5>
            <p className="text-slate-400 leading-relaxed">
              {isAr ? (
                "يمكنك دائماً إيقاف عمل ملفات الكوكيز من خلال إعدادات متصفحك بشكل كامل، أو تعديل تفضيلات تخزين البيانات المحلية من لوحة تحكم الخصوصية المتاحة في المنصة، كما نمنحك الخيار الكامل لحذف كامل حسابك وبياناتك المسجلة بضغطة زر واحدة."
              ) : (
                "You have absolute ownership of your profile. You can block or disable cookies entirely within your browser settings, manage localized data storage in our settings panel, or trigger a full account erasure anytime you desire."
              )}
            </p>
          </div>

          <div className="space-y-2 bg-slate-950/20 p-4 rounded-xl border border-slate-900">
            <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
              <span className="text-indigo-400">04.</span>
              {isAr ? "أمان البيانات وتشفيرها" : "Data Security & Shielding"}
            </h5>
            <p className="text-slate-400 leading-relaxed">
              {isAr ? (
                "نعتمد على بروتوكولات حماية متطورة وتشفير كمي سحابي متزامن عبر قواعد بيانات جوجل النارية (Firestore) لحماية بياناتك من أي وصول غير مصرح به. كما نقوم بمراجعة دورية لشهادات الأمان والتأكد من تفعيل الاتصال المشفر بشكل دائم."
              ) : (
                "We implement robust server-side security architectures combined with Google Cloud infrastructure and Firestore rules to prevent unauthorized data access, maintaining a safe, encrypted environment."
              )}
            </p>
          </div>

        </div>

        {/* Team Opinion Block (Fadaa Hijr Advice) */}
        <div className="bg-indigo-950/20 border-l-4 border-cyan-500 rounded-r-2xl rounded-l-md p-5 mt-6 space-y-2">
          <h5 className="text-xs font-bold text-cyan-400 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-cyan-400" />
            <span>
              {isAr ? "💡 نصيحة فريق فضاء حِجر لشركاء صناعة المحتوى" : "💡 Hijr Space Team Advice for Educational Creators"}
            </span>
          </h5>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {isAr ? (
              "يؤكد خبراؤنا على أهمية نشر وثيقة سياسة خصوصية واضحة ومكشوفة لزوار موقعك ومحركات البحث. إن امتلاك صفحة خصوصية متكاملة ليس مجرد تلبية لشروط Google AdSense الصارمة وقبول تفعيل الأرباح فحسب، بل هو الأساس المتين لبناء علاقة ثقة راسخة مع المتابع المكتشف. عند إعداد قنوات الكورسات أو المنصات التفاعلية التي تدمج ميزات مثل الأنيميشن ثلاثي الأبعاد أو محاكاة فيزيائية، فإن شرحك الواضح لكيفية معالجة المدخلات يضاعف ثقة المعلنين، مما ينعكس طردياً على رفع سعر النقرة (CPC) للموقع وحملاتك الإعلانية."
            ) : (
              "Publishing a clear and comprehensive Privacy Policy is not just a regulatory checklist for Google AdSense; it is the fundamental cornerstone of trust between creators and viewers. When deploying interactive physical engines, explaining exactly how technical diagnostics (such as graphics card capacity, audio settings, or touch interactions) are handled boosts credibility, driving up advertiser confidence and overall platform CPC metrics."
            )}
          </p>
        </div>

        {/* Conclusion statement */}
        <p className="text-[10px] text-slate-500 text-center pt-4 border-t border-slate-900">
          {isAr ? (
            "باستخدامك لمنصة فضاء حِجر للفيزياء، فإنك توافق بشكل كامل على سياسة الخصوصية الموضحة أعلاه. وإذا كان لديك أي استفسار، يرجى عدم التردد في مراسلتنا فوراً عبر صفحة اتصل بنا."
          ) : (
            "By utilizing Hijr Physics Space, you hereby consent to our Privacy Policy and agree to its terms. If you have any inquiries regarding data usage, please contact us directly."
          )}
        </p>

      </div>
    </div>
  );
}
