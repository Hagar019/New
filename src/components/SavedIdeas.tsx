import React, { useState, useEffect } from "react";
import { Bookmark, Trash2, Share2, Eye, Calendar, Clock, Video, X, Check, Send, Smartphone } from "lucide-react";
import { SavedIdea } from "../types";
import { Language, translations } from "../translations";

interface SavedIdeasProps {
  lang?: Language;
}

export default function SavedIdeas({ lang = "en" }: SavedIdeasProps) {
  const [ideas, setIdeas] = useState<SavedIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<SavedIdea | null>(null);
  
  // Share modal state
  const [showShareModal, setShowShareModal] = useState(false);
  const [sharePlatform, setSharePlatform] = useState<"instagram" | "tiktok">("instagram");
  const [shareType, setShareType] = useState<"feed" | "story">("feed");
  const [shareText, setShareText] = useState("");
  const [sharing, setSharing] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  
  const [instagramAccount, setInstagramAccount] = useState<any>(null);
  const [tiktokAccount, setTiktokAccount] = useState<any>(null);

  const t = translations[lang];
  const isAr = lang === "ar";

  const loadSavedIdeas = () => {
    try {
      const stored = localStorage.getItem("hagar_saved_ideas") || "[]";
      setIdeas(JSON.parse(stored));
    } catch (e) {
      console.error("Error loading saved ideas:", e);
    }
  };

  useEffect(() => {
    loadSavedIdeas();
    
    // Listen to local events
    window.addEventListener("hagar_saved_ideas_updated", loadSavedIdeas);
    return () => {
      window.removeEventListener("hagar_saved_ideas_updated", loadSavedIdeas);
    };
  }, []);

  useEffect(() => {
    try {
      const ig = localStorage.getItem("hagar_ig_account");
      const tt = localStorage.getItem("hagar_tt_account");
      if (ig) setInstagramAccount(JSON.parse(ig));
      if (tt) setTiktokAccount(JSON.parse(tt));
    } catch (e) {
      console.warn(e);
    }
  }, [showShareModal]);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const filtered = ideas.filter((item) => item.id !== id);
      localStorage.setItem("hagar_saved_ideas", JSON.stringify(filtered));
      setIdeas(filtered);
      if (selectedIdea?.id === id) {
        setSelectedIdea(null);
      }
      window.dispatchEvent(new Event("hagar_saved_ideas_updated"));
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const triggerShare = (idea: SavedIdea, platform: "instagram" | "tiktok") => {
    setSharePlatform(platform);
    setShareText(`🚀 Space Content: ${idea.idea.title}\n\nHooks:\n- ${idea.idea.hooks[0]}\n\nScript Preview:\n"${idea.idea.scriptParts[0]?.narration || ""}"\n\nGenerated via HAGAR PHYSICS SPACE. ${idea.idea.hashtags.join(" ")}`);
    setShareMsg(null);
    setShowShareModal(true);
  };

  const handleShareSubmit = async () => {
    setSharing(true);
    setShareMsg(null);
    try {
      const response = await fetch(`/api/share/${sharePlatform}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: shareText,
          type: shareType
        })
      });
      if (!response.ok) {
        let errMsg = "Failed to share.";
        try {
          const errData = await response.json();
          errMsg = errData.error || errMsg;
        } catch (_) {}
        throw new Error(errMsg);
      }
      const data = await response.json();
      if (data.success) {
        setShareMsg(isAr ? `✅ تم النشر بنجاح! معرف المنشور: ${data.postId}` : `✅ Shared successfully! Post ID: ${data.postId}`);
        setTimeout(() => {
          setShowShareModal(false);
          setShareMsg(null);
        }, 2200);
      } else {
        throw new Error(data.error || "Failed to share.");
      }
    } catch (err: any) {
      setShareMsg(`⚠️ ${isAr ? "خطأ: " : "Error: "} ${err.message}`);
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="space-y-6" id="saved-ideas" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-indigo-400" />
          <span>{t.tabSavedIdeas}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {isAr
            ? "تصفح وأدر حزم نصوص الفيديوهات القصيرة التي قمت بإنشائها وحفظها من لوحة الذكاء الاصطناعي."
            : "Manage and publish your stored high-yield short video scripts. Keep your social grids planned perfectly."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left Side: Stored Ideas List */}
        <div className={`lg:col-span-5 space-y-4`}>
          {ideas.length === 0 ? (
            <div className="cosmic-panel p-8 text-center rounded-2xl border border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                <Bookmark className="w-5 h-5 text-indigo-400/60" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-display font-semibold text-white">{t.savedNoIdeas}</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs mx-auto">
                  {t.savedNoIdeasDesc}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {ideas.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedIdea(item)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                    selectedIdea?.id === item.id
                      ? "bg-indigo-950/30 border-indigo-500 glow-purple"
                      : "bg-slate-950 border-slate-850 hover:bg-slate-900 hover:border-slate-700"
                  }`}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400">
                      <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 uppercase text-[9px]">
                        {item.style}
                      </span>
                      <span className="text-slate-500 flex items-center gap-0.5">
                        <Clock className="w-3 h-3" />
                        {item.duration}s
                      </span>
                    </div>
                    <h4 className="text-xs font-semibold text-white truncate font-sans">
                      {item.idea.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.savedAt).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US")}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedIdea(item); }}
                      className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(item.id, e)}
                      className="p-1.5 bg-slate-900 hover:bg-red-950/40 text-slate-400 hover:text-red-400 rounded-lg border border-slate-800 hover:border-red-500/20 transition-all cursor-pointer"
                      title={t.savedDeleteBtn}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Detailed Workbench Viewer */}
        <div className="lg:col-span-7">
          {selectedIdea ? (
            <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
              <div className="flex justify-between items-start gap-4 border-b border-slate-850 pb-4">
                <div className="space-y-1.5">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-indigo-400 font-bold bg-indigo-950/50 px-2 py-0.5 rounded border border-indigo-500/20">
                    {t.creatorLabelViralTitle}
                  </span>
                  <h3 className="text-md font-display font-bold text-white leading-tight">
                    {selectedIdea.idea.title}
                  </h3>
                </div>

                {/* Share action row */}
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => triggerShare(selectedIdea, "instagram")}
                    className="p-1.5 bg-slate-900 hover:bg-pink-950/40 text-pink-400 hover:text-pink-300 rounded-lg border border-slate-800 hover:border-pink-500/30 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-medium"
                    title="Share to Instagram"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Insta</span>
                  </button>
                  <button
                    onClick={() => triggerShare(selectedIdea, "tiktok")}
                    className="p-1.5 bg-slate-900 hover:bg-cyan-950/40 text-cyan-400 hover:text-cyan-300 rounded-lg border border-slate-800 hover:border-cyan-500/30 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-medium"
                    title="Share to TikTok"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">TikTok</span>
                  </button>
                </div>
              </div>

              {/* Hooks Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{t.creatorLabelHooks}</span>
                </h4>
                <div className="space-y-2">
                  {selectedIdea.idea.hooks.map((hook, index) => (
                    <div key={index} className="p-3 bg-slate-900/40 border border-slate-850 rounded-xl text-xs text-slate-200">
                      "{hook}"
                    </div>
                  ))}
                </div>
              </div>

              {/* Scripts Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
                  {t.creatorLabelTimeline}
                </h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {selectedIdea.idea.scriptParts.map((part, idx) => (
                    <div key={idx} className="p-3.5 bg-slate-900/20 border border-slate-850/80 rounded-xl flex gap-3 text-xs items-start">
                      <div className="px-2 py-0.5 bg-cyan-950 text-cyan-400 font-mono text-[10px] rounded border border-cyan-500/20 shrink-0">
                        {part.timecode}
                      </div>
                      <div className="space-y-1.5 flex-1 text-left">
                        <p className="text-slate-100 font-sans leading-relaxed">
                          <span className="text-indigo-400 font-bold block text-[10px] uppercase mb-0.5">{t.creatorVoiceover}:</span>
                          "{part.narration}"
                        </p>
                        <div className="text-[10.5px] text-slate-400 bg-slate-950/40 p-2 rounded border border-slate-900/60 font-mono">
                          <span className="text-cyan-500 font-bold font-sans mr-1">{t.creatorBRoll}:</span>
                          {part.visual}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deep Dive Section */}
              <div className="space-y-3">
                <h4 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider">
                  {t.creatorLabelScience}
                </h4>
                <div className="p-4 bg-slate-900/30 border border-slate-850 rounded-xl text-xs text-slate-300 leading-relaxed whitespace-pre-line text-left">
                  {selectedIdea.idea.subjectExplanation}
                </div>
              </div>

              {/* Social tags */}
              <div className="flex flex-wrap gap-1.5">
                {selectedIdea.idea.hashtags.map((tag, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 bg-slate-950 text-cyan-400 rounded-md border border-slate-800">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] cosmic-panel rounded-2xl border border-slate-850 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-600">
                <Eye className="w-5 h-5 text-slate-500" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-display font-semibold text-slate-300">
                  {isAr ? "استعرض محتويات الفكرة" : "Review Script Materials"}
                </h4>
                <p className="text-[11px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                  {isAr
                    ? "انقر على أي فكرة في القائمة الجانبية لاستعراض توقيت الصوت، والمشاهد البصرية، والدليل العلمي للدفاع عن تعليقاتك."
                    : "Select any created idea on the left to inspect narration timelines, graphic suggestions, and commentary defensive science."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Share Modal Backdrop */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="w-full max-w-lg cosmic-panel border border-slate-800 rounded-2xl overflow-hidden p-6 text-left" style={{ direction: isAr ? "rtl" : "ltr" }}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-md font-display font-semibold text-white flex items-center gap-2">
                <Share2 className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />
                <span>{t.savedShareModalTitle} ({sharePlatform === "instagram" ? "Instagram" : "TikTok"})</span>
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              {t.savedShareModalDesc}
            </p>

            {/* Connection Check */}
            {sharePlatform === "instagram" && !instagramAccount ? (
              <div className="p-3.5 bg-yellow-950/20 border border-yellow-500/20 text-yellow-300 rounded-xl text-xs mb-4">
                ⚠️ {isAr ? "حساب إنستغرام غير متصل. سنقوم بتوجيهك لبوابة الربط الافتراضية أولاً." : "Instagram is not connected. We will connect you to our interactive sandbox auth first."}
              </div>
            ) : sharePlatform === "tiktok" && !tiktokAccount ? (
              <div className="p-3.5 bg-yellow-950/20 border border-yellow-500/20 text-yellow-300 rounded-xl text-xs mb-4">
                ⚠️ {isAr ? "حساب تيك توك غير متصل. سنقوم بتوجيهك لبوابة الربط الافتراضية أولاً." : "TikTok is not connected. We will connect you to our interactive sandbox auth first."}
              </div>
            ) : (
              <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs mb-4 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500" />
                <span>
                  {isAr ? `متصل بحساب: ` : `Connected as: `}
                  <strong>@{sharePlatform === "instagram" ? instagramAccount.username : tiktokAccount.username}</strong>
                </span>
              </div>
            )}

            {/* Caption text area */}
            <div className="space-y-1.5 mb-4">
              <label className="block text-xs text-slate-300 font-semibold">{isAr ? "نص المنشور والهاشتاجات" : "Caption & Social Tags"}</label>
              <textarea
                value={shareText}
                onChange={(e) => setShareText(e.target.value)}
                className="w-full h-32 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-3 focus:outline-none leading-relaxed font-mono"
              />
            </div>

            {/* Stories or Feed toggle (Instagram only) */}
            {sharePlatform === "instagram" && (
              <div className="mb-5">
                <label className="block text-xs text-slate-300 font-semibold mb-1.5">{t.savedSharePlatform}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShareType("feed")}
                    className={`py-2 rounded-xl border text-xs cursor-pointer font-medium transition-all ${
                      shareType === "feed"
                        ? "bg-pink-950/30 border-pink-500 text-white"
                        : "bg-slate-950 border-slate-850 text-slate-400"
                    }`}
                  >
                    {t.savedShareFeed}
                  </button>
                  <button
                    onClick={() => setShareType("story")}
                    className={`py-2 rounded-xl border text-xs cursor-pointer font-medium transition-all ${
                      shareType === "story"
                        ? "bg-pink-950/30 border-pink-500 text-white"
                        : "bg-slate-950 border-slate-850 text-slate-400"
                    }`}
                  >
                    {t.savedShareStories}
                  </button>
                </div>
              </div>
            )}

            {shareMsg && (
              <div className="p-3 bg-slate-900 border border-slate-800 text-xs text-cyan-400 rounded-xl mb-4 font-mono leading-relaxed text-center">
                {shareMsg}
              </div>
            )}

            {/* Submit Share / OAuth trigger */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowShareModal(false)}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-800 rounded-xl text-xs font-semibold cursor-pointer text-center transition-all"
              >
                {isAr ? "إلغاء" : "Cancel"}
              </button>

              {((sharePlatform === "instagram" && !instagramAccount) || (sharePlatform === "tiktok" && !tiktokAccount)) ? (
                <button
                  onClick={async () => {
                    setShareMsg(null);
                    const authApi = `/api/auth/${sharePlatform}/url?origin=${encodeURIComponent(window.location.origin)}`;
                    try {
                      const res = await fetch(authApi);
                      if (!res.ok) {
                        throw new Error(isAr ? "فشل الاتصال بخادم تفويض الحساب." : "Failed to communicate with authorization server.");
                      }
                      const data = await res.json();
                      if (!data || !data.url) {
                        throw new Error(isAr ? "لم يتم استلام رابط تفويض صالح." : "Did not receive a valid authorization URL.");
                      }
                      const popupWidth = 550;
                      const popupHeight = 650;
                      const left = window.screen.width / 2 - popupWidth / 2;
                      const top = window.screen.height / 2 - popupHeight / 2;
                      
                      const popup = window.open(
                        data.url,
                        `${sharePlatform}_auth`,
                        `width=${popupWidth},height=${popupHeight},left=${left},top=${top},resizable=yes,scrollbars=yes`
                      );

                      const messageListener = (event: MessageEvent) => {
                        if (event.data && event.data.type === `${sharePlatform.toUpperCase()}_AUTH_SUCCESS`) {
                          if (sharePlatform === "instagram") {
                            setInstagramAccount(event.data);
                            localStorage.setItem("hagar_ig_account", JSON.stringify(event.data));
                          } else {
                            setTiktokAccount(event.data);
                            localStorage.setItem("hagar_tt_account", JSON.stringify(event.data));
                          }
                          window.removeEventListener("message", messageListener);
                        }
                      };
                      window.addEventListener("message", messageListener);
                    } catch (err: any) {
                      console.error("Auth opening error", err);
                      setShareMsg(`⚠️ ${isAr ? "فشل فتح رابط التفويض: " : "Error launching auth: "} ${err.message}`);
                    }
                  }}
                  className="flex-1 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-xl text-xs font-semibold cursor-pointer text-center transition-all"
                >
                  {isAr ? "ربط الحساب الآن" : "Connect Account Now"}
                </button>
              ) : (
                <button
                  onClick={handleShareSubmit}
                  disabled={sharing}
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-white rounded-xl text-xs font-semibold cursor-pointer text-center flex items-center justify-center gap-1.5 transition-all"
                >
                  {sharing ? (
                    <Clock className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{t.savedShareBtn}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
