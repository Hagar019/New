import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Gift,
  Trophy,
  Users,
  Calendar,
  Sparkles,
  Trash2,
  Plus,
  CheckCircle,
  AlertCircle,
  X,
  Shuffle,
  Clock,
  Loader2,
  UserCheck
} from "lucide-react";
import { showToast } from "./ToastNotification";

interface GiveawayParticipant {
  userId: string;
  name: string;
  email?: string;
  joinedAt: string;
}

interface Giveaway {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  prize: string;
  prizeAr: string;
  endAt: string;
  active: boolean;
  winners: string[];
  participants: GiveawayParticipant[];
  createdAt: string;
}

interface GiveawaysProps {
  currentUser: any;
  lang: string;
  authToken: string | null;
}

export default function Giveaways({ currentUser, lang, authToken }: GiveawaysProps) {
  const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New Giveaway Form State
  const [title, setTitle] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [prize, setPrize] = useState("");
  const [prizeAr, setPrizeAr] = useState("");
  const [endAt, setEndAt] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Guest Join State
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [joiningId, setJoiningId] = useState<string | null>(null);

  // Draw State
  const [drawingId, setDrawingId] = useState<string | null>(null);
  const [drawCount, setDrawCount] = useState(1);

  const isAr = lang === "ar";
  
  // Check if current user is the owner (Hagar)
  const isOwner = currentUser && (
    currentUser.email?.toLowerCase() === "h.o.s.a19885@gmail.com" || 
    currentUser.rankId === "rank_owner"
  );

  useEffect(() => {
    fetchGiveaways();
  }, []);

  const fetchGiveaways = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/giveaways");
      if (res.ok) {
        const data = await res.json();
        setGiveaways(data);
      }
    } catch (err) {
      console.error("Error fetching giveaways:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGiveaway = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !titleAr || !description || !descriptionAr || !prize || !prizeAr || !endAt) {
      showToast(
        isAr ? "يرجى ملء جميع الحقول المطلوبة الكونية!" : "Please fill in all cosmic required fields!",
        "warning"
      );
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/giveaways", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        },
        body: JSON.stringify({
          title,
          titleAr,
          description,
          descriptionAr,
          prize,
          prizeAr,
          endAt
        })
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم إطلاق المسابقة الكونية بنجاح! 🎁" : "Cosmic giveaway launched successfully! 🎁",
          "success"
        );
        setGiveaways([data.giveaway, ...giveaways]);
        setShowAddForm(false);
        // Reset fields
        setTitle("");
        setTitleAr("");
        setDescription("");
        setDescriptionAr("");
        setPrize("");
        setPrizeAr("");
        setEndAt("");
      } else {
        showToast(data.error || "Error", "warning");
      }
    } catch (err) {
      console.error("Error creating giveaway:", err);
      showToast(isAr ? "حدث خطأ أثناء الاتصال بالخادم الكوني." : "Error communicating with cosmic server.", "warning");
    } finally {
      setSubmitting(false);
    }
  };

  const handleJoinGiveaway = async (giveawayId: string) => {
    // If not logged in, require a name
    if (!currentUser && (!guestName || !guestName.trim())) {
      showToast(
        isAr ? "يرجى إدخال اسمك للمشاركة كضيف!" : "Please enter your name to join as a guest!",
        "warning"
      );
      return;
    }

    try {
      setJoiningId(giveawayId);
      const res = await fetch(`/api/giveaways/${giveawayId}/join`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        },
        body: JSON.stringify({
          name: guestName,
          email: guestEmail
        })
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم تسجيل انضمامك الكوني بنجاح! حظاً سعيداً 🚀" : "Successfully joined the cosmic draw! Good luck 🚀",
          "success"
        );
        // Update local state
        setGiveaways(giveaways.map(g => g.id === giveawayId ? { ...g, participants: [...g.participants, data.participant] } : g));
        setGuestName("");
        setGuestEmail("");
      } else {
        showToast(data.error || "Error", "warning");
      }
    } catch (err) {
      console.error("Error joining giveaway:", err);
      showToast(isAr ? "خطأ في الشبكة الكونية." : "Cosmic network error.", "warning");
    } finally {
      setJoiningId(null);
    }
  };

  const handleDrawWinners = async (giveawayId: string) => {
    try {
      setDrawingId(giveawayId);
      const res = await fetch(`/api/giveaways/${giveawayId}/draw`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        },
        body: JSON.stringify({ count: drawCount })
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "اكتمل السحب الكوني! تم اختيار الفائزين بنجاح 🎉" : "Cosmic draw completed! Winners selected 🎉",
          "success"
        );
        setGiveaways(giveaways.map(g => g.id === giveawayId ? data.giveaway : g));
      } else {
        showToast(data.error || "Error", "warning");
      }
    } catch (err) {
      console.error("Error drawing winners:", err);
      showToast(isAr ? "حدث خطأ أثناء السحب الكوني." : "Error executing cosmic draw.", "warning");
    } finally {
      setDrawingId(null);
    }
  };

  const handleDeleteGiveaway = async (giveawayId: string) => {
    if (!window.confirm(isAr ? "هل أنت متأكد من رغبتك في حذف هذه المسابقة نهائياً؟" : "Are you sure you want to permanently delete this giveaway?")) {
      return;
    }

    try {
      const res = await fetch(`/api/giveaways/${giveawayId}`, {
        method: "DELETE",
        headers: {
          "Authorization": authToken ? `Bearer ${authToken}` : ""
        }
      });

      if (res.ok) {
        showToast(
          isAr ? "تم حذف المسابقة بنجاح من الفضاء الحجري." : "Giveaway successfully deleted from Hagar Space.",
          "success"
        );
        setGiveaways(giveaways.filter(g => g.id !== giveawayId));
      } else {
        const data = await res.json();
        showToast(data.error || "Error", "warning");
      }
    } catch (err) {
      console.error("Error deleting giveaway:", err);
      showToast(isAr ? "خطأ في حذف المسابقة." : "Error deleting giveaway.", "warning");
    }
  };

  return (
    <div id="giveaways-section" className="space-y-8 p-1">
      {/* Premium Header */}
      <div className="relative overflow-hidden bg-slate-900/60 p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/15 text-indigo-300 rounded-full text-xs font-mono border border-indigo-500/30">
            <Gift className="w-3.5 h-3.5 animate-bounce" />
            <span>{isAr ? "الهدايا والجوائز الكونية" : "Cosmic Giveaways & Rewards"}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight font-display">
            {isAr ? "فضاء المسابقات والجوائز 🎁" : "Hagar Giveaways Space 🎁"}
          </h2>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            {isAr 
              ? "نقدم لكم في منصة فضاء حِجر للفيزياء هدايا ومسابقات دورية فخمة لطلابنا المبدعين وأعضاء المنصة لدعم الشغف العلمي والمعرفي وتكريم البارزين!" 
              : "In Hagar Physics Space, we launch regular, premium giveaways for our stellar students and active community members to fuel their passion for cosmic science!"}
          </p>
        </div>

        {isOwner && (
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/20 text-xs transition-all cursor-pointer font-mono"
          >
            {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {showAddForm 
              ? (isAr ? "إلغاء النموذج" : "Cancel Form") 
              : (isAr ? "إنشاء مسابقة جديدة" : "Launch New Giveaway")}
          </motion.button>
        )}
      </div>

      {/* Owner Creation Form */}
      <AnimatePresence>
        {showAddForm && isOwner && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleCreateGiveaway} className="bg-slate-950/70 p-6 rounded-2xl border border-indigo-500/20 space-y-5 text-left">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-900 pb-3 font-display">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                {isAr ? "تجهيز مسابقة جديدة فخمة" : "Launch a Brand New Premium Giveaway"}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-mono">{isAr ? "عنوان المسابقة (إنجليزي)" : "Giveaway Title (EN)"}</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Astrophysics Pro Book Giveaway"
                    className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-mono">{isAr ? "عنوان المسابقة (عربي)" : "Giveaway Title (AR)"}</label>
                  <input
                    type="text"
                    value={titleAr}
                    onChange={(e) => setTitleAr(e.target.value)}
                    placeholder="مثال: مسابقة كتاب الفيزياء الفلكية الفخم"
                    className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white text-right"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-mono">{isAr ? "الجائزة (إنجليزي)" : "Prize (EN)"}</label>
                  <input
                    type="text"
                    value={prize}
                    onChange={(e) => setPrize(e.target.value)}
                    placeholder="e.g. Hardcover 'Astrophysics for People in a Hurry'"
                    className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-mono">{isAr ? "الجائزة (عربي)" : "Prize (AR)"}</label>
                  <input
                    type="text"
                    value={prizeAr}
                    onChange={(e) => setPrizeAr(e.target.value)}
                    placeholder="مثال: نسخة مطبوعة فاخرة من كتاب علم الفلك للجميع"
                    className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white text-right"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-mono">{isAr ? "تاريخ ووقت الانتهاء" : "End Date & Time"}</label>
                  <input
                    type="datetime-local"
                    value={endAt}
                    onChange={(e) => setEndAt(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-mono">{isAr ? "الوصف الكوني (إنجليزي)" : "Cosmic Description (EN)"}</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain requirements or details of the giveaway..."
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-mono">{isAr ? "الوصف الكوني (عربي)" : "Cosmic Description (AR)"}</label>
                <textarea
                  value={descriptionAr}
                  onChange={(e) => setDescriptionAr(e.target.value)}
                  placeholder="اشرح شروط المسابقة وطريقة الفوز..."
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 focus:border-indigo-500/50 rounded-lg p-2.5 text-xs text-white text-right"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 text-xs bg-slate-900 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 px-5 py-2 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-md cursor-pointer disabled:opacity-50"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {isAr ? "إطلاق الآن 🌌" : "Launch Now 🌌"}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Giveaways List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
          <p className="text-slate-500 text-xs font-mono">{isAr ? "جاري استدعاء السجلات والجوائز من السحابة الكونية..." : "Fetching active draws from cosmic archives..."}</p>
        </div>
      ) : giveaways.length === 0 ? (
        <div className="bg-slate-950/40 border border-slate-900 rounded-3xl p-16 text-center space-y-4">
          <Gift className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-white font-semibold text-base">{isAr ? "لا توجد مسابقات نشطة حالياً" : "No Cosmic Giveaways Found"}</h3>
          <p className="text-slate-500 text-xs max-w-sm mx-auto">
            {isAr 
              ? "ترقبوا قريباً إطلاق أولى مسابقات فضاء حِجر الكبرى بجوائز ومفاجآت فخمة جداً!" 
              : "Keep an eye out! The first massive Hagar Giveaway is launching soon with absolute stellar rewards!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {giveaways.map((giveaway) => {
            const hasJoined = currentUser 
              ? giveaway.participants.some(p => p.userId === currentUser.id)
              : false;

            return (
              <motion.div
                key={giveaway.id}
                layout
                className={`relative bg-slate-950/50 border ${
                  giveaway.active ? "border-slate-900/80" : "border-emerald-500/20 bg-emerald-950/5"
                } rounded-3xl p-6 hover:shadow-xl hover:shadow-indigo-950/10 transition-all flex flex-col justify-between space-y-6 text-left`}
              >
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-mono tracking-wider flex items-center gap-1.5 ${
                    giveaway.active 
                      ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                      : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${giveaway.active ? "bg-indigo-400 animate-pulse" : "bg-emerald-400"}`} />
                    <span>{giveaway.active ? (isAr ? "نشطة وجارية" : "ACTIVE") : (isAr ? "منتهية ومكتملة 🎉" : "ENDED & DRAWN 🎉")}</span>
                  </div>

                  {isOwner && (
                    <button
                      onClick={() => handleDeleteGiveaway(giveaway.id)}
                      className="p-1.5 bg-slate-900/60 hover:bg-rose-950/40 text-slate-500 hover:text-rose-400 rounded-lg cursor-pointer transition-all border border-slate-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-tight font-display">
                    {isAr ? giveaway.titleAr : giveaway.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {isAr ? giveaway.descriptionAr : giveaway.description}
                  </p>
                </div>

                {/* Prize Container */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/15 text-indigo-400 rounded-lg">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{isAr ? "الجائزة الكونية" : "Cosmic Prize"}</div>
                    <div className="text-sm font-extrabold text-white">{isAr ? giveaway.prizeAr : giveaway.prize}</div>
                  </div>
                </div>

                {/* Metadata Row */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 bg-slate-900/20 px-3 py-2 rounded-lg border border-slate-900">
                    <Users className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{giveaway.participants.length} {isAr ? "مشاركين" : "Participants"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900/20 px-3 py-2 rounded-lg border border-slate-900">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="truncate">
                      {isAr ? "ينتهي: " : "Ends: "}
                      {new Date(giveaway.endAt).toLocaleDateString(isAr ? "ar" : "en", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                </div>

                {/* Winners Display (if ended) */}
                {!giveaway.active && giveaway.winners.length > 0 && (
                  <div className="bg-emerald-950/20 p-4 rounded-xl border border-emerald-500/30 space-y-2 text-center">
                    <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-bold font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{isAr ? "الفائزون المحظوظون" : "Cosmic Winners Announced!"}</span>
                    </div>
                    <div className="space-y-1">
                      {giveaway.winners.map((winner, idx) => (
                        <div key={idx} className="text-white text-sm font-extrabold flex items-center justify-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{winner}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Owner controls: Draw Winners */}
                {isOwner && giveaway.active && (
                  <div className="bg-indigo-950/20 p-4 rounded-xl border border-indigo-500/20 space-y-3">
                    <div className="text-xs text-indigo-300 font-bold font-mono flex items-center gap-1.5">
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>{isAr ? "أدوات السحب والتحكم (للمالك فقط)" : "Owner Draw Control"}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 bg-slate-900 px-2 py-1 rounded border border-slate-800 text-xs text-white">
                        <span>{isAr ? "عدد الفائزين:" : "Winners:"}</span>
                        <input
                          type="number"
                          min={1}
                          max={Math.max(1, giveaway.participants.length)}
                          value={drawCount}
                          onChange={(e) => setDrawCount(Math.max(1, parseInt(e.target.value) || 1))}
                          className="w-12 bg-transparent border-none focus:outline-none text-center font-bold text-indigo-400"
                        />
                      </div>

                      <button
                        onClick={() => handleDrawWinners(giveaway.id)}
                        disabled={drawingId === giveaway.id || giveaway.participants.length === 0}
                        className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded text-xs transition-all cursor-pointer disabled:opacity-50"
                      >
                        {drawingId === giveaway.id ? (
                          <span className="flex items-center justify-center gap-1">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            {isAr ? "جاري تدوير العجلة الكونية..." : "Spinning Wheel..."}
                          </span>
                        ) : (
                          isAr ? "إجراء السحب الفوري 🎉" : "Run Random Draw 🎉"
                        )}
                      </button>
                    </div>
                    {giveaway.participants.length === 0 && (
                      <p className="text-[10px] text-amber-500 text-center font-mono">
                        {isAr ? "لا يوجد مشاركون لإجراء السحب حتى الآن." : "No participants joined to run draw yet."}
                      </p>
                    )}
                  </div>
                )}

                {/* Guest joining inputs or Registered join */}
                {giveaway.active && (
                  <div className="pt-2">
                    {hasJoined ? (
                      <div className="w-full py-3 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-xl text-center text-xs font-bold font-mono flex items-center justify-center gap-2">
                        <UserCheck className="w-4 h-4 text-cyan-400" />
                        <span>{isAr ? "أنت مسجل بالفعل في هذا السحب" : "You are registered in this draw!"}</span>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {/* If guest (not logged in), prompt for details */}
                        {!currentUser && (
                          <div className="space-y-2 p-3 bg-slate-950 border border-slate-900 rounded-xl">
                            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">
                              {isAr ? "التسجيل كزائر / طالب ضيف" : "Guest Participant Registration"}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={guestName}
                                onChange={(e) => setGuestName(e.target.value)}
                                placeholder={isAr ? "الاسم الكامل" : "Full Name"}
                                className="bg-slate-900 border border-slate-800 text-[11px] p-2 text-white rounded-lg focus:outline-none focus:border-indigo-500/50"
                              />
                              <input
                                type="email"
                                value={guestEmail}
                                onChange={(e) => setGuestEmail(e.target.value)}
                                placeholder={isAr ? "البريد الإلكتروني (اختياري)" : "Email (Optional)"}
                                className="bg-slate-900 border border-slate-800 text-[11px] p-2 text-white rounded-lg focus:outline-none focus:border-indigo-500/50"
                              />
                            </div>
                          </div>
                        )}

                        <motion.button
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleJoinGiveaway(giveaway.id)}
                          disabled={joiningId === giveaway.id}
                          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 cursor-pointer disabled:opacity-50"
                        >
                          {joiningId === giveaway.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Gift className="w-4 h-4" />
                          )}
                          <span>
                            {currentUser 
                              ? (isAr ? "انضم الآن للسحب الكوني 🚀" : "Join the Cosmic Draw 🚀")
                              : (isAr ? "سجل وانضم كضيف للسحب 🚀" : "Register and Join Cosmic Draw 🚀")
                            }
                          </span>
                        </motion.button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
