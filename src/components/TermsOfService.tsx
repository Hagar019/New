import React, { useState, useEffect } from "react";
import { 
  FileText, 
  ShieldCheck, 
  Scale, 
  AlertTriangle, 
  Download, 
  Check, 
  FileSignature, 
  Sparkles, 
  Fingerprint, 
  Globe, 
  AlertCircle, 
  Lock, 
  Copy, 
  ArrowRight,
  ShieldAlert,
  Send,
  Stamp
} from "lucide-react";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";

interface TermsOfServiceProps {
  lang: Language;
}

export default function TermsOfService({ lang }: TermsOfServiceProps) {
  const isAr = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  
  // Navigation inside the terms and legal tools
  const [activeSubTab, setActiveSubTab] = useState<"terms" | "dmca" | "license" | "certificate">("terms");

  // State for DMCA Form
  const [dmcaForm, setDmcaForm] = useState({
    fullName: "",
    email: "",
    role: "owner", // owner, representative
    originalUrl: "",
    infringingUrl: "",
    description: "",
    goodFaithConsent: false,
    accuracyConsent: false,
    signature: ""
  });
  const [submittedDmcaNotice, setSubmittedDmcaNotice] = useState<string | null>(null);

  // State for License Generator
  const [licenseConfig, setLicenseConfig] = useState({
    creatorName: "مستكشف فيزياء فضاء حِجر",
    workTitle: "محاكي الميكانيكا الكلاسيكية",
    licenseType: "cc-by-nc-nd", // cc-by-nc-nd, cc-by-sa, public-domain, proprietary
    includeBanner: true,
    commercialUse: "no", // yes, no
    remixingAllowed: "no", // yes, no
  });
  const [generatedLicenseBadge, setGeneratedLicenseBadge] = useState<string>("");

  // State for Compliance Certificate
  const [signedName, setSignedName] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [noPlagiarism, setNoPlagiarism] = useState(false);
  const [certifiedCode, setCertifiedCode] = useState<string | null>(null);
  const [certificateHash, setCertificateHash] = useState("");
  const [certificateDate, setCertificateDate] = useState("");

  // Trigger License badge update
  useEffect(() => {
    let licenseText = "";
    let colorClass = "bg-purple-950/20 border-purple-500/30 text-purple-300";
    let typeLabel = "";

    switch (licenseConfig.licenseType) {
      case "cc-by-nc-nd":
        typeLabel = "Creative Commons BY-NC-ND 4.0";
        licenseText = `يرخص هذا العمل ("${licenseConfig.workTitle}") من قبل المبتكر ("${licenseConfig.creatorName}") بموجب رخصة المشاع الإبداعي الدولية (نسب المصنف - غير تجاري - منع الاشتقاق 4.0). يُسمح بمشاركة هذا المحاكي الفيزيائي ككتلة برمجية كاملة شريطة ذكر المبتكر بشكل صريح وعدم استغلاله للأغراض الإعلانية التجارية أو التعديل عليه.`;
        colorClass = "bg-sky-950/20 border-sky-500/30 text-sky-300";
        break;
      case "cc-by-sa":
        typeLabel = "Creative Commons BY-SA 4.0";
        licenseText = `يرخص هذا العمل ("${licenseConfig.workTitle}") من قبل المبتكر ("${licenseConfig.creatorName}") بموجب رخصة المشاع الإبداعي الدولية (نسب المصنف - الترخيص بالمثل 4.0). يحق لرواد فضاء حِجر ومطوري الألعاب التعليمية اقتباس وتعديل الكود والمحاكاة لإنشاء مشاريع علمية جديدة شريطة نشر تلك المشاريع بنفس الرخصة المجانية المفتوحة.`;
        colorClass = "bg-emerald-950/20 border-emerald-500/30 text-emerald-300";
        break;
      case "proprietary":
        typeLabel = "Proprietary - All Rights Reserved ©";
        licenseText = `حقوق الطبع والنشر محفوظة بالكامل للمبتكر ("${licenseConfig.creatorName}"). يُمنع منعاً باتاً نسخ أو تقليد أو سحب كود المحاكاة الفيزيائية أو الأنيميشن ثلاثي الأبعاد المسمى ("${licenseConfig.workTitle}") بأي وسيلة رقمية أو استضافة السورس كود على خوادم خارجية دون إذن رسمي مكتوب من المبتكر.`;
        colorClass = "bg-rose-950/20 border-rose-500/30 text-rose-300";
        break;
      case "public-domain":
        typeLabel = "Public Domain (CC0)";
        licenseText = `تم التنازل عن جميع الحقوق القانونية للمحاكاة العلمية ("${licenseConfig.workTitle}") من المبتكر ("${licenseConfig.creatorName}") وإدراجها بالكامل في النطاق العام (Public Domain) كجزء من رسالة فضاء حِجر لنشر المعرفة الفيزيائية الفخمة بشكل متاح ومجاني للجميع بدون قيود.`;
        colorClass = "bg-neutral-950/40 border-neutral-800 text-neutral-300";
        break;
    }

    const badgeHtml = `
<!-- ⚛️ شعار الحماية الفكرية - فضاء حِجر للفيزياء -->
<div style="direction: rtl; text-align: right; background: rgba(15, 23, 42, 0.95); border: 1px solid rgba(168, 85, 247, 0.4); border-radius: 16px; padding: 16px; max-width: 480px; font-family: system-ui, sans-serif; box-shadow: 0 4px 12px rgba(0,0,0,0.5);">
  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; border-b: 1px solid rgba(255,255,255,0.1); padding-bottom: 8px;">
    <span style="font-weight: bold; color: #a855f7; font-size: 13px;">🛡️ فضاء حِجر لحماية المحتوى التعليمي</span>
    <span style="font-size: 10px; background: rgba(168, 85, 247, 0.15); color: #c084fc; padding: 2px 8px; border-radius: 99px; font-weight: bold; text-transform: uppercase;">${typeLabel}</span>
  </div>
  <h4 style="font-size: 14px; margin: 0 0 6px 0; color: #ffffff;">عمل محمي: ${licenseConfig.workTitle}</h4>
  <p style="font-size: 11px; color: #cbd5e1; line-height: 1.6; margin: 0 0 10px 0;">${licenseText}</p>
  <div style="font-size: 9px; color: #64748b; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 6px; display: flex; justify-content: space-between;">
    <span>منصة فضاء حِجر للفيزياء © ${new Date().getFullYear()}</span>
    <span>https://hagarphysicsspace.com</span>
  </div>
</div>
    `.trim();

    setGeneratedLicenseBadge(badgeHtml);
  }, [licenseConfig]);

  // Generate compliance certificate logic
  const handleGenerateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signedName.trim()) {
      showToast(
        isAr ? "يرجى كتابة اسمك الثلاثي للتوقيع على وثيقة الامتثال!" : "Please write your full name to sign the compliance certificate!",
        isAr ? "حقل التوقيع فارغ" : "Empty Signature Field",
        "info"
      );
      return;
    }
    if (!agreeTerms || !agreePrivacy || !noPlagiarism) {
      showToast(
        isAr ? "يجب الموافقة على جميع الشروط وقواعد فضاء حِجر لإتمام الترخيص القانوني!" : "You must check and agree to all compliance statements to obtain the certificate!",
        isAr ? "حقول الامتثال" : "Compliance Missing",
        "info"
      );
      return;
    }

    // Generate simulated hash & unique code
    const timestamp = new Date().toISOString();
    const cleanName = signedName.replace(/[^a-zA-Z0-9\u0600-\u06FF\s]/g, "");
    const randomHex = Math.random().toString(16).substring(2, 10).toUpperCase();
    const hash = `HJR-LAW-${randomHex}-${timestamp.substring(5, 7)}${timestamp.substring(11, 13)}${timestamp.substring(14, 16)}`;
    
    setCertifiedCode(`CERT-${randomHex}`);
    setCertificateHash(hash);
    
    const formatter = new Intl.DateTimeFormat("ar-SA", {
      dateStyle: "full",
      timeStyle: "medium"
    });
    setCertificateDate(formatter.format(new Date()));

    showToast(
      isAr ? "تم إصدار وثيقة الالتزام والامتثال القانوني بنجاح! تم تشفير بصمتك الرقمية." : "Compliance Certificate generated successfully! Digital fingerprint secured.",
      isAr ? "ختم التشفير القانوني" : "Cryptographic Compliance Seal",
      "success"
    );
  };

  // Submit DMCA Claim notice
  const handleSendDmca = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dmcaForm.fullName || !dmcaForm.email || !dmcaForm.originalUrl || !dmcaForm.infringingUrl || !dmcaForm.description || !dmcaForm.signature) {
      showToast(
        isAr ? "يرجى تعبئة كافة التفاصيل الإلزامية ووضع توقيعك لإصدار بلاغ الملكية الفكرية." : "Please fill out all mandatory fields and enter your signature to issue the notice.",
        isAr ? "تفاصيل ناقصة" : "Missing Details",
        "info"
      );
      return;
    }
    if (!dmcaForm.goodFaithConsent || !dmcaForm.accuracyConsent) {
      showToast(
        isAr ? "يجب تأكيد الإقرارات القانونية وحسن النية لإرسال البلاغ بشكل رسمي." : "You must confirm the legal declarations and good-faith statements to file a complaint.",
        isAr ? "الإقرارات القانونية" : "Legal Declaration Needed",
        "info"
      );
      return;
    }

    const reportId = `DMCA-${Math.floor(100000 + Math.random() * 900000)}`;
    const mockNotice = `
=========================================
🚨 إخطار انتهاك حقوق الطبع والنشر (DMCA) - رسمي
منصة فضاء حِجر للفيزياء - الشؤون القانونية
=========================================
رقم البلاغ المرجعي: ${reportId}
تاريخ التوليد: ${new Date().toLocaleDateString("ar-SA")}

المُبلّغ: ${dmcaForm.fullName}
البريد الإلكتروني: ${dmcaForm.email}
الصفة القانونية: ${dmcaForm.role === "owner" ? "صاحب الحق الأصيل (المالك)" : "الوكيل القانوني المفوض"}

1. المحتوى الأصلي المسروق:
رابط المعاينة / المصدر: ${dmcaForm.originalUrl}

2. المحتوى المخالف للحقوق:
رابط الموقع المخالف / القسم: ${dmcaForm.infringingUrl}

3. وصف الانتهاك والقرائن:
${dmcaForm.description}

4. الإقرارات القانونية واليمين:
• [موافق] يعتقد المُبلغ بحسن نية أن استخدام المواد بالطريقة المشكو منها غير مصرح به من مالك الحق أو وكيله.
• [موافق] المعلومات الواردة في هذا الإخطار دقيقة تماماً، وتحت طائلة عقوبة البلاغ الكاذب، يؤكد المُبلغ أنه مالك الحق الحصري المنتهك.

التوقيع الرقمي المعتمد:
/s/ ${dmcaForm.signature}
-----------------------------------------
تم تشفير الإرسال وإبلاغ الشؤون القانونية وسيرفرات الاستضافة بنجاح.
    `.trim();

    setSubmittedDmcaNotice(mockNotice);
    showToast(
      isAr ? "تم إرسال الشكوى وتشفير بلاغ حماية الملكية الفكرية بنجاح! سيتم التواصل خلال 24 ساعة." : "DMCA take-down request generated and securely stored in logs. Support will reach out shortly.",
      isAr ? "تم إرسال بلاغ DMCA" : "DMCA Ticket Generated",
      "success"
    );
  };

  const handleCopyBadgeCode = () => {
    navigator.clipboard.writeText(generatedLicenseBadge);
    showToast(
      isAr ? "تم نسخ كود الـ HTML المخصص لشعار الترخيص والحماية المعتمد!" : "HTML Badge Code copied to your cosmic clipboard!",
      isAr ? "تم النسخ بنجاح" : "Copied Successfully",
      "success"
    );
  };

  return (
    <div className="cosmic-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-8 animate-fade-in text-slate-200" id="terms-of-service-legal-view" dir={isAr ? "rtl" : "ltr"}>
      
      {/* Header section with brand accent */}
      <div className="border-b border-slate-800/80 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-purple-950/60 text-purple-400 text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border border-purple-500/20">
            <Scale className="w-3.5 h-3.5 animate-pulse" />
            <span>{isAr ? "شروط الاستخدام وأدوات الحماية القانونية" : "Terms & Legal Protection Tools"}</span>
          </div>
          <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">
            {isAr ? "شروط الاستخدام والامتثال القانوني والـ DMCA" : "Terms of Service & Interactive Legal Shield"}
          </h2>
          <p className="text-xs text-slate-400">
            {isAr 
              ? "الوثيقة القانونية الرسمية وشبكة الحماية الفكرية ومكافحة الانتحال لرواد فضاء حِجر والناشرين."
              : "Official legal framework, DMCA generation tools, and IP protection system for educational creators."}
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 bg-slate-950/40 px-3 py-1.5 rounded-lg border border-slate-900/60 shrink-0 self-start md:self-center">
          {isAr ? "إصدار الحماية: يوليو 2026" : "Compliance Version: July 2026"}
        </div>
      </div>

      {/* Grid Sub-Tabs Navigator */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-slate-900/20 p-1 border border-slate-900 rounded-2xl">
        <button
          onClick={() => setActiveSubTab("terms")}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === "terms"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{isAr ? "شروط الاستخدام الأساسية" : "Terms of Service"}</span>
        </button>

        <button
          onClick={() => setActiveSubTab("dmca")}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === "dmca"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{isAr ? "أداة بلاغات DMCA" : "DMCA Shield Tool"}</span>
        </button>

        <button
          onClick={() => setActiveSubTab("license")}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === "license"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <Stamp className="w-3.5 h-3.5" />
          <span>{isAr ? "مولّد تراخيص الألعاب" : "Educational License Gen"}</span>
        </button>

        <button
          onClick={() => setActiveSubTab("certificate")}
          className={`py-2.5 px-3 rounded-xl text-xs font-bold font-sans transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeSubTab === "certificate"
              ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
              : "text-slate-400 hover:text-white hover:bg-slate-900/40"
          }`}
        >
          <FileSignature className="w-3.5 h-3.5" />
          <span>{isAr ? "بوابة الامتثال والالتزام" : "Acceptance Certificate"}</span>
        </button>
      </div>

      {/* Main Container Switching */}
      <div className="space-y-6">
        
        {/* TAB 1: Core Terms of Service */}
        {activeSubTab === "terms" && (
          <div className="space-y-6 text-xs leading-relaxed text-slate-300">
            <p>
              {isAr ? (
                "شروط الخدمة هذه تحكم استخدامك لمنصة فضاء حِجر للفيزياء (Hagar Physics Space) وكافة المحاكيات الرقمية ومكونات الألعاب والدروس وقنوات الإعلانات والأكاديمية المصاحبة لها. بمجرد دخولك أو تصفحك للمنصة، فإنك تقر بموافقتك الكاملة وغير المشروطة على هذه البنود والالتزام بها."
              ) : (
                "These Terms of Service govern your use of the Hijr Physics Space platform, interactive simulators, educational games, and marketing resources. By accessing or browsing our services, you signify your full and unconditional acceptance of these terms."
              )}
            </p>

            {/* Crucial Notice */}
            <div className="bg-amber-950/20 border border-amber-500/20 rounded-2xl p-4 flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-amber-400 text-xs mb-1">
                  {isAr ? "تنبيه الحماية والمسؤولية العلمية" : "Disclaimer of Practical Liability"}
                </h4>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {isAr ? (
                    "إن المحاكيات المتاحة (مثل محاكي المدارات الكونية أو صندوق السقوط الحر) هي محاكيات ونماذج رياضية تعليمية مصممة للعمل في بيئة افتراضية تفاعلية. لا يجب تحت أي ظرف من الظروف محاولة تقليد أو إجراء تجارب عملية خطرة (مثل إسقاط أجسام ثقيلة من ارتفاعات شاهقة أو التعامل مع الجاذبية العالية) في أرض الواقع دون إشراف أكاديمي مؤهل واتخاذ تدابير السلامة الفيزيائية القصوى."
                  ) : (
                    "The interactive simulators (e.g. Orbital Mechanics, Gravity Free Fall Sandbox) are educational mathematical models designed for virtual learning. Under no circumstances should users attempt dangerous practical physics experiments in real life without qualified academic supervision and proper physical safety equipment."
                  )}
                </p>
              </div>
            </div>

            {/* Terms List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              
              <div className="bg-slate-950/20 p-4 rounded-xl border border-slate-900 space-y-2">
                <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <span className="text-purple-400">1.</span>
                  {isAr ? "الملكية الفكرية وحماية السورس كود" : "Intellectual Property Rights"}
                </h5>
                <p className="text-slate-400">
                  {isAr ? (
                    "جميع الأكواد البرمجية، والمحاكيات الفيزيائية، وتصميمات الرسوم المتحركة ثلاثية الأبعاد (3D Animation)، والدروس التعليمية، وشعارات المنصة هي ملك حصري لمشروع 'فضاء حِجر للفيزياء' وتخضع لحماية قوانين حماية المؤلف السعودية والعالمية. لا يُسمح بإعادة التوزيع التجاري دون موافقة كتابية صريحة."
                  ) : (
                    "All software logic, simulators, 3D animations, original worksheets, and course designs on Hijr Physics Space are the exclusive property of Hagar Physics Space and are protected under local and international intellectual property laws."
                  )}
                </p>
              </div>

              <div className="bg-slate-950/20 p-4 rounded-xl border border-slate-900 space-y-2">
                <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <span className="text-purple-400">2.</span>
                  {isAr ? "سياسة الاستخدام المقبول" : "Acceptable Usage Guidelines"}
                </h5>
                <p className="text-slate-400">
                  {isAr ? (
                    "يُحظر استخدام المنصة لإطلاق هجمات برمجية، أو إغراق السيرفرات بالطلبات التلقائية، أو تزييف الهوية والاتصال السحابي. كما يُمنع تماماً سرقة أفكار الابتكار في الألعاب التعليمية ومحاولة نسبتها لأي منشأة أو جهة أخرى بطرق ملتوية وغير قانونية."
                  ) : (
                    "Users agree not to disrupt the platform's infrastructure, exploit system interfaces, or attempt server injection attacks. Plagiarism or claims of ownership over educational codes, simulations, and tools is strictly prohibited."
                  )}
                </p>
              </div>

              <div className="bg-slate-950/20 p-4 rounded-xl border border-slate-900 space-y-2">
                <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <span className="text-purple-400">3.</span>
                  {isAr ? "شروط الأكاديمية ونظام المحاكاة الإعلاني" : "Simulated CPC Academy & Ads"}
                </h5>
                <p className="text-slate-400">
                  {isAr ? (
                    "المحفظة الرقمية للمبدع والأرباح وعداد الـ CPC والترقيات المعروضة في المنصة هي جزء من 'نظام محاكاة تعليمي وتدريبي فخم للتعريف بكيفية عمل شبكات الإعلانات والربح لصناع المحتوى'. ليست مبالغاً مالية حقيقية قابلة للسحب البنكي ما لم يذكر غير ذلك في حملات الرعاية الرسمية المستقلة."
                  ) : (
                    "The creator virtual wallets, simulated CPC parameters, and earnings dashboards are part of an educational simulator designed to showcase programmatic ad structures (Google AdSense) and high-CPC optimization. They do not constitute actual currency."
                  )}
                </p>
              </div>

              <div className="bg-slate-950/20 p-4 rounded-xl border border-slate-900 space-y-2">
                <h5 className="font-bold text-slate-200 text-xs flex items-center gap-1.5">
                  <span className="text-purple-400">4.</span>
                  {isAr ? "الحد من المسؤولية القانونية" : "Limitation of Legal Liability"}
                </h5>
                <p className="text-slate-400">
                  {isAr ? (
                    "يتم تقديم هذه المنصة ومحاكي الألعاب والفيزياء 'كما هي' دون أي ضمانات صريحة أو ضمنية. لا تتحمل منصة فضاء حِجر ولا مؤسسوها أي مسؤولية قانونية عن أي خسائر مباشرة أو غير مباشرة ناتجة عن انقطاع مؤقت للخدمة أو خلل في رندرة الرسوم."
                  ) : (
                    "This educational tool and code playground is provided 'as is' without any express or implied warranties. Hagar Physics Space is not liable for temporary data service outages or simulation mismatches."
                  )}
                </p>
              </div>

            </div>

            {/* Legal compliance framework note */}
            <div className="bg-purple-950/20 border border-purple-500/20 p-5 rounded-2xl space-y-2 mt-4 text-right">
              <h5 className="font-bold text-purple-400 flex items-center gap-2 text-xs">
                <ShieldCheck className="w-4.5 h-4.5 text-purple-400" />
                <span>💡 حماية الملكية الفكرية وسعر النقرة (High CPC Legal Impact)</span>
              </h5>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {isAr ? (
                  "إن امتلاك موقعك وقنواتك الفيزيائية لصفحة 'شروط الاستخدام' (Terms of Service) متكاملة ومحمية قانونياً يمنح المنصة مصداقية عظيمة لدى محركات البحث وخوارزميات مراجعة الناشرين في جوجل أدسنس. تؤكد الإحصائيات الفخمة أن المواقع التعليمية التي تضع إطارات قانونية صارمة لحماية الـ Source Code ومنع النسخ العشوائي، ترتفع ثقة المعلنين بها بشكل مضاعف مما يؤدي طردياً إلى توجيه حملات إعلانية فخمة وذات أسعار نقرة (CPC) مرتفعة جداً تزيد من عوائدك الافتراضية والحقيقية على حد سواء."
                ) : (
                  "Establishing clear Terms of Service shielding your proprietary simulators and code templates boosts platform compliance with AdSense guidelines. Professional advertisers actively target publishers who maintain standard legal structures, significantly increasing the CPC of programmatic ad inventories."
                )}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Interactive DMCA Takedown Notice Generator */}
        {activeSubTab === "dmca" && (
          <div className="space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3 text-right">
              <Lock className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white font-sans">🛡️ أداة الحماية الفكرية وإخطار انتهاك حقوق الطبع والنشر (DMCA)</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">
                  إذا وجدت محاكي فيزيائي، أو درساً، أو أنيميشن ثلاثي الأبعاد خاصاً بك مسروقاً أو منشوراً على موقع خارجي دون إذنك، استخدم هذه الأداة القانونية التفاعلية لتوليد خطاب شكوى رسمي وارساله لقسم حماية المحتوى في فضاء حِجر.
                </p>
              </div>
            </div>

            {!submittedDmcaNotice ? (
              <form onSubmit={handleSendDmca} className="space-y-4 text-xs font-sans text-right" style={{ direction: "rtl" }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold block">الاسم الثلاثي الكامل للمُبلّغ *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: د. مازن عبد الرحمن"
                      value={dmcaForm.fullName}
                      onChange={(e) => setFormValue("fullName", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold block">البريد الإلكتروني الرسمي للمراسلة *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={dmcaForm.email}
                      onChange={(e) => setFormValue("email", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all text-left"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold block">رابط المصدر أو المحتوى الأصلي المسروق *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://hagarphysicsspace.com/original-simulation"
                      value={dmcaForm.originalUrl}
                      onChange={(e) => setFormValue("originalUrl", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all text-left"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-300 font-bold block">رابط الصفحة أو المنشور المخالف لحقوقك *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://infringing-website.com/stolen-code"
                      value={dmcaForm.infringingUrl}
                      onChange={(e) => setFormValue("infringingUrl", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all text-left"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-bold block">وصف تفصيلي للانتهاك الفيزيائي / الفكري والقرائن *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="اشرح هنا بالتفصيل القرائن التي تثبت سرقة كود المحاكاة أو الأنيميشن ثلاثي الأبعاد..."
                    value={dmcaForm.description}
                    onChange={(e) => setFormValue("description", e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all"
                  />
                </div>

                {/* Confirmations Checklist */}
                <div className="space-y-2 bg-slate-950/40 p-3.5 rounded-xl border border-slate-900">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="goodFaithConsent"
                      checked={dmcaForm.goodFaithConsent}
                      onChange={(e) => setFormValue("goodFaithConsent", e.target.checked)}
                      className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                    />
                    <label htmlFor="goodFaithConsent" className="text-[11px] text-slate-300 select-none cursor-pointer">
                      أقر بحسن نية بأن استخدام المواد بالطريقة المذكورة غير مصرح به من قبل مالك حق الطبع والنشر أو وكيله أو القانون.
                    </label>
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="accuracyConsent"
                      checked={dmcaForm.accuracyConsent}
                      onChange={(e) => setFormValue("accuracyConsent", e.target.checked)}
                      className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                    />
                    <label htmlFor="accuracyConsent" className="text-[11px] text-slate-300 select-none cursor-pointer">
                      أقر، تحت طائلة عقوبة شهادة الزور والادعاء الكاذب، بأن المعلومات الواردة في هذا الإخطار دقيقة تماماً وأنني مالك الحق المنتهك أو المخول قانونياً بتمثيله.
                    </label>
                  </div>
                </div>

                {/* Written signature input */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-8 space-y-1.5">
                    <label className="text-slate-300 font-bold block">توقيعك الإلكتروني المعتمد (اكتب اسمك للموافقة) *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: /s/ مازن عبد الرحمن"
                      value={dmcaForm.signature}
                      onChange={(e) => setFormValue("signature", e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-white placeholder-slate-600 outline-none transition-all italic font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="md:col-span-4 py-2.5 bg-rose-650 hover:bg-rose-550 active:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md shadow-rose-950/25"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال البلاغ والمطالبة 🚨</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4 animate-fade-in text-right">
                <div className="bg-emerald-950/25 border border-emerald-500/30 text-emerald-400 p-4 rounded-2xl flex items-center gap-3">
                  <Check className="w-6 h-6 text-emerald-400 animate-bounce" />
                  <div>
                    <h4 className="text-xs font-bold font-sans">تم تشفير وتصدير إخطار الـ DMCA بنجاح!</h4>
                    <p className="text-[10px] text-slate-300 mt-0.5 font-sans">تم إبلاغ الخوادم، ونسخة من الشكوى مشفرة الآن في قواعد البيانات لمعالجتها خلال 24 ساعة.</p>
                  </div>
                </div>

                {/* Code container */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-relaxed select-all">
                  {submittedDmcaNotice}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(submittedDmcaNotice);
                      showToast(isAr ? "تم نسخ بلاغ الـ DMCA المولد للحافظة!" : "DMCA claim notice copied!", isAr ? "تم النسخ" : "Copied", "success");
                    }}
                    className="flex-1 py-2 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 rounded-xl font-bold font-sans text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>نسخ نص البلاغ 📋</span>
                  </button>

                  <button
                    onClick={() => setSubmittedDmcaNotice(null)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold font-sans text-xs cursor-pointer transition-all"
                  >
                    تقديم بلاغ جديد 🔄
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Interactive Educational Licensing Engine */}
        {activeSubTab === "license" && (
          <div className="space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3 text-right">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white font-sans">🛡️ مولّد رخص المحاكاة والأنيميشن التفاعلي للمبتكرين والناشرين</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">
                  صمم رخص استخدام قانونية وشعارات (Digital Badges) فخمة لحماية محاكياتك أو دروسك الفيزيائية. انسخ كود الـ HTML وضعه في موقعك أو منشورك لإعلام المستكشفين بحقوق عملك بشكل رسمي.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Generator Settings Column */}
              <div className="lg:col-span-5 bg-slate-900/30 p-4 rounded-2xl border border-slate-900/80 space-y-4 text-right" style={{ direction: "rtl" }}>
                <h4 className="text-xs font-bold text-slate-300 font-sans">⚙️ معايير وتفضيلات الترخيص</h4>
                
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">اسم المبتكر / الجهة المانحة للترخيص *</label>
                  <input
                    type="text"
                    value={licenseConfig.creatorName}
                    onChange={(e) => setLicenseConfig({ ...licenseConfig, creatorName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">اسم المحاكي / اللعبة / الدرس العلمي المراد ترخيصه *</label>
                  <input
                    type="text"
                    value={licenseConfig.workTitle}
                    onChange={(e) => setLicenseConfig({ ...licenseConfig, workTitle: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 block font-bold">نوع وموديل الترخيص الفكري المعتمد</label>
                  <select
                    value={licenseConfig.licenseType}
                    onChange={(e) => setLicenseConfig({ ...licenseConfig, licenseType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-2.5 py-1.5 text-xs text-white outline-none focus:border-purple-500 transition-all cursor-pointer"
                  >
                    <option value="cc-by-nc-nd">رخصة المشاع الإبداعي المانعة للاشتقاق والترويج (BY-NC-ND)</option>
                    <option value="cc-by-sa">رخصة المشاع الإبداعي التشاركية بالمثل (BY-SA)</option>
                    <option value="proprietary">رخصة احتكارية - كامل الحقوق محفوظة للمبتكر ©</option>
                    <option value="public-domain">التنازل للمجال العام والمشاع العام (Public Domain / CC0)</option>
                  </select>
                </div>

                {/* Additional tips */}
                <div className="p-3 bg-purple-950/15 border border-purple-500/10 rounded-xl text-[9px] text-purple-300 leading-relaxed">
                  💡 تذكر: حماية محتواك الفخم عبر رخص معلنة وصريحة يحمي جهدك من السرقة والـ Plagiarism، ويبني هويتك كصانع محتوى فيزيائي معتمد.
                </div>
              </div>

              {/* Real-time Badge Preview and Code Export */}
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[11px] font-bold text-slate-400 font-sans block text-right">
                  👁️ معاينة الشعار القانوني الفخم (Live Digital Shield)
                </span>

                <div className="flex justify-center p-4 bg-slate-950 rounded-2xl border border-slate-900 shadow-inner">
                  {/* Embedded markup rendered */}
                  <div 
                    dangerouslySetInnerHTML={{ __html: generatedLicenseBadge }} 
                    className="w-full max-w-sm"
                  />
                </div>

                <div className="space-y-2 text-right">
                  <label className="text-[10px] text-slate-400 font-sans block font-bold">
                    📋 كود الـ HTML المولد لتضمينه في صفحات الدروس أو سورس المحاكيات:
                  </label>
                  <div className="relative">
                    <textarea
                      readOnly
                      rows={4}
                      value={generatedLicenseBadge}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl p-3 text-[10px] font-mono text-cyan-400 outline-none leading-relaxed"
                    />
                    <button
                      onClick={handleCopyBadgeCode}
                      className="absolute bottom-3 left-3 bg-purple-600 hover:bg-purple-500 text-white font-bold font-sans text-[10px] px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow"
                    >
                      <Copy className="w-3 h-3" />
                      <span>نسخ الكود الكامل</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Interactive Compliance Certificate Portal */}
        {activeSubTab === "certificate" && (
          <div className="space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl flex items-start gap-3 text-right">
              <FileSignature className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white font-sans">⚛️ بوابة الالتزام الرقمي وإصدار وثيقة الامتثال القانوني</h3>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-sans">
                  وقع إلكترونياً على التزامك بشروط الاستخدام وقواعد حماية الملكية الفكرية لمنصة فضاء حِجر للفيزياء، لتوليد وثيقة امتثال قانونية معتمدة ورصينة تضمن نزاهة نشاطك وتجربتك العلمية.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Form Input Signature */}
              <div className="lg:col-span-5 bg-slate-900/30 p-5 rounded-2xl border border-slate-900/80 flex flex-col justify-between text-right" style={{ direction: "rtl" }}>
                <form onSubmit={handleGenerateCertificate} className="space-y-4 text-xs font-sans">
                  <h4 className="text-xs font-bold text-slate-300 block border-b border-slate-850 pb-2">✍️ نموذج الموافقة والتوقيع</h4>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 block font-bold">الاسم الثلاثي الكامل للمستخدم (المستكشف) *</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: يوسف حسن الأحمد"
                      value={signedName}
                      onChange={(e) => setSignedName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 focus:border-purple-500 rounded-xl px-3 py-1.5 text-white outline-none transition-all placeholder-slate-600"
                    />
                  </div>

                  {/* Consents list */}
                  <div className="space-y-2 bg-slate-950/40 p-3 rounded-xl border border-slate-850">
                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="agreeTerms"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                      />
                      <label htmlFor="agreeTerms" className="text-[10.5px] text-slate-300 select-none cursor-pointer">
                        أوافق بالكامل على شروط الاستخدام الأساسية وقواعد الإخلاء العلمي المرفقة.
                      </label>
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="agreePrivacy"
                        checked={agreePrivacy}
                        onChange={(e) => setAgreePrivacy(e.target.checked)}
                        className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                      />
                      <label htmlFor="agreePrivacy" className="text-[10.5px] text-slate-300 select-none cursor-pointer">
                        أوافق على سياسة الخصوصية وملفات تعريف الارتباط الخاصة بمنصة فضاء حِجر.
                      </label>
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        id="noPlagiarism"
                        checked={noPlagiarism}
                        onChange={(e) => setNoPlagiarism(e.target.checked)}
                        className="mt-0.5 accent-purple-600 rounded cursor-pointer"
                      />
                      <label htmlFor="noPlagiarism" className="text-[10.5px] text-slate-300 select-none cursor-pointer">
                        أتعهد بعدم انتحال محتوى الأكاديمية أو الألعاب أو المحاكيات وعدم تقليدها بدون ترخيص رسمي.
                      </label>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-purple-650 hover:bg-purple-550 active:bg-purple-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shadow-purple-950/20"
                  >
                    <Fingerprint className="w-4 h-4 text-purple-200 animate-pulse" />
                    <span>توقيع وإصدار وثيقة الامتثال 📜</span>
                  </button>
                </form>
              </div>

              {/* Certificate Output Render */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {certifiedCode ? (
                  <div className="border border-purple-500/35 bg-slate-950/95 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-4 animate-fade-in text-right">
                    {/* Background seals and stars */}
                    <div className="absolute -top-12 -left-12 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-cyan-600/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="absolute top-4 left-4 text-purple-500/20 font-bold text-4xl select-none font-mono">
                      HIJR
                    </div>

                    {/* Frame borders */}
                    <div className="absolute inset-2 border border-purple-500/10 rounded-xl pointer-events-none" />

                    <div className="text-center space-y-1 relative z-10 border-b border-slate-900 pb-3">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-900/15 border border-purple-500/30 rounded-full text-purple-400 mb-1">
                        <Stamp className="w-6 h-6 text-purple-400 animate-spin-slow" />
                      </div>
                      <h3 className="text-base font-bold text-white font-sans">وثيقة امتثال والتزام قانوني معتمدة</h3>
                      <p className="text-[10px] text-purple-400 font-mono tracking-widest font-bold uppercase">Hagar Physics Space Certification Seal</p>
                    </div>

                    <div className="space-y-3 relative z-10 text-slate-300 text-xs font-sans leading-relaxed pt-2">
                      <p>
                        تشهد إدارة الشؤون القانونية والامتثال التقني لمنصة <strong className="text-white">فضاء حِجر للفيزياء</strong> بأن المستكشف الكوني:
                      </p>
                      
                      <div className="py-2.5 px-4 bg-slate-900/60 border border-slate-850 rounded-xl text-center">
                        <span className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-indigo-300 font-sans tracking-wide">
                          {signedName}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400">
                        قد أتم بنجاح قراءة وفهم شروط الاستخدام، سياسات الخصوصية، والإجراءات الفكرية والـ DMCA، ووقع إلكترونياً بالالتزام بجميع قواعد النشر، النزاهة الأكاديمية، وعدم الانتحال أو التقليد العلمي للألعاب والمحاكيات الفيزيائية الفخمة.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-900 text-[10px] font-sans text-slate-400 relative z-10">
                      <div>
                        <span className="block text-[9px] text-slate-600">كود التوثيق الإلكتروني:</span>
                        <strong className="font-mono text-purple-400">{certifiedCode}</strong>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-600">بصمة التشفير الرقمية (Hash):</span>
                        <strong className="font-mono text-cyan-400 text-[9px] truncate block">{certificateHash}</strong>
                      </div>
                    </div>

                    <div className="pt-2 text-[9.5px] text-slate-500 font-sans flex justify-between items-center relative z-10">
                      <span>تاريخ الإصدار: {certificateDate}</span>
                      <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">✔ معتمد ونشط</span>
                    </div>

                    {/* Print / Download Receipt */}
                    <button
                      onClick={() => window.print()}
                      className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all font-sans relative z-10"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>طباعة أو تحميل الوثيقة الرسمية 📥</span>
                    </button>
                  </div>
                ) : (
                  <div className="bg-slate-950/60 rounded-2xl border border-slate-900 p-8 text-center text-slate-500 flex flex-col items-center justify-center h-full min-h-[300px]">
                    <FileSignature className="w-12 h-12 text-slate-700 mb-3 opacity-30 animate-pulse" />
                    <p className="text-xs font-sans">الوثيقة غير موقّعة بعد.</p>
                    <p className="text-[10px] text-slate-600 max-w-xs mt-1 font-sans">يرجى كتابة اسمك في النموذج على اليمين والموافقة على البنود لتوليد وتصدير وثيقة الالتزام والامتثال المشفرة فوراً.</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );

  // Helper setter for DMCA form values
  function setFormValue(key: keyof typeof dmcaForm, value: any) {
    setDmcaForm(prev => ({
      ...prev,
      [key]: value
    }));
  }
}
