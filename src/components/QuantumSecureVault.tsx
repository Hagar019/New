import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Unlock, FileText, Trash2, Key, Sparkles, Database, ShieldAlert, Cpu, Download, RefreshCw, Eye, EyeOff, Orbit } from "lucide-react";
import { showToast } from "./ToastNotification";
import { Language } from "../translations";
import { triggerHaptic, hapticPresets } from "../lib/haptic";

interface QuantumSecureVaultProps {
  lang: Language;
}

interface SecureFile {
  id: string;
  name: string;
  size: number;
  physicsWeight: string; // physics-based weight placeholder, e.g., "3.4 TeV"
  entropyRating: string; // e.g., "99.999% Quantum Locked"
  createdAt: string;
}

const vaultTranslations = {
  en: {
    title: "Quantum Secured Archive",
    subtitle: "Every astronomer possesses a secure personal spacetime envelope. Your files are fully encrypted on the server with AES-256 physical disk encryption, shielded from cosmic telemetry.",
    noFiles: "Your quantum orbital safe is empty. Create a document or upload calculations to warp them into the secure archive.",
    fileName: "File Identifier / Formula Name",
    fileContent: "Sensitive Data / Astronomical Equations",
    entropyKey: "Quantum Shield Passphrase (Optional Key)",
    btnEncrypt: "Collapse into Gravitational Safe",
    encrypting: "Executing Quantum Wave Collapse...",
    successSave: "Document collapsed and stored inside your secure spacetime file directory!",
    activeFiles: "Spacetime Files Portfolio",
    decrypting: "Unfolding Quantum Wave State...",
    shredding: "Disintegrating into Schwarzschild Singularity...",
    shredSuccess: "File completely shredded! No sub-atomic traces remain in local or remote sectors.",
    errFetch: "Failed to access personal secured file inventory.",
    errSave: "Quantum transmission failed. Check authorization keys.",
    errDecrypt: "Quantum decryption failed. Invalid wave passphrase.",
    sizeLabel: "Information Density",
    securityRating: "Entropy Shield",
    downloadBtn: "Decrypt & Open",
    shredBtn: "Singularity Shred",
    filePlaceholder: "e.g., dark_matter_computations.txt",
    contentPlaceholder: "Paste your raw calculation variables, secret ideas, or sensitive equations here...",
    shredWarning: "Secure Shredding uses multi-pass physical overwriting before disk unlinking to prevent any holographic recovery.",
  },
  ar: {
    title: "أرشيف حِجر الفلكي المشفر",
    subtitle: "يمتلك كل فلكي كبسولة فضاء شخصية آمنة. ملفاتك مشفرة بالكامل على الخادم باستخدام تشفير القرص الصلب AES-256، ومحمية من التجسس الكوني والمسح السيبراني.",
    noFiles: "خزنتك الفلكية المشفرة فارغة حالياً. اكتب أو ارفع ملف حسابات جديد لتقوم بضغطه وتشفيره في أرشيفك الشخصي.",
    fileName: "اسم الملف الفلكي / المعادلة السرية",
    fileContent: "المعادلات الفيزيائية / الحسابات الحساسة",
    entropyKey: "مفتاح تشفير الخزانة الكمي (اختياري)",
    btnEncrypt: "ضغط وتشفير في الجاذبية الآمنة",
    encrypting: "جاري استدعاء الانهيار الموجي الكمي للتشفير...",
    successSave: "تم ضغط المستند وتشفيره بنجاح داخل ملفاتك الشخصية الفلكية الآمنة!",
    activeFiles: "حقيبة ملفاتك المشفرة النشطة",
    decrypting: "جاري بسط وتفكيك الانهيار الموجي...",
    shredding: "جاري تمزيق وتفتيت الملف في ثقب أسود صامت...",
    shredSuccess: "تم فرم وتمزيق الملف نهائياً! لا توجد بصمات دون ذرية متبقية في أي قطاع.",
    errFetch: "فشل الوصول إلى أرشيف ملفاتك الشخصية المؤمنة.",
    errSave: "فشل الإرسال الكمي الفلكي. تحقق من صلاحيات الدخول.",
    errDecrypt: "فشل فك التشفير. مفتاح التشفير الكمي غير متطابق مع اهتزاز الملف.",
    sizeLabel: "كثافة المعلومات",
    securityRating: "درع العشوائية",
    downloadBtn: "فك التشفير وبسط الملف",
    shredBtn: "تمزيق في الثقب الأسود",
    filePlaceholder: "مثال: حسابات_المادة_المظلمة.txt",
    contentPlaceholder: "اكتب هنا المعادلات السرية، الحسابات الفلكية الحساسة، أو ملاحظات بحوث الثقوب الدودية...",
    shredWarning: "الفرم الآمن يقوم بالكتابة فوق الملف في القرص الصلب لعدة مرات قبل حذفه لمنع أي استرداد هولوغرافي للملف.",
  },
  ku_ba: {
    title: "ئەرشیفا پاراستی یا کوانتۆم",
    subtitle: "هەر فەلەکناسەک خاوەن کەپسولەکا فەزایی یا تایبەت و پاراستی یە. فایلێن تە ل سەر سێرڤەری ب AES-256 دهێنە پاراستن ژ چاڤدێریا گەردوونی.",
    noFiles: "کۆگەها تە یا فایلان ڤالا یە. فایلەکێ دروستبکە دا کو ب شێوەیەکێ کوانتۆم بهێتە پاراستن.",
    fileName: "ناڤێ فایلی / هەوکێشا نهێنی",
    fileContent: "زانیاریێن هەستیار / حساباتێن فەلەکناسی",
    entropyKey: "کلیلا پاراستنا کوانتۆم (دلبژێر)",
    btnEncrypt: "گرێدان د ناڤ بوارێ کێشکرنا پاراستی دا",
    encrypting: "بەرەڤ پاراستنا کوانتۆم...",
    successSave: "فایل هاتە پاراستن د ناڤ پورتفۆلیۆیا تە دا ب سەرکەفتیانە!",
    activeFiles: "پورتفۆلیۆیا فایلێن تە یێن پاراستی",
    decrypting: "ڤەکرنا فایلی و شیلوڤەکرن...",
    shredding: "ژناڤبرن د ناڤ کونا ڕەش دا...",
    shredSuccess: "فایل ب تەمامی هاتە ژناڤبرن و چ شوونوار ل پاش نەمان.",
    errFetch: "فشل د دەستگەهشتن ب فایلێن تە یێن پاراستی دا.",
    errSave: "شاندن ب سەرنەکەفت. هیڤییە ناسناما خۆ پشتڕاستبکە.",
    errDecrypt: "کلیل یا خەلەتە و فایل نەهاتە ڤەکرن.",
    sizeLabel: "چڕیا زانیاریان",
    securityRating: "قەلغانا پاراستنێ",
    downloadBtn: "ڤەکرن و دەستکاریکرن",
    shredBtn: "ژناڤبرن د کونا ڕەش دا",
    filePlaceholder: "بۆ نموونە: حساباتێن_مادێ_تاری.txt",
    contentPlaceholder: "تێبینی یان حساباتێن خۆ یێن نهێنی ل ڤێرێ بنڤیسە...",
    shredWarning: "ژناڤبرنا پاراستی دێ فایل ب تەمامی ژ هاردیسکی کەت و ناهێلیتەڤە.",
  },
  ku_so: {
    title: "ئەرشیفی پارێزراوی کوانتۆم",
    subtitle: "هەر فەلەکناسێک خاوەنی کەپسولێکی فەزایی تایبەت و پارێزراوە. فایلەکانت لەسەر سێرڤەر بە AES-256 دەپارێزرێن لە چاودێری گەردوونی.",
    noFiles: "خەزێنەی کوانتۆمی تۆ بەتاڵە. فایلێک دروستبکە یان دابگرە بۆ ئەوەی بە شێوەیەکی پارێزراو پاشەکەوت بێت.",
    fileName: "ناوی فایل / هاوکێشەی نهێنی",
    fileContent: "زانیاری هەستیار / حیساباتی فیزیکی",
    entropyKey: "کلیلی پاراستنی کوانتۆمی (ئارەزوومەندانە)",
    btnEncrypt: "پاشەکەوتکردن لەناو هێزی کێشکردنی پارێزراودا",
    encrypting: "کارکردن لەسەر قوفڵکردنی کوانتۆمی...",
    successSave: "فایلەکە بە سەرکەوتوویی لەناو پۆرتفۆلیۆکەتدا پاشەکەوتکرا!",
    activeFiles: "پۆرتفۆلیۆی فایلە پارێزراوەکانت",
    decrypting: "کردنەوەی فایل و لێکدانەوە...",
    shredding: "لەناوبردن لەناو کونی ڕەشدا...",
    shredSuccess: "فایلەکە بە تەواوی لەناو برا و هیچ شوێنەوارێکی نەما.",
    errFetch: "نەتوانرا دەست بە فایلە پارێزراوەکانت بگات.",
    errSave: "ناردن سەرکەوتوو نەبوو. تکایە ناسنامەکەت پشتڕاستبکەرەوە.",
    errDecrypt: "کلیلەکە هەڵەیە و فایلەکە نەکرایەوە.",
    sizeLabel: "چڕی زانیاری",
    securityRating: "قەڵغانی عەشوائی",
    downloadBtn: "کردنەوە و خوێندنەوە",
    shredBtn: "لەناوبردن لەناو کونی ڕەشدا",
    filePlaceholder: "بۆ نموونە: حیساباتی_ماددەی_تاریک.txt",
    contentPlaceholder: "تێبینی یان حیساباتە نهێنییەکانت لێرە بنووسە...",
    shredWarning: "لەناوبردنی پارێزراو فایلەکە بە تەواوی لە هارددیسکەکە دەسڕێتەوە.",
  }
};

export default function QuantumSecureVault({ lang }: QuantumSecureVaultProps) {
  const isAr = lang === "ar" || lang === "ku_ba" || lang === "ku_so";
  const locale = vaultTranslations[lang] || vaultTranslations.en;

  const [files, setFiles] = useState<SecureFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [fileContent, setFileContent] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [viewedFileContent, setViewedFileContent] = useState<string | null>(null);
  const [viewedFileName, setViewedFileName] = useState<string | null>(null);

  // Physics animation reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [physicsActive, setPhysicsActive] = useState(true);
  const [gravitySourceStrength, setGravitySourceStrength] = useState(1); // can expand/contract on action
  const [particles, setParticles] = useState<{ x: number; y: number; vx: number; vy: number; radius: number; color: string }[]>([]);

  // Fetch Auth Token
  const token = localStorage.getItem("hagar_auth_token");

  // Load User's Secure Files
  const fetchFiles = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await fetch("/api/user/files", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setFiles(data.files || []);
      } else {
        showToast(locale.errFetch, "Vault Sector Error", "info");
      }
    } catch (err) {
      console.error(err);
      showToast(locale.errFetch, "Vault Sector Error", "info");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [token]);

  // Handle file encrypt and collapse
  const handleEncryptAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!fileName.trim() || !fileContent.trim()) {
      showToast(isAr ? "يرجى إدخال اسم ومحتوى الملف أولاً." : "Please fill in file name and content.", "Input Error", "info");
      return;
    }

    // Trigger physical collapsing animation
    setGravitySourceStrength(15); // gravity surge
    setActionLoading("encrypting");

    try {
      const response = await fetch("/api/user/files", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          name: fileName,
          content: fileContent,
          passphrase: passphrase
        })
      });

      if (!response.ok) {
        triggerHaptic(hapticPresets.error);
        throw new Error(locale.errSave);
      }

      triggerHaptic(hapticPresets.heavy);
      showToast(locale.successSave, isAr ? "انقباض جاذبي ناجح" : "Gravitational Lock Done", "success");
      setFileName("");
      setFileContent("");
      setPassphrase("");
      fetchFiles();
    } catch (err: any) {
      showToast(err.message, "Quantum Lock Failed", "info");
    } finally {
      setTimeout(() => {
        setGravitySourceStrength(1); // release gravity surge
        setActionLoading(null);
      }, 1000);
    }
  };

  // Handle file decrypt and read
  const handleDecryptAndOpen = async (fileId: string) => {
    if (!token) return;
    setActionLoading(`decrypt-${fileId}`);
    setGravitySourceStrength(0.1); // reverse gravity wave (outward blast)

    try {
      // Prompt user for the key if they set one, or try server fallback
      const userKey = prompt(isAr ? "أدخل مفتاح فك التشفير الكمي الخاص بالملف (إن وجد):" : "Enter file's Quantum Shield key (if any):") || "";
      
      const response = await fetch(`/api/user/files/${fileId}?passphrase=${encodeURIComponent(userKey)}`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (!response.ok) {
        triggerHaptic(hapticPresets.error);
        throw new Error(data.error || locale.errDecrypt);
      }

      setViewedFileName(data.name);
      setViewedFileContent(data.content);
      triggerHaptic(hapticPresets.success);
      showToast(locale.decrypting, isAr ? "انفجار فك التشفير" : "Unfolding Wave State", "success");
    } catch (err: any) {
      showToast(err.message, "Quantum Unlock Failed", "info");
    } finally {
      setTimeout(() => {
        setGravitySourceStrength(1);
        setActionLoading(null);
      }, 1000);
    }
  };

  // Handle file shredding (physical deletion)
  const handleShred = async (fileId: string) => {
    if (!token) return;
    if (!confirm(isAr ? "تحذير: هل أنت متأكد تماماً من رغبتك في تمزيق وتدمير هذا الملف في جاذبية الثقب الأسود؟ لا يمكن استعادته أبداً." : "Warning: Are you absolutely sure you want to shred and disintegrate this file in the black hole singularity? This process is completely irreversible.")) {
      return;
    }

    setActionLoading(`shred-${fileId}`);
    setGravitySourceStrength(30); // ultimate singularity collapse

    try {
      const response = await fetch(`/api/user/files/${fileId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(isAr ? "فشل تمزيق المستند." : "Failed to disintegrate document.");
      }

      triggerHaptic(hapticPresets.error);
      showToast(locale.shredSuccess, isAr ? "تفتيت ناجح" : "Warp Complete", "success");
      if (viewedFileName) {
        setViewedFileName(null);
        setViewedFileContent(null);
      }
      fetchFiles();
    } catch (err: any) {
      showToast(err.message, "Singularity Collision Error", "info");
    } finally {
      setTimeout(() => {
        setGravitySourceStrength(1);
        setActionLoading(null);
      }, 1000);
    }
  };

  // Physics sub-atomic particles simulator logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let localParticles = [...particles];

    // Instantiate sub-atomic nodes orbiting the core
    if (localParticles.length === 0) {
      const particleColors = ["#06b6d4", "#6366f1", "#a855f7", "#ec4899", "#3b82f6"];
      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 50 + Math.random() * 150;
        localParticles.push({
          x: canvas.width / 2 + Math.cos(angle) * dist,
          y: canvas.height / 2 + Math.sin(angle) * dist,
          vx: -Math.sin(angle) * (1 + Math.random() * 1.5),
          vy: Math.cos(angle) * (1 + Math.random() * 1.5),
          radius: 1.5 + Math.random() * 2.5,
          color: particleColors[Math.floor(Math.random() * particleColors.length)]
        });
      }
      setParticles(localParticles);
    }

    const resizeCanvas = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      canvas.width = rect?.width || 400;
      canvas.height = 250;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw secure quantum event horizon central boundary
      const gradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 35 * gravitySourceStrength);
      gradient.addColorStop(0, "rgba(99, 102, 241, 0.45)");
      gradient.addColorStop(0.3, "rgba(6, 182, 212, 0.2)");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 45 * Math.max(0.2, gravitySourceStrength / 2), 0, Math.PI * 2);
      ctx.fill();

      // Core Shield indicator rings
      ctx.strokeStyle = "rgba(6, 182, 212, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 15 + Math.sin(Date.now() / 200) * 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(168, 85, 247, 0.2)";
      ctx.beginPath();
      ctx.arc(centerX, centerY, 40 + Math.cos(Date.now() / 400) * 5, 0, Math.PI * 2);
      ctx.stroke();

      // Particle update & collision lines
      localParticles.forEach((p, idx) => {
        // Gravitational force pull to the core
        const dx = centerX - p.x;
        const dy = centerY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Physics acceleration depending on gravitySourceStrength
        const G = 0.15 * gravitySourceStrength;
        const force = (G * p.radius) / Math.max(10, dist);

        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;

        // Inertia friction
        p.vx *= 0.985;
        p.vy *= 0.985;

        p.x += p.vx;
        p.y += p.vy;

        // Draw node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Draw sub-atomic bond connections between close nodes (gravity field meshes)
        localParticles.forEach((p2, idx2) => {
          if (idx !== idx2) {
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
            if (dist2 < 45) {
              ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist2 / 45)})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        });

        // Event Horizon bounce / swallow
        if (dist < 12 * Math.max(0.5, gravitySourceStrength / 4)) {
          // Relocate particle to outer orbit with outward velocity
          const angle = Math.random() * Math.PI * 2;
          p.x = centerX + Math.cos(angle) * (120 + Math.random() * 80);
          p.y = centerY + Math.sin(angle) * (120 + Math.random() * 80);
          p.vx = -Math.sin(angle) * (2 + Math.random() * 2);
          p.vy = Math.cos(angle) * (2 + Math.random() * 2);
        }
      });

      if (physicsActive) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [physicsActive, gravitySourceStrength, particles]);

  return (
    <div className="space-y-8" dir={isAr ? "rtl" : "ltr"}>
      
      {/* Title Header */}
      <div className={isAr ? "text-right" : "text-left"}>
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <Database className="w-6 h-6 text-cyan-400" />
          <span>{locale.title}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
          {locale.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Physics Lock and input form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-800 bg-slate-950/40 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600" />
            
            {/* Interactive Physics Canvas */}
            <div className="relative rounded-2xl bg-slate-950 border border-slate-900/60 p-1 mb-6 overflow-hidden">
              <div className="absolute top-3 left-3 text-[10px] font-mono text-cyan-400/80 uppercase bg-slate-950/95 border border-cyan-500/20 px-2 py-0.5 rounded-md flex items-center gap-1">
                <Cpu className="w-3 h-3 animate-spin text-cyan-400" />
                <span>Quantum Gravity Lock Simulator</span>
              </div>
              <canvas ref={canvasRef} className="w-full block bg-slate-950 rounded-xl" />
            </div>

            <form onSubmit={handleEncryptAndSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label className="block text-[11px] font-semibold text-slate-300">
                    {locale.fileName}
                  </label>
                  <input
                    type="text"
                    value={fileName}
                    onChange={(e) => setFileName(e.target.value)}
                    placeholder={locale.filePlaceholder}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 px-4 focus:outline-none"
                    required
                  />
                </div>
                <div className="space-y-1.5 text-left">
                  <label className="block text-[11px] font-semibold text-slate-300">
                    {locale.entropyKey}
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={passphrase}
                      onChange={(e) => setPassphrase(e.target.value)}
                      placeholder="e.g. key-1337"
                      className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 pl-4 pr-10 focus:outline-none font-mono"
                    />
                    <Key className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block text-[11px] font-semibold text-slate-300">
                  {locale.fileContent}
                </label>
                <textarea
                  value={fileContent}
                  onChange={(e) => setFileContent(e.target.value)}
                  placeholder={locale.contentPlaceholder}
                  className="w-full h-32 bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-3 px-4 focus:outline-none leading-relaxed font-mono"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={actionLoading !== null}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white text-xs font-semibold font-display rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-6"
              >
                {actionLoading === "encrypting" ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{locale.encrypting}</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>{locale.btnEncrypt}</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Warning banner */}
          <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-2xl flex gap-3 items-start text-[10.5px] leading-relaxed text-slate-400">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              {locale.shredWarning}
            </div>
          </div>
        </div>

        {/* Right column: Active Files List & Opened Document viewer */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Active Encrypted Files List */}
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-800 bg-slate-950/40 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase font-mono border-b border-slate-900 pb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>{locale.activeFiles}</span>
            </h3>

            {loading ? (
              <div className="text-center py-10 space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin text-cyan-400 mx-auto" />
                <p className="text-[10px] font-mono text-slate-500">Querying spacetime records...</p>
              </div>
            ) : files.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                {locale.noFiles}
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="p-3 bg-slate-950 border border-slate-900 rounded-2xl flex items-center justify-between gap-3 hover:border-slate-800 transition-all group"
                  >
                    <div className="space-y-1 min-w-0 text-left">
                      <div className="text-xs font-bold text-slate-200 truncate flex items-center gap-1.5">
                        <Lock className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span>{file.name}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 text-[9.5px] font-mono text-slate-500">
                        <span>{locale.sizeLabel}: <span className="text-cyan-400">{file.physicsWeight}</span></span>
                        <span>•</span>
                        <span>{file.entropyRating}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleDecryptAndOpen(file.id)}
                        disabled={actionLoading !== null}
                        className="p-2 bg-indigo-950/40 text-indigo-400 hover:text-white rounded-xl border border-indigo-500/20 hover:border-indigo-500/40 transition-all cursor-pointer"
                        title={locale.downloadBtn}
                      >
                        {actionLoading === `decrypt-${file.id}` ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Unlock className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleShred(file.id)}
                        disabled={actionLoading !== null}
                        className="p-2 bg-red-950/20 text-red-400 hover:text-red-300 rounded-xl border border-red-500/10 hover:border-red-500/30 transition-all cursor-pointer"
                        title={locale.shredBtn}
                      >
                        {actionLoading === `shred-${file.id}` ? (
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Decrypted File viewer */}
          {viewedFileContent && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="cosmic-panel p-6 rounded-3xl border border-emerald-500/20 bg-slate-950/70 shadow-emerald-950/10 shadow-2xl relative space-y-4 overflow-hidden text-left"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-emerald-950/40 rounded-lg text-emerald-400">
                      <Unlock className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                        {isAr ? "بسْط كبْسولة الموجة" : "Unfolded Quantum Document"}
                      </h4>
                      <p className="text-[10px] text-emerald-400 font-bold">{viewedFileName}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setViewedFileContent(null);
                      setViewedFileName(null);
                    }}
                    className="text-[10px] font-semibold text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </button>
                </div>
                <pre className="text-xs text-slate-300 bg-slate-950 border border-slate-900 p-4 rounded-xl leading-relaxed font-mono whitespace-pre-wrap max-h-[220px] overflow-y-auto">
                  {viewedFileContent}
                </pre>
              </motion.div>
            </AnimatePresence>
          )}

        </div>
      </div>
    </div>
  );
}
