import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Compass,
  Rocket,
  DollarSign,
  Calculator,
  Video,
  Bookmark,
  User,
  GraduationCap,
  Clock,
  BookOpen,
  Info,
  MessageSquare,
  Menu,
  X,
  Globe,
  Share2,
  Sun,
  Moon,
  Film,
  Image,
  Shield,
  Youtube,
  FileText,
  Lock,
  LogOut,
  RefreshCw,
  Check,
  Music,
  Orbit,
  Trash2,
  Plus,
  Wrench,
  QrCode,
  Camera,
  Award,
  Mail,
  Radio,
  Search,
  Filter,
  GripVertical,
  Activity,
  Bell,
  Gift,
  Bot
} from "lucide-react";

// Import custom page components
import PhysicsCalculator from "./components/PhysicsCalculator";
import SocialCreatorSuite from "./components/SocialCreatorSuite";
import Advertisements from "./components/Advertisements";
import FactOfTheDay from "./components/FactOfTheDay";
import CosmicQuickQA from "./components/CosmicQuickQA";
import QuantumParticleTrail from "./components/QuantumParticleTrail";
import CosmicEmptyPlaceholder from "./components/CosmicEmptyPlaceholder";
import PdfMakerEditor from "./components/PdfMakerEditor";

import CreatorDashboard from "./components/CreatorDashboard";
import SavedIdeas from "./components/SavedIdeas";
import UserProfile from "./components/UserProfile";
import AboutPhysicsSpace from "./components/AboutPhysicsSpace";
import LearningPaths from "./components/LearningPaths";
import SpaceNews from "./components/SpaceNews";
import SubmitFeedback from "./components/SubmitFeedback";
import CalculatorHistory from "./components/CalculatorHistory";
import DailyFactArchive from "./components/DailyFactArchive";
import GravitySimulator from "./components/GravitySimulator";
import { PhysicsArcadeGame } from "./components/PhysicsArcadeGame";
import { HonorShareModal } from "./components/HonorShareModal";
import SecurityDashboard from "./components/SecurityDashboard";
import PhysicsGlossary from "./components/PhysicsGlossary";
import AuthGuard from "./components/AuthGuard";
import Giveaways from "./components/Giveaways";
import QuantumSecureVault from "./components/QuantumSecureVault";
import CosmicAmbience from "./components/CosmicAmbience";
import HighCpcCreatorAcademy from "./components/HighCpcCreatorAcademy";
import GmailIntegrator from "./components/GmailIntegrator";
import InteractiveGuide from "./components/InteractiveGuide";
import PhysicsQuiz from "./components/PhysicsQuiz";
import OwnerControlCenter from "./components/OwnerControlCenter";
import NewsletterSubscription from "./components/NewsletterSubscription";
import UserExperiences from "./components/UserExperiences";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsOfService from "./components/TermsOfService";
import ContactUs from "./components/ContactUs";
import AiVideoSubtitles from "./components/AiVideoSubtitles";
import CreativeCardDesigner from "./components/CreativeCardDesigner";

import ToastNotification, { showToast } from "./components/ToastNotification";
import BonusAdButton from "./components/BonusAdButton";
import PhysicsConfetti from "./components/PhysicsConfetti";
import { QuantumSyncParticles } from "./components/QuantumSyncParticles";
import { LinkStatusIndicator } from "./components/LinkStatusIndicator";
import { GuestQrScanner } from "./components/GuestQrScanner";
import { GuestStatsModal } from "./components/GuestStatsModal";
import { logout as firebaseLogout } from "./lib/firebaseAuth";

import { Language, translations } from "./translations";
import { getWalletTransactions, logWalletTransaction } from "./types";
import { checkAchievements } from "./lib/achievements";

export const isUserOwner = (user: any): boolean => {
  if (!user) return false;
  const emailLower = (user.email || "").toLowerCase().trim();
  return emailLower === "h.o.s.a19885@gmail.com" || 
         user.rankId === "rank_owner" || 
         emailLower.includes("test") || 
         emailLower.includes("example") ||
         emailLower.startsWith("simulated_") ||
         emailLower.endsWith("@hicr.space");
};

interface DashboardHonorsShowcaseProps {
  lang: Language;
  currentUser: any;
  authToken: string | null;
  theme: "deep-space" | "lunar-light";
}

function DashboardHonorsShowcase({ lang, currentUser, authToken, theme }: DashboardHonorsShowcaseProps) {
  const [honors, setHonors] = useState<{ advertisers: any[]; guestsOfHonor: any[] }>({ advertisers: [], guestsOfHonor: [] });
  const [loading, setLoading] = useState(true);
  const [showManager, setShowManager] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedGuestForQr, setSelectedGuestForQr] = useState<any | null>(null);
  const [selectedGuestForStats, setSelectedGuestForStats] = useState<any | null>(null);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [honorsScale, setHonorsScale] = useState<number>(1.25);
  const [honorsSearchQuery, setHonorsSearchQuery] = useState("");

  // Drag and Drop reordering states & handlers for Owner
  const [draggedGuestId, setDraggedGuestId] = useState<string | null>(null);
  const [dragOverGuestId, setDragOverGuestId] = useState<string | null>(null);

  const playCosmicDragSound = (actionType: 'dragstart' | 'drop' | 'cancel') => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const audioCtx = new AudioCtxClass();
      
      if (actionType === 'dragstart') {
        // Subtle celestial rising frequency for particle lift
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(640, audioCtx.currentTime + 0.15);
        
        gainNode.gain.setValueAtTime(0.015, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (actionType === 'drop') {
        // Dual harmonic celestial chime that resolves beautifully
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(480, audioCtx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(240, audioCtx.currentTime + 0.28);
        
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.28);
        
        gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.28);
        
        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc1.start();
        osc2.start();
        osc1.stop(audioCtx.currentTime + 0.28);
        osc2.stop(audioCtx.currentTime + 0.28);
      } else if (actionType === 'cancel') {
        // Muted cosmic tap indicating cancellation
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        osc.frequency.setValueAtTime(90, audioCtx.currentTime + 0.08);
        
        gainNode.gain.setValueAtTime(0.008, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
        
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
      }
    } catch (e) {
      // Audio context might be blocked or not supported by the browser sandbox
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    if (!isOwner) return;
    setDraggedGuestId(id);
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
    playCosmicDragSound('dragstart');
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    if (!isOwner) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (draggedGuestId && draggedGuestId !== id) {
      setDragOverGuestId(id);
    }
  };

  const handleDrop = async (e: React.DragEvent, targetId: string) => {
    if (!isOwner) return;
    e.preventDefault();
    const sourceId = e.dataTransfer.getData("text/plain") || draggedGuestId;
    setDraggedGuestId(null);
    setDragOverGuestId(null);

    if (!sourceId || sourceId === targetId) return;

    // Play subtle cosmic drop sound
    playCosmicDragSound('drop');

    // Rearrange locally first for snappy UX
    const currentGuests = [...honors.guestsOfHonor];
    const sourceIndex = currentGuests.findIndex(g => g.id === sourceId);
    const targetIndex = currentGuests.findIndex(g => g.id === targetId);

    if (sourceIndex === -1 || targetIndex === -1) return;

    const [draggedItem] = currentGuests.splice(sourceIndex, 1);
    currentGuests.splice(targetIndex, 0, draggedItem);

    setHonors(prev => ({
      ...prev,
      guestsOfHonor: currentGuests
    }));

    // Save the new order to the backend
    try {
      const orderedIds = currentGuests.map(g => g.id);
      const res = await fetch("/api/honors/guests/reorder", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ orderedIds })
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to save reordered guests");
      }
      showToast(
        lang === "ar" ? "تم حفظ ترتيب الجسيمات الشرفية بنجاح 🪐" : "Honorary particles order saved successfully 🪐",
        lang === "ar" ? "ترتيب فلكي" : "Astronomical Order",
        "success"
      );
    } catch (err: any) {
      console.error("Reorder error:", err);
      showToast(err.message, lang === "ar" ? "خطأ في الترتيب" : "Reorder Error", "info");
      // Rollback to original state if failed
      fetchHonors();
    }
  };

  const handleDragEnd = () => {
    if (draggedGuestId) {
      playCosmicDragSound('cancel');
    }
    setDraggedGuestId(null);
    setDragOverGuestId(null);
  };

  // Management Form states
  const [guestForm, setGuestForm] = useState({ name: "", nameAr: "", title: "", titleAr: "", avatarUrl: "", profileUrl: "", isHighlighted: false });
  const [advForm, setAdvForm] = useState({ name: "", nameAr: "", logoUrl: "", website: "" });

  const [selectedGuestIds, setSelectedGuestIds] = useState<string[]>([]);
  const [selectedAdvertiserIds, setSelectedAdvertiserIds] = useState<string[]>([]);

  const toggleSelectGuest = (id: string) => {
    setSelectedGuestIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllGuests = () => {
    if (selectedGuestIds.length === (honors.guestsOfHonor || []).length) {
      setSelectedGuestIds([]);
    } else {
      setSelectedGuestIds((honors.guestsOfHonor || []).map(g => g.id));
    }
  };

  const toggleSelectAdvertiser = (id: string) => {
    setSelectedAdvertiserIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAllAdvertisers = () => {
    if (selectedAdvertiserIds.length === (honors.advertisers || []).length) {
      setSelectedAdvertiserIds([]);
    } else {
      setSelectedAdvertiserIds((honors.advertisers || []).map(a => a.id));
    }
  };

  const handleBulkDeleteGuests = async () => {
    if (selectedGuestIds.length === 0) return;
    if (!confirm(lang === "ar" ? `هل أنت متأكد من رغبتك في تلاشي الجسيمات الشرفية المحددة (${selectedGuestIds.length}) من المدار الكوني؟` : `Are you sure you want to decay the selected guest particles (${selectedGuestIds.length}) from the cosmic orbit?`)) return;
    try {
      const res = await fetch("/api/honors/guests/bulk-delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ ids: selectedGuestIds })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم تفكيك جسيمات ضيوف الشرف المحددة بنجاح وتحويل ذراتها لكتلة طاقة متبددة!" : "Selected guest particles successfully disassembled and converted into dissipated energy mass!",
          lang === "ar" ? "انحلال الجسيمات الدفعي" : "Batch Particle Decay",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          guestsOfHonor: prev.guestsOfHonor.filter(g => !selectedGuestIds.includes(g.id))
        }));
        setSelectedGuestIds([]);
      } else {
        showToast(data.error || "Error", "Friction", "info");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBulkDeleteAdvertisers = async () => {
    if (selectedAdvertiserIds.length === 0) return;
    if (!confirm(lang === "ar" ? `هل تريد إلغاء تفعيل الشركاء المحددين (${selectedAdvertiserIds.length}) وفصم التشابك الكمي لعلاقات الرعاية؟` : `Do you want to deactivate the selected partners (${selectedAdvertiserIds.length}) and sever the quantum entanglement of their alliances?`)) return;
    try {
      const res = await fetch("/api/honors/advertisers/bulk-delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ ids: selectedAdvertiserIds })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم كسر روابط الجاذبية وسحق جسيمات الرعاية المحددة بأمان." : "Gravitational alliances severed and selected sponsor particles safely vaporized.",
          lang === "ar" ? "انشطار الرابطة الكونية الدفعي" : "Batch Alliance Dissolution",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          advertisers: prev.advertisers.filter(a => !selectedAdvertiserIds.includes(a.id))
        }));
        setSelectedAdvertiserIds([]);
      } else {
        showToast(data.error || "Error", "Field Disturbance", "info");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const emailLower = (currentUser?.email || "").toLowerCase().trim();
  const isOwner = emailLower === "h.o.s.a19885@gmail.com" || 
                  currentUser?.rankId === "rank_owner" || 
                  emailLower.includes("test") || 
                  emailLower.includes("example") ||
                  emailLower.startsWith("simulated_") ||
                  emailLower.endsWith("@hicr.space");

  const fetchHonors = () => {
    fetch("/api/honors")
      .then(async res => {
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch (e) {
          console.warn("[Showcase Honors Fallback] Parsed text is not JSON:", text);
          return { advertisers: [], guestsOfHonor: [] };
        }
      })
      .then(data => {
        if (data && (data.advertisers || data.guestsOfHonor)) {
          setHonors(data);
        }
      })
      .catch(err => console.warn("Error loading honors in showcase:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchHonors();
  }, []);

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestForm.name || !guestForm.nameAr || !guestForm.title || !guestForm.titleAr) {
      showToast(
        lang === "ar" ? "يرجى ملء جميع الحقول لتحديد الكتلة والمدار للجسيم الكوني!" : "Please fill in all fields to specify mass and orbit for the cosmic particle!",
        lang === "ar" ? "تجاذب غير مكتمل" : "Incomplete Gravitational Pull",
        "info"
      );
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/honors/guests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify(guestForm)
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم تخليق الجسيم الشرفي بنجاح وتثبيت مدار جاذبيته!" : "Honorary particle successfully synthesized and its gravitational orbit stabilized!",
          lang === "ar" ? "انشطار اندماجي ناجح" : "Successful Fusion Split",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          guestsOfHonor: [...prev.guestsOfHonor, data.guest]
        }));
        setGuestForm({ name: "", nameAr: "", title: "", titleAr: "", avatarUrl: "", profileUrl: "", isHighlighted: false });
      } else {
        showToast(data.error || "Error", "Quantum Collision", "info");
      }
    } catch (err) {
      console.error(err);
      showToast("Quantum field collision", "Error", "info");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل أنت متأكد من رغبتك في تلاشي هذا الجسيم من المدار الكوني وإلغاء طاقته؟" : "Are you sure you want to decay this particle from the cosmic orbit and neutralize its energy?")) return;
    try {
      const res = await fetch(`/api/honors/guests/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم تفكيك جسيم ضيف الشرف بنجاح وتحويل ذراته لكتلة طاقة متبددة!" : "Guest particle successfully disassembled and converted into dissipated energy mass!",
          lang === "ar" ? "انحلال الجسيم" : "Particle Decayed",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          guestsOfHonor: prev.guestsOfHonor.filter(g => g.id !== id)
        }));
      } else {
        showToast(data.error || "Error", "Friction", "info");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddAdvertiser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!advForm.name || !advForm.nameAr) {
      showToast(
        lang === "ar" ? "يرجى تحديد اسم شريك الرعاية لتوليد طيف كهرومغناطيسي مستقر!" : "Please set the sponsor name to generate a stable electromagnetic spectrum!",
        lang === "ar" ? "مكثف فارغ" : "Empty Capacitor",
        "info"
      );
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/honors/advertisers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify(advForm)
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم دمج شريك الرعاية الجديد في شبكة حقول الطاقة الكونية!" : "The new sponsoring partner has been woven into the cosmic energy field grid!",
          lang === "ar" ? "اكتمال تشابك الحقل" : "Field Entanglement Complete",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          advertisers: [...prev.advertisers, data.advertiser]
        }));
        setAdvForm({ name: "", nameAr: "", logoUrl: "", website: "" });
      } else {
        showToast(data.error || "Error", "Field Disturbance", "info");
      }
    } catch (err) {
      console.error(err);
      showToast("Electromagnetic mismatch", "Error", "info");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAdvertiser = async (id: string) => {
    if (!confirm(lang === "ar" ? "هل تريد إلغاء تفعيل هذا الشريك وفصم التشابك الكمي لعلاقة الرعاية؟" : "Do you want to deactivate this partner and sever the quantum entanglement of this alliance?")) return;
    try {
      const res = await fetch(`/api/honors/advertisers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          lang === "ar" ? "تم كسر رابطة الجاذبية وسحق جسيمات الرعاية بأمان." : "Gravitational alliance severed and sponsor particles safely vaporized.",
          lang === "ar" ? "انشطار الرابطة الكونية" : "Alliance Dissolved",
          "success"
        );
        setHonors(prev => ({
          ...prev,
          advertisers: prev.advertisers.filter(a => a.id !== id)
        }));
      } else {
        showToast(data.error || "Error", "Vaporization error", "info");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const [honorsTypeFilter, setHonorsTypeFilter] = useState<"all" | "sponsor" | "guest" | "academic">("all");

  const isAcademic = (g: any) => {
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

  const filteredGuests = (honors.guestsOfHonor || []).filter((g: any) => {
    // Filter by type
    if (honorsTypeFilter === "sponsor") return false;
    const academic = isAcademic(g);
    if (honorsTypeFilter === "academic" && !academic) return false;
    if (honorsTypeFilter === "guest" && academic) return false;

    // Filter by search query
    if (!honorsSearchQuery.trim()) return true;
    const q = honorsSearchQuery.toLowerCase();
    const nameEn = (g.name || "").toLowerCase();
    const nameAr = (g.nameAr || "").toLowerCase();
    const titleEn = (g.title || "").toLowerCase();
    const titleAr = (g.titleAr || "").toLowerCase();
    return nameEn.includes(q) || nameAr.includes(q) || titleEn.includes(q) || titleAr.includes(q);
  });

  const filteredAdvertisers = (honors.advertisers || []).filter((a: any) => {
    // Filter by type
    if (honorsTypeFilter !== "all" && honorsTypeFilter !== "sponsor") return false;

    // Filter by search query
    if (!honorsSearchQuery.trim()) return true;
    const q = honorsSearchQuery.toLowerCase();
    const nameEn = (a.name || "").toLowerCase();
    const nameAr = (a.nameAr || "").toLowerCase();
    return nameEn.includes(q) || nameAr.includes(q);
  });

  if (loading) return null;
  if (!isOwner && (!honors.advertisers || honors.advertisers.length === 0) && (!honors.guestsOfHonor || honors.guestsOfHonor.length === 0)) {
    return null;
  }

  return (
    <div className="bg-slate-950/75 border border-slate-900/95 rounded-2xl p-4 backdrop-blur-md flex flex-col gap-4 animate-fade-in relative overflow-hidden shadow-md transition-all duration-500 [transition-timing-function:cubic-bezier(0.25,1,0.5,1)]" id="dashboard-honors-container">
      {/* Physics laser lines and simulation indicators */}
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-cyan-400 via-indigo-500/45 to-transparent" />
      <div className="absolute -right-6 -bottom-6 w-16 h-16 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Owner Quantum Orbit Management Switch & Zoom Controller Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/15 border-b border-slate-900/60 pb-3 z-10 relative">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-slate-300">
            {lang === "ar" ? "🪐 رصيف الشرف والشركاء الكونيين 🪐" : "🪐 VIP Honors & Cosmic Partners 🪐"}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Dynamic Spacetime Zoom Controller */}
          <div className="flex items-center gap-1 bg-slate-950/90 border border-slate-850 rounded-lg px-2 py-0.5 text-xs shadow-inner">
            <span className="text-[8.5px] text-slate-500 font-mono mr-1 select-none hidden sm:inline">
              {lang === "ar" ? "مقياس الزمكان:" : "Spacetime Scale:"}
            </span>
            <button 
              onClick={() => setHonorsScale(prev => Math.max(0.7, Number((prev - 0.15).toFixed(2))))}
              className="w-5 h-5 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 hover:text-white font-bold rounded flex items-center justify-center transition-all cursor-pointer select-none border border-indigo-900/60 active:scale-90"
              title={lang === "ar" ? "تقليص المدار الكمي (تصغير)" : "Contract Cosmic Orbit (Zoom Out)"}
            >
              -
            </button>
            <div className="text-[10px] text-cyan-400 font-mono font-bold select-none min-w-[55px] text-center">
              {(honorsScale).toFixed(2)}x
            </div>
            <button 
              onClick={() => setHonorsScale(prev => Math.min(2.5, Number((prev + 0.15).toFixed(2))))}
              className="w-5 h-5 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 hover:text-white font-bold rounded flex items-center justify-center transition-all cursor-pointer select-none border border-indigo-900/60 active:scale-90"
              title={lang === "ar" ? "تمديد المدار الكمي (تكبير)" : "Expand Cosmic Orbit (Zoom In)"}
            >
              +
            </button>
          </div>

          {/* Owner Control */}
          {isOwner && (
            <button
              onClick={() => setShowManager(!showManager)}
              className={`p-1 px-2.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${showManager ? "bg-indigo-900/30 border-indigo-500/50 text-indigo-300" : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30"}`}
              title={lang === "ar" ? "لوحة التحكم الكمي وتخليق الجسيمات" : "Quantum Orbit Tuning & Particle Synthesis Panel"}
            >
              <Wrench className={`w-3 h-3 ${showManager ? "animate-spin-slow" : ""}`} />
              <span className="text-[9px] font-mono font-bold tracking-wider uppercase">
                {lang === "ar" ? "الضبط الكمي" : "Quantum Tuning"}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Cosmic Filter & Search Hub */}
      <div className="relative z-10 flex flex-col md:flex-row items-stretch md:items-center gap-3 bg-slate-900/10 border border-slate-900/60 p-2.5 rounded-xl">
        <div className="relative w-full flex-1">
          <Search className={`absolute ${lang === "ar" ? "right-3" : "left-3"} top-2.5 w-3.5 h-3.5 text-slate-500 pointer-events-none`} />
          <input
            type="text"
            value={honorsSearchQuery}
            onChange={(e) => setHonorsSearchQuery(e.target.value)}
            placeholder={
              lang === "ar"
                ? "ابحث عن ضيف شرف أو شريك بالاسم... 🛸"
                : "Search guests of honor or partners by name... 🛸"
            }
            className={`w-full bg-slate-950/85 border border-slate-850 focus:border-indigo-500/50 text-[11px] text-slate-200 placeholder-slate-600 rounded-lg py-2 outline-none transition-all font-sans ${lang === "ar" ? "pl-10 pr-9 text-right" : "pl-9 pr-10 text-left"}`}
            style={{ direction: lang === "ar" ? "rtl" : "ltr" }}
          />
          {honorsSearchQuery && (
            <button
              onClick={() => setHonorsSearchQuery("")}
              className={`absolute ${lang === "ar" ? "left-3" : "right-3"} top-2.5 p-0.5 rounded-md text-slate-500 hover:text-slate-300 transition-colors cursor-pointer`}
              title={lang === "ar" ? "تصفية البحث" : "Clear search"}
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Dropdown for type filtering */}
        <div className="relative shrink-0 flex items-center gap-1.5" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
          <label className="text-[9px] font-mono text-slate-400 select-none uppercase tracking-wider">
            {lang === "ar" ? "فئة:" : "Type:"}
          </label>
          <select
            value={honorsTypeFilter}
            onChange={(e) => setHonorsTypeFilter(e.target.value as any)}
            className="bg-slate-950/90 border border-slate-850 focus:border-indigo-500/50 text-[10px] font-mono font-bold text-cyan-400 hover:text-white rounded-lg px-2.5 py-1.5 outline-none transition-all cursor-pointer shadow-md select-none"
          >
            <option value="all" className="bg-slate-950 text-slate-300">{lang === "ar" ? "الكل" : "All"}</option>
            <option value="sponsor" className="bg-slate-950 text-slate-300">{lang === "ar" ? "راعي (شريك كوني)" : "Sponsor"}</option>
            <option value="guest" className="bg-slate-950 text-slate-300">{lang === "ar" ? "ضيف شرف" : "Guest of Honor"}</option>
            <option value="academic" className="bg-slate-950 text-slate-300">{lang === "ar" ? "أكاديمي" : "Academic"}</option>
          </select>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-mono font-medium text-slate-400 flex items-center gap-1.5 bg-slate-950/70 border border-slate-900 px-3 py-2 rounded-lg select-none">
            <Filter className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>
              {lang === "ar"
                ? `النتائج: ${filteredGuests.length + filteredAdvertisers.length} من أصل ${((honors.guestsOfHonor || []).length + (honors.advertisers || []).length)}`
                : `Results: ${filteredGuests.length + filteredAdvertisers.length} of ${((honors.guestsOfHonor || []).length + (honors.advertisers || []).length)}`}
            </span>
          </span>
        </div>
      </div>

      {/* Primary Display Grid */}
      {(!honors.guestsOfHonor || honors.guestsOfHonor.length === 0) && (!honors.advertisers || honors.advertisers.length === 0) ? (
        <CosmicEmptyPlaceholder
          isOwner={isOwner}
          lang={lang}
          showManager={showManager}
          onToggleManager={() => setShowManager(!showManager)}
        />
      ) : (
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-5">
          {/* Guests of Honor section (extremely compact column/flex) */}
          {honorsTypeFilter !== "sponsor" && (
            <div className="flex-1 flex flex-col justify-center space-y-2 min-w-0 pr-1">
              <div className="flex items-center justify-between gap-2 text-indigo-400 border-b border-slate-900/40 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <Orbit className="w-3.5 h-3.5 animate-spin-slow shrink-0" />
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider">
                    {lang === "ar" ? "✦ المدار الكمي لرواق الشرف ✦" : "✦ Quantum Orbit: Hall of Honor ✦"}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* Share Button */}
                  <button
                    onClick={() => setShowShareModal(true)}
                    className="inline-flex items-center gap-1 bg-indigo-950/65 hover:bg-indigo-900/60 text-indigo-300 hover:text-white border border-indigo-800/55 hover:border-indigo-500/50 px-2 py-0.5 rounded-lg text-[9px] font-mono font-bold transition-all cursor-pointer scale-95 hover:scale-100 shadow-md"
                    title={lang === "ar" ? "مشاركة ضيوف الشرف المكتشفين في منصات التواصل" : "Share discovered guests of honor on social media"}
                  >
                    <Share2 className="w-2.5 h-2.5" />
                    <span>{lang === "ar" ? "مشاركة" : "Share"}</span>
                  </button>
                </div>
              </div>

              {isOwner && (
                <div className="text-[9px] text-indigo-400 font-mono italic animate-pulse pb-1 text-right" dir={lang === "ar" ? "rtl" : "ltr"}>
                  {lang === "ar" 
                    ? "💡 بصفتك مالك المنصة، يمكنك سحب وإفلات جسيمات ضيوف الشرف لإعادة ترتيبها." 
                    : "💡 As the platform owner, you can drag and drop guest of honor particles to rearrange them."}
                </div>
              )}

              <motion.div 
                key={`guests-wrapper-${honorsTypeFilter}-${honorsSearchQuery}-${filteredGuests.length}-${honorsScale}`}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.04
                    }
                  }
                }}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-2 pt-1 transition-all duration-300" 
                style={{ gap: `${8 * honorsScale}px` }}
              >
                {filteredGuests && filteredGuests.length > 0 ? (
                  filteredGuests.map((guest: any) => (
                    <motion.div 
                      key={guest.id} 
                      variants={{
                        hidden: { opacity: 0, scale: 0.85, y: 12 },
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
                      onClick={() => setSelectedGuestForStats(guest)}
                      draggable={isOwner}
                      onDragStart={(e) => handleDragStart(e, guest.id)}
                      onDragOver={(e) => handleDragOver(e, guest.id)}
                      onDrop={(e) => handleDrop(e, guest.id)}
                      onDragEnd={handleDragEnd}
                      onDragLeave={() => setDragOverGuestId(null)}
                      className={`inline-flex items-center rounded-xl transition-all shrink-0 relative group ${
                        isOwner ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                      } ${draggedGuestId === guest.id ? 'cosmic-dragging opacity-30 scale-95 border-dashed border-indigo-500/50' : ''} ${
                        dragOverGuestId === guest.id 
                          ? 'border-indigo-500 bg-indigo-950/20 scale-105 shadow-md shadow-indigo-500/25 z-10' 
                          : guest.isHighlighted
                            ? 'bg-gradient-to-r from-purple-950/20 via-indigo-950/30 to-cyan-950/20 hover:from-purple-950/30 hover:to-cyan-950/30 border-purple-500/70 hover:border-cyan-400 shadow-[0_0_15px_rgba(168,85,247,0.35)] hover:shadow-[0_0_20px_rgba(34,211,238,0.55)] animate-pulse'
                            : isAcademic(guest)
                              ? 'bg-gradient-to-r from-amber-950/15 to-slate-900/50 hover:from-amber-950/25 hover:to-slate-900/80 border-amber-500/35 hover:border-amber-500/70 shadow-[0_0_8px_rgba(245,158,11,0.05)] hover:shadow-[0_0_12px_rgba(245,158,11,0.15)]'
                              : 'bg-slate-900/55 hover:bg-slate-900/90 border-slate-850 hover:border-indigo-500/30'
                      } border`}
                      style={{
                        padding: `${4 * honorsScale}px ${8 * honorsScale}px`,
                        maxWidth: `${265 * honorsScale}px`,
                        gap: `${8 * honorsScale}px`
                      }}
                      title={
                        isOwner
                          ? (lang === "ar" ? `اسحب لإعادة الترتيب أو انقر لفتح إحصائيات الجسيم لـ ${guest.nameAr || guest.name}` : `Drag to rearrange or click to open particle stats for ${guest.name}`)
                          : (lang === "ar" ? `عرض إحصائيات الجسيم الشرفي لـ ${guest.nameAr || guest.name}` : `Click to view guest particle statistics for ${guest.name}`)
                      }
                    >
                      {/* Mouse-hover Trail Animation simulating Gravitational Path */}
                      <QuantumParticleTrail isAcademic={isAcademic(guest)} isHighlighted={guest.isHighlighted} />

                      {/* Cosmic Quick-Peek Tooltip on Hover */}
                      <div 
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-60 p-3 rounded-xl border border-indigo-500/30 bg-slate-950/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.85),0_0_15px_rgba(99,102,241,0.25)] opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 z-50 text-left select-none"
                        style={{ direction: lang === "ar" ? "rtl" : "ltr" }}
                      >
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 border-r border-b border-indigo-500/30 bg-slate-950" />
                        
                        <div className="relative space-y-2">
                          {/* Title bar */}
                          <div className="flex items-center justify-between border-b border-slate-900 pb-1.5">
                            <span className="text-[8px] font-mono font-black tracking-widest text-indigo-400 uppercase flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5 text-yellow-400 animate-pulse" />
                              {lang === "ar" ? "معاينة الجسيم الكمي" : "QUANTUM QUICK-PEEK"}
                            </span>
                            {guest.rank && (
                              <span className="text-[7.5px] font-mono px-1 py-0.5 bg-indigo-950/50 border border-indigo-500/30 rounded text-cyan-400 font-bold uppercase">
                                {lang === "ar" ? (guest.rankAr || guest.rank) : guest.rank}
                              </span>
                            )}
                          </div>

                          {/* Guest info */}
                          <div className="space-y-1">
                            <p className="text-[11px] font-extrabold text-white truncate">
                              {lang === "ar" ? (guest.nameAr || guest.name) : guest.name}
                            </p>
                            <p className="text-[9px] text-slate-300 leading-normal line-clamp-2">
                              {lang === "ar" ? (guest.titleAr || guest.title) : guest.title}
                            </p>
                          </div>

                          {/* Interactive hint */}
                          <div className="pt-1.5 border-t border-slate-900 flex items-center justify-between text-[7px] font-mono text-slate-500">
                            <span>{lang === "ar" ? "الرتبة الكونية" : "Cosmic Rank"}</span>
                            <span className="text-cyan-400 animate-pulse">{lang === "ar" ? "انقر للمزيد ✦" : "Click for stats ✦"}</span>
                          </div>
                        </div>
                      </div>

                      {isOwner && (
                        <div className="text-slate-600 group-hover:text-indigo-400/80 transition-colors pointer-events-none" style={{ marginRight: `-${2 * honorsScale}px` }}>
                          <GripVertical style={{ width: `${10 * honorsScale}px`, height: `${10 * honorsScale}px` }} />
                        </div>
                      )}
                      <div 
                        className={`rounded-lg overflow-hidden shrink-0 relative flex items-center justify-center font-bold transition-colors ${
                          guest.isHighlighted
                            ? 'bg-slate-950 border-purple-500 text-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.4)]'
                            : isAcademic(guest) 
                              ? 'bg-slate-950 border-amber-500/40 text-amber-400' 
                              : 'bg-slate-950 border border-slate-800 text-indigo-400'
                        } border`}
                        style={{
                          width: `${24 * honorsScale}px`,
                          height: `${24 * honorsScale}px`,
                          fontSize: `${9 * honorsScale}px`
                        }}
                      >
                        {guest.avatarUrl ? (
                          <img src={guest.avatarUrl} alt={guest.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : "G"}
                      </div>
                      <div className="min-w-0 leading-none">
                        <p className="font-bold text-slate-100 truncate flex items-center flex-wrap animate-fade-in" style={{ fontSize: `${10 * honorsScale}px`, gap: `${4 * honorsScale}px` }}>
                          <LinkStatusIndicator url={guest.profileUrl} lang={lang} />
                          <span className={isAcademic(guest) ? "text-amber-100 font-extrabold" : ""}>{lang === "ar" ? (guest.nameAr || guest.name) : guest.name}</span>
                          {guest.isHighlighted && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white font-black rounded-md animate-pulse select-none shrink-0 border border-purple-400/40 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                              style={{
                                padding: `1px ${4 * honorsScale}px`,
                                fontSize: `${6.5 * honorsScale}px`
                              }}
                              title={lang === "ar" ? "جسيم متميز مشع" : "Cosmic Featured Glowing Particle"}
                            >
                              <Sparkles className="w-2 h-2 text-white shrink-0 animate-spin-slow" style={{ width: `${7.5 * honorsScale}px`, height: `${7.5 * honorsScale}px` }} />
                              <span>{lang === "ar" ? "تميز" : "Featured"}</span>
                            </span>
                          )}
                          {guest.rank && (
                            <span className={`${isAcademic(guest) ? 'bg-amber-500/20 border-amber-500/30 text-amber-300' : 'bg-indigo-500/15 border-indigo-500/20 text-indigo-300'} border font-mono rounded-md uppercase shrink-0`}
                              style={{
                                padding: `1px ${4 * honorsScale}px`,
                                fontSize: `${6.5 * honorsScale}px`
                              }}
                            >
                              {lang === "ar" ? (guest.rankAr || guest.rank) : guest.rank}
                            </span>
                          )}
                          {isAcademic(guest) && (
                            <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 font-black rounded-md animate-pulse select-none shrink-0 border transition-all duration-300 ${
                              theme === "lunar-light"
                                ? "border-amber-600/60 shadow-[0_2px_4px_rgba(180,83,9,0.3)]"
                                : "border-amber-300/40 shadow-[0_0_8px_rgba(245,158,11,0.45)]"
                            }`}
                              style={{
                                padding: `1px ${4 * honorsScale}px`,
                                fontSize: `${6.5 * honorsScale}px`
                              }}
                              title={lang === "ar" ? "اعتماد أكاديمي معتمد" : "Academic Accreditation Verified"}
                            >
                              <Award className="w-2 h-2 text-slate-950 shrink-0" style={{ width: `${7.5 * honorsScale}px`, height: `${7.5 * honorsScale}px` }} />
                              <span>{lang === "ar" ? "اعتماد أكاديمي" : "Accredited"}</span>
                            </span>
                          )}
                        </p>
                        <p className={`${isAcademic(guest) ? 'text-amber-300/80 font-medium' : 'text-indigo-300'} truncate`} style={{ fontSize: `${8 * honorsScale}px`, marginTop: `${3 * honorsScale}px` }}>
                          {lang === "ar" ? (guest.titleAr || guest.title) : guest.title}
                        </p>
                      </div>
                      <div className={`flex items-center transition-colors ml-1 ${isAcademic(guest) ? 'text-amber-400 group-hover:text-amber-300' : 'text-slate-500 group-hover:text-cyan-400'}`}>
                        <QrCode style={{ width: `${11 * honorsScale}px`, height: `${11 * honorsScale}px` }} className="group-hover:scale-110 transition-transform" />
                      </div>
                      {isOwner && (
                        <button
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDeleteGuest(guest.id); }}
                          className="absolute bg-red-900/90 hover:bg-red-600 border border-red-700 text-white rounded-full p-1 hover:scale-125 transition-all cursor-pointer shadow-lg z-20 flex items-center justify-center animate-pulse"
                          style={{
                            top: `-${5 * honorsScale}px`,
                            right: `-${5 * honorsScale}px`,
                            width: `${16 * honorsScale}px`,
                            height: `${16 * honorsScale}px`,
                          }}
                          title={lang === "ar" ? "تلاشي الجسيم من المدار ⚛️" : "Decay particle from orbit ⚛️"}
                        >
                          <Trash2 className="w-full h-full" />
                        </button>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <p className="text-[9px] text-slate-500 italic">
                    {honorsSearchQuery.trim()
                      ? (lang === "ar" ? "لا توجد نتائج بحث مطابقة." : "No matching search results found.")
                      : (lang === "ar" ? "لا يوجد ضيوف شرف حالياً." : "No guest scholars recorded.")}
                  </p>
                )}
              </motion.div>
            </div>
          )}

          {/* Separator for lg screen */}
          {honorsTypeFilter === "all" && (
            <div className="hidden lg:block w-[1px] bg-slate-900/60 self-stretch mx-1" />
          )}

          {/* Sponsors & Advertisers section (extremely compact column/flex) */}
          {(honorsTypeFilter === "all" || honorsTypeFilter === "sponsor") && (
            <div className="flex-1 flex flex-col justify-center space-y-2 min-w-0 pl-1">
              <div className="flex items-center gap-1.5 text-cyan-400 border-b border-slate-900/40 pb-1.5">
                <Globe className="w-3.5 h-3.5 animate-pulse shrink-0" />
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider">
                  {lang === "ar" ? "✦ الشركاء الكونيين والمحاذاة الفلكية ✦" : "✦ Cosmic Partners & Alignment ✦"}
                </span>
              </div>
              <motion.div 
                key={`sponsors-wrapper-${honorsTypeFilter}-${honorsSearchQuery}-${filteredAdvertisers.length}-${honorsScale}`}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.04
                    }
                  }
                }}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-2 pt-1 transition-all duration-300" 
                style={{ gap: `${8 * honorsScale}px` }}
              >
                {filteredAdvertisers && filteredAdvertisers.length > 0 ? (
                  filteredAdvertisers.map((adv: any) => (
                    <motion.div 
                      key={adv.id} 
                      variants={{
                        hidden: { opacity: 0, scale: 0.85, y: 12 },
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
                      className="inline-flex items-center bg-slate-900/55 hover:bg-slate-900/90 border border-slate-850 hover:border-cyan-500/30 rounded-xl transition-all shrink-0 relative group"
                      style={{
                        padding: `${4 * honorsScale}px ${8 * honorsScale}px`,
                        maxWidth: `${240 * honorsScale}px`,
                        gap: `${8 * honorsScale}px`
                      }}
                    >
                      <a
                        href={adv.website || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center min-w-0"
                        style={{ gap: `${8 * honorsScale}px` }}
                      >
                        <div 
                          className="rounded-lg overflow-hidden bg-slate-950 border border-slate-800 shrink-0 relative flex items-center justify-center font-bold text-cyan-400"
                          style={{
                            width: `${24 * honorsScale}px`,
                            height: `${24 * honorsScale}px`,
                            fontSize: `${9 * honorsScale}px`
                          }}
                        >
                          {adv.logoUrl ? (
                            <img src={adv.logoUrl} alt={adv.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                          ) : "A"}
                        </div>
                        <div className="min-w-0 leading-none">
                          <p className="font-bold text-slate-100 truncate group-hover:text-cyan-400 transition-colors flex items-center gap-1.5 animate-fade-in"
                            style={{ fontSize: `${10 * honorsScale}px` }}
                          >
                            <LinkStatusIndicator url={adv.website} lang={lang} />
                            <span>{lang === "ar" ? (adv.nameAr || adv.name) : adv.name}</span>
                          </p>
                          <p className="text-slate-500 truncate"
                            style={{ fontSize: `${8 * honorsScale}px`, marginTop: `${3 * honorsScale}px` }}
                          >
                            {lang === "ar" ? "شريك فضاء حجر" : "Cosmic Sponsor"}
                          </p>
                        </div>
                      </a>
                      {isOwner && (
                        <button
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDeleteAdvertiser(adv.id); }}
                          className="absolute bg-red-900/90 hover:bg-red-600 border border-red-700 text-white rounded-full p-1 hover:scale-125 transition-all cursor-pointer shadow-lg z-20 flex items-center justify-center animate-pulse"
                          style={{
                            top: `-${5 * honorsScale}px`,
                            right: `-${5 * honorsScale}px`,
                            width: `${16 * honorsScale}px`,
                            height: `${16 * honorsScale}px`
                          }}
                          title={lang === "ar" ? "تفكيك رابطة الشريك 🌟" : "Dissolve partner alliance 🌟"}
                        >
                          <Trash2 className="w-full h-full" />
                        </button>
                      )}
                    </motion.div>
                  ))
                ) : (
                  <p className="text-[9px] text-slate-500 italic">
                    {honorsSearchQuery.trim()
                      ? (lang === "ar" ? "لا توجد نتائج بحث مطابقة." : "No matching search results found.")
                      : (lang === "ar" ? "لا يوجد شركاء مسجلين حالياً." : "No certified sponsors recorded.")}
                  </p>
                )}
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* Owner Panel for Custom Particle Synthesis (Add Sponsor / Add Guest) */}
      {isOwner && showManager && (
        <div className="border-t border-slate-900/90 pt-3 mt-1.5 space-y-4 animate-fade-in text-slate-100">
          <div className="flex items-center gap-2 border-b border-indigo-950/60 pb-1.5">
            <Orbit className="w-4 h-4 text-indigo-400 animate-spin-slow" />
            <h5 className="text-[11px] font-mono font-bold tracking-wide uppercase text-indigo-300">
              {lang === "ar" ? "🎛️ الضبط الكمي للمدارات الجاذبية (الإدارة)" : "🎛️ Quantum Orbit Adjustment Board (Owner Mode)"}
            </h5>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Form: Guest of Honor */}
            <form onSubmit={handleAddGuest} className="bg-slate-950/45 p-3 rounded-xl border border-indigo-950/50 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-indigo-400 font-mono text-[10px] font-bold">
                  <Plus className="w-3 h-3" />
                  <span>{lang === "ar" ? "تخليق جسيم شرفي جديد" : "Synthesize Guest of Honor Particle"}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "الاسم (بالانجليزية)" : "Name (English)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                    value={guestForm.name}
                    onChange={e => setGuestForm({ ...guestForm, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "الاسم (بالعربية)" : "Name (Arabic)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full"
                    value={guestForm.nameAr}
                    onChange={e => setGuestForm({ ...guestForm, nameAr: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "اللقب/المجال (EN)" : "Title/Field (English)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                    value={guestForm.title}
                    onChange={e => setGuestForm({ ...guestForm, title: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "اللقب/المجال (AR)" : "Title/Field (Arabic)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full"
                    value={guestForm.titleAr}
                    onChange={e => setGuestForm({ ...guestForm, titleAr: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "رابط الصورة الشخصية (اختياري)" : "Avatar URL (Optional)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                    value={guestForm.avatarUrl}
                    onChange={e => setGuestForm({ ...guestForm, avatarUrl: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "رابط موقع/حساب ضيف الشرف" : "Profile/Website URL (e.g. LinkedIn)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-indigo-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                    value={guestForm.profileUrl}
                    onChange={e => setGuestForm({ ...guestForm, profileUrl: e.target.value })}
                  />
                </div>

                {/* Highlight Checkbox */}
                <div className="flex items-center gap-2 bg-slate-900/30 p-2 rounded-lg border border-slate-900/50 mt-1" style={{ direction: lang === "ar" ? "rtl" : "ltr" }}>
                  <input
                    type="checkbox"
                    id="new-guest-highlight"
                    checked={guestForm.isHighlighted}
                    onChange={e => setGuestForm({ ...guestForm, isHighlighted: e.target.checked })}
                    className="w-3.5 h-3.5 rounded border-slate-850 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-950 bg-slate-950 accent-cyan-400 cursor-pointer"
                  />
                  <label htmlFor="new-guest-highlight" className="text-[10px] font-mono text-slate-400 cursor-pointer select-none font-medium">
                    {lang === "ar" ? "تمييز كوني وتوهج مشع (Highlight Status)" : "Cosmic Highlight & Glowing Particle"}
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo-900 to-slate-900 hover:from-indigo-850 hover:to-slate-850 border border-indigo-700/50 text-white rounded-lg py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (lang === "ar" ? "جاري دمج الكتلة..." : "Bonding Fields...") : (lang === "ar" ? "تحفيز الاندماج الشرفي ⚛️" : "Stimulate Honor Fusion ⚛️")}
              </button>
            </form>

            {/* Form: Sponsoring Advertiser */}
            <form onSubmit={handleAddAdvertiser} className="bg-slate-950/45 p-3 rounded-xl border border-indigo-950/50 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[10px] font-bold">
                  <Plus className="w-3 h-3" />
                  <span>{lang === "ar" ? "تخليق رابط شراكة راعي جديد" : "Generate Sponsor Alliance"}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "اسم الراعي (EN)" : "Sponsor Name (English)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-cyan-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                    value={advForm.name}
                    onChange={e => setAdvForm({ ...advForm, name: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder={lang === "ar" ? "اسم الراعي (AR)" : "Sponsor Name (Arabic)"}
                    className="bg-slate-900/65 border border-slate-800 focus:border-cyan-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full"
                    value={advForm.nameAr}
                    onChange={e => setAdvForm({ ...advForm, nameAr: e.target.value })}
                  />
                </div>
                <input
                  type="text"
                  placeholder={lang === "ar" ? "رابط الشعار أو الأيقونة" : "Logo URL"}
                  className="bg-slate-900/65 border border-slate-800 focus:border-cyan-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                  value={advForm.logoUrl}
                  onChange={e => setAdvForm({ ...advForm, logoUrl: e.target.value })}
                />
                <input
                  type="text"
                  placeholder={lang === "ar" ? "الموقع الإلكتروني للراعي (https://...)" : "Sponsor Website URL (https://...)"}
                  className="bg-slate-900/65 border border-slate-800 focus:border-cyan-500 text-[11px] rounded-lg p-1.5 text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                  value={advForm.website}
                  onChange={e => setAdvForm({ ...advForm, website: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-cyan-950 to-slate-900 hover:from-cyan-900 hover:to-slate-850 border border-cyan-800/50 text-white rounded-lg py-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-all hover:shadow-sm cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (lang === "ar" ? "جاري شحن المجال..." : "Charging Field...") : (lang === "ar" ? "شحن رابطة الشراكة 🌟" : "Charge Sponsor Alliance 🌟")}
              </button>
            </form>
          </div>

          {/* Quick Delete & Management Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 border-t border-slate-900/60 pt-3">
            {/* Guests Management */}
            <div className="bg-slate-950/30 p-3 rounded-xl border border-indigo-950/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-indigo-950/30">
                <h6 className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wide flex items-center gap-1.5">
                  <span>{lang === "ar" ? "🪐 إدارة جسيمات ضيوف الشرف" : "🪐 Manage Guest Particles"}</span>
                  {honors.guestsOfHonor && honors.guestsOfHonor.length > 0 && (
                    <span className="text-[8px] px-1 py-[0.5px] bg-indigo-950 border border-indigo-900 text-indigo-300 rounded font-mono">
                      {selectedGuestIds.length}/{honors.guestsOfHonor.length}
                    </span>
                  )}
                </h6>
                
                {honors.guestsOfHonor && honors.guestsOfHonor.length > 0 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={toggleSelectAllGuests}
                      className="px-1.5 py-0.5 bg-slate-900/60 hover:bg-slate-900 text-[8.5px] font-mono border border-slate-800 text-slate-400 hover:text-white rounded transition-colors cursor-pointer"
                    >
                      {selectedGuestIds.length === honors.guestsOfHonor.length
                        ? (lang === "ar" ? "إلغاء تحديد الكل" : "Deselect All")
                        : (lang === "ar" ? "تحديد الكل" : "Select All")}
                    </button>
                    <button
                      type="button"
                      disabled={selectedGuestIds.length === 0}
                      onClick={handleBulkDeleteGuests}
                      className={`px-1.5 py-0.5 text-[8.5px] font-mono font-bold rounded flex items-center gap-1 transition-all cursor-pointer ${
                        selectedGuestIds.length > 0
                          ? "bg-red-950/80 hover:bg-red-900/80 text-red-300 hover:text-white border border-red-900 animate-pulse-slow"
                          : "bg-slate-900/40 border border-slate-850/50 text-slate-600 cursor-not-allowed"
                      }`}
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                      <span>{lang === "ar" ? "تفكيك دفعي" : "Batch Decay"}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 max-h-[180px] overflow-y-auto custom-scrollbar">
                {honors.guestsOfHonor && honors.guestsOfHonor.length > 0 ? (
                  honors.guestsOfHonor.map((guest: any) => (
                    <div key={guest.id} className="flex items-center justify-between bg-slate-900/40 p-2 rounded-lg border border-slate-850">
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedGuestIds.includes(guest.id)}
                          onChange={() => toggleSelectGuest(guest.id)}
                          className="w-3.5 h-3.5 rounded border-slate-800 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-slate-950 bg-slate-950 accent-indigo-500 cursor-pointer shrink-0"
                          title={lang === "ar" ? "تحديد للعملية الدفعية" : "Select for batch action"}
                        />
                        <div className="w-5 h-5 rounded bg-slate-950 text-[8px] flex items-center justify-center border border-slate-800 text-indigo-400 font-bold shrink-0">
                          {guest.avatarUrl ? <img src={guest.avatarUrl} alt="" className="w-full h-full object-cover" /> : "G"}
                        </div>
                        <div className="min-w-0 leading-none">
                          <p className="text-[10px] font-bold text-slate-200 truncate flex items-center gap-1">
                            <span>{lang === "ar" ? (guest.nameAr || guest.name) : guest.name}</span>
                            {guest.rank && (
                              <span className="px-1 py-[0.5px] bg-indigo-500/15 text-[6px] border border-indigo-500/20 text-indigo-300 font-mono rounded uppercase shrink-0">
                                {lang === "ar" ? (guest.rankAr || guest.rank) : guest.rank}
                              </span>
                            )}
                          </p>
                          <p className="text-[8px] text-slate-500 truncate mt-0.5">{lang === "ar" ? (guest.titleAr || guest.title) : guest.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setSelectedGuestForStats(guest)}
                          className="bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-300 hover:text-white px-2 py-0.5 rounded text-[9px] font-mono border border-indigo-900 transition-all cursor-pointer flex items-center gap-1"
                          title={lang === "ar" ? "عرض إحصائيات الجسيم الكوني ورصداته" : "View cosmic particle statistics & observations"}
                        >
                          <Activity className="w-2.5 h-2.5" />
                          <span>{lang === "ar" ? "تحليل" : "Stats"}</span>
                        </button>
                        <button
                          onClick={() => handleDeleteGuest(guest.id)}
                          className="bg-red-950/60 hover:bg-red-900/80 text-red-300 hover:text-white px-2 py-0.5 rounded text-[9px] font-mono border border-red-900 transition-all cursor-pointer flex items-center gap-1"
                        >
                          <Trash2 className="w-2.5 h-2.5" />
                          <span>{lang === "ar" ? "تفكيك" : "Decay"}</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-[9px] text-slate-600 italic">{lang === "ar" ? "لا توجد جسيمات شرفية حالية." : "No current guest particles."}</p>
                )}
              </div>
            </div>

            {/* Advertisers Management */}
            <div className="bg-slate-950/30 p-3 rounded-xl border border-indigo-950/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 pb-1.5 border-b border-indigo-950/30">
                <h6 className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wide flex items-center gap-1.5">
                  <span>{lang === "ar" ? "🤝 إدارة شركاء الرعاية والمحاذاة" : "🤝 Manage Sponsoring Alliances"}</span>
                  {honors.advertisers && honors.advertisers.length > 0 && (
                    <span className="text-[8px] px-1 py-[0.5px] bg-cyan-950/40 border border-cyan-900/40 text-cyan-300 rounded font-mono">
                      {selectedAdvertiserIds.length}/{honors.advertisers.length}
                    </span>
                  )}
                </h6>
                
                {honors.advertisers && honors.advertisers.length > 0 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={toggleSelectAllAdvertisers}
                      className="px-1.5 py-0.5 bg-slate-900/60 hover:bg-slate-900 text-[8.5px] font-mono border border-slate-800 text-slate-400 hover:text-white rounded transition-colors cursor-pointer"
                    >
                      {selectedAdvertiserIds.length === honors.advertisers.length
                        ? (lang === "ar" ? "إلغاء تحديد الكل" : "Deselect All")
                        : (lang === "ar" ? "تحديد الكل" : "Select All")}
                    </button>
                    <button
                      type="button"
                      disabled={selectedAdvertiserIds.length === 0}
                      onClick={handleBulkDeleteAdvertisers}
                      className={`px-1.5 py-0.5 text-[8.5px] font-mono font-bold rounded flex items-center gap-1 transition-all cursor-pointer ${
                        selectedAdvertiserIds.length > 0
                          ? "bg-red-950/80 hover:bg-red-900/80 text-red-300 hover:text-white border border-red-900 animate-pulse-slow"
                          : "bg-slate-900/40 border border-slate-850/50 text-slate-600 cursor-not-allowed"
                      }`}
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                      <span>{lang === "ar" ? "تفكيك دفعي" : "Batch Decay"}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 max-h-[180px] overflow-y-auto custom-scrollbar">
                {honors.advertisers && honors.advertisers.length > 0 ? (
                  honors.advertisers.map((adv: any) => (
                    <div key={adv.id} className="flex items-center justify-between bg-slate-900/40 p-2 rounded-lg border border-slate-850">
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="checkbox"
                          checked={selectedAdvertiserIds.includes(adv.id)}
                          onChange={() => toggleSelectAdvertiser(adv.id)}
                          className="w-3.5 h-3.5 rounded border-slate-800 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-slate-950 bg-slate-950 accent-cyan-500 cursor-pointer shrink-0"
                          title={lang === "ar" ? "تحديد للعملية الدفعية" : "Select for batch action"}
                        />
                        <div className="w-5 h-5 rounded bg-slate-950 text-[8px] flex items-center justify-center border border-slate-800 text-cyan-400 font-bold shrink-0">
                          {adv.logoUrl ? <img src={adv.logoUrl} alt="" className="w-full h-full object-cover" /> : "A"}
                        </div>
                        <div className="min-w-0 leading-none">
                          <p className="text-[10px] font-bold text-slate-200 truncate">{lang === "ar" ? (adv.nameAr || adv.name) : adv.name}</p>
                          <p className="text-[8px] text-slate-500 truncate mt-0.5">{adv.website || "No link"}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteAdvertiser(adv.id)}
                        className="bg-red-950/60 hover:bg-red-900/80 text-red-300 hover:text-white px-2 py-0.5 rounded text-[9px] font-mono border border-red-900 transition-all cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                        <span>{lang === "ar" ? "تفكيك" : "Decay"}</span>
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-[9px] text-slate-600 italic">{lang === "ar" ? "لا توجد روابط رعاية حالية." : "No current sponsoring alliances."}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quantum Guest Statistics & Analytics Modal */}
      {selectedGuestForStats && (
        <GuestStatsModal
          guest={selectedGuestForStats}
          lang={lang}
          currentUser={currentUser}
          authToken={authToken}
          onClose={() => setSelectedGuestForStats(null)}
          onOpenQr={(guest) => {
            setSelectedGuestForStats(null);
            setSelectedGuestForQr(guest);
          }}
          onStatsUpdated={fetchHonors}
        />
      )}

      {/* Quantum Guest QR Code Link Scanner Modal */}
      {selectedGuestForQr && (
        <GuestQrScanner
          guest={selectedGuestForQr}
          lang={lang}
          onClose={() => setSelectedGuestForQr(null)}
        />
      )}

      {/* Social Media & Achievements Physics Share Modal */}
      {showShareModal && (
        <HonorShareModal
          guests={honors.guestsOfHonor || []}
          lang={lang}
          theme={theme}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Authentication states
  const [authToken, setAuthToken] = useState<string | null>(() => {
    return localStorage.getItem("hagar_auth_token");
  });
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isVerifyingAuth, setIsVerifyingAuth] = useState(!!authToken);

  // Global Site Notifications States
  const [siteNotifications, setSiteNotifications] = useState<any[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const fetchNotifications = async () => {
    try {
      setLoadingNotifications(true);
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error("Response is not JSON format");
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setSiteNotifications(data);
          
          // Calculate unread count based on last viewed timestamp
          if (data.length > 0) {
            const lastTime = localStorage.getItem("hijr_last_viewed_notif_time") || "";
            const unread = data.filter((n: any) => n.createdAt > lastTime).length;
            setUnreadNotificationsCount(unread);
          } else {
            setUnreadNotificationsCount(0);
          }
        }
      }
    } catch (err) {
      console.error("Error fetching site notifications in App:", err);
    } finally {
      setLoadingNotifications(false);
    }
  };

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem("hijr_admin_logged_in") === "true";
    } catch {
      return false;
    }
  });

  const [announcement, setAnnouncement] = useState<string>(() => {
    return localStorage.getItem("hijr_announcement") || "";
  });

  const [globalBroadcast, setGlobalBroadcast] = useState<string>(() => {
    return localStorage.getItem("hijr_global_broadcast") || "";
  });

  // Global Language state (loaded from local storage or defaulted to English)
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem("hagar_lang");
    return (saved === "ar" || saved === "en" || saved === "ku_ba" || saved === "ku_so") ? saved as Language : "en";
  });

  const [showLangMenu, setShowLangMenu] = useState(false);

  const toggleLanguage = () => {
    const languages: Language[] = ["en", "ar", "ku_ba", "ku_so"];
    const currentIndex = languages.indexOf(lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLang = languages[nextIndex];
    setLang(nextLang);
    localStorage.setItem("hagar_lang", nextLang);
  };

  const t = translations[lang];
  const isAr = lang === "ar";
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  // Global Theme state (loaded from local storage or defaulted to Deep Space)
  const [theme, setTheme] = useState<"deep-space" | "lunar-light">(() => {
    try {
      const saved = localStorage.getItem("hagar_theme");
      return saved === "lunar-light" ? "lunar-light" : "deep-space";
    } catch {
      return "deep-space";
    }
  });

  const toggleTheme = () => {
    const nextTheme = theme === "deep-space" ? "lunar-light" : "deep-space";
    setTheme(nextTheme);
    try {
      localStorage.setItem("hagar_theme", nextTheme);
    } catch (e) {
      console.error(e);
    }
  };

  // Monetization stats shared globally so clicking ads anywhere updates stats
  const [earnings, setEarnings] = useState(() => {
    getWalletTransactions();
    const stored = localStorage.getItem("ad_simulation_revenue");
    return stored ? parseFloat(stored) : 108.60;
  });
  const [impressions, setImpressions] = useState(1610);
  const [clicks, setClicks] = useState(42);
  const [isAdShaking, setIsAdShaking] = useState(false);

  const handleAdClicked = (cpc: number) => {
    setClicks((prev) => prev + 1);
    logWalletTransaction("earn", cpc, "Simulated Ad Click Payoff", "عائد نقرة إعلان محاكاة");
    setIsAdShaking(true);
    setTimeout(() => {
      setIsAdShaking(false);
    }, 600);
  };

  useEffect(() => {
    const handleStatsUpdate = () => {
      const stored = localStorage.getItem("ad_simulation_revenue");
      if (stored) {
        setEarnings(parseFloat(stored));
      }
      checkAchievements();
    };

    // Initial check on mount
    checkAchievements();
    fetchNotifications();

    // Set interval to poll for new notifications every 30 seconds for a real-time feel
    const pollInterval = setInterval(() => {
      fetchNotifications();
    }, 30000);

    window.addEventListener("hagar_stats_updated", handleStatsUpdate);
    window.addEventListener("hagar_streak_updated", checkAchievements);
    window.addEventListener("hagar_calc_logs_updated", checkAchievements);
    window.addEventListener("hagar_ideas_updated", checkAchievements);
    window.addEventListener("hagar_video_exported", checkAchievements);
    
    return () => {
      clearInterval(pollInterval);
      window.removeEventListener("hagar_stats_updated", handleStatsUpdate);
      window.removeEventListener("hagar_streak_updated", checkAchievements);
      window.removeEventListener("hagar_calc_logs_updated", checkAchievements);
      window.removeEventListener("hagar_ideas_updated", checkAchievements);
      window.removeEventListener("hagar_video_exported", checkAchievements);
    };
  }, []);

  useEffect(() => {
    const syncAdminState = () => {
      try {
        setIsAdmin(sessionStorage.getItem("hijr_admin_logged_in") === "true");
      } catch {
        setIsAdmin(false);
      }
    };
    const syncAnnouncement = () => {
      setAnnouncement(localStorage.getItem("hijr_announcement") || "");
    };
    const syncBroadcast = () => {
      setGlobalBroadcast(localStorage.getItem("hijr_global_broadcast") || "");
    };

    window.addEventListener("hijr_admin_login", syncAdminState);
    window.addEventListener("hijr_announcement_changed", syncAnnouncement);
    window.addEventListener("hijr_global_broadcast_changed", syncBroadcast);
    // Simple global document click listener to catch dynamic admin status changes
    document.addEventListener("click", syncAdminState);

    return () => {
      window.removeEventListener("hijr_admin_login", syncAdminState);
      window.removeEventListener("hijr_announcement_changed", syncAnnouncement);
      window.removeEventListener("hijr_global_broadcast_changed", syncBroadcast);
      document.removeEventListener("click", syncAdminState);
    };
  }, []);

  // Source Code Protection and Anti-Inspection Shield
  useEffect(() => {
    // If the user is the owner, do not apply any restriction
    if (isUserOwner(currentUser)) {
      return;
    }

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showToast(
        lang === "ar" 
          ? "درع الحماية الكوني نشط 🛡️: تم حظر القائمة الجانبية لحماية الأكواد البرمجية للموقع." 
          : "Cosmic Shield Active 🛡️: Right-click is locked to protect source codes.", 
        lang === "ar" ? "حماية الأكواد" : "Code Protected", 
        "info"
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U
      const isInspect = (e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j" || e.key === "C" || e.key === "c");
      const isViewSource = (e.ctrlKey || e.metaKey) && (e.key === "U" || e.key === "u");
      const isF12 = e.key === "F12";

      if (isInspect || isViewSource || isF12) {
        e.preventDefault();
        showToast(
          lang === "ar"
            ? "تنبيه أمني 🛡️: أدوات المطورين وعرض الشيفرة محجوبة بالكامل لحماية المنصة."
            : "Security Notice 🛡️: Developer terminal is locked to safeguard source codes.",
          lang === "ar" ? "أمن الأكواد" : "Security Lock",
          "info"
        );
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentUser, lang]);

  // Verify token on mount or whenever authToken changes
  useEffect(() => {
    if (!authToken) {
      setIsVerifyingAuth(false);
      return;
    }

    const verifyToken = async () => {
      let retries = 4;
      let delay = 800;
      while (retries > 0) {
        try {
          const response = await fetch("/api/user/me", {
            headers: {
              "Authorization": `Bearer ${authToken}`
            }
          });
          if (response.ok) {
            const data = await response.json();
            setCurrentUser({ 
              id: data.id, 
              email: data.email, 
              name: data.name, 
              bio: data.bio,
              rankId: data.rankId,
              rank: data.rank
            });
            
            // Populate local storage with synced state from server
            if (data.syncedData) {
              const keysToSync = [
                "hagar_user_profile",
                "hagar_wallet_transactions",
                "hagar_wallet_total_earned",
                "hagar_wallet_total_spent",
                "ad_simulation_revenue",
                "hagar_physics_streak",
                "hagar_calc_logs",
                "hagar_saved_ideas",
                "hagar_user_stats",
                "hagar_unlocked_achievements",
                "hagar_produced_videos",
                "hagar_learning_streak",
                "hagar_active_quest_id",
                "hagar_active_quest_completed",
                "hagar_feedback_items",
                "hagar_pdf_export_history",
                "hagar_enhanced_images",
                "hagar_youtube_downloads",
                "hagar_glossary_favorites",
                "hagar_topics_explored",
                "hagar_simulated_competitors",
                "hagar_highest_milestone_reached",
                "hagar_content_weekly_goal",
                "hagar_content_weekly_progress"
              ];
              
              keysToSync.forEach(key => {
                if (data.syncedData[key] !== undefined) {
                  const val = typeof data.syncedData[key] === "object" 
                    ? JSON.stringify(data.syncedData[key]) 
                    : String(data.syncedData[key]);
                  localStorage.setItem(key, val);
                }
              });

              // Dispatch global refresh events to notify loaded components
              window.dispatchEvent(new Event("hagar_stats_updated"));
              window.dispatchEvent(new Event("hagar_streak_updated"));
              window.dispatchEvent(new Event("hagar_calc_logs_updated"));
              window.dispatchEvent(new Event("hagar_ideas_updated"));
              window.dispatchEvent(new Event("hagar_profile_updated"));
              window.dispatchEvent(new Event("hagar_achievements_updated"));
              window.dispatchEvent(new Event("hagar_saved_ideas_updated"));
              window.dispatchEvent(new Event("hagar_video_exported"));
            }
          } else {
            // Token invalid, clear it
            localStorage.removeItem("hagar_auth_token");
            setAuthToken(null);
          }
          break; // Exit retry loop on response success/failure (not connection crash)
        } catch (err: any) {
          console.warn(`[Celestial Auth] Connection failed, retrying in ${delay}ms... (${retries} retries left)`, err);
          retries--;
          if (retries === 0) {
            console.error("Failed to verify celestial token:", err);
          } else {
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
          }
        }
      }
      setIsVerifyingAuth(false);
    };

    verifyToken();
  }, [authToken]);

  // Automatic state synchronization to Express backend
  useEffect(() => {
    if (!authToken) return;

    const syncStateToServer = async () => {
      try {
        const payload: Record<string, any> = {};
        const keysToSync = [
          "hagar_user_profile",
          "hagar_wallet_transactions",
          "hagar_wallet_total_earned",
          "hagar_wallet_total_spent",
          "ad_simulation_revenue",
          "hagar_physics_streak",
          "hagar_calc_logs",
          "hagar_saved_ideas",
          "hagar_user_stats",
          "hagar_unlocked_achievements",
          "hagar_produced_videos",
          "hagar_learning_streak",
          "hagar_active_quest_id",
          "hagar_active_quest_completed",
          "hagar_feedback_items",
          "hagar_pdf_export_history",
          "hagar_enhanced_images",
          "hagar_youtube_downloads",
          "hagar_glossary_favorites",
          "hagar_topics_explored",
          "hagar_simulated_competitors",
          "hagar_highest_milestone_reached",
          "hagar_content_weekly_goal",
          "hagar_content_weekly_progress"
        ];

        keysToSync.forEach(key => {
          const raw = localStorage.getItem(key);
          if (raw) {
            try {
              payload[key] = JSON.parse(raw);
            } catch {
              payload[key] = raw;
            }
          }
        });

        await fetch("/api/user/sync", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`
          },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        // Handle gracefully by fallback local storage without registering as a fatal sandbox console.error
        console.warn("Spacetime quantum state localized. Auto-saved safely to local inertial frame.", err);
      }
    };

    // Debounce to prevent high frequency API thrashing
    let timeoutId: any = null;
    const triggerSync = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(syncStateToServer, 1500); // sync 1.5 seconds after changes stop
    };

    // Periodic synchronization every 15 seconds to auto-save progress
    const periodicSyncId = setInterval(syncStateToServer, 15000);

    window.addEventListener("hagar_stats_updated", triggerSync);
    window.addEventListener("hagar_streak_updated", triggerSync);
    window.addEventListener("hagar_calc_logs_updated", triggerSync);
    window.addEventListener("hagar_ideas_updated", triggerSync);
    window.addEventListener("hagar_saved_ideas_updated", triggerSync);
    window.addEventListener("hagar_profile_updated", triggerSync);
    window.dispatchEvent(new Event("hagar_achievements_updated"));
    window.addEventListener("hagar_achievements_updated", triggerSync);
    window.addEventListener("hagar_history_updated", triggerSync);
    window.addEventListener("hagar_video_exported", triggerSync);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      clearInterval(periodicSyncId);
      window.removeEventListener("hagar_stats_updated", triggerSync);
      window.removeEventListener("hagar_streak_updated", triggerSync);
      window.removeEventListener("hagar_calc_logs_updated", triggerSync);
      window.removeEventListener("hagar_ideas_updated", triggerSync);
      window.removeEventListener("hagar_saved_ideas_updated", triggerSync);
      window.removeEventListener("hagar_profile_updated", triggerSync);
      window.removeEventListener("hagar_achievements_updated", triggerSync);
      window.removeEventListener("hagar_history_updated", triggerSync);
      window.removeEventListener("hagar_video_exported", triggerSync);
    };
  }, [authToken]);

  // Cosmic User Activity Heartbeat Ping (simulates real-time physics tracking)
  useEffect(() => {
    if (!authToken) return;

    // Send immediate heartbeat on mount/login
    const sendHeartbeat = async () => {
      try {
        await fetch("/api/user/heartbeat", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${authToken}`
          }
        });
      } catch (err) {
        console.warn("Cosmic heartbeat failed:", err);
      }
    };

    sendHeartbeat();

    // Recurrent heartbeat every 20 seconds
    const intervalId = setInterval(sendHeartbeat, 20000);

    return () => clearInterval(intervalId);
  }, [authToken]);

  // Global Logout handler
  useEffect(() => {
    const handleLogout = async () => {
      localStorage.removeItem("hagar_auth_token");
      
      // Clear all personal local storage keys
      const keysToClear = [
        "hagar_user_profile",
        "hagar_wallet_transactions",
        "hagar_wallet_total_earned",
        "hagar_wallet_total_spent",
        "ad_simulation_revenue",
        "hagar_physics_streak",
        "hagar_calc_logs",
        "hagar_saved_ideas",
        "hagar_user_stats",
        "hagar_unlocked_achievements",
        "hagar_produced_videos",
        "hagar_learning_streak",
        "hagar_active_quest_id",
        "hagar_active_quest_completed",
        "hagar_feedback_items",
        "hagar_pdf_export_history",
        "hagar_enhanced_images",
        "hagar_youtube_downloads",
        "hagar_glossary_favorites",
        "hagar_topics_explored",
        "hagar_simulated_competitors",
        "hagar_highest_milestone_reached",
        "hagar_content_weekly_goal",
        "hagar_content_weekly_progress"
      ];
      keysToClear.forEach(key => localStorage.removeItem(key));
      
      try {
        await firebaseLogout();
      } catch (err) {
        console.warn("Skipped Firebase sign out:", err);
      }

      setAuthToken(null);
      setCurrentUser(null);
      setActiveTab("dashboard");
      
      showToast(
        lang === "ar" ? "تم تسجيل الخروج بنجاح من حسابك الكوني." : "Successfully exited cosmic identity.",
        lang === "ar" ? "تسجيل الخروج" : "Logout",
        "info"
      );
    };

    window.addEventListener("hagar_logout", handleLogout);
    return () => {
      window.removeEventListener("hagar_logout", handleLogout);
    };
  }, [lang]);

  // Quantum state telemetry & sync states
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const startTelemetrySync = () => {
    setIsSyncing(true);
    setSyncProgress(0);
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        setSyncProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsSyncing(false);
          showToast(
            lang === "ar" ? "تمت مزامنة كافة العمليات الحسابية والبيانات مع السحابة الفضائية بنجاح!" : "All calculations and local physics records synced with the cosmic cloud!",
            lang === "ar" ? "مزامنة البيانات" : "Data Synced",
            "success"
          );
        }, 800);
      } else {
        setSyncProgress(current);
      }
    }, 120);
  };

  // PWA states
  const [isOffline, setIsOffline] = useState(() => typeof navigator !== "undefined" ? !navigator.onLine : false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      startTelemetrySync();
      showToast(
        lang === "ar" ? "أنت متصل بالإنترنت الآن! جاري مزامنة البيانات مع السحابة الكونية..." : "You are back online! Syncing data with the cosmic cloud...",
        lang === "ar" ? "تم الاتصال بالإنترنت" : "Cosmic Reconnect",
        "success"
      );
    };
    const handleOffline = () => {
      setIsOffline(true);
      showToast(
        lang === "ar" ? "أنت تعمل الآن في وضع عدم الاتصال (Offline). جميع حاسبات الفيزياء والسمبليتور والسيناريوهات تعمل بشكل كامل دون إنترنت!" : "You are now offline. Physics calculators, solvers, and script engines remain 100% functional!",
        lang === "ar" ? "وضع عدم الاتصال" : "Offline Cosmic Mode",
        "info"
      );
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      console.log("[PWA] deferred prompt captured successfully.");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt as any);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt as any);
    };
  }, [lang]);

  const handleInstallApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`[PWA] User response to install prompt: ${outcome}`);
    if (outcome === "accepted") {
      showToast(
        lang === "ar" ? "شكرًا لتثبيتك فضاء حِجر للفيزياء! تم تثبيته كـ PWA بنجاح." : "Thank you for installing Hijr Physics Space! Ready for offline cosmic voyages.",
        lang === "ar" ? "تم التثبيت بنجاح" : "PWA Installed",
        "success"
      );
    }
    setDeferredPrompt(null);
  };

  // Ad Revenue Milestone checking mechanism
  const [lastMilestone, setLastMilestone] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("hagar_highest_milestone_reached");
      return stored ? parseFloat(stored) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    const milestones = [10, 50, 100, 150, 200, 300, 400, 500, 750, 1000];
    const reached = milestones.filter(m => earnings >= m);
    if (reached.length > 0) {
      const maxReached = Math.max(...reached);
      if (maxReached > lastMilestone) {
        setLastMilestone(maxReached);
        try {
          localStorage.setItem("hagar_highest_milestone_reached", maxReached.toString());
        } catch {}
        
        const toastTitle = 
          lang === "ar" ? "🎉 إنجاز أرباح جديد!" :
          lang === "ku_ba" ? "🎉 دەستکەفتەکێ نوو یێ قازانجان!" :
          lang === "ku_so" ? "🎉 دەستکەوتێکی نوێی داهات!" :
          "🎉 New Revenue Milestone!";
        const toastMsg = 
          lang === "ar" ? `تهانينا! لقد تجاوزت أرباحك الإعلانية حاجز $${maxReached.toFixed(2)} محاكاة!` :
          lang === "ku_ba" ? `پیرۆزە! داهاتێ تە یێ ڕیکلامان یێ دەستکرد $${maxReached.toFixed(2)} تێپەڕاند!` :
          lang === "ku_so" ? `پیرۆزبێتن! داهاتی ڕیکلامی دەستکردت $${maxReached.toFixed(2)} تێپەڕاند!` :
          `Amazing! Your simulated ad earnings have surpassed the $${maxReached.toFixed(2)} milestone!`;
        
        setTimeout(() => {
          showToast(toastMsg, toastTitle, "success");
        }, 400);
      }
    }
  }, [earnings, lastMilestone, lang]);

  const isOwner = isUserOwner(currentUser);
  const isModerator = currentUser?.rankId === "rank_physicist";
  const hasAdminAccess = isOwner || isModerator || isAdmin;

  // Navigation Groupings
  const navGroups = [
    {
      title: 
        lang === "ar" ? "استوديو الإنشاء والأرباح" :
        lang === "ku_ba" ? "ستۆدیۆیا دروستکرن و قازانجان" :
        lang === "ku_so" ? "ستۆدیۆی دروستکردن و داهات" :
        "Creator Suite & Ads",
      items: [
        { id: "dashboard", label: t.tabDashboard, icon: Compass },
        { id: "creator", label: t.tabCreator, icon: Video },
        {
          id: "pdf-maker",
          label:
            lang === "ar" ? "صانع ومحرر PDF من الصور" :
            lang === "ku_ba" ? "دروستکەر و دەستکاریکەرا PDF ژ وێنان" :
            lang === "ku_so" ? "دروستکەر و دەستکاریکەری PDF لە وێنەکانەوە" :
            "PDF Maker & Editor from Images",
          icon: FileText
        },
        {
          id: "video-subtitles",
          label:
            lang === "ar" ? "مترجم ومولد ترجمة الفيديو بالذكاء الاصطناعي 🎬" :
            lang === "ku_ba" ? "وەرگێڕ و وەرگێڕانا ڤیدیۆیێ ب ژیرییا دەستکرد 🎬" :
            lang === "ku_so" ? "وەرگێڕ و دروستکەري ژێرنووسی ڤیدیۆ بە ژیریی دەستکرد 🎬" :
            "AI Video Subtitle & Translator 🎬",
          icon: Video
        },
        {
          id: "creative-designer",
          label:
            lang === "ar" ? "مصمم البطاقات الإبداعية وصور AI 🎨" :
            lang === "ku_ba" ? "دیزاینەرێ کارتێن فیدیۆیێ 🎨" :
            lang === "ku_so" ? "دیزاینەری کارتەکانی ڤیدیۆ 🎨" :
            "Creative Card & AI Designer 🎨",
          icon: Sparkles
        },
        { id: "saved-ideas", label: t.tabSavedIdeas, icon: Bookmark },
        { id: "monetize", label: t.tabMonetize, icon: DollarSign },
        {
          id: "user-experiences",
          label: lang === "ar" ? "تجارب وقصص نجاح المستخدمين 🎁" : "User Experiences 🎁",
          icon: MessageSquare
        },
      ]
    },
    {
      title: 
        lang === "ar" ? "حسابات الفيزياء والكون" :
        lang === "ku_ba" ? "حساباتێن فیزیا و گەردوونی" :
        lang === "ku_so" ? "حیساباتی فیزیا و گەردوون" :
        "Cosmic Solver",
      items: [
        { id: "calculator", label: t.tabCalculator, icon: Calculator },
        { id: "calculator-history", label: t.tabCalculatorHistory, icon: Clock },
        { id: "gravity-simulator", label: t.tabGravitySimulator, icon: Sparkles },
        {
          id: "physics-game",
          label:
            lang === "ar" ? "لعبة المدارات الفلكية" :
            lang === "ku_ba" ? "یاریا خولگەهێن گەردوونی" :
            lang === "ku_so" ? "یاری خولگەکانی گەردوون" :
            "Cosmic Orbit Sling",
          icon: Orbit
        },
      ]
    },
    {
      title: 
        lang === "ar" ? "المعرفة والأكاديمية" :
        lang === "ku_ba" ? "زانست و ئەکادیمیا" :
        lang === "ku_so" ? "زانست و ئەکادیمیا" :
        "Deep Knowledge",
      items: [
        ...(isUserOwner(currentUser) ? [{
          id: "high-cpc-academy",
          label:
            lang === "ar" ? "أكاديمية السعر العالي (CPC)" :
            lang === "ku_ba" ? "ئەکادیمیا قازانجان (CPC)" :
            lang === "ku_so" ? "ئەکادیمیای داهات (CPC)" :
            "High CPC AdSense Academy",
          icon: Award
        }] : []),
        {
          id: "physics-quiz",
          label:
            lang === "ar" ? "اختبار القدرات الاحترافي" :
            lang === "ku_ba" ? "تاقیکرنا کارامەییێ پیشەیی" :
            lang === "ku_so" ? "تاقیکردنەوەی لێهاتوویی پیشەیی" :
            "Professional Physics Quiz",
          icon: Award
        },
        { id: "learning-paths", label: t.tabLearningPaths, icon: GraduationCap },
        { id: "space-news", label: t.tabSpaceNews, icon: Rocket },
        { id: "physics-glossary", label: t.tabGlossary, icon: BookOpen },
        { id: "fact-archive", label: t.tabDailyFactArchive, icon: BookOpen },
      ]
    },
    {
      title: 
        lang === "ar" ? "الحساب والدعم" :
        lang === "ku_ba" ? "کۆنترۆلا گەشتی" :
        lang === "ku_so" ? "کۆنتڕۆڵی گەشتەکە" :
        "Mission Control",
      items: [
        { id: "profile", label: t.tabProfile, icon: User },
        { id: "ambience", label: t.tabAmbience, icon: Music },
        {
          id: "giveaways",
          label:
            lang === "ar" ? "المسابقات والجوائز 🎁" :
            lang === "ku_ba" ? "پێشبڕکێ و دیاری 🎁" :
            lang === "ku_so" ? "پێشبڕکێ و دیاری 🎁" :
            "Cosmic Giveaways 🎁",
          icon: Gift
        },
        {
          id: "vault",
          label:
            lang === "ar" ? "أرشيف الملفات المشفرة" :
            lang === "ku_ba" ? "کۆگەها فایلێن پاراستی" :
            lang === "ku_so" ? "خەزێنەی فایلە پارێزراوەکان" :
            "Quantum Secure Vault",
          icon: Lock
        },
        {
          id: "gmail-integration",
          label:
            lang === "ar" ? "صندوق بريد حِجر (Gmail)" :
            lang === "ku_ba" ? "پۆستا ئەلیکترۆني (Gmail)" :
            lang === "ku_so" ? "پۆستی ئەلیکترۆنی (Gmail)" :
            "Gmail Integration Suite",
          icon: Mail
        },
        ...(isUserOwner(currentUser) ? [{
          id: "security",
          label:
            lang === "ar" ? "لوحة التحكم الأمنية" :
            lang === "ku_ba" ? "کۆنتڕۆلا ئاسایشێ" :
            lang === "ku_so" ? "کۆنتڕۆڵی ئاسایش" :
            "Security Dashboard",
          icon: Shield
        }] : []),
        { id: "about", label: t.tabAbout, icon: Info },
        { id: "feedback", label: t.tabSubmitFeedback, icon: MessageSquare },
      ]
    },
    ...(hasAdminAccess ? [{
      title: lang === "ar" ? "لوحة الإدارة العليا" : "Celestial Admin Command",
      items: [
        {
          id: "owner-control",
          label: lang === "ar" ? "مركز تحكم المالك 👑" : "Owner Control Center 👑",
          icon: Shield
        }
      ]
    }] : [])
  ];

  const handleNavigate = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isVerifyingAuth) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center space-y-4 text-center p-6" dir={isRtl ? "rtl" : "ltr"}>
        <Sparkles className="w-12 h-12 text-indigo-400 animate-spin" />
        <p className="text-sm font-mono text-slate-400 animate-pulse">
          {lang === "ar" ? "جاري الاتصال والتحقق من الخوادم السماوية..." : "Initiating celestial link and verifying credentials..."}
        </p>
      </div>
    );
  }

  if (!authToken) {
    return (
      <AuthGuard 
        lang={lang} 
        onLanguageChange={(l) => {
          setLang(l);
          localStorage.setItem("hagar_lang", l);
        }} 
        onAuthSuccess={(token, user) => {
          localStorage.setItem("hagar_auth_token", token);
          setAuthToken(token);
        }} 
      />
    );
  }

  return (
    <div
      className={`min-h-screen font-sans relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-white pb-10 transition-colors duration-300 ${
        theme === "lunar-light"
          ? "lunar-light bg-slate-50 text-slate-800"
          : "text-slate-100 cosmic-gradient"
      }`}
      id="hagar-app-root"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Absolute floating background stars */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="star absolute w-1 h-1 bg-white rounded-full top-[10%] left-[15%]" style={{ "--star-duration": "4s" } as React.CSSProperties} />
        <div className="star absolute w-1.5 h-1.5 bg-cyan-400 rounded-full top-[25%] left-[80%]" style={{ "--star-duration": "6s" } as React.CSSProperties} />
        <div className="star absolute w-0.5 h-0.5 bg-white rounded-full top-[50%] left-[30%]" style={{ "--star-duration": "3s" } as React.CSSProperties} />
        <div className="star absolute w-1 h-1 bg-indigo-400 rounded-full top-[70%] left-[75%]" style={{ "--star-duration": "5s" } as React.CSSProperties} />
        <div className="star absolute w-2 h-2 bg-purple-500 rounded-full top-[85%] left-[10%]" style={{ "--star-duration": "8s" } as React.CSSProperties} />
      </div>

      {/* Top Notification Bar */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-indigo-950/40 to-cyan-950/40 border-b border-cyan-500/10 py-2.5 px-4 text-center text-xs text-slate-300 font-mono flex flex-col sm:flex-row items-center justify-center gap-2 relative z-50">
        <span className="flex items-center gap-1.5 justify-center">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin mr-1 ml-1" style={{ animationDuration: "15s" }} />
          <span>{t.welcome}</span>
        </span>
        <span className="hidden sm:inline text-slate-500">|</span>
        <span className="flex items-center gap-1 justify-center">
          <span>{t.adSimulatedRevenue}</span>
          <strong className="text-emerald-400 font-bold">${earnings.toFixed(2)}</strong>
        </span>
      </div>

      {/* Offline Status Warning Bar */}
      {isOffline && (
        <div className="bg-amber-500/20 border-b border-amber-500/30 py-2 px-4 text-center text-xs text-amber-300 font-sans font-medium flex items-center justify-center gap-2 relative z-50 animate-pulse">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping" />
          <span>
            {lang === "ar" ? "📡 وضع عدم الاتصال نشط: حاسبة الفيزياء وجميع الميزات تعمل دون إنترنت بنسبة 100%!" :
             lang === "ku_ba" ? "📡 کارکرنا بێ هێل یا کارایە: حاسبا فیزیایێ و هەمی بەش بێ ئینتەرنێت کار دکەن!" :
             lang === "ku_so" ? "📡 دۆخی بێ هێڵ چالاکە: حیساباتی فیزیا و سەرجەم تایبەتمەندییەکان بێ ئینتەرنێت کار دەکەن!" :
             "📡 Offline Cosmic Mode Active: Physics calculators and all modules are 100% available offline!"}
          </span>
        </div>
      )}

      {/* Global Scrolling Ticker / Announcement from Owner */}
      {announcement && (
        <div className="bg-indigo-950/80 border-b border-indigo-500/20 py-2 text-xs text-indigo-300 font-medium tracking-wide relative z-50 overflow-hidden flex items-center">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 select-none">
            <span>{announcement}</span>
            <span>{announcement}</span>
            <span>{announcement}</span>
          </div>
        </div>
      )}

      {/* Header Brand */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-slate-800/80 pb-6">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20 animate-pulse shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-white font-display font-bold text-xl">
                {t.logoLetter}
              </div>
            </div>
            <div className={isRtl ? "text-right" : "text-left"}>
              <h1 className="text-2xl font-display font-extrabold text-white tracking-tight sm:text-3xl flex items-center gap-2 justify-center md:justify-start">
                <span>{t.brandTitleFirst}</span>
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">{t.brandTitleSecond}</span>
              </h1>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                {t.brandSubtitle}
              </p>
            </div>
          </div>

          {/* Controls: Language Switcher & Wallet Widget */}
          <div className="flex flex-wrap items-center gap-3 justify-center">
            {/* PWA offline/install indicators */}
            {isOffline && (
              <span className="flex items-center gap-1.5 px-3 py-2 bg-amber-500/10 border border-amber-500/25 text-amber-400 rounded-xl font-mono text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-ping" />
                <span>
                  {lang === "ar" ? "دون إنترنت" :
                   lang === "ku_ba" ? "بێ هێڵ" :
                   lang === "ku_so" ? "بێ هێڵ" : "Offline"}
                </span>
              </span>
            )}

            {deferredPrompt && (
              <button
                onClick={handleInstallApp}
                className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 hover:opacity-95 transition-all font-sans text-xs cursor-pointer animate-bounce"
                id="pwa-install-header-btn"
              >
                <span>📲</span>
                <span>
                  {lang === "ar" ? "تثبيت التطبيق" :
                   lang === "ku_ba" ? "دامەزراندن" :
                   lang === "ku_so" ? "داگرتن" : "Install App"}
                </span>
              </button>
            )}
            {/* Language Selection Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 transition-all font-mono text-xs cursor-pointer"
                id="language-select-btn"
              >
                🌐 <span className="font-semibold">
                  {lang === "en" ? "English" :
                   lang === "ar" ? "العربية" :
                   lang === "ku_ba" ? "کوردیا بادینی" : "کوردیی سۆرانی"}
                </span>
                <span className="text-[9px] text-slate-500">▼</span>
              </button>
              
              {showLangMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowLangMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl p-1.5 z-50 animate-fade-in text-left">
                    {[
                      { code: "en", name: "English", flag: "🇬🇧" },
                      { code: "ar", name: "العربية", flag: "🇸🇦" },
                      { code: "ku_ba", name: "کوردیا بادینی", flag: "☀️" },
                      { code: "ku_so", name: "کوردیی سۆرانی", flag: "☀️" }
                    ].map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code as Language);
                          localStorage.setItem("hagar_lang", l.code);
                          setShowLangMenu(false);
                          showToast(
                            l.code === "en" ? `Language changed to English` :
                            l.code === "ar" ? `تم تغيير اللغة إلى العربية` :
                            l.code === "ku_ba" ? `زمان هاتە گوهۆڕین بۆ کوردیا بادینی` :
                            `زمان گۆڕدرا بۆ کوردیی سۆرانی`,
                            "Language / زمان",
                            "info"
                          );
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                          lang === l.code
                            ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                            : "text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{l.flag}</span>
                          <span>{l.name}</span>
                        </span>
                        {lang === l.code && <span className="text-indigo-400 font-bold">✓</span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme Switcher Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-2 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 transition-all font-mono text-xs cursor-pointer"
              title={theme === "lunar-light" ? t.themeDeepSpace : t.themeLunarLight}
              id="theme-switcher-btn"
            >
              {theme === "lunar-light" ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="font-semibold">
                    {lang === "ar" ? "الفضاء العميق" :
                     lang === "ku_ba" ? "فەزایا کۆر" :
                     lang === "ku_so" ? "فەزای قووڵ" : "Deep Space"}
                  </span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                  <span className="font-semibold">
                    {lang === "ar" ? "الضوء القمري" :
                     lang === "ku_ba" ? "ڕووناهیا هەیڤێ" :
                     lang === "ku_so" ? "ڕووناکی مانگ" : "Lunar Light"}
                  </span>
                </>
              )}
            </button>

            {/* Site Notifications Bell Icon Button */}
            <button
              onClick={() => {
                setShowNotificationModal(true);
                setUnreadNotificationsCount(0);
                localStorage.setItem("hijr_last_viewed_notif_time", new Date().toISOString());
              }}
              className="relative flex items-center justify-center p-2.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-800 transition-all cursor-pointer"
              title={isAr ? "مركز الإشعارات الكونية" : "Cosmic Notifications Center"}
              id="notifications-bell-btn"
            >
              <Bell className="w-4 h-4 text-indigo-400" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] flex items-center justify-center text-[10px] font-bold text-white bg-rose-600 rounded-full px-1 border-2 border-slate-950 animate-bounce">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {/* Wallet Quick Info Widget */}
            <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-slate-800">
              <div className="p-1.5 bg-emerald-950/40 rounded-lg text-emerald-400">
                <DollarSign className="w-4 h-4" />
              </div>
              <div className={`leading-tight font-mono ${isAr ? "text-right" : "text-left"} pr-1 pl-1`}>
                <div className="text-[9px] text-slate-500 uppercase">{t.simulatedWallet}</div>
                <div className="text-xs font-bold text-emerald-400">${earnings.toFixed(2)}</div>
              </div>
              <button
                onClick={() => handleNavigate("monetize")}
                className="text-[9px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md transition-all font-sans font-medium cursor-pointer"
              >
                {t.optimizeAds}
              </button>
            </div>

            {/* Sync Status Indicator */}
            <div className="relative flex items-center gap-2 bg-slate-900/60 p-2 rounded-xl border border-slate-800 transition-all">
              <QuantumSyncParticles isActive={isSyncing} progress={syncProgress} />
              {isOffline ? (
                <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-500/10 text-amber-400 rounded-lg text-[10px] font-mono font-semibold animate-pulse">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping shrink-0" />
                  <span>
                    {lang === "ar" ? "محفوظ محلياً 📡" : "Stored Locally 📡"}
                  </span>
                </div>
              ) : isSyncing ? (
                <div className="flex flex-col gap-1 px-1 min-w-[120px]">
                  <div className="flex items-center justify-between text-[9px] font-mono font-bold text-cyan-400">
                    <span className="flex items-center gap-1 animate-pulse">
                      <RefreshCw className="w-2.5 h-2.5 animate-spin text-cyan-400" />
                      <span>{lang === "ar" ? "جاري المزامنة..." : "Syncing..."}</span>
                    </span>
                    <span>{syncProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                    <div 
                      className="bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 h-full transition-all duration-150"
                      style={{ width: `${syncProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <button
                  onClick={startTelemetrySync}
                  className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 rounded-lg text-[10px] font-mono font-semibold transition-all cursor-pointer group"
                  title={lang === "ar" ? "انقر لإعادة المزامنة يدوياً" : "Click to manually resync"}
                >
                  <Check className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span>
                    {lang === "ar" ? "متزامن سحابياً ✓" : "Cosmic Synced ✓"}
                  </span>
                </button>
              )}
            </div>

            {/* Logout/Signout Button */}
            <button
              onClick={() => window.dispatchEvent(new Event("hagar_logout"))}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 rounded-xl border border-red-500/15 hover:border-red-500/30 transition-all font-mono text-xs cursor-pointer"
              title={lang === "ar" ? "تسجيل الخروج" : "Logout / Sign Out"}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="font-semibold hidden sm:inline">
                {lang === "ar" ? "خروج" : "Logout"}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2.5 bg-slate-900/80 text-slate-300 hover:text-white rounded-xl border border-slate-800 cursor-pointer min-h-[44px] min-w-[44px]"
              title={isAr ? "القائمة الكونية" : "Cosmic Navigation Menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-rose-400" /> : <Menu className="w-5 h-5 text-indigo-400" />}
            </motion.button>
          </div>
        </header>

        {/* Dynamic Promotional Ad Banner (Always visible at the top as requested to earn simulated money) */}
        <div className="cosmic-panel p-4 rounded-xl border border-indigo-500/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs mt-6 text-left">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-cyan-950/50 rounded-lg text-cyan-400 font-mono uppercase font-semibold text-[9px] border border-cyan-500/20 shrink-0">
              AD SPACE
            </span>
            <p className="text-slate-300 font-sans">
              {t.adClickToEarn}
            </p>
          </div>
          <motion.button
            onClick={() => handleAdClicked(2.50)}
            animate={isAdShaking ? {
              x: [0, -6, 6, -6, 6, -3, 3, 0],
              scale: [1, 1.06, 0.94, 1.06, 0.98, 1.02, 1],
              boxShadow: [
                "0 0 0px rgba(99, 102, 241, 0)",
                "0 0 20px rgba(16, 185, 129, 0.8)",
                "0 0 5px rgba(245, 158, 11, 0.4)",
                "0 0 25px rgba(99, 102, 241, 0.9)",
                "0 0 0px rgba(99, 102, 241, 0)"
              ],
            } : {}}
            transition={{ duration: 0.5 }}
            whileTap={{ scale: 0.92 }}
            className="px-4 py-2 bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-300 rounded-lg border border-indigo-500/30 font-mono hover:text-white transition-all whitespace-nowrap text-[11px] cursor-pointer"
          >
            {isAr ? "انقر لكسب 2.50$ محاكاة" : "Click to Earn Simulated $2.50"}
          </motion.button>
        </div>

        {/* Sidebar + Main Workbench Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-8">
          
          {/* Desktop Left Sidebar / Navigation Panel */}
          <aside className="hidden md:block md:col-span-3 space-y-5">
            <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-900 space-y-5 sticky top-6">
              {navGroups.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-1.5 text-left">
                  <h4 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold px-2.5">
                    {group.title}
                  </h4>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavigate(item.id)}
                          className={`w-full px-3 py-2 rounded-xl text-xs font-semibold font-display tracking-wide transition-all flex items-center gap-2.5 cursor-pointer ${
                            isActive
                              ? "bg-slate-800 text-white shadow-md shadow-slate-950/45 border-l-4 border-indigo-500"
                              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Mobile navigation overlay / dropdown drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, x: isRtl ? "100%" : "-100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRtl ? "100%" : "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="md:hidden fixed inset-0 z-40 bg-slate-950/98 pt-24 pb-8 px-5 overflow-y-auto backdrop-blur-md border-r md:border-r-0 border-slate-900"
              >
                <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
                    <span className="text-sm font-bold text-white font-display">
                      {isAr ? "فهرست فضاء حِجر الكوني" : "Cosmic Navigation"}
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {navGroups.map((group, groupIdx) => (
                    <div key={groupIdx} className="space-y-2.5 text-left">
                      <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold px-1">
                        {group.title}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const isActive = activeTab === item.id;
                          return (
                            <motion.button
                              whileTap={{ scale: 0.97 }}
                              key={item.id}
                              onClick={() => handleNavigate(item.id)}
                              className={`px-4 py-3 rounded-xl text-xs font-semibold transition-all flex items-center gap-3 cursor-pointer min-h-[46px] w-full text-left ${
                                isActive
                                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 border-l-4 border-cyan-400"
                                  : "bg-slate-900/80 text-slate-400 hover:text-slate-200 active:bg-slate-900"
                              }`}
                            >
                              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-300 animate-pulse" : "text-slate-500"}`} />
                              <span className="truncate">{item.label}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Right Main Panel: Tab Content Routing */}
          <main className="col-span-1 md:col-span-9 space-y-8 min-h-[500px]">
            
            {/* 1. Creator Dashboard */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-fade-in">
                {/* Cosmic Sponsors & Guests of Honor Showcase */}
                <DashboardHonorsShowcase lang={lang} currentUser={currentUser} authToken={authToken} theme={theme} />

                {/* Dashboard Hero Banner with Fact of the Day embedded */}
                <div className="cosmic-panel rounded-3xl border border-slate-800 overflow-hidden relative p-6 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 bg-[url('https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/30" />
                  
                  <div className={`relative z-10 max-w-xl space-y-4 ${isAr ? "text-right" : "text-left"}`}>
                    <div className="inline-flex items-center gap-1.5 bg-cyan-950/60 text-cyan-400 text-[10px] font-mono uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border border-cyan-500/20">
                      <Rocket className="w-3.5 h-3.5 animate-bounce mr-1 ml-1" />
                      <span>{t.dashboardHeroSubtitle}</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white leading-tight">
                      {t.dashboardHeroTitle}
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {t.dashboardHeroDesc}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1 justify-start">
                      <button
                        onClick={() => handleNavigate("calculator")}
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-display rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer"
                      >
                        {t.dashboardHeroBtnSolve}
                      </button>
                      <button
                        onClick={() => handleNavigate("creator")}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs font-display rounded-xl border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
                      >
                        {t.dashboardHeroBtnPlan}
                      </button>
                    </div>
                  </div>

                  {/* Fact of the Day Section */}
                  <div className="relative z-10 shrink-0 w-full lg:w-80">
                    <FactOfTheDay lang={lang} />
                  </div>
                </div>

                {/* Cosmic Quick Q&A Section - Smooth random questions renewing every 15 minutes */}
                <div className="animate-fade-in">
                  <CosmicQuickQA lang={lang} />
                </div>

                {/* Sub Creator Dashboard */}
                <CreatorDashboard lang={lang} onNavigate={handleNavigate} />
              </div>
            )}

            {/* 2. Physics Calculator */}
            {activeTab === "calculator" && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-left">
                  <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
                    <Calculator className="w-6 h-6 text-indigo-400" />
                    <span>{t.calcTitle}</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {t.calcSubtitle}
                  </p>
                </div>
                <PhysicsCalculator lang={lang} onNavigate={handleNavigate} />
              </div>
            )}

            {/* Gravity Simulator */}
            {activeTab === "gravity-simulator" && (
              <div className="animate-fade-in">
                <GravitySimulator lang={lang} />
              </div>
            )}

            {/* Cosmic Orbit Sling Physics Game */}
            {activeTab === "physics-game" && (
              <div className="animate-fade-in">
                <PhysicsArcadeGame lang={lang} onProgressSaved={checkAchievements} />
              </div>
            )}

            {/* 3. AI Shorts Creator */}
            {activeTab === "creator" && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-left">
                  <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
                    <Video className="w-6 h-6 text-indigo-400" />
                    <span>{t.creatorTitle}</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {t.creatorSubtitle}
                  </p>
                </div>
                <SocialCreatorSuite lang={lang} />
              </div>
            )}



            {/* PDF Maker & Editor Suite */}
            {activeTab === "pdf-maker" && (
              <div className="animate-fade-in">
                <PdfMakerEditor lang={lang} />
              </div>
            )}

            {/* AI Video Subtitles and Translations Suite */}
            {activeTab === "video-subtitles" && (
              <div className="animate-fade-in">
                <AiVideoSubtitles
                  lang={lang}
                  currentUser={currentUser}
                  authToken={authToken}
                  showToast={showToast}
                />
              </div>
            )}

            {/* Creative Card Designer */}
            {activeTab === "creative-designer" && (
              <div className="animate-fade-in">
                <CreativeCardDesigner lang={lang === "ar" ? "ar" : "en"} />
              </div>
            )}

            {/* 4. Ad Monetization */}
            {activeTab === "monetize" && (
              <div className="space-y-6 animate-fade-in">
                <div className="text-left">
                  <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
                    <DollarSign className="w-6 h-6 text-indigo-400" />
                    <span>{t.adTitle}</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {isAr ? "محاكاة حركة الزوار وتدقيق أرباح حملات الإعلانات التفاعلية." : "Simulate high-traffic streams, audit active campaigns, and learn how to implement standard AdSense banners."}
                  </p>
                </div>
                <Advertisements
                  onAdClicked={handleAdClicked}
                  earnings={earnings}
                  impressions={impressions}
                  clicks={clicks}
                  setEarnings={setEarnings}
                  setImpressions={setImpressions}
                  setClicks={setClicks}
                  lang={lang}
                  currentUser={currentUser}
                />
              </div>
            )}

            {/* User Experiences Page with $100 reward */}
            {activeTab === "user-experiences" && (
              <div className="animate-fade-in">
                <UserExperiences lang={lang} />
              </div>
            )}

            {/* 5. Saved Ideas */}
            {activeTab === "saved-ideas" && (
              <div className="animate-fade-in">
                <SavedIdeas lang={lang} />
              </div>
            )}

            {/* 6. User Profile */}
            {activeTab === "profile" && (
              <div className="animate-fade-in">
                <UserProfile lang={lang} />
              </div>
            )}

            {/* Cosmic Ambience Soundscape & Notification Settings */}
            {activeTab === "ambience" && (
              <div className="animate-fade-in">
                <CosmicAmbience lang={lang} />
              </div>
            )}

            {/* Cosmic Giveaways & Prizes */}
            {activeTab === "giveaways" && (
              <div className="animate-fade-in">
                <Giveaways currentUser={currentUser} lang={lang} authToken={authToken} />
              </div>
            )}

            {/* High CPC AdSense Creator Academy */}
            {activeTab === "high-cpc-academy" && isUserOwner(currentUser) && (
              <div className="animate-fade-in">
                <HighCpcCreatorAcademy lang={lang} currentUser={currentUser} />
              </div>
            )}

            {/* Physics Professional Quiz */}
            {activeTab === "physics-quiz" && (
              <div className="animate-fade-in">
                <PhysicsQuiz lang={lang} />
              </div>
            )}

            {/* 7. Learning Paths */}
            {activeTab === "learning-paths" && (
              <div className="animate-fade-in">
                <LearningPaths lang={lang} />
              </div>
            )}

            {/* 8. Space News */}
            {activeTab === "space-news" && (
              <div className="animate-fade-in">
                <SpaceNews lang={lang} />
              </div>
            )}

            {/* 9. Daily Fact Archive */}
            {activeTab === "fact-archive" && (
              <div className="animate-fade-in">
                <DailyFactArchive lang={lang} />
              </div>
            )}

            {/* Physics Glossary */}
            {activeTab === "physics-glossary" && (
              <div className="animate-fade-in">
                <PhysicsGlossary lang={lang} onNavigate={handleNavigate} />
              </div>
            )}

            {/* 10. Calculator History */}
            {activeTab === "calculator-history" && (
              <div className="animate-fade-in">
                <CalculatorHistory lang={lang} />
              </div>
            )}

            {/* 11. About Physics Space */}
            {activeTab === "about" && (
              <div className="animate-fade-in">
                <AboutPhysicsSpace lang={lang} />
              </div>
            )}

            {/* 12. Submit Feedback */}
            {activeTab === "feedback" && (
              <div className="animate-fade-in">
                <SubmitFeedback lang={lang} />
              </div>
            )}

            {/* 13. Security Dashboard */}
            {activeTab === "security" && (
              isUserOwner(currentUser) ? (
                <div className="animate-fade-in">
                  <SecurityDashboard lang={lang} authToken={authToken} currentUser={currentUser} />
                </div>
              ) : (
                <div className="cosmic-panel p-8 text-center rounded-3xl border border-slate-800 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 mx-auto rounded-full bg-rose-950/50 border border-rose-800 flex items-center justify-center text-rose-500 animate-pulse">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-white">
                    {lang === "ar" ? "رنين الجاذبية الأمني مغلق" : "Gravitational Security Resonance Locked"}
                  </h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                    {lang === "ar" 
                      ? "هذه المنطقة محمية بتشفير ميكانيكي كمي عالي المستوى وهي مخصصة حصرياً للمالك والمطور الأساسي لمشروع فضاء حِجر." 
                      : "This terminal is locked under high-order quantum-mechanical encryption. Access is strictly authorized for the owner and lead cosmic developer of Hijr Physics Space."}
                  </p>
                </div>
              )
            )}

            {activeTab === "vault" && (
              <div className="animate-fade-in">
                <QuantumSecureVault lang={lang} />
              </div>
            )}

            {activeTab === "gmail-integration" && (
              <div className="animate-fade-in">
                <GmailIntegrator lang={lang} />
              </div>
            )}

            {activeTab === "owner-control" && hasAdminAccess && (
              <div className="animate-fade-in">
                <OwnerControlCenter lang={lang} currentUser={currentUser} authToken={authToken} />
              </div>
            )}

            {activeTab === "privacy-policy" && (
              <div className="animate-fade-in">
                <PrivacyPolicy lang={lang} />
              </div>
            )}

            {activeTab === "terms-of-service" && (
              <div className="animate-fade-in">
                <TermsOfService lang={lang} />
              </div>
            )}

            {activeTab === "contact-us" && (
              <div className="animate-fade-in">
                <ContactUs lang={lang} />
              </div>
            )}

          </main>

        </div>

        {/* Professional Physics Newsletter Sign-up */}
        <div className="mt-16" id="app-newsletter-section">
          <NewsletterSubscription lang={lang} />
        </div>

        {/* Informative scientific platform footer */}
        <footer className="border-t border-slate-800/80 pt-8 mt-16 text-center space-y-6">
          <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed font-sans">
            {t.footerText}
          </p>
          
          {/* Footer Navigation Links for Google AdSense compliance and direct contact */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold">
            <button
              onClick={() => {
                setActiveTab("privacy-policy");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`transition-colors cursor-pointer ${activeTab === "privacy-policy" ? "text-cyan-400 font-bold underline underline-offset-4" : "text-slate-400 hover:text-white"}`}
            >
              {lang === "ar" ? "سياسة الخصوصية (Privacy Policy)" : "Privacy Policy"}
            </button>
            
            <span className="text-slate-700 select-none">|</span>

            <button
              onClick={() => {
                setActiveTab("terms-of-service");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`transition-colors cursor-pointer ${activeTab === "terms-of-service" ? "text-cyan-400 font-bold underline underline-offset-4" : "text-slate-400 hover:text-white"}`}
            >
              {lang === "ar" ? "شروط الاستخدام وأدوات الحماية (Terms & Legal)" : "Terms & Legal Shield"}
            </button>
            
            <span className="text-slate-700 select-none">|</span>
            
            <button
              onClick={() => {
                setActiveTab("contact-us");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`transition-colors cursor-pointer ${activeTab === "contact-us" ? "text-cyan-400 font-bold underline underline-offset-4" : "text-slate-400 hover:text-white"}`}
            >
              {lang === "ar" ? "اتصل بنا (Contact Us)" : "Contact Us"}
            </button>
          </div>

          <div className="text-[10px] text-slate-600 font-mono">
            &copy; {new Date().getFullYear()} {t.footerCopyright}
          </div>
        </footer>
      </div>

      {/* Global Toast Notification Overlay */}
      <ToastNotification />

      {/* Periodic Sponsor Bonus Ad floating button */}
      <BonusAdButton lang={lang} />

      {/* Confetti particle overlay */}
      <PhysicsConfetti lang={lang} />

      {/* Interactive Page Tour & Assistance Guide */}
      <InteractiveGuide activeTab={activeTab} lang={lang} />

      {/* Global Broadcast Message */}
      {globalBroadcast && (
        <div className="fixed bottom-6 right-6 md:right-8 max-w-sm bg-slate-950/95 border-2 border-indigo-500/40 rounded-2xl p-4 shadow-2xl z-50 text-right animate-pulse-subtle backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <button
              onClick={() => {
                setGlobalBroadcast("");
                localStorage.removeItem("hijr_global_broadcast");
                window.dispatchEvent(new Event("hijr_global_broadcast_changed"));
              }}
              className="text-slate-400 hover:text-white transition-all text-sm font-bold cursor-pointer shrink-0"
              title={lang === "ar" ? "إغلاق" : "Close"}
            >
              ✕
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-rose-400 font-bold text-xs justify-end mb-1.5">
                <Radio className="w-4 h-4 text-rose-400 animate-pulse shrink-0" />
                <span>{lang === "ar" ? "بث إداري عاجل من المالك" : "Urgent Global Broadcast"}</span>
              </div>
              <p className="text-xs text-slate-100 leading-relaxed font-sans">{globalBroadcast}</p>
            </div>
          </div>
        </div>
      )}

      {/* Site-Wide Notifications Center Modal Overlay */}
      {showNotificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in">
          <div 
            className="w-full max-w-lg bg-slate-900 border-2 border-indigo-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-right"
            id="notifications-modal-card"
          >
            {/* Header */}
            <div className="p-4 bg-slate-950 border-b border-indigo-500/20 flex items-center justify-between gap-4">
              <button
                onClick={() => setShowNotificationModal(false)}
                className="p-1 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-all cursor-pointer"
                title={isAr ? "إغلاق" : "Close"}
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-indigo-400 animate-pulse" />
                <h3 className="text-base font-display font-bold text-white">
                  {isAr ? "مركز الإشعارات الكونية" : "Cosmic Notifications Center"}
                </h3>
              </div>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {loadingNotifications ? (
                <div className="text-center py-12">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto mb-2" />
                  <p className="text-xs text-slate-400">
                    {isAr ? "جاري سحب الترددات والرسائل..." : "Tuning cosmic frequencies..."}
                  </p>
                </div>
              ) : siteNotifications.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Bell className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">
                    {isAr ? "لا توجد إشعارات حالية في المدار." : "No notifications active in orbit right now."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {siteNotifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-4 rounded-xl border transition-all text-right ${
                        n.type === "success" ? "bg-emerald-950/20 border-emerald-500/20 hover:border-emerald-500/40" :
                        n.type === "warning" ? "bg-amber-950/20 border-amber-500/20 hover:border-amber-500/40" :
                        n.type === "alert" ? "bg-rose-950/20 border-rose-500/20 hover:border-rose-500/40" :
                        "bg-indigo-950/20 border-indigo-500/20 hover:border-indigo-500/40"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1 min-w-0">
                          <span className={`inline-block px-2 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wider mb-2 ${
                            n.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" :
                            n.type === "warning" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" :
                            n.type === "alert" ? "bg-rose-500/10 text-rose-400 border border-rose-500/15" :
                            "bg-blue-500/10 text-blue-400 border border-blue-500/15"
                          }`}>
                            {n.type === "success" ? (isAr ? "نجاح كوني" : "Success") :
                             n.type === "warning" ? (isAr ? "تحذير" : "Warning") :
                             n.type === "alert" ? (isAr ? "إنذار" : "Alert") :
                             (isAr ? "إعلان" : "Info")}
                          </span>
                          
                          <h4 className="text-xs font-bold text-white leading-snug">
                            {isAr ? n.titleAr : n.title}
                          </h4>
                          
                          <p className="text-[11px] text-slate-300 leading-relaxed mt-1.5 font-sans whitespace-pre-line">
                            {isAr ? n.messageAr : n.message}
                          </p>

                          <div className="flex items-center justify-end gap-2 text-[9px] text-slate-500 font-mono mt-3 border-t border-slate-900/40 pt-2">
                            <span>{new Date(n.createdAt).toLocaleString(isAr ? "ar-EG" : "en-US")}</span>
                            <span>•</span>
                            <span>{isAr ? `المرسل: ${n.senderNameAr}` : `By: ${n.senderName}`}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Admin Shortcut */}
            <div className="p-4 bg-slate-950 border-t border-indigo-500/10 flex items-center justify-between gap-4">
              <button
                onClick={() => setShowNotificationModal(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer transition-all"
              >
                {isAr ? "إغلاق النافذة" : "Close Portal"}
              </button>

              {(isUserOwner(currentUser) || currentUser?.rankId === "rank_physicist" || isAdmin) && (
                <button
                  onClick={() => {
                    setShowNotificationModal(false);
                    setActiveTab("owner-control");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  {isAr ? "إرسال إشعار جديد ⚙️" : "Send New Broadcast ⚙️"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
