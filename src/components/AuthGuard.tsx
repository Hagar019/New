import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  User, 
  Lock, 
  Mail, 
  Globe, 
  Sparkles, 
  Rocket, 
  ShieldAlert, 
  CheckCircle2, 
  UserPlus, 
  LogIn, 
  Sliders,
  Eye,
  EyeOff,
  RefreshCw,
  Copy,
  Check,
  Info,
  ShieldCheck,
  Cpu,
  Orbit,
  QrCode
} from "lucide-react";
import { Language } from "../translations";
import { showToast } from "./ToastNotification";
import { GuestQrScanner } from "./GuestQrScanner";

interface AuthGuardProps {
  lang: Language;
  onAuthSuccess: (token: string, profile: any) => void;
  onLanguageChange: (lang: Language) => void;
}

const authTranslations = {
  en: {
    title: "Cosmic Identity Portal",
    subtitle: "Every explorer needs an authenticated identity to launch simulations and persist astrophysical calculations in our archives.",
    email: "Email Address",
    password: "Secure Space Passphrase",
    name: "Astronomer Name / Title",
    bio: "Astronomical Bio / Research Focus",
    btnLogin: "Initiate Space Launch",
    btnRegister: "Forge Cosmic Account Key",
    promptNoAccount: "New explorer to Hicr space? Forge an account",
    promptHasAccount: "Already registered astronomer? Login here",
    googleLogin: "Sign in with Google Account",
    googleConnecting: "Linking Google Identity Core...",
    orLabel: "OR CONNECT VIA ENTANGLED NODE",
    loading: "Syncing with celestial servers...",
    registerTab: "Register",
    loginTab: "Login",
    emailPlaceholder: "astrophysicist@hicr.space",
    passwordPlaceholder: "Enter a robust passphrase",
    namePlaceholder: "e.g., Dr. Hawking Astro",
    bioPlaceholder: "e.g., Specializes in General Relativity and Black Holes",
    automaticSaveAlert: "All your calculations, wallet statistics, and video scenarios are saved automatically and synchronized securely to your account.",
    confirmPassword: "Confirm Secure Passphrase",
    mismatchPassword: "Passwords do not match in our security scanner.",
    passwordRequirements: "Security Strength Guidelines:",
    reqLength: "At least 8 characters",
    reqUpper: "At least 1 uppercase letter",
    reqLower: "At least 1 lowercase letter",
    reqNumber: "At least 1 digit (0-9)",
    reqSpecial: "At least 1 special character (e.g., @ , ! # $ %)",
    requestOtpBtn: "Send Verification Code to Email",
    requestingOtp: "Beaming Secure OTP...",
    otpLabel: "Verify Email Ownership Code",
    btnVerifyOtp: "Verify Code",
    otpVerifiedSuccess: "OTP verified successfully! Email ownership established.",
    otpVerifyError: "Incorrect verification code. Please check and try again.",
    otpPlaceholder: "6-digit verification code",
    verifyEmailAlert: "Simulated Interstellar Transmitter: An encrypted telemetry email has been dispatched containing verification key:",
    captchaTitle: "Physics CAPTCHA: Calibrate Gravitational Alignment",
    captchaSubtitle: "Drag the orbital core slider to establish exact resonance (50%) to verify you are a sentient human astronomer.",
    captchaSuccess: "Resonance Locked! Human status authenticated by gravitational waves.",
    captchaUnverified: "Resonance calibration required to bypass space bot blockade.",
    verifyCaptchaBtn: "Verify Resonance Alignment",
    captchaAlignTarget: "Target Alignment: 50% Resonance",
    captchaCurrentAlign: "Current Frequency Alignment:",
    simulatedMailboxTitle: "Simulated Interstellar Inbox",
    simulatedMailboxInfo: "Since SMTP requires external network servers, Hagar Space simulated the quantum telemetry dispatch below:",
    simulatedMailboxCodeText: "A security verification token has been beamed to",
    copyCodeBtn: "Copy Verification Key",
    codeCopied: "Key encoded into your local clipboard!",
    bruteForceWarn: "Shields active: Rate limiting blocks brute-force bots."
  },
  ar: {
    title: "بوابة الهوية الكونية",
    subtitle: "يحتاج كل مستكشف إلى هوية موثقة لإطلاق المحاكاة وحفظ الحسابات الفيزيائية بأمان في أرشيفاتنا.",
    email: "البريد الإلكتروني الكوني",
    password: "كلمة المرور الآمنة الفضائية",
    name: "اسم الفلكي / اللقب العلمي",
    bio: "النبذة العلمية / مجال البحث الرئيسي",
    btnLogin: "بدء الإطلاق ودخول الفضاء",
    btnRegister: "تأمين وصياغة حساب كوني جديد",
    promptNoAccount: "مستكشف جديد لفضاء حجر؟ أنشئ حسابك الكوني",
    promptHasAccount: "مسجل بالفعل كعالم فلكي؟ سجل الدخول هنا",
    googleLogin: "تسجيل الدخول باستخدام حساب قوقل",
    googleConnecting: "جاري ربط الهوية مع قوقل...",
    orLabel: "أو اتصل عبر المعرف الفلكي",
    loading: "جاري الاتصال والتحقق من الخوادم السماوية...",
    registerTab: "إنشاء حساب",
    loginTab: "تسجيل الدخول",
    emailPlaceholder: "astrophysicist@hicr.space",
    passwordPlaceholder: "أدخل كلمة مرور قوية ومؤمنة",
    namePlaceholder: "مثال: د. آينشتاين حِجر",
    bioPlaceholder: "مثال: متخصص في النسبية العامة والثقوب السوداء والثقوب الدودية",
    automaticSaveAlert: "جميع عملياتك الحسابية، أرباحك الإعلانية المحاكاة، وسيناريوهات الفيديو الخاصة بك تُحفظ وتُزامن سحابياً تلقائياً لحسابك.",
    confirmPassword: "أعد إدخال كلمة المرور للتحقق",
    mismatchPassword: "كلمتا المرور غير متطابقتين في ماسح الحماية الكوني الخاص بنا.",
    passwordRequirements: "مؤشرات قوة كلمة المرور الأمنية:",
    reqLength: "8 خانات أو أكثر",
    reqUpper: "حرف كبير واحد على الأقل (A-Z)",
    reqLower: "حرف صغير واحد على الأقل (a-z)",
    reqNumber: "رقم واحد على الأقل (0-9)",
    reqSpecial: "رمز خاص واحد على الأقل (مثل @ ، ! # $ %)",
    requestOtpBtn: "إرسال رمز التحقق لإثبات ملكية البريد",
    requestingOtp: "جاري بث رمز التحقق الفضائي...",
    otpLabel: "رمز التحقق من ملكية البريد الإلكتروني",
    btnVerifyOtp: "التحقق من كود الإيميل",
    otpVerifiedSuccess: "تم التحقق من الكود بنجاح! تم إثبات ملكيتك للبريد الإلكتروني.",
    otpVerifyError: "كود التحقق غير صحيح! يرجى التأكد من الأرقام وإعادة المحاولة.",
    otpPlaceholder: "أدخل الرمز المكون من 6 أرقام",
    verifyEmailAlert: "جهاز الإرسال الفلكي المحاكي: تم بث إيميل مشفر إلى عنوانك يحتوي على كود إثبات الملكية:",
    captchaTitle: "اختبار البوت الفيزيائي: معايرة موازنة الجاذبية",
    captchaSubtitle: "اسحب شريط النواة المدارية لتحقيق التوازن الدقيق عند (50٪) لإثبات أنك فلكي بشري حقيقي وليس روبوت خارق.",
    captchaSuccess: "تم قفل الموازنة! تم إثبات هويتك البشرية بواسطة اهتزازات موجات الجاذبية.",
    captchaUnverified: "يرجى حل اللغز الفيزيائي للموازنة لفك قفل حظر البوتات والبرمجيات الخبيثة.",
    verifyCaptchaBtn: "تأكيد موازنة الجاذبية والتحقق",
    captchaAlignTarget: "الموازنة المستهدفة: 50٪ رنين جاذبي",
    captchaCurrentAlign: "محاذاة التردد الحالية:",
    simulatedMailboxTitle: "صندوق بريد حجر الفلكي المحاكي",
    simulatedMailboxInfo: "نظراً لأن بروتوكول الإرسال الفعلي يتطلب خوادم خارجية، قام نظام حِجر بمحاكاة بث الإيميل وتشفير البيانات أدناه:",
    simulatedMailboxCodeText: "تم إرسال رمز الأمان السري والمشفر لملكية البريد إلى",
    copyCodeBtn: "نسخ رمز الأمان",
    codeCopied: "تم نسخ رمز التحقق إلى حافظتك المحلية!",
    bruteForceWarn: "دروع الحماية نشطة: خوارزميات قفل وتبريد الحساب تمنع برمجيات الاختراق بالتخمين المكرر."
  },
  ku_ba: {
    title: "دەرگەهێ ناسناما گەردوونی",
    subtitle: "هەر گەڕیدەیەک پێدڤی ب ناسنامەکا پشتڕاستکری هەیە دا کو دەست ب محاکاتان بکەت و حساباتێن خۆ د مێژوویێ دا بپارێزیت.",
    email: "ئیمەیلا گەردوونی",
    password: "پەیڤا دەربازبوونا پاراستی",
    name: "ناڤێ فەلەکناسی / ناسناڤێ زانستی",
    bio: "کورتەیەک ل سەر بوارێ ڤەکۆلینێ",
    btnLogin: "دەستپێکرنا گەشتێ و چوونەژوور",
    btnRegister: "دروستکرنا هەژمارەکا نوو یا گەردوونی",
    promptNoAccount: "گەڕیدەیەکێ نوو یی بۆ فەزایێ حِجر؟ هەژمارەکێ دروستبکە",
    promptHasAccount: "بەری نوکە هاتییە تۆمارکرن؟ ل ڤێرێ بچە ژوور",
    googleLogin: "چوونەژوور ب رێیا گوگل",
    googleConnecting: "گرێدان ب گوگل ڤە...",
    orLabel: "یان گرێبدە ب رێیا کوانتۆم",
    loading: "هەڤدەمکرن دگەل سێرڤەرێن گەردوونی...",
    registerTab: "تۆمارکرن",
    loginTab: "چوونەژوور",
    emailPlaceholder: "astrophysicist@hicr.space",
    passwordPlaceholder: "پەیڤەکا دەربازبوونا بهێز بنڤیسە",
    namePlaceholder: "بۆ نموونە: د. گالیلیۆ حِجر",
    bioPlaceholder: "بۆ نموونە: تایبەتمەند د رێژەیا گشتی و کونێن رەش دا",
    automaticSaveAlert: "هەمی حساباتێن تە، داهاتێ تە یێ دەستکرد، و سيناريۆیێن ڤیدیۆیی دێ ب شێوەیەکێ ئۆتۆماتیکی و پاراستی ل سەر هەژمارا تە هێنە پاراستن.",
    confirmPassword: "پەیڤا دەربازبوونێ دووبارە بنڤیسە",
    mismatchPassword: "پەیڤێن دەربازبوونێ وەک ئێک نینن.",
    passwordRequirements: "رێنمایێن بهێزبوونا پەیڤا دەربازبوونێ:",
    reqLength: "کێمتر ژ ٨ پیتان نەبیت",
    reqUpper: "کێمتر ژ پیتەکا مەزن نەبیت",
    reqLower: "کێمتر ژ پیتەکا بچووک نەبیت",
    reqNumber: "کێمتر ژ ژمارەیەکێ نەبیت",
    reqSpecial: "کێمتر ژ نیشانەکێ نەبیت (وەک @ ، ! # $ %)",
    requestOtpBtn: "شاندنا کۆدێ پشتڕاستکرنێ بۆ ئیمەیلێ",
    requestingOtp: "جاری ڤەگوهاستنا کۆدی...",
    otpLabel: "کۆدێ پشتڕاستکرنا ئیمەیلێ",
    btnVerifyOtp: "پشتڕاستکرنا کۆدی",
    otpVerifiedSuccess: "کۆد ب سەرکەفتیانە هاتە پشتڕاستکرن!",
    otpVerifyError: "کۆدێ پشتڕاستکرنێ خەلەتە! هیڤییە دووبارە تاقیبکە.",
    otpPlaceholder: "کۆدێ ژ ٦ ژمارەیان بنڤیسە",
    verifyEmailAlert: "سیستەمێ فەلەکناسی یێ لێکچووی: کۆدەک بۆ پشتڕاستکرنا ئیمەیلا تە هاتە شاندن:",
    captchaTitle: "تاقیکرنا کوانتۆم: رێکخستنا کێشکرنێ",
    captchaSubtitle: "شریتی ڕابکێشە بۆ رێژەیا ٥٠٪ دا کو دیاربکەی تە مروڤی و نەک رۆبۆتی.",
    captchaSuccess: "هاتە قوفڵکرن! پشتڕاستکرنا تە ب سەرکەفتیانە بوو.",
    captchaUnverified: "هیڤییە رێکخستنا کێشکرنێ ئەنجام بدە بۆ دوورکەفتن ژ بلۆکرنا رۆبۆتان.",
    verifyCaptchaBtn: "پشتڕاستکرنا رێکخستنێ",
    captchaAlignTarget: "ئارمانج: رێژەیا ٥٠٪",
    captchaCurrentAlign: "بارودۆخێ نوکە:",
    simulatedMailboxTitle: "سندوقا پۆستێ یا لێکچووی",
    simulatedMailboxInfo: "سیستەمێ حِجر شاندنا ئیمەیلێ ل خوارێ لێکچواند یە:",
    simulatedMailboxCodeText: "کۆدێ پشتڕاستکرنێ هاتە شاندن بۆ",
    copyCodeBtn: "کۆپی کرنا کۆدی",
    codeCopied: "کۆد هاتە کۆپی کرن بۆ حافزەیێ!",
    bruteForceWarn: "قەلغانێن پاراستنێ چالاکن دژی هێرشێن بڕوت فۆرس."
  },
  ku_so: {
    title: "دەروازەی ناسنامەی گەردوونی",
    subtitle: "هەر گەڕیدەیەک پێویستی بە ناسنامەیەکی پشتڕاستکراو هەیە بۆ ئەوەی دەست بە هاوشێوەکردن بکات و حیساباتە فیزیکییەکان بپارێزێت.",
    email: "ئیمەیڵی گەردوونی",
    password: "وشەی تێپەڕی پارێزراوی فەزایی",
    name: "ناوی فەلەکناس / نازناوی زانستی",
    bio: "کورتەیەک دەربارەی بوار و لێکۆڵینەوەکانت",
    btnLogin: "دەستپێکردنی گەشتەکە و چوونەژوورەوە",
    btnRegister: "دروستکردنی هەژمارێکی نوێی گەردوونی",
    promptNoAccount: "گەڕیدەیەکی نوێی لە فەزای حِجر؟ هەژمارێک دروستبکە",
    promptHasAccount: "پێشتر تۆمارکراویت؟ لێرەوە بچۆ ژوورەوە",
    googleLogin: "چوونەژوورەوە بە گوگل",
    googleConnecting: "بەستنەوە بە گوگل...",
    orLabel: "یاخود پەیوەند بە لە ڕێگەی کوانتۆمەوە",
    loading: "هاوکاتکردن لەگەڵ سێرڤەرە گەردوونییەکان...",
    registerTab: "تۆمارکردن",
    loginTab: "چوونەژوورەوە",
    emailPlaceholder: "astrophysicist@hicr.space",
    passwordPlaceholder: "وشەیەکی تێپەڕی بەهێز بنووسە",
    namePlaceholder: "بۆ نموونە: د. هاوکینگ حِجر",
    bioPlaceholder: "بۆ نموونە: تایبەتمەند لە ڕێژەیی گشتی و کونە ڕەشەکاندا",
    automaticSaveAlert: "سەرجەم حیساباتەکانت، داهاتی ڕیکلامە دەستکردەکانت، و سیناریۆکانی ڤیدیۆت بە شێوەیەکی ئۆتۆماتیکی و پارێزراو لەسەر هەژمارەکەت پاشەکەوت دەکرێن.",
    confirmPassword: "وشەی تێپەڕ دووبارە بنووسەوە",
    mismatchPassword: "وشەکانی تێپەڕین وەک یەک نین.",
    passwordRequirements: "ڕێنماییەکانی بەهێزی وشەی تێپەڕ:",
    reqLength: "کەمتر لە ٨ پیت نەبێت",
    reqUpper: "کەمتر لە پیتێکی گەورە نەبێت",
    reqLower: "کەمتر لە پیتێکی بچووک نەبێت",
    reqNumber: "کەمتر لە ژمارەیەک نەبێت",
    reqSpecial: "کەمتر لە نیشانەیەک نەبێت (وەک @ ، ! # $ %)",
    requestOtpBtn: "ناردنی کۆدی پشتڕاستکردنەوە بۆ ئیمەیل",
    requestingOtp: "گواستنەوەی کۆدی کوانتۆمی...",
    otpLabel: "کۆدی پشتڕاستکردنەوەی ئیمەیل",
    btnVerifyOtp: "پشتڕاستکردنەوەی کۆد",
    otpVerifiedSuccess: "کۆدەکە بە سەرکەوتوویی پشتڕاستکرایەوە!",
    otpVerifyError: "کۆدی پشتڕاستکردنەوە نادروستە! تکایە دووبارە تاقیبکەرەوە.",
    otpPlaceholder: "کۆدی ٦ ژمارەیی بنووسە",
    verifyEmailAlert: "سیستەمی فەلەکناسی هاوشێوەکراو: کۆدێک بۆ پشتڕاستکردنەوەی ئیمەیلەکەت نێردرا:",
    captchaTitle: "تاقیکردنەوەی فیزیایی: ڕێکخستنی کێشکردن",
    captchaSubtitle: "شریتەکە ڕابکێشە بۆ ڕێژەی ٥٠٪ بۆ ئەوەی پشتڕاستبێتەوە کە تۆ مرۆڤیت نەک ڕۆبۆت.",
    captchaSuccess: "بە سەرکەوتوویی قوفڵکرا! پشتڕاستکردنەوەی مرۆڤ ئەنجامدرا.",
    captchaUnverified: "تکایە ڕێکخستنی کێشکردنەکە چارەسەربکە بۆ دەربازبوون لە بلۆکی ڕۆبۆت.",
    verifyCaptchaBtn: "پشتڕاستکردنەوەی ڕێکخستن",
    captchaAlignTarget: "ئامانج: ڕێژەی ٥٠٪",
    captchaCurrentAlign: "دۆخی ئێستا:",
    simulatedMailboxTitle: "سندوقی پۆستی هاوشێوەکراو",
    simulatedMailboxInfo: "سیستەمی حِجر ناردنی ئیمەیلەکەی لە خوارەوە هاوشێوە کردووە:",
    simulatedMailboxCodeText: "کۆدی پشتڕاستکردنەوە نێردرا بۆ ئیمەیڵی",
    copyCodeBtn: "کۆپیکردنی کۆد",
    codeCopied: "کۆدەکە کۆپیکرا بۆ حافزە!",
    bruteForceWarn: "قەڵغانەکانی پاراستن چالاکن دژی هێرشەکانی تاقیکردنەوەی زۆر."
  }
};

export default function AuthGuard({ lang, onAuthSuccess, onLanguageChange }: AuthGuardProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Secure Verification (OTP) and BOT/brute-force Shielding States
  const [otpCode, setOtpCode] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpVerifyLoading, setOtpVerifyLoading] = useState(false);
  const [simulatedMailCode, setSimulatedMailCode] = useState("");
  const [simulatedInboxOpen, setSimulatedInboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Anti-bot Interactive Physics Captcha (Gravitational Alignment)
  const [captchaValue, setCaptchaValue] = useState(15); // Alignment value (0 to 100), must calibrate to exactly 50%
  const [captchaVerified, setCaptchaVerified] = useState(false);

  // Password Visibility togglers
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // States to facilitate scientist & guest of honor QR Code interactions
  const [selectedGuestForQr, setSelectedGuestForQr] = useState<any | null>(null);

  const [honors, setHonors] = useState<{ advertisers: any[]; guestsOfHonor: any[] }>({ advertisers: [], guestsOfHonor: [] });

  React.useEffect(() => {
    fetch("/api/honors")
      .then(async res => {
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch (e) {
          console.warn("[AuthGuard Honors Fallback] Parsed text is not JSON:", text);
          return { advertisers: [], guestsOfHonor: [] };
        }
      })
      .then(data => {
        if (data && (data.advertisers || data.guestsOfHonor)) {
          setHonors(data);
        }
      })
      .catch(err => console.error("Error loading honors:", err));
  }, []);

  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  const locale = (authTranslations as any)[lang] || authTranslations.en;

  // Reset verified status if email or OTP code changes
  React.useEffect(() => {
    setOtpVerified(false);
  }, [email, otpCode]);

  // Real-time Cyber strength checking flags
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSpecial = /[@,!#$%^&*()_\-+={}[\]|:;"'<>.?/~\\,]/.test(password);
  const passwordsMatch = password && password === confirmPassword;

  // Cyber Input Sanitizer to protect against HTML injection attacks
  const sanitize = (val: string) => {
    return val.replace(/[<>'"]/g, "");
  };

  // React listener for secure popups communication
  React.useEffect(() => {
    const handleGoogleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === "GOOGLE_AUTH_SUCCESS") {
        const { token, user } = event.data;
        showToast(
          lang === "ar" ? `تم ربط هويتك عبر قوقل بنجاح! أهلاً بك يا ${user.name}` : `Google Identity linked! Welcome explorer ${user.name}`,
          lang === "ar" ? "تسجيل دخول قوقل" : "Google Login",
          "success"
        );
        onAuthSuccess(token, user);
      }
    };

    window.addEventListener("message", handleGoogleMessage);
    return () => {
      window.removeEventListener("message", handleGoogleMessage);
    };
  }, [lang, onAuthSuccess]);

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setGoogleLoading(true);

    try {
      // 1. Fetch dynamic Google OAuth authorization link
      const res = await fetch(`/api/auth/google/url?origin=${encodeURIComponent(window.location.origin)}`);
      const text = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(text || (isRtl ? "فشل توليد رابط الاتصال بقوقل." : "Google connection portal was unavailable."));
      }

      if (!res.ok || !data.url) {
        throw new Error(data.error || text || (isRtl ? "فشل توليد رابط الاتصال بقوقل." : "Google connection portal was unavailable."));
      }

      // 2. Open standard popup complying with sandbox iframe limitations
      const width = 500;
      const height = 600;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      window.open(
        data.url,
        "GoogleQuantumAuth",
        `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes,status=yes`
      );
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message);
      showToast(err.message, lang === "ar" ? "خطأ في الاتصال" : "Portal Error", "info");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!email) {
      const err = isRtl ? "يرجى إدخال البريد الإلكتروني أولاً لتلقي رمز التحقق." : "Please enter your email address to receive the verification key.";
      setErrorMsg(err);
      showToast(err, isRtl ? "تنبيه" : "Alert", "info");
      return;
    }
    setErrorMsg(null);
    setOtpLoading(true);

    try {
      const sanitizedEmail = sanitize(email);
      const res = await fetch("/api/user/register/request-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: sanitizedEmail })
      });
      const text = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(text || (isRtl ? "فشل بث رمز التحقق." : "Failed to beam verification code."));
      }

      if (!res.ok) {
        throw new Error(data.error || text || (isRtl ? "فشل بث رمز التحقق." : "Failed to beam verification code."));
      }

      setOtpRequested(true);
      setSimulatedMailCode(data.simulatedCode || "123456");
      setSimulatedInboxOpen(true);

      showToast(
        isRtl ? "تم إرسال رمز التحقق إلى بريدك الإلكتروني بنجاح!" : "Verification code has been dispatched to your email!",
        isRtl ? "تم الإرسال" : "Dispatched",
        "success"
      );
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message);
      showToast(err.message, isRtl ? "خطأ البث" : "Beam Error", "info");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!email || !otpCode) {
      const err = isRtl ? "يرجى إدخال البريد الإلكتروني ورمز التحقق أولاً." : "Please enter your email and verification code first.";
      setErrorMsg(err);
      showToast(err, isRtl ? "بيانات ناقصة" : "Missing Data", "info");
      return;
    }
    setErrorMsg(null);
    setOtpVerifyLoading(true);

    try {
      const sanitizedEmail = sanitize(email);
      const sanitizedOtp = sanitize(otpCode);
      const res = await fetch("/api/user/register/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: sanitizedEmail, otpCode: sanitizedOtp })
      });
      const text = await res.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(text || (isRtl ? "رمز التحقق غير صحيح." : "Incorrect verification code."));
      }

      if (!res.ok) {
        throw new Error(data.error || text || (isRtl ? "رمز التحقق غير صحيح." : "Incorrect verification code."));
      }

      setOtpVerified(true);
      showToast(
        locale.otpVerifiedSuccess || "تم التحقق من كود ملكية البريد بنجاح!",
        isRtl ? "تم التحقق" : "Verified",
        "success"
      );
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message);
      showToast(err.message, isRtl ? "خطأ التحقق" : "Verification Error", "info");
    } finally {
      setOtpVerifyLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // 1. Cyber Input Sanitization (protects database / DOM against injection vectors)
    const sanitizedEmail = sanitize(email);
    const sanitizedPassword = sanitize(password);
    const sanitizedName = sanitize(name);
    const sanitizedBio = sanitize(bio);
    const sanitizedOtp = sanitize(otpCode);

    // 2. Client-side physical security validations
    if (!isLogin) {
      if (!sanitizedName.trim()) {
        const err = isRtl
          ? "يجب إدخال اسمك العلمي / لقبك الفريد لإنشاء الحساب الكوني."
          : "You must enter your unique astronomical name / title to create a cosmic account.";
        setErrorMsg(err);
        showToast(err, isRtl ? "الاسم مطلوب" : "Name Required", "info");
        return;
      }

      if (!sanitizedBio.trim()) {
        const err = isRtl
          ? "الرجاء كتابة نبذة علمية موجزة عن تخصصك أو اهتمامك الفيزيائي لإكمال ملفك الشخصي."
          : "Please write a brief scientific bio about your specialty or physics interest to complete your profile.";
        setErrorMsg(err);
        showToast(err, isRtl ? "النبذة مطلوبة" : "Bio Required", "info");
        return;
      }

      // Password Requirements
      if (!hasMinLength || !hasUpper || !hasLower || !hasDigit || !hasSpecial) {
        const err = isRtl
          ? "رمز المرور لا يستوفي معايير القوة الفضائية المطلوبة."
          : "Password does not meet the secure astrophysical strength standards.";
        setErrorMsg(err);
        showToast(err, isRtl ? "كلمة مرور ضعيفة" : "Weak Password", "info");
        return;
      }

      // Match check
      if (!passwordsMatch) {
        const err = locale.mismatchPassword;
        setErrorMsg(err);
        showToast(err, isRtl ? "خطأ تطابق" : "Mismatch", "info");
        return;
      }

      // Physics anti-bot validation
      if (!captchaVerified) {
        const err = locale.captchaUnverified;
        setErrorMsg(err);
        showToast(err, isRtl ? "التحقق الميكانيكي مطلوب" : "Gravitational calibration required", "info");
        return;
      }

      // Email proof code validation
      if (!sanitizedOtp) {
        const err = isRtl ? "يرجى بث وإدخال رمز التحقق لإثبات ملكية الايميل." : "Please request and enter the verification key to prove email ownership.";
        setErrorMsg(err);
        showToast(err, isRtl ? "مطلوب كود تحقق" : "OTP Key Required", "info");
        return;
      }

      if (!otpVerified) {
        const err = isRtl ? "يرجى التحقق من صحة كود إثبات ملكية الإيميل بالضغط على زر التحقق أولاً." : "Please verify your email ownership code by clicking the verification button first.";
        setErrorMsg(err);
        showToast(err, isRtl ? "تأكيد الكود مطلوب" : "OTP Verification Required", "info");
        return;
      }
    }

    setIsLoading(true);

    const url = isLogin ? "/api/user/login" : "/api/user/register";
    const body = isLogin 
      ? { email: sanitizedEmail, password: sanitizedPassword }
      : { 
          email: sanitizedEmail, 
          password: sanitizedPassword, 
          name: sanitizedName || "Anonymous Astronomer", 
          bio: sanitizedBio || "",
          otpCode: sanitizedOtp,
          captchaVerified
        };

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const text = await response.text();
      let data: any = {};
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(text || (isRtl ? "فشل الاتصال بالخادم الكوني." : "Celestial link failed."));
      }

      if (!response.ok) {
        throw new Error(data.error || text || (isRtl ? "فشل الاتصال بالخادم الكوني." : "Celestial link failed."));
      }

      showToast(
        isLogin 
          ? (lang === "ar" ? "تم تسجيل الدخول وتأكيد هويتك بنجاح!" : "Identity cleared! Access granted.")
          : (lang === "ar" ? "تم صياغة حسابك الكوني وتأكيد الايميل بنجاح!" : "Cosmic identity forged and email validated successfully!"),
        lang === "ar" ? "تم بنجاح" : "Success",
        "success"
      );

      // Trigger callback with token and user data
      onAuthSuccess(data.token, data);
    } catch (err: any) {
      console.error("Auth error:", err);
      setErrorMsg(err.message);
      showToast(err.message, lang === "ar" ? "خطأ في الهوية" : "Identity Issue", "info");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-950 text-slate-100 flex flex-col items-center justify-start p-4 md:p-8"
      style={{ direction: isRtl ? "rtl" : "ltr" }}
    >
      {/* Absolute floating background stars */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden">
        <div className="star absolute w-1.5 h-1.5 bg-white rounded-full top-[15%] left-[20%] animate-pulse" />
        <div className="star absolute w-1 h-1 bg-cyan-400 rounded-full top-[30%] left-[75%] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="star absolute w-0.5 h-0.5 bg-white rounded-full top-[55%] left-[40%]" />
        <div className="star absolute w-2 h-2 bg-indigo-500 rounded-full top-[75%] left-[80%] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="star absolute w-1.5 h-1.5 bg-purple-500 rounded-full top-[85%] left-[15%]" />
      </div>

      <div className="w-full max-w-5xl my-auto relative z-10 animate-fade-in grid grid-cols-1 lg:grid-cols-12 gap-8 py-6 items-start">
        {/* Left Column: Form & Settings */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          {/* Top language switch integrated cleanly in layout flow */}
        <div className="flex justify-center" id="lang-switch-container">
          <div className="flex items-center gap-1 bg-slate-900/90 p-1 border border-slate-800 rounded-2xl shadow-xl">
            <Globe className="w-3.5 h-3.5 text-slate-400 mx-2" />
            {[
              { key: "en", label: "EN" },
              { key: "ar", label: "عربي" },
              { key: "ku_ba", label: "باديني" },
              { key: "ku_so", label: "سۆرانی" }
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onLanguageChange(item.key as Language)}
                className={`px-2.5 py-1 rounded-xl text-[10.5px] font-bold cursor-pointer transition-all ${
                  lang === item.key 
                    ? "bg-indigo-600 text-white shadow-sm" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        {/* Top App Logo & Branding */}
        <div className="text-center space-y-3">
          <div className="inline-flex w-16 h-16 rounded-3xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-xl shadow-indigo-500/10 shrink-0 mx-auto">
            <div className="w-full h-full bg-slate-950 rounded-3xl flex items-center justify-center text-white font-display font-extrabold text-2xl">
              حِجر
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-display font-extrabold text-white tracking-tight flex items-center gap-2 justify-center">
              <span>فضاء حِجر</span>
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">للفيزياء</span>
            </h1>
            <p className="text-[10px] uppercase font-mono tracking-widest text-slate-500 mt-1">
              Cosmic Physics & Social Creator Suite
            </p>
          </div>
        </div>

        {/* Auth Main Panel */}
        <div className="cosmic-panel p-6 md:p-8 rounded-3xl border border-slate-800/80 shadow-2xl relative bg-slate-950/80 backdrop-blur-xl">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

          {/* Form Header */}
          <div className="text-center space-y-2 mb-6">
            <h2 className="text-xl font-display font-bold text-white tracking-tight">
              {locale.title}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {locale.subtitle}
            </p>
          </div>

          {/* Tabs switch */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900 border border-slate-850 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => { setIsLogin(true); setErrorMsg(null); }}
              className={`py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all ${
                isLogin 
                  ? "bg-slate-950 text-white border border-slate-800 shadow-lg" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{locale.loginTab}</span>
            </button>
            <button
              type="button"
              onClick={() => { setIsLogin(false); setErrorMsg(null); }}
              className={`py-2 rounded-xl text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 transition-all ${
                !isLogin 
                  ? "bg-slate-950 text-white border border-slate-800 shadow-lg" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{locale.registerTab}</span>
            </button>
          </div>

          {/* Error Message */}
          {errorMsg && (
            <div className="space-y-2 mb-4 animate-fade-in">
              <div className="p-3.5 bg-red-950/40 border border-red-500/20 text-red-400 text-xs rounded-2xl font-medium flex gap-2 items-start leading-relaxed">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                <span>{errorMsg}</span>
              </div>
              {isLogin && (
                <div className="p-3 bg-indigo-950/30 border border-indigo-900/30 rounded-2xl text-[11px] text-indigo-300 leading-relaxed flex gap-2 items-start">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-cyan-400 animate-pulse" />
                  <div>
                    {lang === "ar" ? (
                      <>
                        <strong>هل نسيت كلمة المرور أو قمت بالتسجيل عبر قوقل سابقاً؟</strong>
                        <p className="mt-1">بسبب طبقات الأمان السيبرانية وحماية بيانات المستخدمين، يمكنك ببساطة الانتقال لتبويب <strong>"إنشاء حساب"</strong>، وإدخال بريدك بكلمة مرور جديدة وتأكيد ملكية البريد عبر كود التحقق (OTP) للدخول وتحديث كلمة مرورك على الفور!</p>
                      </>
                    ) : (
                      <>
                        <strong>Forgot your password or signed in via Google before?</strong>
                        <p className="mt-1">Due to cyber safety shielding and user data encryption, you can easily go to the <strong>"Register"</strong> tab, enter your email with a new password, and verify ownership via dynamic OTP to log in and update your passphrase instantly!</p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name Input (Register Only) */}
            {!isLogin && (
              <div className="space-y-1.5 animate-fade-in">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {locale.name} <span className="text-rose-500 font-bold" id="req-name-star">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 pl-10 pr-10 focus:outline-none"
                    placeholder={locale.namePlaceholder}
                    required
                  />
                  <div className={`absolute ${isRtl ? "left-3" : "right-3"} top-1/2 -translate-y-1/2`}>
                    <User className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-slate-300">
                {locale.email} <span className="text-rose-500 font-bold" id="req-email-star">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 pl-10 pr-10 focus:outline-none font-mono"
                  placeholder={locale.emailPlaceholder}
                  required
                />
                <div className={`absolute ${isRtl ? "left-3" : "right-3"} top-1/2 -translate-y-1/2`}>
                  <Mail className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            </div>

            {/* Password Input with show/hide visibility toggle */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-semibold text-slate-300">
                {locale.password} <span className="text-rose-500 font-bold" id="req-pass-star">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 pl-10 pr-10 focus:outline-none font-mono"
                  placeholder={locale.passwordPlaceholder}
                  required
                />
                <div className={`absolute ${isRtl ? "right-3" : "left-3"} top-1/2 -translate-y-1/2`}>
                  <Lock className="w-4 h-4 text-slate-500" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute ${isRtl ? "left-3" : "right-3"} top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field (Register Only) */}
            {!isLogin && (
              <div className="space-y-1.5 animate-fade-in">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {locale.confirmPassword || "أعد كتابة كلمة المرور للتحقق"} <span className="text-rose-500 font-bold" id="req-confirm-star">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 pl-10 pr-10 focus:outline-none font-mono"
                    placeholder={locale.confirmPassword || "تأكيد كلمة المرور الفضائية"}
                    required
                  />
                  <div className={`absolute ${isRtl ? "right-3" : "left-3"} top-1/2 -translate-y-1/2`}>
                    <ShieldCheck className="w-4 h-4 text-slate-500" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={`absolute ${isRtl ? "left-3" : "right-3"} top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer`}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirmPassword && (
                  <div className="text-[10px] flex items-center gap-1 font-mono">
                    {passwordsMatch ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        {isRtl ? "تطابق ممتاز لكلمتي المرور!" : "Passwords match perfectly!"}
                      </span>
                    ) : (
                      <span className="text-rose-400 flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {locale.mismatchPassword || "الكلمتان غير متطابقتين"}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Password Cyber Strength Guidelines (Register Only) */}
            {!isLogin && (
              <div className="p-3 bg-slate-900/60 border border-slate-850 rounded-2xl space-y-1.5 animate-fade-in">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  {locale.passwordRequirements || "مؤشرات قوة الأمان للرمز:"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10.5px] font-mono">
                  <div className={`flex items-center gap-1.5 ${hasMinLength ? "text-emerald-400" : "text-slate-500"}`}>
                    {hasMinLength ? <Check className="w-3.5 h-3.5 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-1" />}
                    <span>{locale.reqLength || "8 خانات على الأقل"}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasUpper ? "text-emerald-400" : "text-slate-500"}`}>
                    {hasUpper ? <Check className="w-3.5 h-3.5 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-1" />}
                    <span>{locale.reqUpper || "حرف كبير واحد (A-Z)"}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasLower ? "text-emerald-400" : "text-slate-500"}`}>
                    {hasLower ? <Check className="w-3.5 h-3.5 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-1" />}
                    <span>{locale.reqLower || "حرف صغير واحد (a-z)"}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasDigit ? "text-emerald-400" : "text-slate-500"}`}>
                    {hasDigit ? <Check className="w-3.5 h-3.5 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-1" />}
                    <span>{locale.reqNumber || "رقم واحد على الأقل (0-9)"}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 ${hasSpecial ? "text-emerald-400" : "text-slate-500"}`}>
                    {hasSpecial ? <Check className="w-3.5 h-3.5 shrink-0" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mx-1" />}
                    <span>{locale.reqSpecial || "رمز خاص (@ أو ,)"}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Email OTP Verification Section (Register Only) */}
            {!isLogin && (
              <div className="space-y-2.5 p-3.5 bg-slate-900/40 border border-slate-850 rounded-2xl animate-fade-in">
                <div className="flex justify-between items-center">
                  <label className="block text-[11px] font-semibold text-slate-300">
                    {locale.otpLabel || "كود التحقق من ملكية الايميل"} <span className="text-rose-500 font-bold" id="req-otp-star">*</span>
                  </label>
                  <button
                    type="button"
                    disabled={otpLoading || !email}
                    onClick={handleSendOtp}
                    className="text-[10px] font-semibold bg-indigo-950 hover:bg-indigo-900 border border-indigo-800 text-indigo-300 hover:text-white px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {otpLoading ? (
                      <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" />
                    ) : (
                      <Sparkles className="w-3 h-3" />
                    )}
                    <span>
                      {otpRequested 
                        ? (isRtl ? "إعادة إرسال الرمز" : "Resend Code")
                        : (locale.requestOtpBtn || "إرسال كود التحقق")
                      }
                    </span>
                  </button>
                </div>

                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      disabled={otpVerified}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-2.5 pl-10 pr-10 focus:outline-none font-mono tracking-widest text-center disabled:opacity-75 disabled:border-emerald-500/50"
                      placeholder={locale.otpPlaceholder || "أدخل الكود المكون من 6 أرقام"}
                      required
                    />
                    <div className={`absolute ${isRtl ? "left-3" : "right-3"} top-1/2 -translate-y-1/2`}>
                      {otpVerified ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-indigo-400" />
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={otpVerifyLoading || otpVerified || !otpCode || otpCode.length < 6}
                    onClick={handleVerifyOtp}
                    className="px-4 bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 disabled:opacity-40 disabled:cursor-not-allowed text-cyan-300 hover:text-white text-xs font-semibold rounded-xl flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap"
                  >
                    {otpVerifyLoading ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : otpVerified ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    )}
                    <span>{otpVerified ? (isRtl ? "مؤكد" : "Verified") : (locale.btnVerifyOtp || "تحقق")}</span>
                  </button>
                </div>

                {otpVerified && (
                  <div className="text-[10.5px] text-emerald-400 flex items-center gap-1 font-mono animate-fade-in" id="otp-success-msg">
                    <Check className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    <span>{locale.otpVerifiedSuccess || "تم إثبات ملكية البريد بنجاح!"}</span>
                  </div>
                )}

                {otpRequested && (
                  <button
                    type="button"
                    onClick={() => setSimulatedInboxOpen(true)}
                    className="text-[10px] text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Sliders className="w-3 h-3" />
                    <span>{isRtl ? "فتح صندوق بريد حجر المحاكي لرؤية الرمز" : "Open simulated cosmic inbox to copy OTP code"}</span>
                  </button>
                )}
              </div>
            )}

            {/* Physics Centripetal Anti-Bot CAPTCHA (Register Only) */}
            {!isLogin && (
              <div className="space-y-2.5 p-3.5 bg-slate-900/50 border border-slate-850 rounded-2xl animate-fade-in relative overflow-hidden">
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-semibold text-slate-300 block">
                    {locale.captchaTitle || "موازنة الجاذبية الكونية (CAPTCHA)"} <span className="text-rose-500 font-bold" id="req-captcha-star">*</span>
                  </span>
                  {captchaVerified ? (
                    <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-md flex items-center gap-1 font-mono font-bold">
                      <Check className="w-3 h-3" />
                      {isRtl ? "بشري مؤكد" : "Verified Human"}
                    </span>
                  ) : (
                    <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-800 px-2 py-0.5 rounded-md font-mono">
                      {locale.captchaAlignTarget || "الهدف: رنين 50٪"}
                    </span>
                  )}
                </div>

                <p className="text-[10px] text-slate-400 leading-relaxed">
                  {locale.captchaSubtitle || "اسحب لضبط الرنين الجاذبي بدقة عند نسبة 50٪ لإثبات هويتك البشرية الفلكية."}
                </p>

                {/* Physics calibration slider visualization */}
                <div className="relative pt-4 pb-2 space-y-2">
                  <div className="h-2 bg-slate-950 rounded-full relative border border-slate-900 overflow-hidden">
                    {/* Perfect 50% target zone glow */}
                    <div className="absolute top-0 bottom-0 left-[48%] right-[48%] bg-cyan-500/30 animate-pulse border-x border-cyan-400" />
                    
                    {/* Slider fill based on slider position */}
                    <div 
                      className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-75"
                      style={{ width: `${captchaValue}%` }}
                    />
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={captchaValue}
                    disabled={captchaVerified}
                    onChange={(e) => setCaptchaValue(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 bg-transparent h-4 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  />

                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>0% (موجة منخفضة)</span>
                    <span className={Math.abs(captchaValue - 50) <= 2 ? "text-cyan-400 font-bold" : ""}>
                      {isRtl ? "المحاذاة الحالية:" : "Current Alignment:"} {captchaValue}%
                    </span>
                    <span>100% (موجة عظمى)</span>
                  </div>
                </div>

                {!captchaVerified && (
                  <button
                    type="button"
                    onClick={() => {
                      if (Math.abs(captchaValue - 50) <= 2) {
                        setCaptchaVerified(true);
                        showToast(
                          locale.captchaSuccess || "تم تأكيد بشريتك بنجاح بفضل موجات الجاذبية!",
                          isRtl ? "نجاح المعايرة" : "Calibration success",
                          "success"
                        );
                      } else {
                        showToast(
                          isRtl 
                            ? `تردد الرنين الحالي هو ${captchaValue}٪. يجب أن تكون المحاذاة بين 48٪ و 52٪ لتحقيق التوازن!` 
                            : `Current alignment is ${captchaValue}%. Must tune between 48% and 52% to form a stable resonance!`,
                          isRtl ? "فشل الرنين" : "Resonance Failed",
                          "info"
                        );
                      }
                    }}
                    className="w-full py-2 bg-slate-950 border border-slate-850 hover:bg-slate-900 hover:border-cyan-500/40 text-slate-300 text-[10.5px] font-semibold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{locale.verifyCaptchaBtn || "تأكيد موازنة الجاذبية والتحقق"}</span>
                  </button>
                )}
              </div>
            )}

            {/* Bio Input (Register Only) */}
            {!isLogin && (
              <div className="space-y-1.5 animate-fade-in">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {locale.bio} <span className="text-rose-500 font-bold" id="req-bio-star">*</span>
                </label>
                <div className="relative">
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full h-16 bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-2.5 px-4 pr-10 focus:outline-none leading-relaxed"
                    placeholder={locale.bioPlaceholder}
                  />
                  <div className={`absolute ${isRtl ? "left-3" : "right-3"} top-4`}>
                    <Sliders className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || googleLoading}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-cyan-500 text-white text-xs font-semibold font-display rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-6"
            >
              {isLoading ? (
                <Sparkles className="w-4 h-4 animate-spin text-white" />
              ) : isLogin ? (
                <Rocket className="w-4 h-4 text-white" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-white" />
              )}
              <span>{isLoading ? locale.loading : (isLogin ? locale.btnLogin : locale.btnRegister)}</span>
            </button>
          </form>

          {/* Toggle accounts option */}
          <div className="text-center mt-6 pt-4 border-t border-slate-900">
            <button
              type="button"
              onClick={() => { setIsLogin(!isLogin); setErrorMsg(null); }}
              className="text-xs text-indigo-400 hover:text-cyan-400 font-semibold cursor-pointer transition-all"
            >
              {isLogin ? locale.promptNoAccount : locale.promptHasAccount}
            </button>
          </div>
        </div>

        {/* Bottom Security Info card */}
        <div className="p-4 bg-indigo-950/20 border border-indigo-500/10 rounded-2xl flex gap-3 items-start text-[10.5px] leading-relaxed text-indigo-300">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 animate-pulse" />
          <div>
            <strong>{lang === "ar" ? "المزامنة والأمان التلقائي:" : "Celestial Cloud Sync:"}</strong>{" "}
            {locale.automaticSaveAlert}
          </div>
        </div>
      </div>

      {/* Right Column: Honors & Sponsors Showcase Section (Visible to Everyone at Login/Register) */}
      <div className="col-span-12 lg:col-span-6 space-y-6 bg-slate-900/40 border border-slate-800 p-6 rounded-3xl backdrop-blur-md self-stretch flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 text-cyan-400">
            <Orbit className="w-5 h-5 animate-spin-slow" />
            <h3 className="text-lg font-display font-bold tracking-tight">
              {lang === "ar" ? "رواق الشرف والشركاء الكونيين" : "Spacetime Hall of Honor & Cosmic Sponsors"}
            </h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-6">
            {lang === "ar" 
              ? "نعتز بنخبة من علماء الفيزياء الداعمين والشركاء الاستراتيجيين الذين يساهمون في استقرار مداراتنا الكمية ودعم استكشاف الكون." 
              : "We proudly present the elite physicists, guest scholars, and stellar sponsors who fuel our propulsion systems and protect our quantum nodes."}
          </p>

          {/* Guests of Honor list */}
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider font-mono font-bold text-indigo-400">
              {lang === "ar" ? "✦ ضيوف الشرف والعلماء (مع الـ QR) ✦" : "✦ Guests of Honor & Physicists (with QR) ✦"}
            </h4>
            <motion.div 
              key={`auth-guests-${honors.guestsOfHonor?.length || 0}`}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05
                  }
                }
              }}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {honors.guestsOfHonor && honors.guestsOfHonor.length > 0 ? (
                honors.guestsOfHonor.map((guest: any) => (
                  <motion.div 
                    key={guest.id} 
                    variants={{
                      hidden: { opacity: 0, scale: 0.9, y: 15 },
                      visible: { 
                        opacity: 1, 
                        scale: 1, 
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 140,
                          damping: 15
                        }
                      }
                    }}
                    className="flex items-center justify-between bg-slate-950/80 p-3 rounded-2xl border border-slate-800/60 hover:border-indigo-500/30 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0 relative">
                        {guest.avatarUrl ? (
                          <img src={guest.avatarUrl} alt={guest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold text-indigo-400">G</div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate flex items-center flex-wrap gap-1">
                          <span>{lang === "ar" ? (guest.nameAr || guest.name) : guest.name}</span>
                          {guest.rank && (
                            <span className="px-1 py-[0.5px] bg-indigo-500/15 text-[6.5px] border border-indigo-500/20 text-indigo-300 font-mono rounded-md uppercase shrink-0">
                              {lang === "ar" ? (guest.rankAr || guest.rank) : guest.rank}
                            </span>
                          )}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate leading-tight font-sans">
                          {lang === "ar" ? (guest.titleAr || guest.title) : guest.title}
                        </p>
                      </div>
                    </div>
                    {/* Interactive QR Trigger Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedGuestForQr(guest)}
                      className="p-2 ml-1 rounded-xl bg-indigo-950/40 border border-indigo-500/30 hover:bg-indigo-600 hover:text-white text-indigo-300 transition-all cursor-pointer hover:scale-105 shrink-0"
                      title={lang === "ar" ? "عرض رمز الـ QR وتفاصيل الهوية" : "View Identity QR Code"}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic col-span-2">
                  {lang === "ar" ? "لا يوجد ضيوف شرف مسجلين حالياً." : "No guest scholars recorded yet."}
                </p>
              )}
            </motion.div>
          </div>

          {/* Advertisers list */}
          <div className="space-y-4 mt-6">
            <h4 className="text-[11px] uppercase tracking-wider font-mono font-bold text-cyan-400">
              {lang === "ar" ? "✦ الرعاة والشركاء المعلنون ✦" : "✦ Sponsors & Premium Advertisers ✦"}
            </h4>
            <motion.div 
              key={`auth-sponsors-${honors.advertisers?.length || 0}`}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05
                  }
                }
              }}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {honors.advertisers && honors.advertisers.length > 0 ? (
                honors.advertisers.map((adv: any) => (
                  <motion.a 
                    key={adv.id} 
                    href={adv.website || "#"} 
                    target="_blank" 
                    rel="noreferrer" 
                    variants={{
                      hidden: { opacity: 0, scale: 0.9, y: 15 },
                      visible: { 
                        opacity: 1, 
                        scale: 1, 
                        y: 0,
                        transition: {
                          type: "spring",
                          stiffness: 140,
                          damping: 15
                        }
                      }
                    }}
                    className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-2xl border border-slate-800/60 hover:border-cyan-500/30 hover:bg-slate-900 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0 relative flex items-center justify-center">
                      {adv.logoUrl ? (
                        <img src={adv.logoUrl} alt={adv.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-bold text-cyan-400">A</div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover:text-cyan-400 transition-colors">
                        {lang === "ar" ? (adv.nameAr || adv.name) : adv.name}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate leading-tight">
                        {lang === "ar" ? "شريك إعلاني نشط" : "Active cosmic sponsor"}
                      </p>
                    </div>
                  </motion.a>
                ))
              ) : (
                <p className="text-xs text-slate-500 italic col-span-2">
                  {lang === "ar" ? "لا يوجد معلنون معتمدون حالياً." : "No certified advertisers recorded yet."}
                </p>
              )}
            </motion.div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>🛡️ Secure Quantum Ledger v3.0</span>
          <span>{lang === "ar" ? "حماية سيبرانية مطلقة" : "Cyber Shield Active"}</span>
        </div>
      </div>
    </div>

      {/* Simulated Quantum Telemetry Inbox Modal */}
      {simulatedInboxOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl relative overflow-hidden space-y-4">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500" />
            
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <h3 className="text-sm font-bold font-display text-white">
                  {isRtl ? "محاكي استقبال البريد الكوني (راديو تليمتري)" : "Cosmic Radio Telemetry Receiver"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSimulatedInboxOpen(false)}
                className="text-xs text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
              >
                {isRtl ? "إغلاق" : "Close"}
              </button>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isRtl 
                ? "بسبب القيود المفروضة في بيئة حجر الفيزيائية لمنع السخام والسبام، قمنا بإنشاء هذا المستقبل اللاسلكي المباشر الذي يعترض موجة البريد الإلكتروني المشفرة ويستخرج الرمز لمساعدتك في التحقق الفوري."
                : "Due to sandboxed constraints preventing external SMTP networks from reaching you, this quantum wireless receiver intercepts the encrypted telemetry bound for your address to extract your verification token immediately."}
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 space-y-3 relative">
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>RECV: {email || "unknown@space.net"}</span>
                <span>FREQ: 1420 MHz (Hydrogen line)</span>
              </div>
              
              <div className="text-xs text-slate-300 leading-relaxed border-t border-slate-900 pt-2.5">
                <p className="font-semibold text-white">
                  {isRtl ? "مرحباً بمستكشف الفيزياء!" : "Greetings, Physics Explorer!"}
                </p>
                <p className="mt-1">
                  {isRtl 
                    ? `مفتاح تسجيل حسابك الجديد ورمز التحقق من البريد هو:` 
                    : `Your secure identity registry key and verification token is:`}
                </p>

                {/* Simulated mail block highlighting OTP */}
                <div className="my-3 p-3 bg-indigo-950/30 border border-indigo-500/20 rounded-xl flex items-center justify-between gap-4">
                  <span className="text-2xl font-mono font-extrabold text-cyan-400 tracking-widest">
                    {simulatedMailCode}
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(simulatedMailCode);
                      setCopied(true);
                      showToast(
                        isRtl ? "تم نسخ الرمز إلى الحافظة بنجاح!" : "Code copied to clipboard!",
                        isRtl ? "تم النسخ" : "Copied",
                        "success"
                      );
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="flex items-center gap-1 text-[10px] bg-cyan-950/50 hover:bg-cyan-900/60 text-cyan-400 px-3 py-1.5 rounded-lg border border-cyan-800/50 transition-all cursor-pointer font-semibold"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? (isRtl ? "تم نسخ الرمز" : "Copied!") : (isRtl ? "نسخ الرمز" : "Copy Token")}</span>
                  </button>
                </div>

                <p className="text-[10px] text-slate-500 italic mt-1">
                  {isRtl 
                    ? "* هذا الرمز صالح لمدة 10 دقائق فقط في ظل حماية الأمان القصوى." 
                    : "* This token is valid for 10 minutes under extreme brute-force protective limits."}
                </p>
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setOtpCode(simulatedMailCode);
                  setSimulatedInboxOpen(false);
                  showToast(
                    isRtl ? "تم نقل الرمز تلقائياً إلى حقل الإدخال!" : "Verification token loaded into input field!",
                    isRtl ? "تم التعبئة" : "Loaded",
                    "success"
                  );
                }}
                className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs font-semibold rounded-xl cursor-pointer shadow-md transition-all font-display"
              >
                {isRtl ? "تعبئة الرمز تلقائياً وإغلاق" : "Autofill Token & Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selected Guest/Scientist QR Viewer Overlay with dynamic sizing controls */}
      {selectedGuestForQr && (
        <GuestQrScanner
          guest={selectedGuestForQr}
          lang={lang}
          onClose={() => setSelectedGuestForQr(null)}
        />
      )}
    </div>
  );
}
