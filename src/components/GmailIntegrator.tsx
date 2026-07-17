import React, { useState, useEffect } from "react";
import { 
  Mail, 
  Send, 
  Search, 
  RefreshCw, 
  User as UserIcon, 
  Clock, 
  Sparkles, 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  ChevronRight,
  ArrowLeft,
  Trash2,
  Inbox,
  Lock,
  Plus,
  BookOpen,
  HelpCircle,
  LogOut,
  Sliders,
  DollarSign
} from "lucide-react";
import { googleSignIn, initAuth, logout, getAccessToken } from "../lib/firebaseAuth";
import { User } from "firebase/auth";
import { showToast } from "./ToastNotification";

interface GmailIntegratorProps {
  lang: "ar" | "en" | "ku_ba" | "ku_so";
}

interface GmailMessage {
  id: string;
  threadId: string;
  snippet: string;
  subject?: string;
  from?: string;
  date?: string;
  body?: string;
}

export default function GmailIntegrator({ lang }: GmailIntegratorProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  
  // Inbox states
  const [messages, setMessages] = useState<GmailMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isInboxLoading, setIsInboxLoading] = useState<boolean>(false);
  const [selectedMessage, setSelectedMessage] = useState<GmailMessage | null>(null);

  // Composer states
  const [to, setTo] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [body, setBody] = useState<string>("");
  const [isSending, setIsSending] = useState<boolean>(false);
  const [showConfirmSend, setShowConfirmSend] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"inbox" | "compose">("inbox");

  // RTL Direction detection
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  // Physics email templates targeting high CPC keywords
  const physicsTemplates = [
    {
      titleAr: "تقديم فكرة رعاية فيديو فيزياء (High CPC)",
      titleEn: "Pitch Sponsor Video with Physics Simulations",
      subjectAr: "شراكة إعلانية: إنتاج فيديو محاكاة فيزيائية ثلاثية الأبعاد",
      subjectEn: "Sponsorship Pitch: 3D Physics Rendering & Interactive Simulations",
      bodyAr: `السلام عليكم ورحمة الله وبركاته،

أنا صانع المحتوى في موقع "فضاء حِجر للفيزياء". أود تقديم عرض شراكة لرعاية حلقتنا القادمة حول تطبيقات الفيزياء الكونية وميكانيكا الكم.

سوف نستخدم في الفيديو:
- برمجيات محاكاة تفاعلية (3D Physics Simulation Software)
- أدوات رندرة عالية الأداء وتأثيرات بصرية بالذكاء الاصطناعي (High-end Rendering)
- إحالات إلى منصتكم التعليمية الممتازة لتعظيم العائد الاقتصادي وسعر النقرة الإعلانية.

يسرنا الاطلاع على عرضكم والتعاون لإنتاج محتوى علمي ذو جودة استثنائية.

أطيب التحيات،
فريق فضاء حِجر`,
      bodyEn: `Hello Team,

I hope this email finds you well.

I am an astrophysicist and content creator at "Hicr Space for Physics". I am writing to propose a premium sponsorship partnership for our upcoming episode on Quantum Field Theory.

In this high-quality production, we will utilize:
- Advanced interactive 3D physics engines & simulations
- AI-assisted motion physics & cloud-based rendering pipelines
- Direct integrations showcasing your educational platform to active STEM professionals.

We look forward to collaborating with you on this premium scientific campaign.

Best regards,
Hicr Space Crew`
    },
    {
      titleAr: "مشاركة تقرير حسابات فيزيائية مع الزملاء",
      titleEn: "Share Physics Calculation Report",
      subjectAr: "تقرير الحسابات الكونية ومعايرة موجات الجاذبية - فضاء حجر",
      subjectEn: "Astro-Physics Calculation Report & Gravitational Calibration - Hicr Space",
      bodyAr: `الزملاء الأعزاء،

أرفق لكم نتائج التحليلات الفيزيائية ومعايرة معادلات الجاذبية المدارية التي تم حسابها في مختبر فضاء حِجر للفيزياء:

- ثابت الجاذبية المطبق: G = 6.6743e-11
- سرعة الضوء المعايرة: c = 299,792,458 م/ث
- الرنين الكوانتومي المستهدف: 50%

تم فحص ومطابقة هذه البيانات بنجاح تام عبر بوابات الأمان الثنائية المشفرة.

تحياتي العلمية،
مستكشف الفضاء الكوني`,
      bodyEn: `Dear Colleagues,

I am sharing the final physics orbital model parameters calculated on Hicr Physics Simulator:

- Gravitational Constant (G): 6.6743e-11 N·m²/kg²
- Velocity of Light (c): 299,792,458 m/s
- Orbital Gravity Target Alignment: 50% Resonance

The quantum security ledger has certified these figures as pristine and ready for secondary publication.

Cosmic Warmth,
Astrophysics Researcher`
    },
    {
      titleAr: "دعوة فلكي للانضمام كرواق الشرف",
      titleEn: "Invite Scholar to Space Hall of Honor",
      subjectAr: "دعوة رسمية: الانضمام إلى ضيوف الشرف في منصة فضاء حجر",
      subjectEn: "Official Invitation: Join Hicr Physics Spacetime Hall of Honor",
      bodyAr: `الأستاذ الفاضل / دكتور الفيزياء،

يسعدنا ويشرفنا في إدارة منصة "فضاء حِجر للفيزياء" دعوتكم للانضمام كضيف شرف دائم في رواقنا الكوني وعلمائنا المعتمدين.

تسمح لكم المنصة بـ:
- حفظ ونشر أوراقكم العلمية عبر تقنية Quantum Secure Vault.
- إصدار بطاقات هوية فلكية ذكية مزودة برموز QR تفاعلية.
- الوصول لجمهور واسع من صناع المحتوى العلمي لتبادل المعرفة.

يرجى تزويدنا برغبتكم الكريمة لنقوم بتهيئة معرّف الرنين الفلكي الخاص بكم فوراً.

مع كامل الاحترام والتقدير،
مؤسسة فضاء حِجر`,
      bodyEn: `Dear Esteemed Professor,

On behalf of the "Hicr Space for Physics" community, we would be deeply honored to invite you to join our platform as a Guest of Honor.

By establishing your quantum astronomer node, you will be able to:
- Securely store and showcase theoretical publications in the Quantum Cryptographic Vault.
- Generate unified identity QR passports for global scientific authentication.
- Spark interactive collaborations with physics digital content creators.

We await your orbital confirmation to beam your customized VIP access credentials.

Warmest cosmic regards,
Hicr Physics Administration`
    }
  ];

  // Initialize Auth State Listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, cachedToken) => {
        setUser(currentUser);
        setToken(cachedToken);
        setIsAuthLoading(false);
        fetchInbox(cachedToken);
      },
      () => {
        setIsAuthLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        showToast(
          isRtl ? "تم ربط حساب قوقل الكوني بنجاح!" : "Google Cosmic Account linked successfully!",
          isRtl ? "نجاح الاتصال" : "Connection Success",
          "success"
        );
        fetchInbox(result.accessToken);
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      showToast(
        isRtl ? "فشل ربط حساب قوقل. يرجى مراجعة إعدادات المتصفح." : "Failed to link Google account. Check browser settings.",
        isRtl ? "خطأ في الاتصال" : "Auth Error",
        "info"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setToken(null);
      setMessages([]);
      setSelectedMessage(null);
      showToast(
        isRtl ? "تم فصل حساب قوقل الآمن بنجاح." : "Google secure account disconnected.",
        isRtl ? "خروج آمن" : "Logged Out",
        "success"
      );
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Base64 Web-Safe Decode for Gmail message bodies
  const decodeBase64Safe = (str: string) => {
    try {
      const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
      return decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
    } catch (e) {
      try {
        return atob(str.replace(/-/g, "+").replace(/_/g, "/"));
      } catch {
        return str;
      }
    }
  };

  // Parse email body from part elements
  const parseBody = (payload: any): string => {
    if (!payload) return "";
    if (payload.body && payload.body.data) {
      return decodeBase64Safe(payload.body.data);
    }
    if (payload.parts) {
      for (const part of payload.parts) {
        const bodyText = parseBody(part);
        if (bodyText) return bodyText;
      }
    }
    return "";
  };

  // Fetch Gmail inbox messages
  const fetchInbox = async (accessToken: string, query: string = "") => {
    setIsInboxLoading(true);
    try {
      let url = "https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=10";
      if (query) {
        url += `&q=${encodeURIComponent(query)}`;
      }

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!res.ok) {
        throw new Error(`Gmail API returned status ${res.status}`);
      }

      const listData = await res.json();
      
      if (!listData.messages || listData.messages.length === 0) {
        setMessages([]);
        setIsInboxLoading(false);
        return;
      }

      // Fetch details for each message concurrently
      const detailedMessages = await Promise.all(
        listData.messages.map(async (msg: { id: string; threadId: string }) => {
          try {
            const detailRes = await fetch(
              `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`,
              {
                headers: { Authorization: `Bearer ${accessToken}` },
              }
            );
            if (!detailRes.ok) return null;
            const detail = await detailRes.json();

            // Extract headers
            const headers = detail.payload.headers || [];
            const subjectHeader = headers.find((h: any) => h.name.toLowerCase() === "subject");
            const fromHeader = headers.find((h: any) => h.name.toLowerCase() === "from");
            const dateHeader = headers.find((h: any) => h.name.toLowerCase() === "date");

            return {
              id: msg.id,
              threadId: msg.threadId,
              snippet: detail.snippet || "",
              subject: subjectHeader ? subjectHeader.value : (isRtl ? "بدون عنوان" : "No Subject"),
              from: fromHeader ? fromHeader.value : "Unknown",
              date: dateHeader ? new Date(dateHeader.value).toLocaleString() : "Unknown Date",
              body: parseBody(detail.payload)
            };
          } catch (e) {
            console.error("Error fetching individual message details:", e);
            return null;
          }
        })
      );

      setMessages(detailedMessages.filter((m) => m !== null) as GmailMessage[]);
    } catch (err) {
      console.error("Error reading Gmail inbox:", err);
      showToast(
        isRtl ? "خطأ في قراءة صندوق الوارد لـ Gmail. أعد تسجيل الدخول إن تطلب الأمر." : "Error retrieving Gmail inbox. Try re-authenticating.",
        isRtl ? "خطأ سحب الرسائل" : "Gmail API Sync Error",
        "info"
      );
    } finally {
      setIsInboxLoading(false);
    }
  };

  // Compose and send email
  const sendEmail = async () => {
    if (!token) return;
    setIsSending(true);
    try {
      // Build raw RFC 2822 email message
      // Header values must support safe UTF-8 encoding
      const utf8Subject = `=?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`;
      const emailContent = [
        `To: ${to}`,
        `Subject: ${utf8Subject}`,
        `Content-Type: text/plain; charset=utf-8`,
        `MIME-Version: 1.0`,
        ``,
        body
      ].join("\r\n");

      // Encoded to base64url standard
      const encodedEmail = btoa(unescape(encodeURIComponent(emailContent)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          raw: encodedEmail
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error?.message || "Failed to deliver mail");
      }

      showToast(
        isRtl ? "تم إرسال بريدك الكوني بنجاح عبر مجرات Gmail!" : "Email delivered successfully via Gmail interstellar servers!",
        isRtl ? "تم الإرسال بنجاح" : "Message Sent",
        "success"
      );

      // Reset composer & refresh list
      setTo("");
      setSubject("");
      setBody("");
      setActiveTab("inbox");
      fetchInbox(token);
    } catch (err: any) {
      console.error("Error sending Gmail:", err);
      showToast(
        isRtl ? `فشل تسليم البريد الكوني: ${err.message}` : `Delivery failed: ${err.message}`,
        isRtl ? "خطأ في الإرسال" : "Dispatch Failure",
        "info"
      );
    } finally {
      setIsSending(false);
      setShowConfirmSend(false);
    }
  };

  const handleApplyTemplate = (tpl: typeof physicsTemplates[0]) => {
    setSubject(isRtl ? tpl.subjectAr : tpl.subjectEn);
    setBody(isRtl ? tpl.bodyAr : tpl.bodyEn);
    showToast(
      isRtl ? "تم تطبيق قالب الإيميل الكوني!" : "Cosmic creator template loaded!",
      isRtl ? "تم التحميل" : "Template Loaded",
      "success"
    );
  };

  const handleRefresh = () => {
    if (token) {
      fetchInbox(token, searchQuery);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (token) {
      fetchInbox(token, searchQuery);
    }
  };

  // Confirmation Modal wrapper (MANDATORY guideline safeguard for mutating data)
  const handleOpenConfirmSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!to || !subject || !body) {
      showToast(
        isRtl ? "يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال." : "Please fill in all email parameters first.",
        isRtl ? "حقول ناقصة" : "Missing Data",
        "info"
      );
      return;
    }
    setShowConfirmSend(true);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6" id="gmail-integration-hub">
      {/* Top Welcome Title Grid */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl" />
        
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-cyan-950/80 border border-cyan-800/40 flex items-center justify-center text-cyan-400">
              <Mail className="w-4 h-4 animate-pulse" />
            </div>
            <h2 className="text-xl font-bold text-white font-display">
              {isRtl ? "صندوق بريد حِجر الذكي والاتصال الكوني" : "Hicr Space Intelligent Gmail Hub"}
            </h2>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
            {isRtl 
              ? "تحقق من صندوق الوارد الفعلي لـ Gmail الخاص بك، وابحث في رسائلك، أو أرسل عروض رعاة، تقارير حسابات فيزيائية، أو دعوات للعلماء مباشرة مع الحماية الكوانتومية التامة."
              : "Access your real Gmail inbox, search, read messages, and dispatch sponsored pitches or physics mathematical summaries using a secure Google login."}
          </p>
        </div>

        {/* Authenticated user pill / Login flow */}
        <div className="relative z-10 shrink-0">
          {isAuthLoading ? (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>{isRtl ? "جاري فحص معرّف الأمان الكوني..." : "Verifying quantum passport..."}</span>
            </div>
          ) : user && token ? (
            <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
              <div className="w-8 h-8 rounded-xl overflow-hidden bg-indigo-900 flex items-center justify-center border border-indigo-700/50">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || "User"} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <UserIcon className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="min-w-0 pr-1 pl-1">
                <p className="text-xs font-bold text-white truncate max-w-[120px]">{user.displayName || (isRtl ? "مستكشف كوني" : "Space Explorer")}</p>
                <p className="text-[10px] text-slate-500 truncate max-w-[120px]">{user.email}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-1.5 hover:bg-red-950/50 hover:text-red-400 text-slate-400 rounded-lg cursor-pointer transition-colors"
                title={isRtl ? "فصل الاتصال بقوقل" : "Disconnect Google Account"}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className="gsi-material-button text-xs transition-all active:scale-95 cursor-pointer flex items-center gap-2 bg-white text-slate-900 py-2.5 px-4 rounded-xl font-semibold shadow-md hover:bg-slate-50"
            >
              <div className="gsi-material-button-icon shrink-0">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block", width: "16px", height: "16px" }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              </div>
              <span className="gsi-material-button-contents">{isLoading ? (isRtl ? "جاري ربط الهوية..." : "Linking Core...") : (isRtl ? "ربط حساب Gmail بقوقل" : "Link Gmail via Google")}</span>
            </button>
          )}
        </div>
      </div>

      {user && token ? (
        <div className="grid grid-cols-12 gap-6">
          {/* Main Controls Header & Tab Switching */}
          <div className="col-span-12 flex justify-between items-center border-b border-slate-850 pb-4">
            <div className="flex gap-2">
              <button
                onClick={() => { setActiveTab("inbox"); setSelectedMessage(null); }}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "inbox" 
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-md" 
                    : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                }`}
              >
                <Inbox className="w-3.5 h-3.5" />
                <span>{isRtl ? "علبة الرسائل الواردة" : "Incoming Transmissions"}</span>
              </button>
              <button
                onClick={() => setActiveTab("compose")}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "compose" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-md" 
                    : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isRtl ? "تأليف بريد جديد" : "Compose Cosmic Mail"}</span>
              </button>
            </div>

            {activeTab === "inbox" && (
              <button
                onClick={handleRefresh}
                disabled={isInboxLoading}
                className="p-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded-xl text-slate-400 hover:text-white cursor-pointer transition-all flex items-center gap-1.5 text-xs"
                title={isRtl ? "تحديث الرسائل" : "Refresh Inbox"}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isInboxLoading ? "animate-spin text-cyan-400" : ""}`} />
                <span>{isRtl ? "تحديث" : "Sync"}</span>
              </button>
            )}
          </div>

          {/* Tab 1: Inbox view */}
          {activeTab === "inbox" && (
            <div className="col-span-12 grid grid-cols-12 gap-6">
              {/* Inbox Message list & Search filter */}
              <div className="col-span-12 lg:col-span-5 space-y-4">
                {/* Search Inbox bar */}
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isRtl ? "ابحث في بريدك الفعلي... (مثال: physics)" : "Search actual inbox... (e.g., physics)"}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-2.5 pl-10 pr-4 focus:outline-none"
                  />
                  <button 
                    type="submit" 
                    className="absolute left-3 top-2.5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </form>

                {/* Mail List Area */}
                <div className="bg-slate-950 border border-slate-850/60 rounded-3xl overflow-hidden p-2 space-y-1.5 max-h-[550px] overflow-y-auto custom-scrollbar">
                  {isInboxLoading ? (
                    <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-400 text-xs">
                      <RefreshCw className="w-6 h-6 animate-spin text-cyan-400" />
                      <span>{isRtl ? "جاري سحب الترددات من خوادم Gmail..." : "Beaming messages down from Gmail..."}</span>
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="py-16 flex flex-col items-center justify-center text-center p-4">
                      <Inbox className="w-8 h-8 text-slate-600 mb-2" />
                      <p className="text-xs font-bold text-slate-300">{isRtl ? "لا توجد رسائل مطابقة" : "No Transmissions Found"}</p>
                      <p className="text-[10px] text-slate-500 mt-1 max-w-[200px] leading-relaxed">
                        {isRtl ? "الصندوق فارغ أو لم يطابق فلتر البحث." : "Your Gmail inbox is empty or search returns no hits."}
                      </p>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div
                        key={msg.id}
                        onClick={() => setSelectedMessage(msg)}
                        className={`p-3 rounded-2xl cursor-pointer transition-all border text-right ${
                          selectedMessage?.id === msg.id 
                            ? "bg-cyan-950/20 border-cyan-800/60" 
                            : "bg-slate-900/30 border-transparent hover:bg-slate-900/60"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1 shrink-0">
                            <Clock className="w-2.5 h-2.5" />
                            {msg.date?.split(",")[0] || msg.date}
                          </span>
                          <span className="text-xs font-bold text-white truncate max-w-[140px] text-right font-display">
                            {msg.from?.replace(/<.*>/, "") || "Unknown Sender"}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-slate-200 truncate pr-1">
                          {msg.subject}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate leading-relaxed mt-1 pr-1">
                          {msg.snippet}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Message Details Preview Panel */}
              <div className="col-span-12 lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-3xl p-5 min-h-[400px] flex flex-col justify-between">
                {selectedMessage ? (
                  <div className="space-y-4 h-full flex flex-col justify-between text-right">
                    {/* Message Header details */}
                    <div className="space-y-3 pb-4 border-b border-slate-850">
                      <div className="flex justify-between items-start">
                        <button
                          onClick={() => setSelectedMessage(null)}
                          className="lg:hidden p-1.5 bg-slate-800 hover:bg-slate-750 text-white rounded-lg"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                        <div className="text-left">
                          <p className="text-[10px] text-slate-500 font-mono">{selectedMessage.date}</p>
                          <p className="text-[9px] text-cyan-400 font-mono uppercase bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded mt-1 inline-block">
                            ID: {selectedMessage.id}
                          </p>
                        </div>
                        <div className="text-right">
                          <h4 className="text-xs font-bold text-slate-400">{isRtl ? "من:" : "From:"} <span className="text-white text-sm">{selectedMessage.from}</span></h4>
                          <h3 className="text-md font-bold text-cyan-400 font-display mt-1">{selectedMessage.subject}</h3>
                        </div>
                      </div>
                    </div>

                    {/* Email content body wrapper */}
                    <div className="py-4 text-xs text-slate-300 leading-relaxed overflow-y-auto max-h-[350px] font-sans pr-1 whitespace-pre-wrap select-text text-right bg-slate-950/30 p-4 rounded-2xl border border-slate-850/40">
                      {selectedMessage.body || selectedMessage.snippet}
                    </div>

                    {/* Quick physics feedback action */}
                    <div className="pt-4 border-t border-slate-850 flex justify-between items-center text-[11px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5 text-cyan-500" />
                        {isRtl ? "رابط مشفر بمفتاح قوقل كيربروس" : "Secured by Google Identity protocols"}
                      </span>
                      <button
                        onClick={() => {
                          setTo(selectedMessage.from?.match(/<([^>]+)>/)?.[1] || selectedMessage.from || "");
                          setSubject(`Re: ${selectedMessage.subject}`);
                          setActiveTab("compose");
                          setSelectedMessage(null);
                        }}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl cursor-pointer flex items-center gap-1.5 transition-colors"
                      >
                        <Send className="w-3 h-3" />
                        <span>{isRtl ? "رد فوري" : "Quick Reply"}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500 my-auto">
                    <Mail className="w-12 h-12 text-slate-700 mb-3 animate-bounce" />
                    <h4 className="text-sm font-bold text-slate-300">{isRtl ? "قارئ البريد الكوني" : "Spacetime Mail Reader"}</h4>
                    <p className="text-xs max-w-sm leading-relaxed mt-2">
                      {isRtl 
                        ? "اختر رسالة من القائمة الجانبية لقراءتها وتحليلها بالكامل، أو انقر على 'تأليف بريد' لإرسال رسائل ذات سعر نقرة مرتفع."
                        : "Select a transmission from the left telemetry list to decode and read its full particle signature."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Compose Email View */}
          {activeTab === "compose" && (
            <div className="col-span-12 grid grid-cols-12 gap-6">
              {/* Creator templates helper column */}
              <div className="col-span-12 lg:col-span-4 space-y-4">
                <div className="p-4 bg-indigo-950/20 border border-indigo-500/15 rounded-3xl space-y-3">
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <h4 className="text-xs font-bold font-display uppercase tracking-wider">
                      {isRtl ? "قوالب صناع المحتوى (سعر نقرة مرتفع)" : "High CPC Physics Creator Templates"}
                    </h4>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    {isRtl 
                      ? "اضغط على أي قالب لتعبئة النموذج تلقائياً بكلمات مفتاحية مستهدفة لمحركات البحث ومعلني AdSense ذوي السعر المرتفع."
                      : "Load dynamic templates populated with high-CPC contextual keywords for maximum monetization yields."}
                  </p>

                  <div className="space-y-2 pt-2">
                    {physicsTemplates.map((tpl, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleApplyTemplate(tpl)}
                        className="w-full text-right p-3 rounded-2xl bg-slate-950/60 hover:bg-slate-900 border border-slate-850 hover:border-indigo-500/40 text-xs font-semibold text-slate-200 block transition-all hover:scale-101 cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold text-indigo-400 mb-1">
                          <Plus className="w-3.5 h-3.5 shrink-0" />
                          <span>{isRtl ? `قالب #${i+1}` : `Template #${i+1}`}</span>
                        </div>
                        {isRtl ? tpl.titleAr : tpl.titleEn}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-cyan-950/20 border border-cyan-500/15 rounded-3xl flex gap-3 text-[10.5px] text-cyan-300 leading-relaxed">
                  <HelpCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong>{isRtl ? "هل تعلم؟" : "Did you know?"}</strong>{" "}
                    {isRtl 
                      ? "المعلنون يدفعون أسعاراً مضاعفة (High CPC) للرسائل والمحتوى الذي يحتوي على '3D Simulation' أو 'AI Video Editors' أو 'Matlab physics' لأنها تستهدف فئات تقنية متخصصة للغاية."
                      : "Contextual engines bid exponentially higher for professional engineering vectors such as 'Interactive 3D Simulation' or 'High-Performance Render Node'."}
                  </div>
                </div>
              </div>

              {/* Compose form editor column */}
              <form onSubmit={handleOpenConfirmSend} className="col-span-12 lg:col-span-8 bg-slate-950 border border-slate-850 rounded-3xl p-5 space-y-4">
                <div className="space-y-3">
                  {/* To recipient */}
                  <div className="space-y-1.5 text-right">
                    <label className="block text-xs font-semibold text-slate-300">
                      {isRtl ? "إلى (البريد الإلكتروني للمستلم)" : "To (Recipient's Email)"}
                    </label>
                    <input
                      type="email"
                      required
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      placeholder="sponsor@brand.com"
                      className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 text-xs text-white rounded-xl py-2.5 px-4 pr-4 focus:outline-none text-left"
                    />
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5 text-right">
                    <label className="block text-xs font-semibold text-slate-300">
                      {isRtl ? "موضوع الرسالة الكونية" : "Subject Line"}
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={isRtl ? "أدخل موضوع بريد جذاب وسيو ممتاز" : "Enter a compelling physics pitch title"}
                      className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500 text-xs text-white rounded-xl py-2.5 px-4 focus:outline-none"
                    />
                  </div>

                  {/* Body Textarea */}
                  <div className="space-y-1.5 text-right">
                    <label className="block text-xs font-semibold text-slate-300">
                      {isRtl ? "محتوى الإيميل (علمي وعملي مبسط)" : "Email Content Body"}
                    </label>
                    <textarea
                      required
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      className="w-full h-64 bg-slate-900 border border-slate-800 focus:border-indigo-500 text-xs text-white rounded-2xl p-4 focus:outline-none leading-relaxed"
                      placeholder={isRtl ? "اكتب هنا... التزم بأسلوب علمي مبسط ومحفز دون تكرار أو حشو." : "Draft your email message here. Maintain clear scientific simplicity."}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-900">
                  <span className="text-[10px] text-slate-500 font-mono">
                    ✦ Length: {body.length} chars (~{Math.round(body.length / 5)} words)
                  </span>
                  
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 hover:opacity-90 text-white text-xs font-semibold rounded-xl cursor-pointer flex items-center gap-2 transition-all active:scale-97"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isRtl ? "إرسال البريد عبر Gmail" : "Deliver via Gmail"}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      ) : (
        /* Not authenticated landing state */
        <div className="p-12 bg-slate-950 border border-slate-850 rounded-3xl text-center space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-md font-bold text-white font-display">
              {isRtl ? "مطلوب ربط الهوية بقوقل للتحكم في Gmail" : "Google Identity Verification Required"}
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              {isRtl 
                ? "بسبب بروتوكولات الأمان لمزود خدمة البريد الإلكتروني، تحتاج لتسجيل الدخول الفوري بحساب قوقل الخاص بك لمنح فضاء حجر صلاحية الوصول الآمن والتحقق من حسابك."
                : "To safeguard confidential cosmic telemetry, verify your Gmail connection via standard Google OAuth flow before initializing the mail service."}
            </p>
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="gsi-material-button text-xs transition-all active:scale-95 cursor-pointer flex items-center gap-2 bg-white text-slate-900 py-3 px-6 rounded-xl font-bold shadow-lg hover:bg-slate-50 mx-auto"
          >
            <div className="gsi-material-button-icon shrink-0">
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block", width: "18px", height: "18px" }}>
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              </svg>
            </div>
            <span className="gsi-material-button-contents">
              {isLoading ? (isRtl ? "جاري ربط الهوية..." : "Linking Core...") : (isRtl ? "الربط الآن بحساب قوقل" : "Verify Google Connection")}
            </span>
          </button>
        </div>
      )}

      {/* Mandatory user confirmation dialog before any mutating data change (MANDATORY guideline safeguard) */}
      {showConfirmSend && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-red-500 animate-pulse" />
            
            <div className="flex gap-3 items-start text-amber-400">
              <AlertTriangle className="w-6 h-6 shrink-0 mt-0.5" />
              <div className="space-y-1 text-right flex-1">
                <h4 className="text-md font-bold text-white font-display">
                  {isRtl ? "تأكيد إرسال البريد الكتروني" : "Confirm Email Dispatch"}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {isRtl 
                    ? "أنت على وشك القيام بعملية إرسال حقيقية عبر بريد Gmail الخاص بك. هل أنت متأكد من رغبتك في تسليم هذه الرسالة الآن؟"
                    : "You are about to execute a real-world email dispatch using your actual Gmail account. Proceed?"}
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-950/70 border border-slate-850 rounded-2xl text-[11px] leading-relaxed text-slate-300 text-right">
              <p><strong>{isRtl ? "المستلم:" : "Recipient:"}</strong> {to}</p>
              <p className="mt-1"><strong>{isRtl ? "الموضوع:" : "Subject:"}</strong> {subject}</p>
            </div>

            <div className="flex gap-3 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmSend(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold rounded-xl cursor-pointer"
              >
                {isRtl ? "إلغاء التوجيه" : "Abort"}
              </button>
              <button
                type="button"
                onClick={sendEmail}
                disabled={isSending}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-red-600 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
              >
                {isSending ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{isSending ? (isRtl ? "جاري الإرسال..." : "Sending...") : (isRtl ? "نعم، أرسل الآن" : "Yes, Dispatch Mail")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
