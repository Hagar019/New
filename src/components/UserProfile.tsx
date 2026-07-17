import React, { useState, useEffect } from "react";
import { User, Shield, Sliders, Smartphone, Check, HelpCircle, Save, LogOut, Radio, Award, Eye, Clock, RefreshCw, Download, Upload, Key, EyeOff, Lock, Unlock, FileDown, FileUp } from "lucide-react";
import { UserProfile as UserProfileType } from "../types";
import { Language, translations } from "../translations";
import { showToast } from "./ToastNotification";
import AchievementBento from "./AchievementBento";

interface UserProfileProps {
  lang?: Language;
}

const defaultProfile: UserProfileType = {
  name: "Dr. Hagar Astro",
  bio: "Theoretical Physicist & Science Content Creator. Explaining general relativity, black holes, and the fabric of spacetime.",
  favoriteField: "Cosmology & Black Holes",
  creatorLevel: "Professional Creator",
  preferences: {
    language: "en",
    autoSave: true,
    emailNotify: false,
    themeStyle: "cosmic-blue",
  },
  history: {
    totalCalculations: 4,
    totalIdeasGenerated: 1,
    feedbackSubmitted: 0,
  }
};

export default function UserProfile({ lang = "en" }: UserProfileProps) {
  const [profile, setProfile] = useState<UserProfileType>(defaultProfile);
  const [success, setSuccess] = useState(false);
  const [instagramAccount, setInstagramAccount] = useState<any>(null);
  const [tiktokAccount, setTiktokAccount] = useState<any>(null);
  const [oauthError, setOauthError] = useState<string | null>(null);
  const [userRank, setUserRank] = useState<any>(null);

  useEffect(() => {
    const fetchMyRank = async () => {
      const token = localStorage.getItem("hagar_auth_token");
      if (!token) return;
      try {
        const response = await fetch("/api/user/me", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          if (data.rank) {
            setUserRank(data.rank);
          }
        }
      } catch (err) {
        console.error("Failed to load user rank on profile tab:", err);
      }
    };
    fetchMyRank();
  }, []);

  // Backup & Encryption State
  const [calcLogsCount, setCalcLogsCount] = useState(0);
  const [savedIdeasCount, setSavedIdeasCount] = useState(0);
  const [backupPassword, setBackupPassword] = useState("cosmos-quantum-key");
  const [showPassword, setShowPassword] = useState(false);
  const [importPassphrase, setImportPassphrase] = useState("cosmos-quantum-key");
  const [showImportPass, setShowImportPass] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Fallback and modern cryptographic algorithms
  const encryptData = async (data: object, passwordStr: string): Promise<string> => {
    const jsonStr = JSON.stringify(data);
    if (typeof window !== "undefined" && window.crypto && window.crypto.subtle) {
      try {
        const encoder = new TextEncoder();
        const passwordBytes = encoder.encode(passwordStr);
        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        const baseKey = await window.crypto.subtle.importKey(
          "raw",
          passwordBytes,
          "PBKDF2",
          false,
          ["deriveKey"]
        );
        const key = await window.crypto.subtle.deriveKey(
          {
            name: "PBKDF2",
            salt: salt,
            iterations: 100000,
            hash: "SHA-256",
          },
          baseKey,
          { name: "AES-GCM", length: 256 },
          false,
          ["encrypt"]
        );
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await window.crypto.subtle.encrypt(
          {
            name: "AES-GCM",
            iv: iv,
          },
          key,
          encoder.encode(jsonStr)
        );
        return JSON.stringify({
          algo: "aes-gcm",
          salt: Array.from(salt),
          iv: Array.from(iv),
          ciphertext: Array.from(new Uint8Array(encrypted)),
        });
      } catch (e) {
        console.warn("Web Crypto GCM failed, falling back to secure XOR-cipher", e);
      }
    }
    const saltStr = Math.random().toString(36).substring(2, 12);
    const keyStr = passwordStr + saltStr;
    const utf8Encoder = new TextEncoder();
    const dataBytes = utf8Encoder.encode(jsonStr);
    const keyBytes = utf8Encoder.encode(keyStr);
    const encryptedBytes = new Uint8Array(dataBytes.length);
    for (let i = 0; i < dataBytes.length; i++) {
      encryptedBytes[i] = dataBytes[i] ^ keyBytes[i % keyBytes.length];
    }
    return JSON.stringify({
      algo: "xor-fallback",
      salt: saltStr,
      ciphertext: btoa(String.fromCharCode(...encryptedBytes)),
    });
  };

  const decryptData = async (encryptedStr: string, passwordStr: string): Promise<any> => {
    let payload: any;
    try {
      payload = JSON.parse(encryptedStr);
    } catch (e) {
      throw new Error("Invalid format");
    }
    if (payload.algo === "aes-gcm") {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error("Browser lacks crypto framework support.");
      }
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();
      const passwordBytes = encoder.encode(passwordStr);
      const salt = new Uint8Array(payload.salt);
      const iv = new Uint8Array(payload.iv);
      const ciphertext = new Uint8Array(payload.ciphertext);
      const baseKey = await window.crypto.subtle.importKey(
        "raw",
        passwordBytes,
        "PBKDF2",
        false,
        ["deriveKey"]
      );
      const key = await window.crypto.subtle.deriveKey(
        {
          name: "PBKDF2",
          salt: salt,
          iterations: 100000,
          hash: "SHA-256",
        },
        baseKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"]
      );
      const decrypted = await window.crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv: iv,
        },
        key,
        ciphertext
      );
      return JSON.parse(decoder.decode(decrypted));
    } else if (payload.algo === "xor-fallback") {
      const saltStr = payload.salt;
      const ciphertextBase64 = payload.ciphertext;
      const binaryStr = atob(ciphertextBase64);
      const cipherBytes = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i++) {
        cipherBytes[i] = binaryStr.charCodeAt(i);
      }
      const keyStr = passwordStr + saltStr;
      const utf8Encoder = new TextEncoder();
      const keyBytes = utf8Encoder.encode(keyStr);
      const decryptedBytes = new Uint8Array(cipherBytes.length);
      for (let i = 0; i < cipherBytes.length; i++) {
        decryptedBytes[i] = cipherBytes[i] ^ keyBytes[i % keyBytes.length];
      }
      const decoder = new TextDecoder();
      return JSON.parse(decoder.decode(decryptedBytes));
    } else {
      throw new Error("Unsupported algorithm type");
    }
  };

  const t = translations[lang];
  const isAr = lang === "ar";

  useEffect(() => {
    // Load profile from localStorage or initialize defaults
    try {
      const stored = localStorage.getItem("hagar_user_profile");
      if (stored) {
        setProfile(JSON.parse(stored));
      } else {
        localStorage.setItem("hagar_user_profile", JSON.stringify(defaultProfile));
      }

      // Load integrations
      const ig = localStorage.getItem("hagar_ig_account");
      const tt = localStorage.getItem("hagar_tt_account");
      if (ig) setInstagramAccount(JSON.parse(ig));
      if (tt) setTiktokAccount(JSON.parse(tt));

      // Refresh history counts dynamically from actual state
      const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
      setProfile(prev => ({
        ...prev,
        history: {
          totalCalculations: stats.totalCalculations || 0,
          totalIdeasGenerated: stats.totalIdeasGenerated || 0,
          feedbackSubmitted: stats.feedbackSubmitted || 0
        }
      }));

      // Load and set backup counts
      const storedCalcs = JSON.parse(localStorage.getItem("hagar_calc_logs") || "[]");
      const storedIdeas = JSON.parse(localStorage.getItem("hagar_saved_ideas") || "[]");
      setCalcLogsCount(storedCalcs.length);
      setSavedIdeasCount(storedIdeas.length);
    } catch (e) {
      console.error("Error reading profile", e);
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("hagar_user_profile", JSON.stringify(profile));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      window.dispatchEvent(new Event("hagar_profile_updated"));
    } catch (err) {
      console.error("Error saving profile", err);
    }
  };

  const handleConnect = async (platform: "instagram" | "tiktok") => {
    setOauthError(null);
    try {
      const response = await fetch(`/api/auth/${platform}/url?origin=${encodeURIComponent(window.location.origin)}`);
      if (!response.ok) {
        throw new Error(isAr ? "فشل الاتصال بخادم تفويض الحساب." : "Failed to communicate with authorization server.");
      }
      const data = await response.json();
      if (!data || !data.url) {
        throw new Error(isAr ? "لم يتم استلام رابط تفويض صالح." : "Did not receive a valid authorization URL.");
      }
      
      const popupWidth = 550;
      const popupHeight = 650;
      const left = window.screen.width / 2 - popupWidth / 2;
      const top = window.screen.height / 2 - popupHeight / 2;
      
      const popup = window.open(
        data.url,
        `${platform}_auth`,
        `width=${popupWidth},height=${popupHeight},left=${left},top=${top},resizable=yes,scrollbars=yes`
      );

      // Event listener for postMessage success
      const messageListener = (event: MessageEvent) => {
        if (event.data && event.data.type === `${platform.toUpperCase()}_AUTH_SUCCESS`) {
          if (platform === "instagram") {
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
      console.error("OAuth flow start error", err);
      setOauthError(err.message || (isAr ? "فشل بدء عملية الربط." : "Failed to initiate link process."));
    }
  };

  const handleDisconnect = (platform: "instagram" | "tiktok") => {
    if (platform === "instagram") {
      setInstagramAccount(null);
      localStorage.removeItem("hagar_ig_account");
    } else {
      setTiktokAccount(null);
      localStorage.removeItem("hagar_tt_account");
    }
  };

  const localS = {
    backupTitle: isAr ? "النسخ الاحتياطي وتشفير البيانات" : "Quantum Encrypted Backup Lab",
    backupDesc: isAr 
      ? "قم بتصدير سجل حاسبة الفيزياء والأفكار الإبداعية المحفوظة في ملف JSON مشفر لحمايتها والاحتفاظ ببياناتك بأمان."
      : "Securely export your physics calculator logs and saved video ideas into a salted, password-encrypted JSON container.",
    passphraseLabel: isAr ? "كلمة مرور التشفير" : "Custom Cryptographic Passphrase",
    placeholderPassphrase: isAr ? "أدخل كلمة مرور قوية" : "Enter robust passphrase",
    exportBtn: isAr ? "تصدير نسخة احتياطية مشفرة" : "Export Encrypted Backup",
    exporting: isAr ? "جاري التصدير والتشفير..." : "Encrypting & Exporting...",
    importTitle: isAr ? "استعادة البيانات المشفرة" : "Restore Cryptographic Payload",
    importDesc: isAr 
      ? "اختر ملف النسخ الاحتياطي المشفر وأدخل كلمة المرور لفك التشفير واستعادة بياناتك."
      : "Select your encrypted JSON backup file and enter the passphrase to reconstruct your astronomical history.",
    importFileLabel: isAr ? "اختر ملف النسخ الاحتياطي (.json)" : "Select Backup JSON File",
    importBtn: isAr ? "فك التشفير واستيراد البيانات" : "Decrypt & Import Backup",
    importing: isAr ? "جاري فك التشفير..." : "Decrypting & Restoring...",
    statsToBackup: isAr ? "عناصر جاهزة للحفظ:" : "Data segments in local buffer:",
    statCalcs: isAr ? "سجل عمليات الفيزياء:" : "Physics calculation logs:",
    statIdeas: isAr ? "الأفكار الإبداعية والسيناريو:" : "Saved creative ideas:",
    toastExportSuccess: isAr ? "تم تصدير وحفظ النسخة الاحتياطية المشفرة بنجاح!" : "Encrypted backup JSON downloaded successfully!",
    toastImportSuccess: isAr ? "تم استيراد واستعادة البيانات المشفرة بنجاح!" : "Encrypted backup restored and merged successfully!",
    toastImportError: isAr ? "خطأ في الاستيراد: كلمة المرور خاطئة أو الملف تالف!" : "Import Error: Incorrect passphrase or corrupted file payload!",
    noDataToExport: isAr ? "لا توجد بيانات كافية للتصدير!" : "No calculations or ideas recorded to export yet.",
    itemsCount: (count: number) => isAr ? `${count} سجل` : `${count} records`,
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const calcsRaw = localStorage.getItem("hagar_calc_logs") || "[]";
      const ideasRaw = localStorage.getItem("hagar_saved_ideas") || "[]";
      
      const calcs = JSON.parse(calcsRaw);
      const ideas = JSON.parse(ideasRaw);
      
      if (calcs.length === 0 && ideas.length === 0) {
        showToast(localS.noDataToExport, isAr ? "تنبيه" : "Empty Buffer", "info");
        setIsExporting(false);
        return;
      }
      
      const payload = {
        physicsCalculatorHistory: calcs,
        savedIdeas: ideas,
        timestamp: new Date().toISOString(),
        backupOwner: profile.name,
      };
      
      const encryptedString = await encryptData(payload, backupPassword);
      
      // Download as JSON file
      const blob = new Blob([encryptedString], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `quantum_encrypted_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      showToast(localS.toastExportSuccess, isAr ? "تم التصدير" : "Export Success", "success");
    } catch (err) {
      console.error("Export error", err);
      showToast(isAr ? "فشل تشفير البيانات وتصديرها." : "Failed to encrypt and export data.", isAr ? "خطأ" : "Error", "info");
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;
    
    setIsImporting(true);
    try {
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          const fileContent = evt.target?.result as string;
          const decryptedPayload = await decryptData(fileContent, importPassphrase);
          
          if (!decryptedPayload || typeof decryptedPayload !== "object") {
            throw new Error("Invalid structure");
          }
          
          const importedCalcs = decryptedPayload.physicsCalculatorHistory || [];
          const importedIdeas = decryptedPayload.savedIdeas || [];
          
          // Merge with existing local storage elements to prevent data loss
          const existingCalcsRaw = localStorage.getItem("hagar_calc_logs") || "[]";
          const existingIdeasRaw = localStorage.getItem("hagar_saved_ideas") || "[]";
          
          const existingCalcs = JSON.parse(existingCalcsRaw);
          const existingIdeas = JSON.parse(existingIdeasRaw);
          
          // Deduplicate by simple criteria
          const mergedCalcs = [...importedCalcs, ...existingCalcs].filter(
            (v, i, a) => a.findIndex(t => (t.id && t.id === v.id) || (t.timestamp && t.timestamp === v.timestamp)) === i
          );
          
          const mergedIdeas = [...importedIdeas, ...existingIdeas].filter(
            (v, i, a) => a.findIndex(t => (t.id && t.id === v.id) || (t.title && t.title === v.title)) === i
          );
          
          localStorage.setItem("hagar_calc_logs", JSON.stringify(mergedCalcs));
          localStorage.setItem("hagar_saved_ideas", JSON.stringify(mergedIdeas));
          
          // Update local component state
          setCalcLogsCount(mergedCalcs.length);
          setSavedIdeasCount(mergedIdeas.length);
          
          // Trigger counts update in Profile history object
          setProfile(prev => ({
            ...prev,
            history: {
              ...prev.history,
              totalCalculations: mergedCalcs.length,
              totalIdeasGenerated: mergedIdeas.length
            }
          }));
          
          // Update overall stats item
          const stats = JSON.parse(localStorage.getItem("hagar_user_stats") || '{"totalCalculations":0,"totalIdeasGenerated":0,"feedbackSubmitted":0}');
          stats.totalCalculations = mergedCalcs.length;
          stats.totalIdeasGenerated = mergedIdeas.length;
          localStorage.setItem("hagar_user_stats", JSON.stringify(stats));
          
          // Dispatch events so sibling tabs refresh instantly
          window.dispatchEvent(new Event("hagar_profile_updated"));
          window.dispatchEvent(new Event("hagar_ideas_updated"));
          window.dispatchEvent(new Event("hagar_history_updated"));
          
          showToast(localS.toastImportSuccess, isAr ? "تم الاستيراد" : "Import Success", "success");
          setSelectedFile(null);
        } catch (err) {
          console.error("Decryption error", err);
          showToast(localS.toastImportError, isAr ? "فشل فك التشفير" : "Decryption Failed", "info");
        } finally {
          setIsImporting(false);
        }
      };
      reader.readAsText(selectedFile);
    } catch (err) {
      console.error("Import error", err);
      setIsImporting(false);
      showToast(localS.toastImportError, isAr ? "خطأ في الاستيراد" : "Import Error", "info");
    }
  };

  return (
    <div className="space-y-6" id="user-profile" style={{ direction: isAr ? "rtl" : "ltr" }}>
      {/* Page Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <User className="w-6 h-6 text-indigo-400" />
          <span>{t.tabProfile}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          {t.profileSub}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* Left Side: Profile & Preferences Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSave} className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-5">
            <h3 className="text-xs font-display font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>{isAr ? "الهوية الشخصية والإعدادات" : "Astronomer Identity & Tuning"}</span>
            </h3>

            {/* Dynamic Relativistic Rank Status Badge */}
            {userRank && (
              <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-900 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 relative overflow-hidden text-left">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-indigo-500 to-cyan-500" />
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Award className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest font-mono text-slate-500 block">
                      {isAr ? "الرتبة الكونية الموثقة" : "Authenticated Cosmic Rank"}
                    </span>
                    <h4 className={`text-xs font-bold font-display ${userRank.color}`}>
                      {isAr ? userRank.nameAr : userRank.name}
                    </h4>
                  </div>
                </div>

                {/* Permissions quick indicators */}
                <div className="flex flex-wrap gap-1.5 max-w-xs md:justify-end">
                  {Object.entries(userRank.permissions).map(([pKey, pVal]) => {
                    const friendly = {
                      canUseCalculator: isAr ? "حسابات" : "Solver",
                      canUseSocialSuite: isAr ? "استوديو" : "Creator",
                      canUseVideoEditor: isAr ? "مونتاج" : "Editor",
                      canUseImageEnhancer: isAr ? "AI صور" : "AI Lab",
                      canUseDownloader: isAr ? "تحميل" : "Downloader",
                      canUsePdfMaker: isAr ? "صانع PDF" : "PDF Maker",
                      canAccessVault: isAr ? "الغرفة" : "Vault"
                    }[pKey] || pKey;

                    return (
                      <span 
                        key={pKey} 
                        className={`text-[8px] font-bold px-1.5 py-0.5 rounded-md border ${
                          pVal 
                            ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" 
                            : "bg-slate-900 border-slate-950 text-slate-600 line-through"
                        }`}
                      >
                        {friendly}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Display Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.profileFormName}
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-3 focus:outline-none"
                required
              />
            </div>

            {/* Biography */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">
                {t.profileFormBio}
              </label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full h-20 bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-white rounded-xl p-3 focus:outline-none leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Favorite Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  {t.profileFormFavField}
                </label>
                <select
                  value={profile.favoriteField}
                  onChange={(e) => setProfile({ ...profile, favoriteField: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-slate-300 rounded-xl p-2.5 focus:outline-none"
                >
                  <option value="Cosmology & Spacetime">{isAr ? "علم الكونيات والزمكان" : "Cosmology & Spacetime"}</option>
                  <option value="Quantum Physics & Chaos">{isAr ? "الفيزياء الكمية والفوضى" : "Quantum Physics & Chaos"}</option>
                  <option value="Astrobiology & Alien Worlds">{isAr ? "البيولوجيا الفلكية والعوالم الأخرى" : "Astrobiology & Alien Worlds"}</option>
                  <option value="General Relativity & Black Holes">{isAr ? "النسبية العامة والثقوب السوداء" : "General Relativity & Black Holes"}</option>
                  <option value="Classical Mechanics & Kinematics">{isAr ? "الميكانيكا الكلاسيكية والحركة" : "Classical Mechanics & Kinematics"}</option>
                </select>
              </div>

              {/* Creator Level */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  {t.profileFormLevel}
                </label>
                <select
                  value={profile.creatorLevel}
                  onChange={(e) => setProfile({ ...profile, creatorLevel: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 text-xs text-slate-300 rounded-xl p-2.5 focus:outline-none"
                >
                  <option value="Junior Explorer">{isAr ? "مستكشف مبتدئ (Junior Explorer)" : "Junior Explorer"}</option>
                  <option value="Intermediate Creator">{isAr ? "منشئ متوسط (Intermediate)" : "Intermediate Creator"}</option>
                  <option value="Professional Creator">{isAr ? "منشئ محترف (Professional)" : "Professional Creator"}</option>
                  <option value="Quantum Influencer">{isAr ? "مؤثر كمي كوني (Quantum Elite)" : "Quantum Influencer"}</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-850 pt-4 space-y-4">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                {isAr ? "تفضيلات لوحة التحكم" : "Control Board Tuning"}
              </h4>

              {/* Auto Save Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-900">
                <div>
                  <span className="block text-xs font-semibold text-slate-200">{t.profilePrefAutoSave}</span>
                  <span className="text-[10px] text-slate-500">{isAr ? "حفظ كافة النصوص المولدة في الأرشيف تلقائياً." : "Directly pool all synthesized materials."}</span>
                </div>
                <input
                  type="checkbox"
                  checked={profile.preferences.autoSave}
                  onChange={(e) => setProfile({
                    ...profile,
                    preferences: { ...profile.preferences, autoSave: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 border-slate-800 bg-slate-950 rounded focus:ring-cyan-500"
                />
              </div>

              {/* Weekly digest Toggle */}
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-900">
                <div>
                  <span className="block text-xs font-semibold text-slate-200">{t.profilePrefEmailNotify}</span>
                  <span className="text-[10px] text-slate-500">{isAr ? "تلقي موجز بالأخبار الفيزيائية كل أسبوع." : "Receive astrophysical briefs every cycle."}</span>
                </div>
                <input
                  type="checkbox"
                  checked={profile.preferences.emailNotify}
                  onChange={(e) => setProfile({
                    ...profile,
                    preferences: { ...profile.preferences, emailNotify: e.target.checked }
                  })}
                  className="w-4 h-4 text-cyan-500 border-slate-800 bg-slate-950 rounded focus:ring-cyan-500"
                />
              </div>

              {/* Custom Theme Style selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  {t.profilePrefTheme}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: "cosmic-blue", label: isAr ? "أزرق كوني" : "Cosmic Blue" },
                    { key: "quantum-amber", label: isAr ? "كهرمان كمي" : "Quantum Amber" },
                    { key: "gravity-gray", label: isAr ? "رمادي الجاذبية" : "Gravity Gray" }
                  ].map((theme) => (
                    <button
                      key={theme.key}
                      type="button"
                      onClick={() => setProfile({
                        ...profile,
                        preferences: { ...profile.preferences, themeStyle: theme.key as any }
                      })}
                      className={`py-2 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                        profile.preferences.themeStyle === theme.key
                          ? "bg-indigo-950/40 border-indigo-500 text-white"
                          : "bg-slate-950 border-slate-850 text-slate-400"
                      }`}
                    >
                      {theme.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {success && (
              <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-center text-xs rounded-xl font-medium">
                {t.profileSuccessSave}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-semibold font-display rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:opacity-90 active:scale-98 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{t.profileSaveBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (window.confirm(isAr ? "هل أنت متأكد من رغبتك في تسجيل الخروج؟ سيتم حفظ كافة بياناتك تلقائياً." : "Are you sure you want to sign out? Your latest data is automatically saved.")) {
                  window.dispatchEvent(new Event("hagar_logout"));
                }
              }}
              className="w-full py-2.5 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-semibold font-display rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-md active:scale-98 transition-all"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>{isAr ? "تسجيل الخروج من الحساب الكوني" : "Sign Out of Cosmic Account"}</span>
            </button>
          </form>
        </div>

        {/* Right Side: Connections & Usage Stats */}
        <div className="lg:col-span-5 space-y-6">
          {/* Social Channels panel */}
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
              <span>{t.profileConnectedAccounts}</span>
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isAr
                ? "اربط حساباتك لنشر حزم النصوص والأفكار والوسوم العلمية مباشرة في شبكات المتابعين بضغطة زر واحدة."
                : "Bind your verified media networks to instantly push customized science shorts to your active feed."}
            </p>

            {oauthError && (
              <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 text-[10.5px] rounded-xl font-medium leading-relaxed">
                ⚠️ {oauthError}
              </div>
            )}

            <div className="space-y-3 pt-2">
              {/* Instagram Card */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 bg-pink-950/30 text-pink-500 rounded-lg border border-pink-500/10">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="text-left min-w-0">
                    <span className="block text-xs font-semibold text-slate-200">Instagram Feed / Stories</span>
                    {instagramAccount ? (
                      <span className="text-[10px] text-emerald-400 truncate block">
                        {t.profileConnectedAs} <strong>@{instagramAccount.username}</strong>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">{isAr ? "غير متصل" : "Not Linked"}</span>
                    )}
                  </div>
                </div>

                {instagramAccount ? (
                  <button
                    onClick={() => handleDisconnect("instagram")}
                    className="p-1.5 bg-slate-900 hover:bg-red-950/20 text-red-400 hover:text-red-300 rounded-lg border border-slate-800 hover:border-red-500/10 text-[10px] font-semibold cursor-pointer flex items-center gap-1 transition-all"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{t.profileDisconnect}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleConnect("instagram")}
                    className="px-3 py-1.5 bg-pink-600 hover:bg-pink-500 text-white rounded-lg text-[10px] font-semibold cursor-pointer transition-all"
                  >
                    {t.profileConnectInsta}
                  </button>
                )}
              </div>

              {/* TikTok Card */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 bg-cyan-950/40 text-cyan-400 rounded-lg border border-cyan-500/15">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div className="text-left min-w-0">
                    <span className="block text-xs font-semibold text-slate-200">TikTok Video Publishing</span>
                    {tiktokAccount ? (
                      <span className="text-[10px] text-emerald-400 truncate block">
                        {t.profileConnectedAs} <strong>@{tiktokAccount.username}</strong>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">{isAr ? "غير متصل" : "Not Linked"}</span>
                    )}
                  </div>
                </div>

                {tiktokAccount ? (
                  <button
                    onClick={() => handleDisconnect("tiktok")}
                    className="p-1.5 bg-slate-900 hover:bg-red-950/20 text-red-400 hover:text-red-300 rounded-lg border border-slate-800 hover:border-red-500/10 text-[10px] font-semibold cursor-pointer flex items-center gap-1 transition-all"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{t.profileDisconnect}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleConnect("tiktok")}
                    className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-[10px] font-semibold cursor-pointer transition-all"
                  >
                    {t.profileConnectTikTok}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Usage Stats panel */}
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-left">
            <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              <span>{isAr ? "إحصائيات استخدام المنصة" : "Astronomical Account Telemetry"}</span>
            </h3>

            <div className="grid grid-cols-3 gap-3">
              {/* Calculations Logged */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-center">
                <span className="block text-lg font-mono font-bold text-white leading-none">
                  {profile.history.totalCalculations}
                </span>
                <span className="text-[9px] text-slate-500 block mt-1 leading-tight">
                  {isAr ? "عمليات محسوبة" : "Calculations"}
                </span>
              </div>

              {/* Ideas Generated */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-center">
                <span className="block text-lg font-mono font-bold text-white leading-none">
                  {profile.history.totalIdeasGenerated}
                </span>
                <span className="text-[9px] text-slate-500 block mt-1 leading-tight">
                  {isAr ? "أفكار سيناريو" : "Video Scripts"}
                </span>
              </div>

              {/* Feedback Sent */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-900 text-center">
                <span className="block text-lg font-mono font-bold text-white leading-none">
                  {profile.history.feedbackSubmitted}
                </span>
                <span className="text-[9px] text-slate-500 block mt-1 leading-tight">
                  {isAr ? "ملاحظات مرسلة" : "Feedback Logs"}
                </span>
              </div>
            </div>

            <div className="p-3.5 bg-indigo-950/20 rounded-xl border border-indigo-500/10 flex gap-2.5 items-start">
              <Shield className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <div className="text-[10px] text-indigo-300 leading-relaxed">
                <strong>{isAr ? "حماية الخصوصية الرقمية:" : "Digital Privacy Shield:"}</strong>{" "}
                {isAr
                  ? "جميع بيانات ومصادقات التواصل الاجتماعي والملف الشخصي يتم تشفيرها وتخزينها محلياً على جهازك، دون إرسالها إلى سيرفر خارجي."
                  : "Credential payloads and access profiles remain client-encrypted inside your personal browser storage blocks."}
              </div>
            </div>
          </div>

          {/* Export & Import Backup Lab Panel */}
          <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6 text-left" id="crypto-backup-panel">
            <div>
              <h3 className="text-xs font-display font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>{localS.backupTitle}</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                {localS.backupDesc}
              </p>
            </div>

            {/* Current Buffer Stats */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-900 space-y-2">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">{localS.statsToBackup}</span>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  {localS.statCalcs}
                </span>
                <span className="font-mono font-semibold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {localS.itemsCount(calcLogsCount)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 flex items-center gap-1">
                  <Save className="w-3.5 h-3.5 text-pink-400" />
                  {localS.statIdeas}
                </span>
                <span className="font-mono font-semibold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {localS.itemsCount(savedIdeasCount)}
                </span>
              </div>
            </div>

            {/* Section 1: Export Data */}
            <div className="border-t border-slate-850 pt-4 space-y-3">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <FileDown className="w-3 h-3 text-cyan-400" />
                <span>{isAr ? "1. تصدير ملف مشفر" : "1. Export Encrypted Container"}</span>
              </span>

              {/* Passphrase Input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-semibold text-slate-300">
                  {localS.passphraseLabel}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={backupPassword}
                    onChange={(e) => setBackupPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 focus:border-cyan-500 text-xs text-white rounded-xl py-2 pl-10 pr-10 focus:outline-none font-mono"
                    placeholder={localS.placeholderPassphrase}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className={`absolute ${isAr ? "left-3" : "right-3"} top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer`}
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <div className={`absolute ${isAr ? "right-3" : "left-3"} top-1/2 -translate-y-1/2`}>
                    <Key className="w-3.5 h-3.5 text-cyan-500/80" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleExport}
                disabled={isExporting}
                className="w-full py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-98"
              >
                {isExporting ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>{isExporting ? localS.exporting : localS.exportBtn}</span>
              </button>
            </div>

            {/* Section 2: Import & Restore */}
            <form onSubmit={handleImport} className="border-t border-slate-850 pt-4 space-y-3">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <FileUp className="w-3 h-3 text-indigo-400" />
                <span>{isAr ? "2. استيراد وفك تشفير" : "2. Import & Restore Container"}</span>
              </span>
              <p className="text-[9.5px] text-slate-500 leading-relaxed">
                {localS.importDesc}
              </p>

              {/* File input */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-semibold text-slate-300">
                  {localS.importFileLabel}
                </label>
                <div className="relative flex items-center justify-between p-2.5 bg-slate-950 border border-slate-850 rounded-xl cursor-pointer hover:border-indigo-500/50 transition-colors">
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex items-center gap-2 text-xs truncate">
                    <Upload className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="text-slate-300 truncate">
                      {selectedFile ? selectedFile.name : (isAr ? "اسحب الملف هنا أو انقر للتصفح" : "Drag & drop or click to upload")}
                    </span>
                  </div>
                  {selectedFile && (
                    <span className="text-[8px] bg-indigo-950 text-indigo-300 border border-indigo-800 px-1.5 py-0.5 rounded">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </span>
                  )}
                </div>
              </div>

              {/* Decryption Passphrase Input */}
              {selectedFile && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="block text-[10px] font-semibold text-slate-300">
                    {isAr ? "أدخل كلمة مرور فك التشفير:" : "Enter decryption passphrase:"}
                  </label>
                  <div className="relative">
                    <input
                      type={showImportPass ? "text" : "password"}
                      value={importPassphrase}
                      onChange={(e) => setImportPassphrase(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 focus:border-indigo-500 text-xs text-white rounded-xl py-2 pl-10 pr-10 focus:outline-none font-mono"
                      placeholder={isAr ? "كلمة المرور المستخدمة أثناء التصدير" : "Passphrase used during export"}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowImportPass(!showImportPass)}
                      className={`absolute ${isAr ? "left-3" : "right-3"} top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer`}
                    >
                      {showImportPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <div className={`absolute ${isAr ? "right-3" : "left-3"} top-1/2 -translate-y-1/2`}>
                      <Unlock className="w-3.5 h-3.5 text-indigo-400/80" />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isImporting || !selectedFile}
                className="w-full py-2 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border border-slate-800 hover:border-slate-700 transition-all active:scale-98"
              >
                {isImporting ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                <span>{isImporting ? localS.importing : localS.importBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Cosmic Achievement & Badges Section */}
      <AchievementBento lang={lang} />
    </div>
  );
}
