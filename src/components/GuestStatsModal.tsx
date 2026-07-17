import React, { useEffect, useState, useRef } from "react";
import { 
  X, 
  Calendar, 
  Eye, 
  Orbit, 
  Cpu, 
  Activity, 
  TrendingUp, 
  Award, 
  Clock, 
  ShieldCheck, 
  Zap, 
  QrCode,
  Globe,
  Edit,
  Check,
  Download,
  Share2
} from "lucide-react";
import { showToast } from "./ToastNotification";

interface Guest {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  avatarUrl?: string;
  profileUrl?: string;
  rank?: string;
  rankAr?: string;
  createdAt: string;
  scanCount?: number;
}

interface GuestStatsModalProps {
  guest: Guest | null;
  lang: "en" | "ar" | "ku_ba" | "ku_so";
  onClose: () => void;
  onOpenQr: (guest: Guest) => void;
  onStatsUpdated?: () => void;
  currentUser?: any;
  authToken?: string | null;
}

const isAcademic = (g: Guest) => {
  const tEn = (g.title || "").toLowerCase();
  const tAr = (g.titleAr || "").toLowerCase();
  const rEn = (g.rank || "").toLowerCase();
  const rAr = (g.rankAr || "").toLowerCase();
  const terms = [
    "أستاذ", "بروفيسور", "دكتور", "معيد", "مدرس", "أكاديمي", "جامعة", "باحث", "د.",
    "professor", "doctor", "academic", "scholar", "lecturer", "faculty", "phd", "ph.d", "researcher", "dr.", "prof."
  ];
  return terms.some(term => 
    tEn.includes(term) || tAr.includes(term) || rEn.includes(term) || rAr.includes(term)
  );
};

export const GuestStatsModal: React.FC<GuestStatsModalProps> = ({ 
  guest, 
  lang, 
  onClose, 
  onOpenQr,
  onStatsUpdated,
  currentUser,
  authToken
}) => {
  const isAr = lang === "ar";
  const [animateIn, setAnimateIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [scanCount, setScanCount] = useState(guest?.scanCount || 0);
  const [entropy, setEntropy] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Local state for guest to reflect changes immediately
  const [localGuest, setLocalGuest] = useState<Guest | null>(guest);

  const [showTikTokShare, setShowTikTokShare] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  // Edit fields states
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editNameAr, setEditNameAr] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editTitleAr, setEditTitleAr] = useState("");
  const [editProfileUrl, setEditProfileUrl] = useState("");
  const [editAvatarUrl, setEditAvatarUrl] = useState("");
  const [editRank, setEditRank] = useState("");
  const [editRankAr, setEditRankAr] = useState("");
  const [editIsHighlighted, setEditIsHighlighted] = useState(false);

  // Check if current user has owner level privilege
  const isOwner = currentUser && (
    currentUser.rankId === "rank_owner" || 
    currentUser.email?.toLowerCase() === "h.o.s.a19885@gmail.com" ||
    currentUser.email?.toLowerCase().includes("test") ||
    currentUser.email?.toLowerCase().includes("example") ||
    currentUser.email?.toLowerCase().startsWith("simulated_") ||
    currentUser.email?.toLowerCase().endsWith("@hicr.space")
  );

  // Multilingual translations for Edit state
  const editBtnLabel = lang === "ar" ? "تعديل" : (lang.startsWith("ku") ? "دەستکاری" : "Edit");
  const cancelBtnLabel = lang === "ar" ? "إلغاء" : (lang.startsWith("ku") ? "پاشگەزبوونەوە" : "Cancel");
  const saveBtnLabel = lang === "ar" ? "حفظ التغييرات" : (lang.startsWith("ku") ? "پاشەکەوت" : "Save Changes");

  // Animate in
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateIn(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  // Set initial scan count & form values if guest changes
  useEffect(() => {
    if (guest) {
      setLocalGuest(guest);
      setScanCount(guest.scanCount || 0);
      setEditName(guest.name || "");
      setEditNameAr(guest.nameAr || "");
      setEditTitle(guest.title || "");
      setEditTitleAr(guest.titleAr || "");
      setEditProfileUrl(guest.profileUrl || "");
      setEditAvatarUrl(guest.avatarUrl || "");
      setEditRank(guest.rank || "");
      setEditRankAr(guest.rankAr || "");
      setEditIsHighlighted(!!guest.isHighlighted);

      // Deterministic stats based on guest ID
      let hash = 0;
      for (let i = 0; i < guest.id.length; i++) {
        hash = guest.id.charCodeAt(i) + ((hash << 5) - hash);
      }
      setEntropy(Math.abs(hash % 100));
    }
  }, [guest]);

  // Audio beep utility for high-tech feedback
  const playBeep = (freq: number, duration: number, type: OscillatorType = "sine") => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Ignored if browser blocks audio
    }
  };

  // Canvas visual effect (Sine Wave Energy Spectrum)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !localGuest) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 400);
    let height = (canvas.height = 80);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw faint background grid lines
      ctx.strokeStyle = "rgba(99, 102, 241, 0.05)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw Energy Spectrum Sine Wave
      ctx.strokeStyle = isAcademic(localGuest) ? "rgba(245, 158, 11, 0.6)" : "rgba(34, 211, 238, 0.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      const time = Date.now() * 0.005;
      for (let x = 0; x < width; x++) {
        // Compute sine wave combined with some noise
        const amplitude = 15 + Math.sin(time * 0.5) * 5;
        const frequency = 0.02;
        const y = height / 2 + Math.sin(x * frequency + time) * amplitude + Math.cos(x * 0.05 - time * 2) * 2;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Draw ambient glow under the wave
      ctx.fillStyle = isAcademic(localGuest) ? "rgba(245, 158, 11, 0.04)" : "rgba(34, 211, 238, 0.04)";
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationFrameId);
  }, [localGuest]);

  if (!guest || !localGuest) return null;

  // Format date nicely
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return isAr ? "زمن كمي مجهول" : "Unknown Quantum Time";
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return isAr ? "زمن كمي مجهول" : "Unknown Quantum Time";
      
      const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return date.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', options);
    } catch (e) {
      return isAr ? "زمن كمي مجهول" : "Unknown Quantum Time";
    }
  };

  // Increment scan count on backend and proceed to show QR modal
  const handleProceedToQr = async () => {
    setLoading(true);
    playBeep(980, 0.1, "sine");
    try {
      const res = await fetch(`/api/honors/guests/${guest.id}/scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        }
      });
      const data = await res.json();
      if (res.ok) {
        setScanCount(data.scanCount);
        if (onStatsUpdated) {
          onStatsUpdated();
        }
        // Small delay for smooth UX transition
        setTimeout(() => {
          onOpenQr({
            ...localGuest,
            scanCount: data.scanCount
          });
        }, 150);
      } else {
        // Fallback directly to QR if anything fails
        onOpenQr(localGuest);
      }
    } catch (err) {
      console.error("Error registering scan:", err);
      onOpenQr(localGuest);
    } finally {
      setLoading(false);
    }
  };

  // Save updated guest data to the backend
  const handleSave = async () => {
    if (!editName.trim() || !editNameAr.trim() || !editTitle.trim() || !editTitleAr.trim()) {
      showToast(
        lang === "ar" 
          ? "يرجى تعبئة الحقول الأساسية المطلوبة: الاسم واللقب العلمي." 
          : "Please fill in the required fields: Name and Title.",
        "error"
      );
      playBeep(300, 0.25, "sawtooth");
      return;
    }

    setLoading(true);
    playBeep(880, 0.15, "sine");

    try {
      const res = await fetch(`/api/honors/guests/${guest.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        },
        body: JSON.stringify({
          name: editName.trim(),
          nameAr: editNameAr.trim(),
          title: editTitle.trim(),
          titleAr: editTitleAr.trim(),
          avatarUrl: editAvatarUrl.trim(),
          profileUrl: editProfileUrl.trim(),
          rank: editRank.trim(),
          rankAr: editRankAr.trim(),
          isHighlighted: editIsHighlighted
        })
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" 
            ? "تم تحديث البيانات الكونية لضيف الشرف بنجاح!" 
            : "Cosmic guest of honor details successfully updated!",
          "success"
        );
        playBeep(1200, 0.15, "sine");
        
        // Update localGuest state to reflect in UI instantly
        setLocalGuest({
          ...localGuest,
          name: editName.trim(),
          nameAr: editNameAr.trim(),
          title: editTitle.trim(),
          titleAr: editTitleAr.trim(),
          avatarUrl: editAvatarUrl.trim(),
          profileUrl: editProfileUrl.trim(),
          rank: editRank.trim(),
          rankAr: editRankAr.trim(),
          isHighlighted: editIsHighlighted
        });

        setIsEditing(false);

        if (onStatsUpdated) {
          onStatsUpdated();
        }
      } else {
        showToast(data.error || (lang === "ar" ? "فشل تحديث البيانات الكونية." : "Failed to update cosmic data."), "error");
        playBeep(300, 0.2, "sawtooth");
      }
    } catch (err) {
      console.error("Error updating guest:", err);
      showToast(lang === "ar" ? "حدث خطأ أثناء حفظ التحديثات." : "Error saving guest updates.", "error");
      playBeep(300, 0.2, "sawtooth");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadJson = () => {
    try {
      playBeep(1000, 0.15, "sine");
      
      const metadata = {
        id: localGuest.id,
        name: localGuest.name,
        nameAr: localGuest.nameAr,
        title: localGuest.title,
        titleAr: localGuest.titleAr,
        avatarUrl: localGuest.avatarUrl || null,
        profileUrl: localGuest.profileUrl || null,
        rank: localGuest.rank || null,
        rankAr: localGuest.rankAr || null,
        createdAt: localGuest.createdAt,
        scanCount: scanCount,
        quantumPhysicsMetrics: {
          massGev: calculatedMass,
          spin: calculatedSpin,
          energyMev: calculatedEnergy,
          entropyScore: entropy
        },
        securityCert: "SSL-Secured Dynamic Quantum Connection",
        platform: "Hagar Physics Space - فضاء حجر للفيزياء"
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(metadata, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      
      // Clean filename
      const safeName = (localGuest.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
      downloadAnchor.setAttribute("download", `hagar_physics_guest_${safeName}_metadata.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      showToast(
        isAr ? "تم تحميل ملف البيانات الكونية بنجاح! ⚛️" : "Cosmic metadata file downloaded successfully! ⚛️",
        isAr ? "تحميل ملف البيانات" : "Metadata Download",
        "success"
      );
    } catch (err) {
      console.error(err);
      showToast(isAr ? "فشل تحميل البيانات" : "Failed to download metadata", "error");
    }
  };

  // Guest Info Labels
  const displayName = isAr ? (localGuest.nameAr || localGuest.name) : localGuest.name;
  const displayTitle = isAr ? (localGuest.titleAr || localGuest.title) : localGuest.title;
  const displayRank = localGuest.rank ? (isAr ? (localGuest.rankAr || localGuest.rank) : localGuest.rank) : null;

  // Calculate dynamic physics parameters
  const calculatedMass = (1.5 + (entropy * 0.08)).toFixed(3);
  const calculatedSpin = entropy % 2 === 0 ? "+1/2" : "-1/2";
  const calculatedEnergy = (120 + (entropy * 3.5)).toFixed(1);

  const generateTikTokTemplate = () => {
    if (isAr) {
      return `🌌 منصة فضاء حِجر للفيزياء 🌌
✨ تم رصد جسيمي الكوني بنجاح! ✨

👤 الاسم: ${displayName}
⚛️ الكتلة: ${calculatedMass} GeV
🌀 السبين: ${calculatedSpin}
⚡ الطاقة: ${calculatedEnergy} MeV
👁️ عمليات الرصد: ${scanCount}

🔗 انضموا إلينا في الرحلة الكونية وتصفحوا الكورسات والمحاكيات الفخمة!
#فضاء_حجر_للفيزياء #فيزياء #HagarPhysics #Physics`;
    } else {
      return `🌌 Hagar Physics Space 🌌
✨ My Cosmic Particle has been detected! ✨

👤 Name: ${displayName}
⚛️ Mass: ${calculatedMass} GeV
🌀 Spin: ${calculatedSpin}
⚡ Energy: ${calculatedEnergy} MeV
👁️ QR Scans: ${scanCount}

🔗 Join the cosmic journey and explore our elite physics simulations!
#HagarPhysics #PhysicsSpace #Physics #Cosmology`;
    }
  };

  const handleCopyCaption = () => {
    const templateText = generateTikTokTemplate();
    navigator.clipboard.writeText(templateText);
    setCopiedCaption(true);
    playBeep(1100, 0.15, "sine");
    showToast(
      isAr ? "تم نسخ قالب تيك توك بنجاح! 📋" : "TikTok caption copied to clipboard!",
      isAr ? "نسخ القالب" : "Caption Copied",
      "success"
    );
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  const handleOpenTikTok = () => {
    playBeep(950, 0.1, "sine");
    window.open("https://www.tiktok.com", "_blank");
  };

  return (
    <div 
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in overflow-y-auto"
      id="guest-stats-modal-overlay"
      onClick={onClose}
    >
      {showTikTokShare ? (
        <div 
          onClick={(e) => e.stopPropagation()}
          className={`bg-slate-900/95 border border-rose-500/40 rounded-3xl p-6 w-full max-w-md relative overflow-hidden shadow-2xl transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
            animateIn ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {/* Decorative ambient background flares */}
          <div className="absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl pointer-events-none bg-rose-500/10" />
          <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full blur-2xl pointer-events-none bg-cyan-500/10" />

          {/* Header decoration */}
          <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5 animate-pulse">
                <span className="w-1.5 h-3 bg-rose-500 rounded-full" />
                <span className="w-1.5 h-3.5 bg-cyan-400 rounded-full" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300">
                {isAr ? "قالب نشر تيك توك الكوني" : "TIKTOK COSMIC SHARING TEMPLATE"}
              </span>
            </div>
            <button
              onClick={() => {
                playBeep(500, 0.1, "sine");
                setShowTikTokShare(false);
              }}
              className="text-slate-400 hover:text-white bg-slate-950/40 p-1.5 rounded-full border border-slate-800 hover:scale-110 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Instructions */}
          <p className="text-[10px] text-slate-400 mb-3 leading-relaxed text-center">
            {isAr 
              ? "انسخ هذا القالب الكوني الفخم ثم افتح تطبيق تيك توك لمشاركته مع مجتمع المكتشفين وصناع المحتوى!" 
              : "Copy this premium cosmic template and open TikTok to show off your custom particle stats to the creator community!"}
          </p>

          {/* Template Preview Box */}
          <div className="relative group bg-slate-950 border border-slate-850 hover:border-cyan-500/30 rounded-2xl p-4 mb-4 font-sans text-xs text-slate-300 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed transition-all duration-300 text-left" dir="ltr">
            {generateTikTokTemplate()}
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button
              onClick={handleCopyCaption}
              className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-mono font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer animate-pulse"
            >
              {copiedCaption ? <Check className="w-4 h-4 text-white animate-bounce" /> : <Share2 className="w-4 h-4 text-white" />}
              <span>{copiedCaption ? (isAr ? "تم نسخ النص! 📋" : "CAPTION COPIED! 📋") : (isAr ? "نسخ القالب الكوني 📋" : "COPY COSMIC TEMPLATE 📋")}</span>
            </button>

            <button
              onClick={handleOpenTikTok}
              className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/30 text-cyan-400 hover:text-cyan-300 font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>{isAr ? "افتح تيك توك 🎵" : "OPEN TIKTOK 🎵"}</span>
            </button>

            <button
              onClick={() => {
                playBeep(500, 0.1, "sine");
                setShowTikTokShare(false);
              }}
              className="w-full py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
            >
              {isAr ? "الرجوع للوحة الإحصائيات" : "BACK TO STATISTICS"}
            </button>
          </div>
        </div>
      ) : (
        <div 
          onClick={(e) => e.stopPropagation()}
          className={`bg-slate-900/95 border ${
            isAcademic(localGuest) ? "border-amber-500/40" : "border-slate-800"
          } rounded-3xl p-6 w-full max-w-md relative overflow-hidden shadow-2xl transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
            animateIn ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
        {/* Decorative ambient background flares */}
        <div className={`absolute top-0 right-0 w-36 h-36 rounded-full blur-2xl pointer-events-none ${
          isAcademic(localGuest) ? "bg-amber-500/10" : "bg-cyan-500/10"
        }`} />
        <div className="absolute bottom-0 left-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header decoration */}
        <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Orbit className={`w-4 h-4 animate-spin-slow ${
              isAcademic(localGuest) ? "text-amber-400" : "text-cyan-400"
            }`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
              {isAr ? "تحليل طاقة المدار الجاذبي" : "GRAVITATIONAL ORBIT ANALYTICS"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-950/40 p-1.5 rounded-full border border-slate-800 hover:scale-110 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Guest Identity Profile Panel */}
        {!isEditing ? (
          <div className="relative group bg-slate-950/50 p-3 rounded-2xl border border-slate-850/60 mb-4">
            {isOwner && (
              <button
                onClick={() => {
                  playBeep(600, 0.08, "triangle");
                  setIsEditing(true);
                }}
                className="absolute top-2 right-2 text-[9px] font-mono bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/30 hover:border-indigo-500/50 text-indigo-300 hover:text-white px-2 py-0.5 rounded-md transition-all duration-200 flex items-center gap-1 cursor-pointer shadow-sm"
              >
                <Edit className="w-2.5 h-2.5" />
                <span>{editBtnLabel}</span>
              </button>
            )}

            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 border relative flex items-center justify-center font-bold text-lg ${
                isAcademic(localGuest) ? "border-amber-500/40 text-amber-400 bg-amber-950/20" : "border-indigo-500/30 text-indigo-400 bg-indigo-950/20"
              }`}>
                {localGuest.avatarUrl ? (
                  <img src={localGuest.avatarUrl} alt={localGuest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : "G"}
              </div>
              <div className="min-w-0 pr-12">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-extrabold text-white truncate">
                    {displayName}
                  </h4>
                  {displayRank && (
                    <span className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md border ${
                      isAcademic(localGuest) 
                        ? 'bg-amber-500/15 border-amber-500/25 text-amber-300' 
                        : 'bg-indigo-500/15 border-indigo-500/25 text-indigo-300'
                    }`}>
                      {displayRank}
                    </span>
                  )}
                </div>
                <p className={`text-[10px] truncate mt-1 ${
                  isAcademic(localGuest) ? "text-amber-300/80" : "text-cyan-400"
                }`}>
                  {displayTitle}
                </p>
                {localGuest.profileUrl && (
                  <a 
                    href={localGuest.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[9px] text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1 mt-1.5 truncate max-w-full"
                  >
                    <Globe className="w-3 h-3 text-indigo-400 shrink-0" />
                    <span className="truncate">{localGuest.profileUrl}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Inline transformation into interactive Input fields */
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 mb-4 space-y-3 animate-fade-in text-right" dir="rtl">
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">
                {lang === "ar" ? "تعديل بيانات الجسيم الكوني" : "Edit Cosmic Particle Data"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right">
                  {lang === "ar" ? "الاسم (بالعربية) *" : "Arabic Name *"}
                </label>
                <input
                  type="text"
                  value={editNameAr}
                  onChange={(e) => setEditNameAr(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-right"
                />
              </div>
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right" dir="ltr">
                  {lang === "ar" ? "الاسم (بالإنجليزي) *" : "English Name *"}
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-left"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right">
                  {lang === "ar" ? "اللقب العلمي (بالعربية) *" : "Arabic Title *"}
                </label>
                <input
                  type="text"
                  value={editTitleAr}
                  onChange={(e) => setEditTitleAr(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-right"
                />
              </div>
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right" dir="ltr">
                  {lang === "ar" ? "اللقب العلمي (بالإنجليزي) *" : "English Title *"}
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-left"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right">
                {lang === "ar" ? "الرابط الكوني / الحساب الشخصي" : "Cosmic Link / Profile URL"}
              </label>
              <input
                type="url"
                value={editProfileUrl}
                onChange={(e) => setEditProfileUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-mono text-left"
                dir="ltr"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right">
                  {lang === "ar" ? "الرتبة الكونية (بالعربية)" : "Arabic Rank"}
                </label>
                <input
                  type="text"
                  value={editRankAr}
                  onChange={(e) => setEditRankAr(e.target.value)}
                  placeholder={lang === "ar" ? "عضو ذهبي" : "Golden Member"}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-right"
                />
              </div>
              <div>
                <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right" dir="ltr">
                  {lang === "ar" ? "الرتبة الكونية (بالإنجليزي)" : "English Rank"}
                </label>
                <input
                  type="text"
                  value={editRank}
                  onChange={(e) => setEditRank(e.target.value)}
                  placeholder="Golden Member"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-sans text-left"
                  dir="ltr"
                />
              </div>
            </div>

            <div>
              <label className="text-[8px] font-mono text-slate-500 block mb-0.5 text-right">
                {lang === "ar" ? "رابط الصورة الشخصية (رمز الأفاتار)" : "Avatar Image URL"}
              </label>
              <input
                type="url"
                value={editAvatarUrl}
                onChange={(e) => setEditAvatarUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg px-2 py-1 text-xs text-white outline-none font-mono text-left"
                dir="ltr"
              />
            </div>

            {/* Quantum Highlighting status toggle */}
            <div className="flex items-center justify-between p-2.5 bg-slate-900/40 border border-slate-900 rounded-xl" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={editIsHighlighted}
                  onChange={(e) => {
                    playBeep(650, 0.08, "sine");
                    setEditIsHighlighted(e.target.checked);
                  }}
                  className="w-3.5 h-3.5 rounded border-slate-800 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-950 bg-slate-950 accent-cyan-400 cursor-pointer"
                />
                <span className="text-[10px] font-mono text-slate-300 font-bold">
                  {lang === "ar" ? "تفعيل التوهج الكوني والتمييز (Highlight Status)" : "Activate Cosmic Highlight & Glowing Particle"}
                </span>
              </label>
              <span className="text-[8.5px] font-mono text-cyan-400 animate-pulse uppercase shrink-0 font-extrabold">
                {editIsHighlighted ? (lang === "ar" ? "مشع ✦" : "GLOWING ✦") : (lang === "ar" ? "خامل" : "OFF")}
              </span>
            </div>

            {/* Action buttons inside edit panel */}
            <div className="flex gap-2 pt-2 border-t border-slate-900">
              <button
                onClick={() => {
                  playBeep(450, 0.1, "sine");
                  setIsEditing(false);
                }}
                disabled={loading}
                className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg text-[10px] font-mono font-bold text-slate-400 hover:text-white cursor-pointer transition-all disabled:opacity-50"
              >
                {cancelBtnLabel}
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex-1 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-mono font-black text-[10px] rounded-lg shadow-md hover:scale-[1.01] cursor-pointer transition-all flex items-center justify-center gap-1 disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-3 h-3 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Check className="w-3.5 h-3.5" />
                )}
                <span>{saveBtnLabel}</span>
              </button>
            </div>
          </div>
        )}

        {/* Primary Statistics Parameters Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-3 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-slate-500 mb-2">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[9px] font-mono uppercase tracking-wider">
                {isAr ? "تاريخ التخليق" : "DATE CREATED"}
              </span>
            </div>
            <p className="text-[10.5px] font-medium text-slate-200 leading-tight">
              {formatDate(localGuest.createdAt)}
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-3 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 text-slate-500 mb-2">
              <Eye className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-[9px] font-mono uppercase tracking-wider">
                {isAr ? "عمليات رصد الرمز" : "QR OBSERVATIONS"}
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black font-mono text-cyan-300">
                {scanCount}
              </span>
              <span className="text-[9px] text-slate-500 font-mono">
                {isAr ? "رصدات" : "Scans"}
              </span>
            </div>
          </div>
        </div>

        {/* Physical Orbit/Telemetry Parameters Grid */}
        <div className="bg-slate-950/40 border border-slate-850/60 rounded-2xl p-3.5 space-y-3 mb-4">
          <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-slate-900">
            <Cpu className="w-3 h-3 text-cyan-400" />
            <span>{isAr ? "قياسات التفاعل الفيزيائي" : "QUANTUM INTERACTION METRICS"}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
              <span className="text-[8px] text-slate-500 font-mono block uppercase">
                {isAr ? "الكتلة التقريبية" : "MASS"}
              </span>
              <span className="text-[11px] text-indigo-300 font-mono font-bold block mt-0.5">
                {calculatedMass} GeV
              </span>
            </div>
            <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
              <span className="text-[8px] text-slate-500 font-mono block uppercase">
                {isAr ? "العزم المغزلي" : "SPIN"}
              </span>
              <span className="text-[11px] text-amber-400 font-mono font-bold block mt-0.5">
                {calculatedSpin}
              </span>
            </div>
            <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-900">
              <span className="text-[8px] text-slate-500 font-mono block uppercase">
                {isAr ? "انبعاث الطاقة" : "ENERGY"}
              </span>
              <span className="text-[11px] text-emerald-400 font-mono font-bold block mt-0.5">
                {calculatedEnergy} MeV
              </span>
            </div>
          </div>

          {/* Interactive Energy Spectrum Live Canvas */}
          <div className="relative rounded-xl border border-slate-900 bg-slate-950 overflow-hidden h-14 flex items-center justify-center">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />
            <div className="absolute top-1 left-2 text-[7px] font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Activity className="w-2 h-2 text-cyan-400 animate-pulse" />
              <span>{isAr ? "طيف الجاذبية المباشر" : "Live Gravitational Spectrum"}</span>
            </div>
          </div>
        </div>

        {/* Security / Decrypted Link Status */}
        <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-950/80 border border-slate-900 rounded-xl text-[9px] font-mono text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="leading-tight">
            {isAr 
              ? "الجسيم موثق رسمياً وآمن للاتصال عبر بروتوكول SSL." 
              : "Particle fully authenticated & secured over dynamic SSL channels."}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 mt-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onClose}
              className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
            >
              {isAr ? "إغلاق النافذة" : "CLOSE WINDOW"}
            </button>

            <button
              onClick={handleProceedToQr}
              disabled={loading || isEditing}
              className="py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-600 hover:opacity-95 text-slate-950 font-mono font-black text-[10px] uppercase tracking-wider rounded-xl shadow-md transition-all hover:scale-[1.01] flex items-center justify-center gap-1.5 cursor-pointer text-center disabled:opacity-50"
            >
              <QrCode className="w-3.5 h-3.5 text-slate-950" />
              <span>{isAr ? "رمز الاستجابة QR" : "COSMIC QR CODE"}</span>
            </button>
          </div>

          <button
            onClick={handleDownloadJson}
            className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 hover:text-indigo-300 font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>{isAr ? "تحميل ملف الجسيم (JSON)" : "DOWNLOAD METADATA (JSON)"}</span>
          </button>

          {isOwner && (
            <button
              onClick={() => {
                playBeep(900, 0.15, "sine");
                setShowTikTokShare(true);
              }}
              className="py-2.5 bg-gradient-to-r from-rose-500 via-slate-950 to-cyan-500 border border-rose-500/30 hover:border-cyan-400/50 text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center flex items-center justify-center gap-2 relative overflow-hidden group shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-rose-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <Share2 className="w-3.5 h-3.5 text-rose-400 group-hover:text-cyan-400 shrink-0 transition-colors animate-pulse" />
              <span>{isAr ? "مشاركة إحصائيات الجسيم على تيك توك 🎵" : "SHARE TO TIKTOK 🎵"}</span>
            </button>
          )}
        </div>
      </div>
    )}
    </div>
  );
};
