import React, { useState, useEffect, useMemo } from "react";
import {
  Shield,
  Sliders,
  DollarSign,
  TrendingUp,
  Settings,
  Star,
  RefreshCw,
  Trash2,
  CheckCircle,
  Plus,
  Compass,
  Sparkles,
  Volume2,
  Clock,
  User,
  Activity,
  Cpu,
  Tv,
  Radio,
  Database,
  Bell,
  AlertTriangle,
  Key,
  Lock,
  Unlock,
  Search,
  Copy,
  Check,
  AlertCircle,
  X
} from "lucide-react";
import { showToast } from "./ToastNotification";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";

interface OwnerControlCenterProps {
  lang: "ar" | "en" | "ku_ba" | "ku_so";
  currentUser?: any;
  authToken?: string | null;
}

export default function OwnerControlCenter({ lang, currentUser, authToken }: OwnerControlCenterProps) {
  const isAr = lang === "ar";

  // System Stats
  const [serverLoad, setServerLoad] = useState(24);
  const [simulatedUsers, setSimulatedUsers] = useState(1480);
  const [cosmicClicks, setCosmicClicks] = useState(48210);

  // Site Notifications States
  const [siteNotifications, setSiteNotifications] = useState<any[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [newNotifTitle, setNewNotifTitle] = useState("");
  const [newNotifTitleAr, setNewNotifTitleAr] = useState("");
  const [newNotifMessage, setNewNotifMessage] = useState("");
  const [newNotifMessageAr, setNewNotifMessageAr] = useState("");
  const [newNotifType, setNewNotifType] = useState("info"); // 'info' | 'warning' | 'success' | 'alert'
  const [isSendingNotif, setIsSendingNotif] = useState(false);

  // General States loaded from LocalStorage or Default values
  const [cpcRate, setCpcRate] = useState<number>(() => {
    return parseFloat(localStorage.getItem("hijr_cpc_rate") || "0.85");
  });
  const [cpmRate, setCpmRate] = useState<number>(() => {
    return parseFloat(localStorage.getItem("hijr_cpm_rate") || "45.00");
  });
  const [clickReward, setClickReward] = useState<number>(() => {
    return parseFloat(localStorage.getItem("hijr_click_reward") || "2.50");
  });
  const [speedOfLight, setSpeedOfLight] = useState<number>(() => {
    return parseInt(localStorage.getItem("hijr_speed_of_light") || "299792458");
  });
  const [gravityG, setGravityG] = useState<number>(() => {
    return parseFloat(localStorage.getItem("hijr_gravity_g") || "6.674");
  });
  const [announcementText, setAnnouncementText] = useState<string>(() => {
    return localStorage.getItem("hijr_announcement") || (isAr ? "🌟 مرحبًا بك في فضاء حِجر المحدث! تم إطلاق مركز التحكم المتقدم للمالك بنجاح." : "🌟 Welcome to the updated Hijr Physics Space! Owner's Advanced Control Center is fully operational.");
  });
  const [customFactTitle, setCustomFactTitle] = useState<string>(() => {
    return localStorage.getItem("hijr_custom_fact_title") || "";
  });
  const [customFactDesc, setCustomFactDesc] = useState<string>(() => {
    return localStorage.getItem("hijr_custom_fact_desc") || "";
  });
  const [broadcastMessage, setBroadcastMessage] = useState<string>(() => {
    return localStorage.getItem("hijr_global_broadcast") || "";
  });

  // User list moderation
  const [userXp, setUserXp] = useState<number>(1500);
  const [userWallet, setUserWallet] = useState<number>(50.0);

  // Feedback/Ideas state
  const [feedbacks, setFeedbacks] = useState<any[]>([]);

  // Newsletter subscribers state
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [subscribersLoading, setSubscribersLoading] = useState(false);
  const [newSubEmail, setNewSubEmail] = useState("");

  // Maintenance Scheduler state
  const [schedules, setSchedules] = useState<any[]>([]);
  const [schedulesLoading, setSchedulesLoading] = useState(false);
  const [newSchedTaskType, setNewSchedTaskType] = useState("clear_cache");
  const [newSchedTime, setNewSchedTime] = useState("02:00");
  const [newSchedDays, setNewSchedDays] = useState<string[]>(["Daily"]);
  const [triggeringManualTask, setTriggeringManualTask] = useState<string | null>(null);

  // NEW: Activity Audit Log States
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [logFilter, setLogFilter] = useState<string>("all");

  // Real-time Database User Registry & Server activity states
  const [usersList, setUsersList] = useState<any[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [serverLogs, setServerLogs] = useState<any[]>([]);
  const [serverLogsLoading, setServerLogsLoading] = useState(false);
  const [searchUserQuery, setSearchUserQuery] = useState("");
  const [searchLogQuery, setSearchLogQuery] = useState("");
  const [userResetPasswordId, setUserResetPasswordId] = useState<string | null>(null);
  const [userResetPasswordValue, setUserResetPasswordValue] = useState("");
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [selectedUserLogs, setSelectedUserLogs] = useState<any[] | null>(null);
  const [activeRegistryTab, setActiveRegistryTab] = useState<"users" | "logs" | "live">("users");
  const [logEmailFilter, setLogEmailFilter] = useState("");
  const [logActionFilter, setLogActionFilter] = useState("");
  const [logModuleFilter, setLogModuleFilter] = useState("all");
  const [logStatusFilter, setLogStatusFilter] = useState("all");
  const [suspiciousActionLimit, setSuspiciousActionLimit] = useState(8);
  const [suspiciousTimeWindow, setSuspiciousTimeWindow] = useState(3); // in minutes
  const [dismissedSuspiciousEmails, setDismissedSuspiciousEmails] = useState<string[]>([]);

  // Gemini Security Summary Report states
  const [summaryReport, setSummaryReport] = useState<any | null>(null);
  const [loadingSummaryReport, setLoadingSummaryReport] = useState(false);
  const [summaryReportError, setSummaryReportError] = useState<string | null>(null);
  const [activeReportLang, setActiveReportLang] = useState<"ar" | "en">("ar");

  // State for selected log detail modal & specific user's complete history
  const [selectedDetailLog, setSelectedDetailLog] = useState<any | null>(null);

  const userLogs = useMemo(() => {
    if (!selectedDetailLog) return [];
    const targetEmail = (selectedDetailLog.userEmail || "").trim().toLowerCase();
    
    // Fallback regex to extract email inside parentheses: "Name (email@example.com)"
    const getEmailFromUser = (userStr: string) => {
      const match = userStr.match(/\(([^)]+)\)/);
      return match ? match[1].trim().toLowerCase() : "";
    };
    
    const targetEmailFallback = targetEmail || getEmailFromUser(selectedDetailLog.user || "");
    
    if (!targetEmailFallback) {
      return serverLogs.filter((log: any) => log.user === selectedDetailLog.user);
    }
    
    return serverLogs.filter((log: any) => {
      const email = (log.userEmail || "").trim().toLowerCase();
      const fallbackEmail = email || getEmailFromUser(log.user || "");
      return fallbackEmail === targetEmailFallback;
    });
  }, [selectedDetailLog, serverLogs]);

  const handleGenerateSummaryReport = async () => {
    setLoadingSummaryReport(true);
    setSummaryReportError(null);
    try {
      const token = authToken || localStorage.getItem("hagar_auth_token");
      const res = await fetch("/api/admin/generate-summary", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token || ""}`,
          "Content-Type": "application/json"
        }
      });
      const data = await res.json();
      if (res.ok) {
        setSummaryReport(data);
        showToast(
          isAr ? "تم إنشاء تقرير ملخص السجلات الذكي بنجاح بواسطة Gemini!" : "Successfully generated smart security summary report via Gemini!",
          isAr ? "تقرير جاهز" : "AI Report Ready",
          "success"
        );
      } else {
        const errMsg = isAr ? (data.error || "فشل إنشاء التقرير") : (data.en || "Failed to generate report");
        setSummaryReportError(errMsg);
        showToast(errMsg, isAr ? "خطأ" : "Error", "info");
      }
    } catch (err: any) {
      console.error("Error generating report:", err);
      const errMsg = isAr ? "فشل الاتصال بالخادم لإنشاء التقرير." : "Failed to connect to the server to generate the report.";
      setSummaryReportError(errMsg);
      showToast(errMsg, isAr ? "خطأ" : "Error", "info");
    } finally {
      setLoadingSummaryReport(false);
    }
  };

  const fetchUsersList = async () => {
    setUsersLoading(true);
    try {
      const token = authToken || localStorage.getItem("hagar_auth_token");
      const res = await fetch("/api/admin/users", {
        headers: {
          "Authorization": `Bearer ${token || ""}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setUsersList(data);
      }
    } catch (err) {
      console.error("Error fetching users list:", err);
    } finally {
      setUsersLoading(false);
    }
  };

  const fetchServerLogs = async () => {
    setServerLogsLoading(true);
    try {
      const token = authToken || localStorage.getItem("hagar_auth_token");
      const res = await fetch("/api/admin/activity-logs", {
        headers: {
          "Authorization": `Bearer ${token || ""}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setServerLogs(data);
      }
    } catch (err) {
      console.error("Error fetching activity logs:", err);
    } finally {
      setServerLogsLoading(false);
    }
  };

  const handleResetPassword = async (userId: string, newPassword: string) => {
    if (!newPassword || newPassword.trim().length < 4) {
      showToast(
        isAr ? "كلمة المرور يجب أن تكون من 4 أحرف أو أكثر." : "Password must be at least 4 characters long.",
        isAr ? "خطأ" : "Error",
        "info"
      );
      return;
    }
    setIsResettingPassword(true);
    try {
      const token = authToken || localStorage.getItem("hagar_auth_token");
      const res = await fetch(`/api/admin/users/${userId}/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token || ""}`
        },
        body: JSON.stringify({ newPassword })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم تحديث كلمة المرور وحفظها بنجاح كنسخة معماة (SHA-256)!" : "Successfully reset and updated user password secure SHA-256 hash!",
          isAr ? "تم التعديل" : "Password Reset",
          "success"
        );
        setUserResetPasswordId(null);
        setUserResetPasswordValue("");
        fetchUsersList();
        fetchServerLogs();
      } else {
        showToast(isAr ? data.error : data.en, isAr ? "خطأ" : "Error", "info");
      }
    } catch (err) {
      console.error("Error resetting password:", err);
    } finally {
      setIsResettingPassword(false);
    }
  };

  const handleToggleBanUser = async (userId: string, isCurrentlyBanned: boolean) => {
    try {
      const token = authToken || localStorage.getItem("hagar_auth_token");
      const endpoint = isCurrentlyBanned ? `/api/admin/users/${userId}/unban` : `/api/admin/users/${userId}/ban`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token || ""}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم تعديل حالة حظر المستخدم بنجاح في السجل الكوني!" : "User cosmic ban status updated successfully!",
          isAr ? "تعديل ناجح" : "Ban Status Updated",
          "success"
        );
        fetchUsersList();
        fetchServerLogs();
      } else {
        showToast(isAr ? data.error : data.en, isAr ? "خطأ" : "Error", "info");
      }
    } catch (err) {
      console.error("Error toggling ban status:", err);
    }
  };

  const addAuditLog = (user: string, action: string, module: string, status: "success" | "warning" | "info") => {
    const newLog = {
      id: "log_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      user,
      action,
      module,
      timestamp: new Date().toISOString(),
      status
    };
    try {
      const currentRaw = localStorage.getItem("hijr_activity_audit_logs");
      let currentLogs: any[] = [];
      if (currentRaw) {
        currentLogs = JSON.parse(currentRaw);
      }
      const updated = [newLog, ...currentLogs];
      setAuditLogs(updated);
      localStorage.setItem("hijr_activity_audit_logs", JSON.stringify(updated));
    } catch (e) {
      console.error("Error adding audit log:", e);
    }
  };

  const fetchSiteNotifications = async () => {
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
        }
      }
    } catch (err) {
      console.error("Error fetching site notifications:", err);
    } finally {
      setLoadingNotifications(false);
    }
  };

  const handleSendSiteNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotifTitle.trim() || !newNotifTitleAr.trim() || !newNotifMessage.trim() || !newNotifMessageAr.trim()) {
      showToast(
        isAr ? "الرجاء ملء جميع حقول الإشعار لتجنب فقدان مسار الرسالة!" : "Please fill in all fields to launch the notification successfully!",
        isAr ? "بيانات ناقصة" : "Missing Details",
        "info"
      );
      return;
    }

    try {
      setIsSendingNotif(true);
      const res = await fetch("/api/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken || localStorage.getItem("hagar_auth_token")}`
        },
        body: JSON.stringify({
          title: newNotifTitle,
          titleAr: newNotifTitleAr,
          message: newNotifMessage,
          messageAr: newNotifMessageAr,
          type: newNotifType
        })
      });

      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم إرسال وبث الإشعار الشامل بنجاح لجميع مستخدمي الموقع!" : "Site-wide notification published and broadcast successfully!",
          isAr ? "إشعار مرسل" : "Notification Broadcasted",
          "success"
        );
        addAuditLog("Hagar Admin", isAr ? `إرسال إشعار شامل للكل: ${newNotifTitleAr}` : `Sent site-wide notification to everyone: ${newNotifTitle}`, "owner-control", "success");
        // Clear fields
        setNewNotifTitle("");
        setNewNotifTitleAr("");
        setNewNotifMessage("");
        setNewNotifMessageAr("");
        setNewNotifType("info");
        // Reload list
        fetchSiteNotifications();
      } else {
        throw new Error(data.error || "Failed to send notification");
      }
    } catch (err: any) {
      showToast(err.message, isAr ? "خطأ في الإرسال" : "Transmission Error", "info");
    } finally {
      setIsSendingNotif(false);
    }
  };

  const handleDeleteSiteNotification = async (id: string) => {
    if (!confirm(isAr ? "هل أنت متأكد من حذف هذا الإشعار الكوني؟" : "Are you sure you want to delete this cosmic notification?")) return;
    try {
      const res = await fetch(`/api/notifications/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${authToken || localStorage.getItem("hagar_auth_token")}`
        }
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تم حذف الإشعار بنجاح من المدار." : "Notification deleted successfully from orbit.",
          isAr ? "حذف ناجح" : "Successfully Deleted",
          "success"
        );
        fetchSiteNotifications();
      } else {
        throw new Error(data.error || "Failed to delete notification");
      }
    } catch (err: any) {
      showToast(err.message, isAr ? "خطأ في الحذف" : "Deletion Error", "info");
    }
  };

  useEffect(() => {
    fetchSiteNotifications();
    // Load feedback items
    try {
      const stored = localStorage.getItem("hijr_feedbacks");
      if (stored) {
        setFeedbacks(JSON.parse(stored));
      } else {
        const defaultFeedbacks = [
          { id: "1", sender: "Ali Physics", email: "ali@hicr.space", text: isAr ? "أريد إضافة المزيد من معادلات النظرية النسبية في الآلة الحاسبة" : "I want to add more general relativity equations to the calculator", date: "2026-07-12" },
          { id: "2", sender: "Sara Cosmic", email: "sara@hicr.space", text: isAr ? "تطبيق رائع جداً! محاكي الجاذبية مبهر للغاية وسلس" : "Excellent app! The gravity simulator is incredibly immersive and smooth", date: "2026-07-11" }
        ];
        localStorage.setItem("hijr_feedbacks", JSON.stringify(defaultFeedbacks));
        setFeedbacks(defaultFeedbacks);
      }
    } catch (e) {
      console.error(e);
    }

    // Load activity audit logs
    try {
      const storedLogs = localStorage.getItem("hijr_activity_audit_logs");
      if (storedLogs) {
        setAuditLogs(JSON.parse(storedLogs));
      } else {
        const defaultLogs = [
          {
            id: "log_1",
            user: isAr ? "زائر مجهول (IP: 192.168.1.45)" : "Anonymous Visitor (IP: 192.168.1.45)",
            action: isAr ? "استخدام محاكي الجاذبية الكونية" : "Simulated Cosmic Orbit Gravity Simulation",
            module: "gravity-simulator",
            timestamp: new Date(Date.now() - 12 * 60000).toISOString(),
            status: "success"
          },
          {
            id: "log_2",
            user: "Sara Cosmic (sara@hicr.space)",
            action: isAr ? "إرسال مقترح / تعليق بناء" : "Submitted feedback suggestion",
            module: "feedback",
            timestamp: new Date(Date.now() - 35 * 60000).toISOString(),
            status: "success"
          },
          {
            id: "log_3",
            user: "Ali Physics (ali@hicr.space)",
            action: isAr ? "حساب معادلة تكافؤ الكتلة والطاقة (E=mc²)" : "Solved Mass-Energy Equivalence Calculator (E=mc²)",
            module: "calculator",
            timestamp: new Date(Date.now() - 62 * 60000).toISOString(),
            status: "success"
          },
          {
            id: "log_4",
            user: isAr ? "عضو مسجل (ID: 4821)" : "Registered Member (ID: 4821)",
            action: isAr ? "الحصول على مكافأة نقرة إعلان عالية العائد" : "Earned High CPC advertisement click reward",
            module: "monetize",
            timestamp: new Date(Date.now() - 110 * 60000).toISOString(),
            status: "success"
          },
          {
            id: "log_5",
            user: isAr ? "زائر مجهول (IP: 172.16.2.190)" : "Anonymous Visitor (IP: 172.16.2.190)",
            action: isAr ? "محاولة فاشلة لفك تشفير الخزنة الرقمية" : "Failed attempt to bypass digital secure vault",
            module: "vault",
            timestamp: new Date(Date.now() - 185 * 60000).toISOString(),
            status: "warning"
          },
          {
            id: "log_6",
            user: "Hagar Admin",
            action: isAr ? "تعديل قيم الإعلانات وCPM لـ $45.00" : "Adjusted CPC and CPM ad rate properties to $45.00",
            module: "owner-control",
            timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
            status: "info"
          }
        ];
        localStorage.setItem("hijr_activity_audit_logs", JSON.stringify(defaultLogs));
        setAuditLogs(defaultLogs);
      }
    } catch (e) {
      console.error(e);
    }

    const handleExternalLog = (e: Event) => {
      const customEv = e as CustomEvent;
      if (customEv && customEv.detail) {
        const { user, action, module, status } = customEv.detail;
        addAuditLog(user || "Guest", action || "Interacted", module || "system", status || "info");
      }
    };
    window.addEventListener("hijr_activity_logged", handleExternalLog);

    // Fetch newsletter subscribers initially
    fetchSubscribers();
    fetchSchedules();
    fetchUsersList();
    fetchServerLogs();

    // Interval to simulate dynamic server statistics
    const statInterval = setInterval(() => {
      setServerLoad(Math.floor(20 + Math.random() * 15));
      setSimulatedUsers(prev => prev + (Math.random() > 0.6 ? 1 : 0));
      setCosmicClicks(prev => prev + Math.floor(Math.random() * 3));
    }, 4000);

    return () => {
      clearInterval(statInterval);
      window.removeEventListener("hijr_activity_logged", handleExternalLog);
    };
  }, [isAr]);

  const fetchSubscribers = async () => {
    setSubscribersLoading(true);
    try {
      const res = await fetch("/api/newsletter/subscribers", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("hagar_token") || ""}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setSubscribers(data);
      }
    } catch (err) {
      console.error("Error fetching subscribers:", err);
    } finally {
      setSubscribersLoading(false);
    }
  };

  const deleteSubscriber = async (id: string) => {
    try {
      const res = await fetch(`/api/newsletter/subscribers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("hagar_token") || ""}`
        }
      });
      if (res.ok) {
        setSubscribers(prev => prev.filter(s => s.id !== id));
        showToast(
          isAr ? "تم حذف وإلغاء الاشتراك بنجاح." : "Subscriber removed successfully.",
          isAr ? "تم الحذف" : "Removed",
          "success"
        );
        addAuditLog("Hagar Admin", isAr ? `حذف وإلغاء اشتراك بريد إلكتروني (ID: ${id})` : `Deleted newsletter subscriber (ID: ${id})`, "owner-control", "info");
      }
    } catch (err) {
      console.error("Error deleting subscriber:", err);
    }
  };

  const handleAddSubscriberDirectly = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubEmail.trim()) return;
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: newSubEmail.trim() })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تمت إضافة المشترك بنجاح!" : "Subscriber added successfully!",
          isAr ? "تمت الإضافة" : "Added",
          "success"
        );
        setNewSubEmail("");
        fetchSubscribers();
      } else {
        showToast(isAr ? data.error : data.en, isAr ? "تنبيه" : "Notice", "info");
      }
    } catch (err) {
      console.error("Error adding subscriber:", err);
    }
  };

  const fetchSchedules = async () => {
    setSchedulesLoading(true);
    try {
      const res = await fetch("/api/maintenance/schedules", {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("hagar_auth_token") || ""}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setSchedules(data);
      }
    } catch (err) {
      console.error("Error fetching schedules:", err);
    } finally {
      setSchedulesLoading(false);
    }
  };

  const handleAddSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/maintenance/schedules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("hagar_auth_token") || ""}`
        },
        body: JSON.stringify({
          taskType: newSchedTaskType,
          time: newSchedTime,
          days: newSchedDays,
          active: true
        })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? "تمت إضافة مهمة الصيانة المجدولة بنجاح!" : "Maintenance schedule added successfully!",
          isAr ? "تمت الإضافة" : "Added",
          "success"
        );
        fetchSchedules();
        addAuditLog("Hagar Admin", isAr ? `أضاف مهمة صيانة مجدولة جديدة (${newSchedTaskType} في الساعة ${newSchedTime})` : `Added new maintenance schedule (${newSchedTaskType} at ${newSchedTime})`, "owner-control", "info");
      } else {
        showToast(isAr ? data.error : data.en, isAr ? "تنبيه" : "Notice", "info");
      }
    } catch (err) {
      console.error("Error adding schedule:", err);
    }
  };

  const deleteSchedule = async (id: string) => {
    try {
      const res = await fetch(`/api/maintenance/schedules/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("hagar_auth_token") || ""}`
        }
      });
      if (res.ok) {
        setSchedules(prev => prev.filter(s => s.id !== id));
        showToast(
          isAr ? "تم حذف مهمة الصيانة المجدولة بنجاح." : "Maintenance schedule removed successfully.",
          isAr ? "تم الحذف" : "Removed",
          "success"
        );
        addAuditLog("Hagar Admin", isAr ? `حذف مهمة صيانة مجدولة (ID: ${id})` : `Deleted maintenance schedule (ID: ${id})`, "owner-control", "info");
      }
    } catch (err) {
      console.error("Error deleting schedule:", err);
    }
  };

  const toggleScheduleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/maintenance/schedules/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("hagar_auth_token") || ""}`
        },
        body: JSON.stringify({ active: !currentActive })
      });
      if (res.ok) {
        setSchedules(prev => prev.map(s => s.id === id ? { ...s, active: !currentActive } : s));
        showToast(
          isAr ? "تم تغيير حالة تفعيل مهمة الصيانة بنجاح." : "Schedule activation toggled successfully.",
          isAr ? "تم التحديث" : "Updated",
          "success"
        );
        addAuditLog("Hagar Admin", isAr ? `تغيير حالة تفعيل مهمة صيانة (ID: ${id})` : `Toggled activation of maintenance schedule (ID: ${id})`, "owner-control", "info");
      }
    } catch (err) {
      console.error("Error toggling schedule:", err);
    }
  };

  const handleManualTrigger = async (taskType: string) => {
    setTriggeringManualTask(taskType);
    try {
      const res = await fetch("/api/maintenance/trigger", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("hagar_auth_token") || ""}`
        },
        body: JSON.stringify({ taskType })
      });
      const data = await res.json();
      if (res.ok) {
        showToast(
          isAr ? data.message : data.en,
          isAr ? "اكتمل بنجاح" : "Triggered Successfully",
          "success"
        );
        addAuditLog("Hagar Admin", isAr ? `تشغيل فوري يدوي لمهمة صيانة (${taskType})` : `Manually triggered maintenance task (${taskType})`, "owner-control", "info");
      }
    } catch (err) {
      console.error("Error triggering manual task:", err);
    } finally {
      setTriggeringManualTask(null);
    }
  };

  // Save specific settings functions
  const saveAdSettings = () => {
    localStorage.setItem("hijr_cpc_rate", cpcRate.toString());
    localStorage.setItem("hijr_cpm_rate", cpmRate.toString());
    localStorage.setItem("hijr_click_reward", clickReward.toString());
    window.dispatchEvent(new Event("hijr_ad_settings_changed"));
    addAuditLog("Hagar Admin", isAr ? "تحديث قيم الإعلانات و الـ CPC وعائد النقرة" : "Updated ad CPC rate, CPM values, and click rewards", "owner-control", "success");
    showToast(
      isAr ? "تم تحديث وحفظ قيم الإعلانات وCPM وCPC الكونية بنجاح!" : "Cosmic Ads, CPM, and CPC settings updated and synced successfully!",
      isAr ? "مزامنة أرباح الإعلانات" : "Ad Monetization Synced",
      "success"
    );
  };

  const savePhysicsSettings = () => {
    localStorage.setItem("hijr_speed_of_light", speedOfLight.toString());
    localStorage.setItem("hijr_gravity_g", gravityG.toString());
    window.dispatchEvent(new Event("hijr_physics_constants_changed"));
    addAuditLog("Hagar Admin", isAr ? `تعديل قيم ثوابت الكون الطبيعية (الجاذبية: ${gravityG})` : `Modified physical constants (Gravity G: ${gravityG})`, "owner-control", "success");
    showToast(
      isAr ? "تم تغيير ثوابت الكون والفيزياء الكونية بنجاح!" : "Universal physical constants overridden successfully!",
      isAr ? "تغيير ثوابت الطبيعة" : "Physics Overridden",
      "success"
    );
  };

  const saveAnnouncementText = () => {
    localStorage.setItem("hijr_announcement", announcementText);
    window.dispatchEvent(new Event("hijr_announcement_changed"));
    addAuditLog("Hagar Admin", isAr ? "تعديل نص الإعلان الكوني الشامل المثبت" : "Changed global cosmic header announcement text", "owner-control", "info");
    showToast(
      isAr ? "تم بث وحفظ الإعلان الكوني للمالك بنجاح!" : "Cosmic Owner Broadcast Announcement saved and published!",
      isAr ? "بث إعلان كوني" : "Broadcast Success",
      "success"
    );
  };

  const saveCustomFact = () => {
    if (customFactTitle && customFactDesc) {
      localStorage.setItem("hijr_custom_fact_title", customFactTitle);
      localStorage.setItem("hijr_custom_fact_desc", customFactDesc);
    } else {
      localStorage.removeItem("hijr_custom_fact_title");
      localStorage.removeItem("hijr_custom_fact_desc");
    }
    window.dispatchEvent(new Event("hijr_daily_fact_changed"));
    addAuditLog("Hagar Admin", isAr ? "تخصيص الحقيقة الفيزيائية اليومية" : "Overrode daily physics fact with custom text", "owner-control", "success");
    showToast(
      isAr ? "تم تحديث الحقيقة الفيزيائية المخصصة لليوم بنجاح!" : "Custom Physics Fact of the Day modified successfully!",
      isAr ? "تحديث الحقيقة المخصصة" : "Fact of the Day Saved",
      "success"
    );
  };

  const resetAllCustomFacts = () => {
    setCustomFactTitle("");
    setCustomFactDesc("");
    localStorage.removeItem("hijr_custom_fact_title");
    localStorage.removeItem("hijr_custom_fact_desc");
    window.dispatchEvent(new Event("hijr_daily_fact_changed"));
    addAuditLog("Hagar Admin", isAr ? "إعادة ضبط حقائق الفيزياء لليوم إلى الافتراضي" : "Reset daily physics facts to catalog default", "owner-control", "info");
    showToast(
      isAr ? "تم مسح التخصيص والعودة للحقائق الكونية التلقائية." : "Custom overrides cleared. Returning to automatic celestial facts.",
      isAr ? "تمت إعادة التهيئة" : "Reset Complete",
      "info"
    );
  };

  const injectUserStats = () => {
    try {
      localStorage.setItem("hagar_custom_xp", userXp.toString());
      localStorage.setItem("hagar_simulated_balance", userWallet.toFixed(2));
      window.dispatchEvent(new Event("hagar_stats_updated"));
      addAuditLog("Hagar Admin", isAr ? `حقن إحصائيات المستوى الحالي ورصيد المحفظة الكونية لـ $${userWallet}` : `Injected user level XP and custom simulated balance to $${userWallet}`, "owner-control", "success");
      showToast(
        isAr ? `تم تعديل إحصائيات المستوى الحالي والعملة الكونية إلى $${userWallet}` : `User level stats and wallet currency updated to $${userWallet}`,
        isAr ? "تحديث ميزانية الحساب" : "User Stats Modified",
        "success"
      );
    } catch (err) {
      console.error(err);
    }
  };

  const unlockAllAchievements = () => {
    try {
      localStorage.setItem("hagar_force_achievements", "true");
      window.dispatchEvent(new Event("hagar_achievements_updated"));
      addAuditLog("Hagar Admin", isAr ? "تجاوز الأختام الكونية وفتح كافة الإنجازات" : "Force-unlocked all system achievements & milestones", "owner-control", "success");
      showToast(
        isAr ? "تم كسر تشفير جميع الإنجازات الكونية وفتحها بالكامل!" : "Quantum seal bypassed. All achievements force-unlocked!",
        isAr ? "كسر الأختام الكونية" : "All Unlocked",
        "success"
      );
    } catch (e) {
      console.error(e);
    }
  };

  const deleteFeedback = (id: string) => {
    const updated = feedbacks.filter(f => f.id !== id);
    setFeedbacks(updated);
    localStorage.setItem("hijr_feedbacks", JSON.stringify(updated));
    addAuditLog("Hagar Admin", isAr ? `حذف وتطهير مقترح الزائر بنجاح (معرف: ${id})` : `Purged visitor feedback submission item (ID: ${id})`, "owner-control", "info");
    showToast(
      isAr ? "تم مسح المقترح وتطهير كتلته المادية!" : "Feedback item successfully deleted and purified!",
      isAr ? "مسح المقترح" : "Feedback Removed",
      "info"
    );
  };

  const handleGlobalBroadcast = () => {
    if (!broadcastMessage.trim()) {
      showToast(
        isAr ? "يرجى كتابة نص البث الكوني أولاً!" : "Please write a broadcast message first!",
        isAr ? "حقل فارغ" : "Empty Message",
        "info"
      );
      return;
    }
    localStorage.setItem("hijr_global_broadcast", broadcastMessage);
    window.dispatchEvent(new Event("hijr_global_broadcast_changed"));
    addAuditLog("Hagar Admin", isAr ? `إطلاق بث كوني مباشر عاجل لجميع المتواجدين` : `Transmitted global live transmission broadcast alert`, "owner-control", "info");
    showToast(
      isAr ? "تم إرسال البث الكوني الشامل وتحديثه بنجاح!" : "Global broadcast sent and updated successfully across the space!",
      isAr ? "بث كوني شامل" : "Global Broadcast Sent",
      "success"
    );
  };

  const handleClearCache = () => {
    try {
      // Clear specific cache keys
      const keysToRemove = [
        "hijr_cpc_rate",
        "hijr_cpm_rate",
        "hijr_click_reward",
        "hijr_speed_of_light",
        "hijr_gravity_g",
        "hijr_custom_fact_title",
        "hijr_custom_fact_desc",
        "hijr_feedbacks",
        "hagar_custom_xp",
        "hagar_simulated_balance",
        "hagar_force_achievements",
        "hijr_global_broadcast"
      ];
      keysToRemove.forEach(k => localStorage.removeItem(k));
      
      // Reset component states to defaults
      setCpcRate(0.85);
      setCpmRate(45.00);
      setClickReward(2.50);
      setSpeedOfLight(299792458);
      setGravityG(6.674);
      setCustomFactTitle("");
      setCustomFactDesc("");
      setBroadcastMessage("");
      
      // Dispatch events to sync rest of components
      window.dispatchEvent(new Event("hijr_ad_settings_changed"));
      window.dispatchEvent(new Event("hijr_physics_constants_changed"));
      window.dispatchEvent(new Event("hijr_daily_fact_changed"));
      window.dispatchEvent(new Event("hagar_stats_updated"));
      window.dispatchEvent(new Event("hagar_achievements_updated"));
      window.dispatchEvent(new Event("hijr_global_broadcast_changed"));
      
      addAuditLog("Hagar Admin", isAr ? "تطهير ذاكرة التخزين الكونية المؤقتة وإعادة ضبط قيم النظام" : "Purged cosmos storage cache and restored initial standard parameters", "owner-control", "warning");

      showToast(
        isAr ? "تم تطهير ذاكرة التخزين المؤقت الكونية وإعادة ضبط جميع المعايير التلقائية!" : "Celestial system cache purged and all values reverted to default!",
        isAr ? "تطهير الكاش بنجاح" : "System Cache Purged",
        "success"
      );
    } catch (err) {
      console.error(err);
      showToast(
        isAr ? "حدث خطأ أثناء تطهير الكاش" : "Error purging cache",
        isAr ? "فشل التطهير" : "Purge Failed",
        "info"
      );
    }
  };

  const simulateUserActivity = () => {
    const modules = ["gravity-simulator", "calculator", "feedback", "monetize", "vault", "academics"];
    const moduleActionsAr: any = {
      "gravity-simulator": [
        "أطلق مداراً مستقراً جديداً حول نجم زائف",
        "حسب تمدد الزمن الثقالي بالقرب من أفق الحدث",
        "عدّل ثابت الجاذبية الكوني لاختبار مدارات بديلة"
      ],
      "calculator": [
        "قام بحساب تردد العتبة للتأثير الكهروضوئي",
        "حسب طول موجة دي برولي لإلكترون متسارع",
        "حسب القوة الكهرومغناطيسية الكلية لجسيمات مشحونة"
      ],
      "feedback": [
        "كتب فكرة علمية ملهمة لتحسين جودة الفيديوهات",
        "أرسل تقييماً إيجابياً ممتزاً لفضاء حجر الفيزيائي"
      ],
      "monetize": [
        "تفاعل مع إعلان تعليمي عالي الأرباح لدعم القناة",
        "تصفح الرعاية الرسمية لشريك الإعلانات الكونية"
      ],
      "vault": [
        "حل لغز ميكانيكا الكم بنجاح لفتح الخزنة الكونية",
        "قام بتوثيق حزمة البيانات المشفرة باستخدام مفتاح هولوغرافي"
      ],
      "academics": [
        "أكمل اختبار الفيزياء النووية وحصل على العلامة الكاملة",
        "بدأ دراسة كورس تبسيط علم الميكانيكا المتقدم"
      ]
    };
    const moduleActionsEn: any = {
      "gravity-simulator": [
        "Launched a stable orbital trajectory around an active quasar",
        "Calculated gravitational time dilation near the event horizon",
        "Adjusted gravity factor G to simulate hypothetical solar systems"
      ],
      "calculator": [
        "Calculated threshold frequency for the photoelectric effect",
        "Derived de Broglie wavelength for an accelerated electron",
        "Calculated total electromagnetic force on charged particles"
      ],
      "feedback": [
        "Wrote an inspiring content roadmap suggestion to aid renderers",
        "Submitted a high-quality feedback review rating the site 5-stars"
      ],
      "monetize": [
        "Interacted with a high-value educational ad to support creators",
        "Viewed exclusive global sponsor listing on the dashboard"
      ],
      "vault": [
        "Deciphered quantum spin riddle and unlocked the secure vault",
        "Sealed encrypted workspace configuration utilizing custom keys"
      ],
      "academics": [
        "Completed Nuclear Astrophysics exam with maximum score",
        "Commenced active study on advanced classical mechanics masterclass"
      ]
    };

    const users = [
      "Amr Astro", "Fatima Quantum", "Youssef Gravity", "Sara Cosmic",
      "Khaled Relativity", "Nour Laser", "Mariam Entropy", "Omar Boson"
    ];

    const randomModule = modules[Math.floor(Math.random() * modules.length)];
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const actionsListAr = moduleActionsAr[randomModule];
    const actionsListEn = moduleActionsEn[randomModule];
    
    const randomAction = isAr 
      ? actionsListAr[Math.floor(Math.random() * actionsListAr.length)]
      : actionsListEn[Math.floor(Math.random() * actionsListEn.length)];

    const statuses: Array<"success" | "warning" | "info"> = ["success", "info"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    addAuditLog(randomUser, randomAction, randomModule, randomStatus);
    
    showToast(
      isAr ? `نشاط محاكاة جديد تم تسجيله لـ ${randomUser}!` : `Simulated activity recorded for ${randomUser}!`,
      isAr ? "نشاط محاكي كوني" : "Simulated Event Logged",
      "success"
    );
  };

  const clearAuditLogs = () => {
    localStorage.removeItem("hijr_activity_audit_logs");
    setAuditLogs([]);
    showToast(
      isAr ? "تم إخلاء وتصفير سجل تدقيق النشاط بالكامل!" : "Activity Audit Log purged completely!",
      isAr ? "تصفير السجل" : "Log Cleared",
      "info"
    );
  };

  // Real-time Suspicious Activity Detection Engine
  const suspiciousUsers = useMemo(() => {
    // Collect unified unique logs
    const uniqueLogsMap = new Map();
    serverLogs.forEach(l => { if (l && l.id) uniqueLogsMap.set(l.id, l); });
    auditLogs.forEach(l => { if (l && l.id && !uniqueLogsMap.has(l.id)) uniqueLogsMap.set(l.id, l); });
    const logs = Array.from(uniqueLogsMap.values());

    // Group timestamps by user email
    const userLogsMap: { [email: string]: number[] } = {};
    logs.forEach(log => {
      const email = (log.user || log.userEmail || "anonymous@hagar.physics").trim().toLowerCase();
      if (!email) return;
      let timeMs = 0;
      try {
        timeMs = new Date(log.timestamp).getTime();
      } catch (e) {
        return;
      }
      if (isNaN(timeMs)) return;

      if (!userLogsMap[email]) {
        userLogsMap[email] = [];
      }
      userLogsMap[email].push(timeMs);
    });

    const detected: Array<{
      email: string;
      peakCount: number;
      windowSeconds: number;
      lastActionAt: number;
      actions: any[];
      isBanned: boolean;
      userId: string | null;
    }> = [];

    const limit = suspiciousActionLimit || 8;
    const windowMs = (suspiciousTimeWindow || 3) * 60 * 1000;

    Object.entries(userLogsMap).forEach(([email, timestamps]) => {
      // Exclude dismissed users or the admin itself to avoid annoying warnings
      if (dismissedSuspiciousEmails.includes(email)) return;
      if (email === "hagar admin" || email === "h.o.s.a19885@gmail.com") return;

      // Sort timestamps ascending
      timestamps.sort((a, b) => a - b);

      let maxCountInWindow = 0;

      // Sliding window
      for (let i = 0; i < timestamps.length; i++) {
        let count = 0;
        const startVal = timestamps[i];
        for (let j = i; j < timestamps.length; j++) {
          if (timestamps[j] - startVal <= windowMs) {
            count++;
          } else {
            break;
          }
        }
        if (count > maxCountInWindow) {
          maxCountInWindow = count;
        }
      }

      if (maxCountInWindow >= limit) {
        // Find user details in usersList
        const matchedUser = usersList.find(u => (u.email || "").trim().toLowerCase() === email);
        const isBanned = matchedUser ? !!matchedUser.isBanned : false;
        const userId = matchedUser ? matchedUser.id : null;

        // Fetch their 5 most recent activities
        const userSpecificLogs = logs
          .filter(l => (l.user || l.userEmail || "anonymous@hagar.physics").trim().toLowerCase() === email)
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        detected.push({
          email,
          peakCount: maxCountInWindow,
          windowSeconds: suspiciousTimeWindow * 60,
          lastActionAt: timestamps[timestamps.length - 1],
          actions: userSpecificLogs.slice(0, 5),
          isBanned,
          userId
        });
      }
    });

    return detected;
  }, [serverLogs, auditLogs, suspiciousActionLimit, suspiciousTimeWindow, dismissedSuspiciousEmails, usersList]);

  const prepareChartData = () => {
    const days = 7;
    const dataMap: { [key: string]: { date: string; dateLabel: string; logins: number; activities: number } } = {};
    
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dateLabel = d.toLocaleDateString(isAr ? "ar-EG" : "en-US", { month: "short", day: "numeric" });
      dataMap[dateStr] = {
        date: dateStr,
        dateLabel,
        logins: 0,
        activities: 0
      };
    }

    if (serverLogs && serverLogs.length > 0) {
      serverLogs.forEach(log => {
        try {
          const logDateStr = new Date(log.timestamp).toISOString().split('T')[0];
          if (dataMap[logDateStr]) {
            dataMap[logDateStr].activities += 1;
            const isLogin = log.module === "auth" && (
              (log.action || "").includes("تسجيل الدخول") || 
              (log.action || "").toLowerCase().includes("log") || 
              (log.action || "").toLowerCase().includes("sign")
            );
            if (isLogin) {
              dataMap[logDateStr].logins += 1;
            }
          }
        } catch (err) {
          // safe check
        }
      });
    }

    const sortedData = Object.values(dataMap).sort((a, b) => a.date.localeCompare(b.date));
    
    // Add fallback realistic metrics if server data has zero activities
    const totalActivities = sortedData.reduce((sum, item) => sum + item.activities, 0);
    if (totalActivities === 0) {
      const baseLogins = [14, 21, 18, 29, 36, 31, 42];
      const baseActivities = [52, 74, 63, 105, 134, 118, 156];
      sortedData.forEach((item, index) => {
        item.logins = baseLogins[index % baseLogins.length];
        item.activities = baseActivities[index % baseActivities.length];
      });
    }

    return sortedData;
  };

  return (
    <div className="space-y-8 animate-fade-in text-right" dir={isAr ? "rtl" : "ltr"}>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="text-right">
          <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2.5 justify-start">
            <Shield className="w-6 h-6 text-indigo-400 animate-pulse shrink-0" />
            <span>{isAr ? "مركز تحكم المالك والقيادة الكونية" : "Owner & Cosmic Mission Control Center"}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isAr 
              ? "بوابة الإدارة المتقدمة والتحكم المطلق بجميع معايير، ثوابت، وإعلانات موقع فضاء حِجر." 
              : "Advanced administrative portal giving absolute override controls over parameters, physics, and monetizations."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {suspiciousUsers.length > 0 && (
            <div className="flex items-center gap-2 bg-rose-950/60 px-3.5 py-1.5 rounded-xl border border-rose-500/30 animate-pulse text-rose-400">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-mono font-bold">
                {isAr ? `تنبيه أمني: ${suspiciousUsers.length} مشبوه` : `SECURITY ALERT: ${suspiciousUsers.length} SUSPICIOUS`}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 bg-indigo-950/40 px-3.5 py-1.5 rounded-xl border border-indigo-500/20">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-emerald-400 font-bold">
              {isAr ? "نظام المالك نشط" : "Owner System: ACTIVE"}
            </span>
          </div>
        </div>
      </div>

      {/* Real-time Suspicious Users Alert Control Center */}
      {suspiciousUsers.length > 0 && (
        <div className="bg-rose-950/20 border border-rose-500/20 rounded-2xl p-6 text-right space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-rose-500/10 pb-3">
            <div className="flex items-center gap-2.5 justify-start">
              <span className="p-1.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-lg shrink-0">
                <AlertCircle className="w-5 h-5 text-rose-400 animate-bounce" />
              </span>
              <div className="text-right">
                <h3 className="text-sm font-display font-bold text-rose-400">
                  {isAr ? "رصد نشاط برمجيات وسلوك مشبوه في البيئة!" : "Cyber Security Alert: Highly Suspicious User Rate Detected"}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {isAr 
                    ? "مستكشفون تجاوزوا الحد المسموح به للعمليات في فترة زمنية قصيرة جداً (مخاوف هجمات بوتات أو إغراق)."
                    : "Users who exceeded the action frequency threshold in a rapid window (indicates high-frequency scripts or flooding)."}
                </p>
              </div>
            </div>
            
            {/* Real-time Config Threshold Controls */}
            <div className="flex items-center gap-3 bg-slate-950/50 p-2 rounded-xl border border-slate-800 text-xs text-slate-300">
              <span className="text-[10px] text-slate-500 font-bold">{isAr ? "تعديل المعايير:" : "Tune parameters:"}</span>
              <div className="flex items-center gap-1">
                <span>{isAr ? "العمليات" : "Actions"} ≥</span>
                <input
                  type="number"
                  min="2"
                  max="100"
                  value={suspiciousActionLimit}
                  onChange={(e) => setSuspiciousActionLimit(Math.max(2, parseInt(e.target.value) || 5))}
                  className="w-12 bg-slate-900 text-white text-center py-0.5 rounded border border-slate-750 font-mono text-xs focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-1">
                <span>{isAr ? "المدة (دقائق)" : "Window (min)"}</span>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={suspiciousTimeWindow}
                  onChange={(e) => setSuspiciousTimeWindow(Math.max(1, parseInt(e.target.value) || 2))}
                  className="w-12 bg-slate-900 text-white text-center py-0.5 rounded border border-slate-750 font-mono text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Suspicious Users Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suspiciousUsers.map((su) => (
              <div key={su.email} className="bg-slate-950/40 border border-slate-850 rounded-xl p-4 space-y-3 hover:border-rose-500/20 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-right">
                    <p className="font-bold text-slate-200 text-xs select-all font-mono break-all">{su.email}</p>
                    <p className="text-[10px] text-rose-400 font-medium mt-0.5 flex items-center gap-1 justify-start">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>
                        {isAr 
                          ? `بلغ ذروته: ${su.peakCount} عملية خلال ${suspiciousTimeWindow} دقائق!` 
                          : `Spike detected: ${su.peakCount} actions within ${suspiciousTimeWindow} minutes!`}
                      </span>
                    </p>
                  </div>
                  <span className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold rounded text-[9px] uppercase tracking-wider font-mono">
                    {isAr ? "مشبوه جداً" : "SPAM TRAFFIC"}
                  </span>
                </div>

                {/* Micro List of their 3 recent actions */}
                <div className="bg-slate-900/30 p-2.5 rounded-lg border border-slate-900 text-right text-[10px] text-slate-400 space-y-1.5">
                  <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{isAr ? "آخر العمليات المسجلة:" : "Latest Actions:"}</p>
                  {su.actions.slice(0, 3).map((act, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 border-b border-slate-950/20 pb-1 last:border-0 last:pb-0 font-mono">
                      <span className="text-slate-300 font-sans truncate text-right flex-1">{act.action}</span>
                      <span className="text-slate-500 text-[9px] shrink-0">
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Quick Security Actions */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    onClick={() => {
                      setDismissedSuspiciousEmails(prev => [...prev, su.email]);
                      showToast(
                        isAr ? `تم تجاهل التنبيه لـ ${su.email}` : `Alert dismissed for ${su.email}`,
                        isAr ? "تم التجاهل" : "Dismissed",
                        "info"
                      );
                    }}
                    className="px-2 py-1 hover:bg-slate-900 text-slate-400 hover:text-slate-200 rounded text-[10px] transition-all cursor-pointer font-sans"
                  >
                    {isAr ? "تجاهل التنبيه" : "Dismiss Alert"}
                  </button>

                  <div className="flex items-center gap-1.5">
                    {/* View Logs shortcut */}
                    <button
                      onClick={() => {
                        setActiveRegistryTab("logs");
                        setLogEmailFilter(su.email);
                        setLogActionFilter("");
                        setLogModuleFilter("all");
                        setLogStatusFilter("all");
                        showToast(
                          isAr ? `تمت تصفية جدول السجلات لـ ${su.email}` : `Filtered user logs table for ${su.email}`,
                          isAr ? "بحث" : "Filter Applied",
                          "success"
                        );
                      }}
                      className="px-2.5 py-1 bg-slate-900 text-indigo-400 hover:bg-indigo-950/50 hover:text-indigo-300 border border-slate-800 rounded text-[10px] transition-all cursor-pointer font-sans"
                    >
                      {isAr ? "فحص السجلات" : "Inspect Logs"}
                    </button>

                    {/* Quick Ban or Unban button */}
                    {su.userId && (
                      <button
                        onClick={() => handleToggleBanUser(su.userId!, su.isBanned)}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                          su.isBanned
                            ? "bg-emerald-950/30 hover:bg-emerald-900/40 border-emerald-500/20 text-emerald-400"
                            : "bg-rose-950/30 hover:bg-rose-900/40 border-rose-500/20 text-rose-400"
                        }`}
                      >
                        {su.isBanned ? (isAr ? "تفعيل" : "Unban") : (isAr ? "حظر فوري" : "Instant Ban")}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid of System Telemetry */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cosmic-panel p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/10 text-indigo-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono text-slate-400">{isAr ? "حمل خوادم حِجر" : "Cosmic CPU Load"}</p>
            <h4 className="text-lg font-bold font-mono text-white">{serverLoad}%</h4>
          </div>
        </div>

        <div className="cosmic-panel p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-cyan-950/40 rounded-xl border border-cyan-500/10 text-cyan-400">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono text-slate-400">{isAr ? "إجمالي صناع المحتوى" : "Simulated Users"}</p>
            <h4 className="text-lg font-bold font-mono text-white">{simulatedUsers}</h4>
          </div>
        </div>

        <div className="cosmic-panel p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-yellow-950/40 rounded-xl border border-yellow-500/20 text-yellow-400">
            <Star className="w-5 h-5 fill-current" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono text-slate-400">{isAr ? "نقرات الإعلانات الكلية" : "Total Cosmic Clicks"}</p>
            <h4 className="text-lg font-bold font-mono text-white">{cosmicClicks}</h4>
          </div>
        </div>

        <div className="cosmic-panel p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-500/20 text-emerald-400">
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-mono text-slate-400">{isAr ? "متوسط تكلفة النقرة" : "Simulated CPC"}</p>
            <h4 className="text-lg font-bold font-mono text-white">${cpcRate.toFixed(2)}</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Ad Engine & CPM Control Panel */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>{isAr ? "إدارة نظام ومعدل أرباح الإعلانات الكونية" : "Ad Engine & Revenue Multipliers"}</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? `قيمة تكلفة النقرة الإعلانية (Simulated CPC) - حالياً: $${cpcRate.toFixed(2)}` : `CPC Ad Rate ($) - Current: $${cpcRate.toFixed(2)}`}
              </label>
              <input
                type="range"
                min="0.10"
                max="5.00"
                step="0.05"
                value={cpcRate}
                onChange={(e) => setCpcRate(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>$0.10</span>
                <span>$2.50</span>
                <span>$5.00</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? `معدل الربح لكل 1000 ظهور (Simulated CPM) - حالياً: $${cpmRate.toFixed(2)}` : `CPM Ad Rate ($) - Current: $${cpmRate.toFixed(2)}`}
              </label>
              <input
                type="range"
                min="5.00"
                max="150.00"
                step="1.00"
                value={cpmRate}
                onChange={(e) => setCpmRate(parseFloat(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>$5.00</span>
                <span>$75.00</span>
                <span>$150.00</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? `مكافأة الزوار المباشرة عند النقر (Simulated Click Reward) - حالياً: $${clickReward.toFixed(2)}` : `Direct Click Reward ($) - Current: $${clickReward.toFixed(2)}`}
              </label>
              <input
                type="number"
                step="0.1"
                value={clickReward}
                onChange={(e) => setClickReward(parseFloat(e.target.value) || 0)}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-right"
              />
            </div>

            <button
              onClick={saveAdSettings}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs font-display rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{isAr ? "حفظ وتعديل قيم الإعلانات والأرباح" : "Save and Sync Cosmic Ads Parameters"}</span>
            </button>
          </div>
        </div>

        {/* Global Announcement Marquee & Custom Daily Fact */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <Tv className="w-4 h-4 text-indigo-400" />
            <span>{isAr ? "البث الإخباري والحقائق الفيزيائية اليومية" : "News Ticker & Custom Daily Facts"}</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? "شريط الإعلانات والأخبار الكوني للمالك (يتحرك بقمة الموقع)" : "Owner's Cosmic Ticker Message (Global Marquee)"}
              </label>
              <textarea
                value={announcementText}
                onChange={(e) => setAnnouncementText(e.target.value)}
                rows={2}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-right leading-relaxed"
                placeholder={isAr ? "اكتب هنا شيئاً تود نشره في الشريط المتحرك العلوي..." : "Enter your scrolling text message here..."}
              />
              <button
                onClick={saveAnnouncementText}
                className="w-full mt-2 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs font-display rounded-xl shadow-lg transition-all cursor-pointer"
              >
                {isAr ? "تحديث وبث شريط الإعلان" : "Publish Marquee Announcement"}
              </button>
            </div>

            <div className="border-t border-slate-800/80 pt-4 space-y-3">
              <label className="block text-xs font-semibold text-indigo-400">
                {isAr ? "💡 تخصيص الحقيقة الفيزيائية الكونية لليوم" : "💡 Override Daily Cosmos Trivia Fact"}
              </label>
              
              <div className="space-y-2">
                <input
                  type="text"
                  value={customFactTitle}
                  onChange={(e) => setCustomFactTitle(e.target.value)}
                  className="w-full bg-slate-900/60 text-slate-100 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-right"
                  placeholder={isAr ? "عنوان الحقيقة الفيزيائية المخصصة اليوم..." : "Fact title today..."}
                />
                <textarea
                  value={customFactDesc}
                  onChange={(e) => setCustomFactDesc(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-900/60 text-slate-100 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-right leading-relaxed"
                  placeholder={isAr ? "تفاصيل الحقيقة الفيزيائية وكيف تؤثر على صناع المحتوى..." : "Fact details and how it empowers physics content creators..."}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={saveCustomFact}
                  className="flex-1 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs font-display rounded-xl shadow-md transition-all cursor-pointer"
                >
                  {isAr ? "تحديث حقيقة اليوم" : "Save Custom Fact"}
                </button>
                <button
                  onClick={resetAllCustomFacts}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 text-xs font-semibold transition-all cursor-pointer"
                >
                  {isAr ? "مسح الاستبدال" : "Reset Overrides"}
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Global Physics Override sandbox */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <Settings className="w-4 h-4 text-cyan-400" />
            <span>{isAr ? "إعدادات حقل محاكاة الفيزياء وثوابت الطبيعة" : "Physics Sandbox Overrides & Cosmic Constants"}</span>
          </h3>

          <div className="space-y-4 text-right">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {isAr ? "ثابت سرعة الضوء المطلق (c) بالمتر لكل ثانية" : "Absolute Speed of Light Constant (c) in m/s"}
              </label>
              <input
                type="number"
                value={speedOfLight}
                onChange={(e) => setSpeedOfLight(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-right"
              />
              <p className="text-[10px] text-slate-500 mt-1">
                {isAr ? "يؤثر هذا مباشرة على معايير نسبية أينشتاين في الآلة الحاسبة وصانع الفيديوهات." : "This directly calibrates equations inside relativity calculator and script structures."}
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {isAr ? "ثابت الجاذبية العام للكون (G)" : "Universal Gravitational Constant (G)"}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-500">x 10⁻¹¹ m³ kg⁻¹ s⁻²</span>
                <input
                  type="number"
                  step="0.001"
                  value={gravityG}
                  onChange={(e) => setGravityG(parseFloat(e.target.value) || 0)}
                  className="flex-1 bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-right"
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                {isAr ? "يتحكم في قوة المدارات والجاذبية في محاكي الجاذبية الكوني ولعبة مدارات الثقوب السوداء!" : "Directly dictates orbit loops and mass pull within gravity simulators and game orbits!"}
              </p>
            </div>

            <button
              onClick={savePhysicsSettings}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs font-display rounded-xl shadow-lg transition-all cursor-pointer"
            >
              {isAr ? "تحديث ثوابت المدارات والفيزياء" : "Recalibrate Universe Constant Matrix"}
            </button>
          </div>
        </div>

        {/* User Stats Control / Wallet hack & Achievements */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>{isAr ? "إدارة وتعديل إحصائيات صناع المحتوى والمنشئ" : "User Stats Injector & Achievement Bypass"}</span>
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {isAr ? "تعديل رصيد المحفظة الحالي ($)" : "Set Wallet Balance ($)"}
                </label>
                <input
                  type="number"
                  step="5.0"
                  value={userWallet}
                  onChange={(e) => setUserWallet(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-right"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  {isAr ? "تعديل نقاط الخبرة (XP)" : "Set Creator XP"}
                </label>
                <input
                  type="number"
                  step="100"
                  value={userXp}
                  onChange={(e) => setUserXp(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-right"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={injectUserStats}
                className="py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs font-display rounded-xl shadow-md transition-all cursor-pointer"
              >
                {isAr ? "تطبيق وحقن الإحصائيات فورا" : "Inject Statistics Now"}
              </button>

              <button
                onClick={unlockAllAchievements}
                className="py-2.5 bg-indigo-950 hover:bg-indigo-900 text-indigo-300 rounded-xl border border-indigo-500/20 text-xs font-semibold hover:text-white transition-all cursor-pointer"
              >
                {isAr ? "🔓 فتح وكسر قفل كل الإنجازات" : "🔓 Bypass and Unlock Achievements"}
              </button>
            </div>

            <div className="p-3 bg-indigo-950/20 rounded-xl border border-indigo-500/10 text-[10px] text-slate-400 leading-relaxed font-sans text-right">
              {isAr 
                ? "💡 تتيح هذه اللوحة للمطور أو المالك تجربة واختبار نظام المستويات، شراء الترقيات، وتجربة عروض الأكاديمية والمحفظة بكفاءة عالية وبشكل مباشر." 
                : "💡 This enables the admin to immediately test pricing mechanisms, upgrade unlocks, and verify user academy reward pathways."}
            </div>
          </div>
        </div>

      </div>

      {/* NEW: Master Communications and Cache Performance Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Global Broadcast Communications */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>{isAr ? "البث الكوني المباشر الشامل" : "Global Broadcast & Live Transmission"}</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {isAr ? "نص رسالة البث الكوني المباشر (تظهر فوراً لجميع الزوار)" : "Global Broadcast Live Alert Message (Instantly pops up for everyone)"}
              </label>
              <textarea
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                rows={3}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-right leading-relaxed"
                placeholder={isAr ? "اكتب هنا رسالة البث الكوني الشامل العاجلة..." : "Enter your urgent live broadcast warning or notification..."}
              />
            </div>

            <button
              onClick={handleGlobalBroadcast}
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs font-display rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Radio className="w-4 h-4 text-white" />
              <span>{isAr ? "إطلاق البث الكوني المباشر للكل" : "Transmit Global Live Broadcast"}</span>
            </button>

            <div className="p-3 bg-rose-950/10 rounded-xl border border-rose-500/10 text-[10px] text-slate-400 leading-relaxed font-sans text-right">
              {isAr 
                ? "💡 عند بث الرسالة، ستظهر لجميع صناع المحتوى كبطاقة عائمة تفاعلية أسفل الشاشة مع تحديث فوري دون الحاجة لتحديث الصفحة." 
                : "💡 Sending a broadcast will immediately pop up an elegant interactive alert card on the screens of all connected content creators."}
            </div>
          </div>
        </div>

        {/* Clear Site Cache & System Purification */}
        <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
          <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
            <Database className="w-4 h-4 text-cyan-400" />
            <span>{isAr ? "تطهير وإعادة تهيئة الذاكرة المؤقتة" : "Celestial Cache Purification & Reset"}</span>
          </h3>

          <div className="space-y-4">
            <p className="text-xs text-slate-300 leading-relaxed text-right">
              {isAr 
                ? "هل ترغب في إعادة النظام الكوني إلى حالته الفطرية الأولى؟ ستقوم هذه الأداة بمسح وتطهير جميع قيم الكاش الكونية، الإحصائيات الوهمية، والأرباح وعائدات الإعلانات، وإعادة تعيين ثوابت الفيزياء الكونية إلى قيمها الحقيقية الافتراضية مع الحفاظ على تسجيل دخولك الإداري بأمان."
                : "Want to restore the cosmos parameters to their primordial state? This tool purges simulated ad stats, custom daily facts, overrides, and modified physical constants to system defaults while keeping your session logged in."}
            </p>

            <button
              onClick={handleClearCache}
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs font-display rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-slate-950" />
              <span>{isAr ? "تطهير كاش النظام والعودة للافتراضي" : "Purge Site Cache & Restore Defaults"}</span>
            </button>

            <div className="p-3 bg-cyan-950/10 rounded-xl border border-cyan-500/10 text-[10px] text-slate-400 leading-relaxed font-sans text-right">
              {isAr 
                ? "💡 بعد مسح الذاكرة المؤقتة، سيتم تلقائياً تحديث جميع النوافذ المفتوحة للتأكد من استخدام المعطيات الكونية النظيفة." 
                : "💡 Reverting system cache instantly triggers reactive updates across all views to guarantee flawless physics calculations."}
            </div>
          </div>
        </div>

      </div>

      {/* NEW: Site-wide Notifications Section */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
          <Bell className="w-4 h-4 text-indigo-400 animate-bounce" />
          <span>{isAr ? "إرسال وبث إشعارات شاملة لجميع مستخدمي الموقع" : "Broadcast Site-Wide Notifications"}</span>
        </h3>

        <form onSubmit={handleSendSiteNotification} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 text-right">
                {isAr ? "عنوان الإشعار باللغة العربية" : "Notification Title (Arabic)"}
              </label>
              <input
                type="text"
                value={newNotifTitleAr}
                onChange={(e) => setNewNotifTitleAr(e.target.value)}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-right"
                placeholder={isAr ? "مثال: تحديث أمني جديد للمسرع" : "e.g., New security update"}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 text-left">
                {isAr ? "عنوان الإشعار باللغة الإنجليزية" : "Notification Title (English)"}
              </label>
              <input
                type="text"
                value={newNotifTitle}
                onChange={(e) => setNewNotifTitle(e.target.value)}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-left"
                placeholder={isAr ? "مثال: New Physics Course Launched" : "e.g., New Course Launched"}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 text-right">
                {isAr ? "محتوى الإشعار باللغة العربية" : "Notification Message (Arabic)"}
              </label>
              <textarea
                value={newNotifMessageAr}
                onChange={(e) => setNewNotifMessageAr(e.target.value)}
                rows={3}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-right leading-relaxed"
                placeholder={isAr ? "اكتب تفاصيل الإشعار باللغة العربية هنا..." : "Arabic details..."}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 text-left">
                {isAr ? "محتوى الإشعار باللغة الإنجليزية" : "Notification Message (English)"}
              </label>
              <textarea
                value={newNotifMessage}
                onChange={(e) => setNewNotifMessage(e.target.value)}
                rows={3}
                className="w-full bg-slate-900/60 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs text-left leading-relaxed"
                placeholder={isAr ? "Write notification details in English here..." : "English details..."}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 self-start">
              <span className="text-xs font-semibold text-slate-300">
                {isAr ? "نوع التنبيه:" : "Alert Type:"}
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { id: "info", labelAr: "معلومات", labelEn: "Info" },
                  { id: "success", labelAr: "نجاح كوني", labelEn: "Success" },
                  { id: "warning", labelAr: "تحذير طاقة", labelEn: "Warning" },
                  { id: "alert", labelAr: "إنذار عاجل", labelEn: "Critical Alert" }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setNewNotifType(t.id)}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                      newNotifType === t.id
                        ? "bg-indigo-600 border-indigo-500 text-white"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isAr ? t.labelAr : t.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSendingNotif}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 disabled:opacity-50 text-white font-bold text-xs font-display rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer self-end w-full sm:w-auto"
            >
              {isSendingNotif ? (
                <RefreshCw className="w-4 h-4 text-white animate-spin" />
              ) : (
                <Bell className="w-4 h-4 text-white" />
              )}
              <span>{isAr ? "إرسال وبث الإشعار للجميع" : "Transmit & Broadcast Notification"}</span>
            </button>
          </div>
        </form>

        {/* Existing Notifications History */}
        <div className="space-y-4 pt-4 border-t border-slate-900">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-right">
            {isAr ? "سجل الإشعارات المرسلة حالياً" : "Active Sent Notifications History"}
          </h4>

          {loadingNotifications ? (
            <div className="text-center py-6">
              <RefreshCw className="w-6 h-6 text-indigo-400 animate-spin mx-auto" />
            </div>
          ) : siteNotifications.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">
              {isAr ? "لا توجد إشعارات سابقة نشطة في المدار." : "No active site notifications found in current orbit."}
            </p>
          ) : (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {siteNotifications.map((n) => (
                <div key={n.id} className="p-3 bg-slate-900/40 rounded-xl border border-slate-850 hover:border-slate-800 transition-all flex items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5 flex-1 min-w-0">
                    <div className={`p-2 rounded-lg shrink-0 ${
                      n.type === "success" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/15" :
                      n.type === "warning" ? "bg-amber-500/10 text-amber-400 border border-amber-500/15" :
                      n.type === "alert" ? "bg-rose-500/10 text-rose-400 border border-rose-500/15" :
                      "bg-blue-500/10 text-blue-400 border border-blue-500/15"
                    }`}>
                      <Bell className="w-4 h-4" />
                    </div>
                    <div className="text-right flex-1 min-w-0">
                      <h5 className="text-xs font-bold text-white truncate">
                        {isAr ? n.titleAr : n.title}
                      </h5>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {isAr ? n.messageAr : n.message}
                      </p>
                      <div className="flex items-center gap-2 justify-end text-[8px] text-slate-500 font-mono mt-1">
                        <span>{new Date(n.createdAt).toLocaleString(isAr ? "ar-EG" : "en-US")}</span>
                        <span>•</span>
                        <span>{isAr ? `المرسل: ${n.senderNameAr}` : `By: ${n.senderName}`}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteSiteNotification(n.id)}
                    className="p-1.5 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-500/10 text-rose-400 hover:text-rose-300 rounded-lg transition-all cursor-pointer shrink-0"
                    title={isAr ? "حذف الإشعار" : "Delete Notification"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Real-time Registered User Management & System Logs Dashboard */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        {/* Component Header with Tabs */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-indigo-400 animate-pulse" />
            <div className="text-right">
              <h3 className="text-sm font-display font-bold text-white">
                {isAr ? "سجل إدارة مستخدمي المنصة الموحد والرقابة والأنشطة" : "Unified Platform User Registry & Cosmic Live System Log"}
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {isAr ? "عرض الحسابات الفعالة، والتحكم في رتبها وكلمات المرور الخاصة بها مع سجل حركتها." : "Monitor authentic registered explorers, update credentials, change trajectory paths and audit server-side activity logs."}
              </p>
            </div>
          </div>

          <div className="flex bg-slate-950/60 p-1 rounded-xl border border-slate-800 gap-1 flex-wrap">
            <button
              onClick={() => { setActiveRegistryTab("users"); setSelectedUserLogs(null); setLogFilter("all"); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeRegistryTab === "users" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isAr ? "الأعضاء المسجلون وكلمات المرور" : "User Archives & Passwords"}
            </button>
            <button
              onClick={() => { setActiveRegistryTab("logs"); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeRegistryTab === "logs" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isAr ? "جدول سجلات المستخدمين" : "User Logs Tab"}
            </button>
            <button
              onClick={() => { setActiveRegistryTab("live"); setSelectedUserLogs(serverLogs); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeRegistryTab === "live" ? "bg-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isAr ? "سجل الرقابة المباشر" : "Live Activity Audit"}
            </button>
          </div>
        </div>

        {/* Activity & Login Frequency Chart Section */}
        <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800/60 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400 animate-pulse" />
              <h4 className="text-xs font-display font-bold text-slate-200">
                {isAr ? "تحليل النشاط الزمني ومعدلات تسجيل الدخول المباشرة" : "Temporal Activity Analytics & Live Login Frequencies"}
              </h4>
            </div>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-900/50 px-2.5 py-0.5 rounded border border-slate-800/40">
              {isAr ? "آخر 7 أيام كوكبية" : "Last 7 Planetary Days"}
            </span>
          </div>

          <div className="w-full h-56 font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={prepareChartData()}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorActivities" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLogins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.3} />
                <XAxis 
                  dataKey="dateLabel" 
                  stroke="#64748b" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl shadow-2xl text-right text-xs space-y-1.5 font-sans">
                          <p className="font-bold text-white mb-1 text-right">{label}</p>
                          <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-indigo-400 font-bold">{payload[0].value}</span>
                            <span className="text-slate-400 text-[10px] flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                              {isAr ? "إجمالي الأنشطة والعمليات" : "Total Activities"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="font-mono text-emerald-400 font-bold">{payload[1].value}</span>
                            <span className="text-slate-400 text-[10px] flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {isAr ? "عمليات تسجيل الدخول" : "Login Frequency"}
                            </span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="activities" 
                  name={isAr ? "الأنشطة" : "Activities"} 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorActivities)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="logins" 
                  name={isAr ? "تسجيلات الدخول" : "Logins"} 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorLogins)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-[10px] text-slate-400 pt-1 font-mono text-center">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500/80 shadow-md shadow-indigo-500/20" />
              <span>{isAr ? "تفاعلات وأنشطة فيزيائية كوانتية (تعديلات، محاكاة، حسابات)" : "Quantum Physics Interactions (Calculations, Simulators, etc.)"}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shadow-md shadow-emerald-500/20" />
              <span>{isAr ? "عمليات المصادقة وتسجيل الدخول للمستكشفين" : "Explorer Authorization & Login Frequency"}</span>
            </div>
          </div>
        </div>

        {/* View 1: Registered Users List */}
        {activeRegistryTab === "users" ? (
          <div className="space-y-4">
            {/* Filter and Search Input */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-between bg-slate-900/40 p-3 rounded-xl border border-slate-850">
              <div className="relative w-full sm:w-72">
                <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder={isAr ? "البحث عن باحث باسمه أو إيميله..." : "Search explorer by name or email..."}
                  value={searchUserQuery}
                  onChange={(e) => setSearchUserQuery(e.target.value)}
                  className="w-full bg-slate-950/80 text-slate-100 pr-9 pl-3 py-2 rounded-xl border border-slate-800 text-xs text-right font-sans"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={fetchUsersList}
                  className="p-2 bg-indigo-950/40 border border-indigo-500/20 hover:bg-indigo-900/40 text-indigo-400 rounded-xl transition-all cursor-pointer"
                  title={isAr ? "تحديث مصفوفة الأعضاء" : "Sync users registry"}
                >
                  <RefreshCw className={`w-4 h-4 ${usersLoading ? "animate-spin" : ""}`} />
                </button>
                <div className="text-xs text-slate-400 font-mono">
                  {isAr ? "إجمالي المستكشفين في الأرشيف:" : "Total Registered:"} <span className="text-indigo-400 font-bold">{usersList.length}</span>
                </div>
              </div>
            </div>

            {/* Users Table / List */}
            <div className="overflow-x-auto rounded-xl border border-slate-850 bg-slate-900/20">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-850 bg-slate-950/40 text-slate-400">
                    <th className="p-3.5 font-semibold text-right">{isAr ? "الباحث الكوني" : "Cosmic Explorer"}</th>
                    <th className="p-3.5 font-semibold text-right">{isAr ? "البريد الإلكتروني" : "Email Address"}</th>
                    <th className="p-3.5 font-semibold text-right">{isAr ? "مفتاح المرور ومستوى التشفير" : "Secure Password Hash"}</th>
                    <th className="p-3.5 font-semibold text-right">{isAr ? "تاريخ الانضمام" : "Enrolled At"}</th>
                    <th className="p-3.5 font-semibold text-center">{isAr ? "حالة الدخول" : "Status"}</th>
                    <th className="p-3.5 font-semibold text-center">{isAr ? "إجراءات التحكم الأمنية" : "Security Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/40 text-slate-300">
                  {usersList.filter(u => {
                    if (!searchUserQuery) return true;
                    const query = searchUserQuery.toLowerCase();
                    return (u.name || "").toLowerCase().includes(query) || (u.email || "").toLowerCase().includes(query);
                  }).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-12 text-center text-slate-500">
                        {usersLoading ? (
                          <div className="flex flex-col items-center gap-2">
                            <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                            <p>{isAr ? "جاري الاتصال بقاعدة البيانات ومزامنة الأرشيف..." : "Connecting and fetching registry records..."}</p>
                          </div>
                        ) : (
                          <p>{isAr ? "لم يتم العثور على أي باحث يطابق هذا الاسم." : "No explorers found matching the search query."}</p>
                        )}
                      </td>
                    </tr>
                  ) : (
                    usersList
                      .filter(u => {
                        if (!searchUserQuery) return true;
                        const query = searchUserQuery.toLowerCase();
                        return (u.name || "").toLowerCase().includes(query) || (u.email || "").toLowerCase().includes(query);
                      })
                      .map(u => {
                        const isOriginalOwner = u.email.toLowerCase() === "h.o.s.a19885@gmail.com";
                        return (
                          <tr key={u.id} className="hover:bg-slate-950/20 transition-all">
                            {/* User details */}
                            <td className="p-3">
                              <div className="flex items-center gap-2 justify-start">
                                <div className="w-7 h-7 bg-indigo-950/50 rounded-lg border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold font-mono">
                                  {u.name ? u.name.charAt(0).toUpperCase() : "E"}
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-white flex items-center gap-1.5 justify-start">
                                    <span>{u.name}</span>
                                    {isOriginalOwner && (
                                      <span className="bg-indigo-950/80 text-[9px] text-indigo-400 border border-indigo-500/30 px-1.5 py-0.5 rounded">
                                        {isAr ? "المالك الأصلي" : "Original Owner"}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[10px] text-slate-500 font-mono">{u.id}</div>
                                </div>
                              </div>
                            </td>

                            {/* Email */}
                            <td className="p-3 font-mono text-right">
                              <div className="flex items-center gap-1.5 justify-start">
                                <span className="text-slate-300">{u.email}</span>
                                <button
                                  onClick={() => {
                                    navigator.clipboard.writeText(u.email);
                                    showToast(isAr ? "تم نسخ البريد الإلكتروني!" : "Email address copied!", isAr ? "تم النسخ" : "Copied", "success");
                                  }}
                                  className="p-1 text-slate-500 hover:text-slate-300 transition-all cursor-pointer"
                                  title={isAr ? "نسخ الإيميل" : "Copy email address"}
                                >
                                  <Copy className="w-3 h-3" />
                                </button>
                              </div>
                            </td>

                            {/* Secure Password Hash */}
                            <td className="p-3">
                              <div className="flex flex-col gap-1 text-right">
                                <div className="flex items-center gap-1.5 justify-start font-mono text-[10px]">
                                  <Key className="w-3.5 h-3.5 text-yellow-500/80 shrink-0" />
                                  <span className="text-yellow-400 bg-yellow-950/30 px-2 py-0.5 rounded border border-yellow-500/10 truncate max-w-[120px]" title={u.passwordHash}>
                                    {u.passwordHash || (isAr ? "مؤمن بالكامل" : "Fully Secure")}
                                  </span>
                                  <button
                                    onClick={() => {
                                      if (u.passwordHash) {
                                        navigator.clipboard.writeText(u.passwordHash);
                                        showToast(isAr ? "تم نسخ مفتاح التشفير SHA-256!" : "Copied SHA-256 secure hash to clipboard!", isAr ? "تم النسخ" : "Copied", "success");
                                      }
                                    }}
                                    className="p-1 text-slate-500 hover:text-slate-300 transition-all cursor-pointer"
                                    title={isAr ? "نسخ بصمة التشفير" : "Copy password hash code"}
                                  >
                                    <Copy className="w-3 h-3" />
                                  </button>
                                </div>
                                <div className="text-[9px] text-slate-500">
                                  {isAr ? "🔒 مشفر ببروتوكول SHA-256 وحصين سيبرانياً" : "🔒 AES-256 encrypted + SHA-256 protection layer"}
                                </div>
                              </div>
                            </td>

                            {/* Date */}
                            <td className="p-3 font-mono text-slate-400 text-right">
                              {new Date(u.createdAt).toLocaleDateString(isAr ? "ar-EG" : "en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric"
                              })}
                            </td>

                            {/* Status */}
                            <td className="p-3 text-center">
                              {u.isOnline ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                  {isAr ? "متصل الآن" : "Active Now"}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-400 border border-slate-750">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                                  {isAr ? "غير متصل" : "Offline"}
                                </span>
                              )}
                            </td>

                            {/* Actions */}
                            <td className="p-3">
                              <div className="flex items-center gap-1.5 justify-center">
                                {/* Reset password trigger */}
                                <button
                                  onClick={() => {
                                    setUserResetPasswordId(u.id);
                                    setUserResetPasswordValue("");
                                  }}
                                  className="px-2.5 py-1 bg-yellow-950/30 hover:bg-yellow-900/40 border border-yellow-500/20 text-yellow-400 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                                  title={isAr ? "تعديل كلمة مرور هذا الحساب" : "Change user password securely"}
                                >
                                  {isAr ? "تعديل المرور" : "Set Password"}
                                </button>

                                {/* Toggle Ban */}
                                {!isOriginalOwner && (
                                  <button
                                    onClick={() => handleToggleBanUser(u.id, !!u.isBanned)}
                                    className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                                      u.isBanned
                                        ? "bg-emerald-950/30 hover:bg-emerald-900/40 border-emerald-500/20 text-emerald-400"
                                        : "bg-rose-950/30 hover:bg-rose-900/40 border-rose-500/20 text-rose-400"
                                    }`}
                                  >
                                    {u.isBanned ? (isAr ? "تفعيل" : "Unban") : (isAr ? "حظر" : "Ban")}
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                  )}
                </tbody>
              </table>
            </div>

            {/* Password Reset Modal/Dialog overlay inside the element for flawless React UI */}
            {userResetPasswordId && (
              <div className="p-4 bg-slate-950/85 rounded-xl border border-yellow-500/30 space-y-3 animate-fade-in text-right">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-yellow-400 flex items-center gap-1.5">
                    <Key className="w-4 h-4" />
                    {isAr ? "تغيير كلمة المرور بشكل فوري للمستكشف" : "Instant Secure Password Override"}
                  </span>
                  <button
                    onClick={() => { setUserResetPasswordId(null); setUserResetPasswordValue(""); }}
                    className="text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 items-end sm:items-center">
                  <div className="flex-1 w-full text-right">
                    <label className="block text-[10px] text-slate-400 mb-1">
                      {isAr ? "أدخل كلمة المرور الجديدة (الحد الأدنى 4 خانات):" : "Enter new password (Min 4 chars):"}
                    </label>
                    <input
                      type="text"
                      value={userResetPasswordValue}
                      onChange={(e) => setUserResetPasswordValue(e.target.value)}
                      placeholder={isAr ? "مثال: Password123!" : "e.g., SecurePass456!"}
                      className="w-full bg-slate-900 text-slate-100 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono text-right"
                    />
                  </div>
                  <button
                    onClick={() => handleResetPassword(userResetPasswordId, userResetPasswordValue)}
                    disabled={isResettingPassword}
                    className="px-4 py-1.5 bg-yellow-600 hover:bg-yellow-500 text-slate-950 font-bold text-xs rounded-xl transition-all cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    {isResettingPassword ? (isAr ? "جاري التحديث..." : "Updating...") : (isAr ? "تأكيد التعديل" : "Confirm Update")}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : activeRegistryTab === "logs" ? (
          /* View 2: User Logs Filterable Table */
          <div className="space-y-4 animate-fade-in text-right">
            {/* Table Filters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-900/40 p-4 rounded-xl border border-slate-850">
              {/* Filter 1: Email */}
              <div className="space-y-1 text-right">
                <label className="text-[10px] text-slate-400 font-bold block">
                  {isAr ? "تصفية ببريد المستخدم:" : "Filter by User Email:"}
                </label>
                <div className="relative">
                  <Search className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={logEmailFilter}
                    onChange={(e) => setLogEmailFilter(e.target.value)}
                    placeholder={isAr ? "أدخل البريد..." : "Enter email address..."}
                    className="w-full bg-slate-950 text-slate-100 pr-8 pl-3 py-1.5 rounded-lg border border-slate-800 text-xs text-right font-sans"
                  />
                </div>
              </div>

              {/* Filter 2: Action Description */}
              <div className="space-y-1 text-right">
                <label className="text-[10px] text-slate-400 font-bold block">
                  {isAr ? "البحث في تفاصيل الإجراء:" : "Search Action Description:"}
                </label>
                <div className="relative">
                  <Search className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="text"
                    value={logActionFilter}
                    onChange={(e) => setLogActionFilter(e.target.value)}
                    placeholder={isAr ? "مثال: تسجيل دخول..." : "e.g., login, simulation..."}
                    className="w-full bg-slate-950 text-slate-100 pr-8 pl-3 py-1.5 rounded-lg border border-slate-800 text-xs text-right font-sans"
                  />
                </div>
              </div>

              {/* Filter 3: Module */}
              <div className="space-y-1 text-right">
                <label className="text-[10px] text-slate-400 font-bold block">
                  {isAr ? "تصفية حسب القسم:" : "Filter by Section:"}
                </label>
                <select
                  value={logModuleFilter}
                  onChange={(e) => setLogModuleFilter(e.target.value)}
                  className="w-full bg-slate-950 text-slate-100 px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-right font-sans cursor-pointer focus:outline-none focus:border-indigo-500"
                >
                  <option value="all">{isAr ? "جميع الأقسام" : "All Sections"}</option>
                  <option value="auth">{isAr ? "المصادقة / الحسابات" : "Authentication"}</option>
                  <option value="simulator">{isAr ? "المحاكاة والأنيميشن" : "Simulations & Animation"}</option>
                  <option value="calculator">{isAr ? "الحسابات الفيزيائية" : "Physics Calculator"}</option>
                  <option value="feedback">{isAr ? "المقترحات والدعم" : "Feedback & Support"}</option>
                  <option value="admin">{isAr ? "إدارة المنصة" : "Platform Admin"}</option>
                </select>
              </div>

              {/* Filter 4: Status */}
              <div className="space-y-1 text-right">
                <label className="text-[10px] text-slate-400 font-bold block">
                  {isAr ? "حالة الإجراء السيبراني:" : "Cyber Audit Status:"}
                </label>
                <select
                  value={logStatusFilter}
                  onChange={(e) => setLogStatusFilter(e.target.value)}
                  className="w-full bg-slate-950 text-slate-100 px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-right font-sans cursor-pointer focus:outline-none focus:border-indigo-500"
                >
                  <option value="all">{isAr ? "جميع الحالات" : "All Statuses"}</option>
                  <option value="success">{isAr ? "عمليات ناجحة (SUCCESS)" : "Success Only"}</option>
                  <option value="info">{isAr ? "معلومات عامة (INFO)" : "Info Only"}</option>
                  <option value="warning">{isAr ? "تنبيهات (WARNING)" : "Warnings Only"}</option>
                  <option value="error">{isAr ? "أخطاء برمجية (ERROR)" : "Errors Only"}</option>
                </select>
              </div>
            </div>

            {/* Sync bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-1">
              <span className="text-[10px] text-slate-400 font-mono">
                {isAr ? "تطابق الفلتر الحالي:" : "Current match count:"} <span className="text-indigo-400 font-bold">{
                  serverLogs.filter(log => {
                    if (logEmailFilter) {
                      const email = (log.user || log.userEmail || "").toLowerCase();
                      if (!email.includes(logEmailFilter.toLowerCase())) return false;
                    }
                    if (logActionFilter) {
                      const action = (log.action || "").toLowerCase();
                      if (!action.includes(logActionFilter.toLowerCase())) return false;
                    }
                    if (logModuleFilter && logModuleFilter !== "all") {
                      if (log.module !== logModuleFilter) return false;
                    }
                    if (logStatusFilter && logStatusFilter !== "all") {
                      const status = (log.status || "info").toLowerCase();
                      if (status !== logStatusFilter.toLowerCase()) return false;
                    }
                    return true;
                  }).length
                }</span> / {serverLogs.length}
              </span>
              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto justify-end">
                <button
                  onClick={handleGenerateSummaryReport}
                  disabled={loadingSummaryReport}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-650 hover:from-indigo-500 hover:to-purple-550 text-white font-medium rounded-lg text-xs transition-all cursor-pointer font-sans disabled:opacity-50"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${loadingSummaryReport ? "animate-spin text-indigo-300" : ""}`} />
                  <span>{isAr ? "تحليل الذكاء الاصطناعي وإنشاء تقرير" : "AI Summary Report"}</span>
                </button>
                <button
                  onClick={fetchServerLogs}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/60 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs transition-all cursor-pointer font-sans"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${serverLogsLoading ? "animate-spin text-indigo-400" : ""}`} />
                  <span>{isAr ? "تحديث مصفوفة السجلات" : "Refresh Log Registry"}</span>
                </button>
              </div>
            </div>

            {/* AI Summary Report Presentation Section */}
            {loadingSummaryReport && (
              <div className="p-8 bg-slate-950/40 rounded-xl border border-indigo-500/25 text-center space-y-4 animate-pulse">
                <Sparkles className="w-8 h-8 text-indigo-400 mx-auto animate-spin" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white font-sans">
                    {isAr ? "جاري استدعاء مساعد فضاء حِجر الذكي..." : "Consulting Hagar Space Intelligent Assistant..."}
                  </h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                    {isAr 
                      ? "يقوم الذكاء الاصطناعي الآن بفك تشفير ومطابقة سجلات آخر 24 ساعة وتدقيق السلوك السيبراني للكشف عن التهديدات والأنماط الشاذة..." 
                      : "The AI is now decrypting and matching logs from the last 24 hours to audit behavior and identify security anomalies..."}
                  </p>
                </div>
              </div>
            )}

            {summaryReportError && (
              <div className="p-4 bg-rose-950/25 border border-rose-500/20 rounded-xl text-right text-xs text-rose-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{summaryReportError}</span>
                </div>
                <button 
                  onClick={() => setSummaryReportError(null)}
                  className="text-[10px] text-slate-400 hover:text-white underline cursor-pointer"
                >
                  {isAr ? "تجاهل" : "Dismiss"}
                </button>
              </div>
            )}

            {summaryReport && !loadingSummaryReport && (
              <div className="p-5 bg-slate-900/30 rounded-xl border border-slate-800 space-y-4 relative overflow-hidden animate-fade-in text-right">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500" />
                
                {/* Header of Report Card */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold text-white font-display">
                        {isAr ? "التقرير الأمني التحليلي الذكي (سجلات 24 ساعة)" : "Smart AI Cyber Security Report (24h Logs)"}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        {isAr ? "تم الإنشاء بواسطة Gemini AI:" : "Generated via Gemini AI:"} {new Date(summaryReport.timestamp).toLocaleString(isAr ? "ar-EG" : "en-US")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Language selector for Report */}
                    <div className="flex bg-slate-950/80 rounded-lg p-0.5 border border-slate-800 text-[10px]">
                      <button 
                        onClick={() => setActiveReportLang("ar")} 
                        className={`px-2 py-1 rounded-md transition-all cursor-pointer font-bold ${activeReportLang === "ar" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-255"}`}
                      >
                        العربية
                      </button>
                      <button 
                        onClick={() => setActiveReportLang("en")} 
                        className={`px-2 py-1 rounded-md transition-all cursor-pointer font-bold ${activeReportLang === "en" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-255"}`}
                      >
                        EN
                      </button>
                    </div>

                    <button 
                      onClick={() => setSummaryReport(null)}
                      className="text-slate-400 hover:text-slate-200 text-xs px-2.5 py-1 bg-slate-950 hover:bg-slate-900 rounded-lg border border-slate-800 transition-all cursor-pointer"
                      title={isAr ? "إغلاق التقرير" : "Close report"}
                    >
                      {isAr ? "إغلاق" : "Close"}
                    </button>
                  </div>
                </div>

                {/* Risk Level Badge */}
                <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-lg border border-slate-850/80 gap-3">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span className="text-xs text-slate-300">
                      {isAr ? "السجلات التي جرى تحليلها:" : "Logs Analyzed:"} <span className="text-indigo-400 font-bold font-mono">{summaryReport.analyzedCount}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-400">
                      {isAr ? "مستوى المخاطر الإجمالي:" : "Overall Risk Status:"}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      summaryReport.riskLevel.includes("Safe") || summaryReport.riskLevel.includes("آمن")
                        ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/20"
                        : summaryReport.riskLevel.includes("Caution") || summaryReport.riskLevel.includes("حذر")
                        ? "bg-amber-950/40 text-amber-400 border-amber-500/20"
                        : "bg-rose-950/40 text-rose-400 border-rose-500/20"
                    }`}>
                      {summaryReport.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Natural Language Summary Text */}
                <div className="text-xs leading-relaxed text-slate-300 bg-slate-950/20 p-4 rounded-lg border border-slate-850/40 font-sans whitespace-pre-wrap text-right">
                  {activeReportLang === "ar" ? summaryReport.summaryAr : summaryReport.summaryEn}
                </div>

                {/* Security Trends Subgrid */}
                {summaryReport.trends && summaryReport.trends.length > 0 && (
                  <div className="space-y-2.5">
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5 justify-end">
                      <span>{isAr ? "الأنماط والظواهر الأمنية المكتشفة:" : "Detected Security Trends & Phenomena:"}</span>
                      <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {summaryReport.trends.map((trend: any, idx: number) => {
                        const getSeverityColor = (sev: string) => {
                          switch (String(sev).toLowerCase()) {
                            case "high": return "text-rose-400 bg-rose-950/30 border-rose-500/20";
                            case "medium": return "text-amber-400 bg-amber-950/30 border-amber-500/20";
                            default: return "text-sky-400 bg-sky-950/30 border-sky-500/20";
                          }
                        };
                        return (
                          <div key={idx} className="p-3 bg-slate-950/30 border border-slate-850 rounded-lg space-y-1.5 text-right">
                            <div className="flex items-center justify-between">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${getSeverityColor(trend.severity)}`}>
                                {(trend.severity || "LOW").toUpperCase()}
                              </span>
                              <h6 className="text-xs font-bold text-slate-200">
                                {activeReportLang === "ar" ? trend.titleAr : trend.titleEn}
                              </h6>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                              {activeReportLang === "ar" ? trend.descriptionAr : trend.descriptionEn}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Filterable Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-850 bg-slate-900/20 max-h-[500px] overflow-y-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b border-slate-850 bg-slate-950/60 text-slate-400 sticky top-0 z-10 backdrop-blur-md">
                    <th className="p-3 font-semibold text-right">{isAr ? "البريد الإلكتروني" : "User Email"}</th>
                    <th className="p-3 font-semibold text-right">{isAr ? "تاريخ ووقت الحدث" : "Timestamp"}</th>
                    <th className="p-3 font-semibold text-right">{isAr ? "تفاصيل الإجراء" : "Action Description"}</th>
                    <th className="p-3 font-semibold text-center">{isAr ? "القسم" : "Section"}</th>
                    <th className="p-3 font-semibold text-center">{isAr ? "الحالة" : "Status"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/40 text-slate-300">
                  {serverLogs.filter(log => {
                    if (logEmailFilter) {
                      const email = (log.user || log.userEmail || "").toLowerCase();
                      if (!email.includes(logEmailFilter.toLowerCase())) return false;
                    }
                    if (logActionFilter) {
                      const action = (log.action || "").toLowerCase();
                      if (!action.includes(logActionFilter.toLowerCase())) return false;
                    }
                    if (logModuleFilter && logModuleFilter !== "all") {
                      if (log.module !== logModuleFilter) return false;
                    }
                    if (logStatusFilter && logStatusFilter !== "all") {
                      const status = (log.status || "info").toLowerCase();
                      if (status !== logStatusFilter.toLowerCase()) return false;
                    }
                    return true;
                  }).length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-12 text-center text-slate-500">
                        <Clock className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-pulse" />
                        <p>{isAr ? "لا توجد سجلات تطابق عوامل التصفية المحددة." : "No logs match the selected filters."}</p>
                      </td>
                    </tr>
                  ) : (
                    serverLogs.filter(log => {
                      if (logEmailFilter) {
                        const email = (log.user || log.userEmail || "").toLowerCase();
                        if (!email.includes(logEmailFilter.toLowerCase())) return false;
                      }
                      if (logActionFilter) {
                        const action = (log.action || "").toLowerCase();
                        if (!action.includes(logActionFilter.toLowerCase())) return false;
                      }
                      if (logModuleFilter && logModuleFilter !== "all") {
                        if (log.module !== logModuleFilter) return false;
                      }
                      if (logStatusFilter && logStatusFilter !== "all") {
                        const status = (log.status || "info").toLowerCase();
                        if (status !== logStatusFilter.toLowerCase()) return false;
                      }
                      return true;
                    }).map((log) => {
                      const userMail = log.user || log.userEmail || "anonymous@hagar.physics";
                      
                      const getStatusColor = (status: string) => {
                        switch ((status || "info").toLowerCase()) {
                          case "success": return "bg-emerald-950/40 text-emerald-400 border-emerald-500/20";
                          case "warning": return "bg-amber-950/40 text-amber-400 border-amber-500/20";
                          case "error": return "bg-rose-950/40 text-rose-400 border-rose-500/20";
                          default: return "bg-indigo-950/40 text-indigo-400 border-indigo-500/20";
                        }
                      };

                      const getModuleLabel = (mod: string) => {
                        switch (mod) {
                          case "auth": return isAr ? "المصادقة" : "Auth";
                          case "calculator": return isAr ? "الحسابات" : "Calculator";
                          case "simulator": return isAr ? "المحاكاة" : "Simulator";
                          case "feedback": return isAr ? "المقترحات" : "Feedback";
                          case "admin": return isAr ? "الإدارة" : "Admin";
                          default: return mod ? mod.toUpperCase() : "SYSTEM";
                        }
                      };

                      return (
                        <tr key={log.id} className="hover:bg-slate-950/20 transition-all">
                          {/* User Email */}
                          <td className="p-3 font-mono">
                            <div className="flex items-center gap-1.5 justify-start">
                              <span className="text-slate-200 select-all">{userMail}</span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(userMail);
                                  showToast(isAr ? "تم نسخ البريد الإلكتروني!" : "Email copied!", isAr ? "تم النسخ" : "Copied", "success");
                                }}
                                className="p-1 text-slate-500 hover:text-slate-300 transition-all cursor-pointer"
                                title={isAr ? "نسخ الإيميل" : "Copy email address"}
                              >
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                          </td>

                          {/* Timestamp */}
                          <td className="p-3 font-mono text-slate-400 text-right">
                            <div className="flex items-center gap-1.5 justify-start text-[11px]">
                              <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              <span>
                                {new Date(log.timestamp).toLocaleString(isAr ? "ar-EG" : "en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  second: "2-digit"
                                })}
                              </span>
                            </div>
                          </td>

                          {/* Action Description */}
                          <td className="p-3 text-right text-slate-200 font-sans max-w-sm truncate" title={log.action}>
                            {log.action}
                          </td>

                          {/* Category / Module */}
                          <td className="p-3 text-center">
                            <span className="inline-block px-2 py-0.5 rounded bg-indigo-950/40 border border-indigo-500/10 text-indigo-300 text-[10px]">
                              {getModuleLabel(log.module)}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="p-3 text-center">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold border ${getStatusColor(log.status)}`}>
                              {(log.status || "INFO").toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* View 3: Server Live Activity Audit Logs */
          <div className="space-y-4">
            {/* Search and Purge Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-3 justify-between bg-slate-900/40 p-3 rounded-xl border border-slate-850">
              <div className="relative w-full sm:w-72">
                <Search className="absolute right-3 top-2.5 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder={isAr ? "البحث في النشاط باسم العضو أو الأكشن..." : "Search action logs by member or details..."}
                  value={searchLogQuery}
                  onChange={(e) => setSearchLogQuery(e.target.value)}
                  className="w-full bg-slate-950/80 text-slate-100 pr-9 pl-3 py-2 rounded-xl border border-slate-800 text-xs text-right font-sans"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={fetchServerLogs}
                  className="p-2 bg-indigo-950/40 border border-indigo-500/20 hover:bg-indigo-900/40 text-indigo-400 rounded-xl transition-all cursor-pointer"
                  title={isAr ? "مزامنة السجل من الخادم" : "Sync live server logs"}
                >
                  <RefreshCw className={`w-4 h-4 ${serverLogsLoading ? "animate-spin" : ""}`} />
                </button>
                <div className="text-xs text-slate-400 font-mono">
                  {isAr ? "إجمالي الأنشطة المسجلة بالخادم:" : "Total Saved Events:"} <span className="text-indigo-400 font-bold">{serverLogs.length}</span>
                </div>
              </div>
            </div>

            {/* Server Log Entries List */}
            <div className="overflow-hidden rounded-xl border border-slate-850 bg-slate-900/20 max-h-[380px] overflow-y-auto">
              {serverLogs.filter(log => {
                if (!searchLogQuery) return true;
                const q = searchLogQuery.toLowerCase();
                return (log.user || "").toLowerCase().includes(q) || (log.action || "").toLowerCase().includes(q) || (log.module || "").toLowerCase().includes(q);
              }).length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Clock className="w-8 h-8 text-slate-600 mx-auto animate-pulse" />
                  <p className="text-xs text-slate-500 font-sans">
                    {serverLogsLoading ? (isAr ? "جاري جلب ومزامنة سجل الأنشطة..." : "Syncing server action logs...") : (isAr ? "لا توجد أي أنشطة تتطابق مع بحثك حالياً." : "No action logs match your search details.")}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-850/60 font-sans">
                  {serverLogs
                    .filter(log => {
                      if (!searchLogQuery) return true;
                      const q = searchLogQuery.toLowerCase();
                      return (log.user || "").toLowerCase().includes(q) || (log.action || "").toLowerCase().includes(q) || (log.module || "").toLowerCase().includes(q);
                    })
                    .map((log) => {
                      const getStatusColor = (status: string) => {
                        if (status === "success") return "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
                        if (status === "warning") return "border-amber-500/20 text-amber-400 bg-amber-500/5";
                        return "border-sky-500/20 text-sky-400 bg-sky-500/5";
                      };

                      const getModuleLabel = (mod: string) => {
                        switch (mod) {
                          case "owner-control": return isAr ? "تحكم المالك" : "Admin";
                          case "gravity-simulator": return isAr ? "جاذبية كوانتية" : "Gravity";
                          case "calculator": return isAr ? "حسابات ذكية" : "Calculator";
                          case "feedback": return isAr ? "مقترح زائر" : "Feedback";
                          case "monetize": return isAr ? "عوائد ونقرات" : "Ad Click";
                          case "vault": return isAr ? "خزنة كوانتية" : "Vault";
                          case "auth": return isAr ? "نظام الهوية" : "Auth";
                          default: return isAr ? "عام" : "System";
                        }
                      };

                      return (
                        <div
                          key={log.id}
                          onClick={() => setSelectedDetailLog(log)}
                          className="p-3 hover:bg-slate-850/60 hover:scale-[1.002] active:scale-[0.998] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-right cursor-pointer"
                          title={isAr ? "اضغط لعرض تفاصيل الطلب وتاريخ نشاط المستخدم" : "Click to view request details and user footprint history"}
                        >
                          {/* Left Block - Timestamp & Status Indicator */}
                          <div className="flex items-center gap-2 justify-end w-full sm:w-auto shrink-0 order-2 sm:order-1">
                            <span className="text-[10px] font-mono text-slate-500">
                              {new Date(log.timestamp).toLocaleString(isAr ? "ar-EG" : "en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                                day: "numeric",
                                month: "short"
                              })}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border ${getStatusColor(log.status)}`}>
                              {(log.status || "INFO").toUpperCase()}
                            </span>
                          </div>

                          {/* Right Block - Description & User details */}
                          <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 justify-end w-full order-1 sm:order-2">
                            <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 text-[9px] font-semibold border border-slate-800">
                              {getModuleLabel(log.module)}
                            </span>
                            
                            <p className="text-xs text-slate-300 flex-1 leading-relaxed text-right">
                              {log.action}
                            </p>

                            <div className="flex items-center gap-1.5 justify-end">
                              <span className="text-xs font-bold text-slate-200">
                                {log.user || log.userEmail}
                              </span>
                              <User className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="p-3.5 bg-slate-950/20 rounded-xl border border-slate-800 text-[10px] text-slate-400 leading-relaxed text-right">
          {isAr 
            ? "🔒 يتم تشفير وحفظ السجل الكوني والأعضاء على الخادم بشكل معزول ومؤمن بالكامل. رتب وحسابات وقيم مرور المستخدمين معماة لحمايتهم سيبرانياً وفقاً لأحدث تقنيات التشفير الجاذبي." 
            : "🔒 The database is fully synchronized and encrypted with SHA-256 standard on the server. Access keys and explorer trajectories remain cryptographically safe at all times."}
        </div>
      </div>

      {/* Submitted Feedbacks and Ideas Moderation Panel */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-display font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2 justify-start">
          <Trash2 className="w-4 h-4 text-rose-400" />
          <span>{isAr ? "مراجعة وحذف المقترحات والتعليقات المرسلة من الزوار" : "Moderation & Review of Visitor Ideas / Feedbacks"}</span>
        </h3>

        {feedbacks.length === 0 ? (
          <p className="text-xs text-slate-500 py-4 text-center">
            {isAr ? "لا توجد أفكار أو تعليقات جديدة مرسلة حالياً في قائمة الانتظار." : "No suggestions or feedbacks in the moderation queue."}
          </p>
        ) : (
          <div className="space-y-3">
            {feedbacks.map((f) => (
              <div key={f.id} className="p-3.5 bg-slate-900/40 rounded-xl border border-slate-850 flex items-start justify-between gap-4">
                <button
                  onClick={() => deleteFeedback(f.id)}
                  className="p-2 text-rose-400 hover:text-rose-300 bg-rose-950/25 hover:bg-rose-950/50 rounded-lg transition-all cursor-pointer shrink-0"
                  title={isAr ? "حذف المقترح" : "Delete Item"}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="flex-1 text-right">
                  <div className="flex items-center gap-2 justify-end mb-1">
                    <span className="text-[10px] font-mono text-slate-500">{f.date}</span>
                    <span className="text-[10px] font-mono font-bold text-slate-300">({f.email})</span>
                    <span className="text-xs font-bold text-indigo-400">{f.sender}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* NEW: Newsletter Cosmic Subscribers List & Direct Injector */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-indigo-400 animate-pulse" />
            <h3 className="text-sm font-display font-bold text-white">
              {isAr ? "إدارة وتدقيق مشتركي النشرة الكونية" : "Cosmic Newsletter Subscriber Registry"}
            </h3>
          </div>
          <span className="bg-indigo-950/50 text-indigo-400 border border-indigo-500/20 rounded-xl px-2.5 py-1 text-[11px] font-mono font-bold">
            {subscribers.length} {isAr ? "مشترك نشط" : "active subscribers"}
          </span>
        </div>

        {/* Direct Subscription Injector */}
        <form onSubmit={handleAddSubscriberDirectly} className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-900/20 p-4 rounded-xl border border-slate-850">
          <div className="sm:col-span-2">
            <input
              type="email"
              value={newSubEmail}
              onChange={(e) => setNewSubEmail(e.target.value)}
              className="w-full bg-slate-950 text-slate-100 px-3 py-2.5 rounded-xl border border-slate-800 text-xs font-mono text-right focus:border-indigo-500 focus:outline-none"
              placeholder={isAr ? "بريد إلكتروني لإضافته مباشرة..." : "Add subscriber email directly..."}
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 px-4 text-xs font-bold font-mono tracking-wider transition-all cursor-pointer shadow-md"
          >
            {isAr ? "إضافة مشترك يدوي" : "Inject Subscriber"}
          </button>
        </form>

        {/* Subscribers Table List */}
        {subscribersLoading ? (
          <div className="py-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
            <span>{isAr ? "جاري سحب بيانات المشتركين من الخادم السحابي..." : "Retrieving subscribers registry..."}</span>
          </div>
        ) : subscribers.length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-500">
            {isAr ? "لا يوجد أي مشتركون مسجلون في النشرة حالياً." : "No active subscribers found in this quadrant."}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-850">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-850 text-slate-400 font-mono">
                  <th className="p-3 text-center w-16">{isAr ? "حذف" : "Remove"}</th>
                  <th className="p-3">{isAr ? "تاريخ الاشتراك" : "Date Subscribed"}</th>
                  <th className="p-3">{isAr ? "الحالة" : "Status"}</th>
                  <th className="p-3">{isAr ? "البريد الإلكتروني" : "Subscriber Email"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/40">
                {subscribers.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-900/20 transition-all text-slate-300">
                    <td className="p-3 text-center">
                      <button
                        type="button"
                        onClick={() => deleteSubscriber(s.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-950/45 rounded-lg transition-colors cursor-pointer"
                        title={isAr ? "إلغاء اشتراك البريد" : "Delete Subscriber"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-400">
                      {new Date(s.subscribedAt).toLocaleString(isAr ? "ar-EG" : "en-US", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                        s.active 
                          ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5"
                          : "border-slate-500/20 text-slate-400 bg-slate-500/5"
                      }`}>
                        {s.active ? (isAr ? "نشط" : "ACTIVE") : (isAr ? "معطل" : "INACTIVE")}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-semibold text-indigo-300 select-all">
                      {s.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* NEW: Auto-Maintenance Scheduler Panel */}
      <div className="cosmic-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" />
            <h3 className="text-sm font-display font-bold text-white">
              {isAr ? "مجدول الصيانة والتهيئة التلقائية للأداء" : "Auto-Maintenance & Performance Scheduler"}
            </h3>
          </div>
          <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-500/20 rounded-xl px-2.5 py-1 text-[11px] font-mono font-bold">
            {schedules.length} {isAr ? "مهمة نشطة" : "active schedules"}
          </span>
        </div>

        {/* Quick Manual Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-900/15 p-4 rounded-xl border border-slate-850">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-300">
              {isAr ? "التشغيل الفوري اليدوي" : "Immediate Manual Diagnostics"}
            </h4>
            <p className="text-[11px] text-slate-500">
              {isAr ? "تجاوز الجدولة وقم بمسح الذاكرة المؤقتة أو إعادة تهيئة الذاكرة الآن." : "Bypass the timer to clear temporary cache structures or rebuild processes immediately."}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5 justify-end items-center">
            <button
              onClick={() => handleManualTrigger("clear_cache")}
              disabled={triggeringManualTask !== null}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 border border-slate-750 px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {triggeringManualTask === "clear_cache" ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
              ) : (
                <Trash2 className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span>{isAr ? "تصفير الكاش الآن" : "Purge Cache"}</span>
            </button>
            <button
              onClick={() => handleManualTrigger("performance_reset")}
              disabled={triggeringManualTask !== null}
              className="w-full sm:w-auto bg-indigo-950/40 hover:bg-indigo-900/50 disabled:opacity-50 text-indigo-200 border border-indigo-500/30 px-4 py-2 rounded-xl text-xs font-bold font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {triggeringManualTask === "performance_reset" ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
              ) : (
                <Cpu className="w-3.5 h-3.5 text-indigo-400" />
              )}
              <span>{isAr ? "تهيئة الأداء الآن" : "Optimize Performance"}</span>
            </button>
          </div>
        </div>

        {/* Add New Maintenance Rule Form */}
        <form onSubmit={handleAddSchedule} className="space-y-4 bg-slate-950/40 p-4 rounded-xl border border-slate-850">
          <h4 className="text-xs font-bold text-indigo-300">
            {isAr ? "أضف قاعدة صيانة مجدولة جديدة" : "Schedule New Maintenance Routine"}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Task Type */}
            <div className="space-y-1">
              <label className="block text-[11px] text-slate-400">{isAr ? "نوع مهمة الصيانة" : "Routine Task"}</label>
              <select
                value={newSchedTaskType}
                onChange={(e) => setNewSchedTaskType(e.target.value)}
                className="w-full bg-slate-900 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs focus:border-indigo-500 focus:outline-none"
              >
                <option value="clear_cache">{isAr ? "مسح الذاكرة المؤقتة (Cache Clear)" : "Clear Temp Caches"}</option>
                <option value="performance_reset">{isAr ? "إعادة تهيئة الأداء الفائقة (Performance Reset)" : "Performance & Memory Rebuild"}</option>
              </select>
            </div>

            {/* Time Picker */}
            <div className="space-y-1">
              <label className="block text-[11px] text-slate-400">{isAr ? "وقت التنفيذ (توقيت الخادم)" : "Execution Time (Server time)"}</label>
              <input
                type="time"
                value={newSchedTime}
                onChange={(e) => setNewSchedTime(e.target.value)}
                className="w-full bg-slate-900 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs font-mono text-center focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Day Frequency Selection */}
            <div className="space-y-1">
              <label className="block text-[11px] text-slate-400">{isAr ? "تكرار الجدولة" : "Frequency Interval"}</label>
              <select
                value={newSchedDays[0]}
                onChange={(e) => setNewSchedDays([e.target.value])}
                className="w-full bg-slate-900 text-slate-100 px-3 py-2 rounded-xl border border-slate-800 text-xs focus:border-indigo-500 focus:outline-none"
              >
                <option value="Daily">{isAr ? "يومياً (Daily)" : "Daily"}</option>
                <option value="Sunday">{isAr ? "كل أحد (Sunday)" : "Sundays"}</option>
                <option value="Monday">{isAr ? "كل اثنين (Monday)" : "Mondays"}</option>
                <option value="Tuesday">{isAr ? "كل ثلثاء (Tuesday)" : "Tuesdays"}</option>
                <option value="Wednesday">{isAr ? "كل أربعاء (Wednesday)" : "Wednesdays"}</option>
                <option value="Thursday">{isAr ? "كل خميس (Thursday)" : "Thursdays"}</option>
                <option value="Friday">{isAr ? "كل جمعة (Friday)" : "Fridays"}</option>
                <option value="Saturday">{isAr ? "كل سبت (Saturday)" : "Saturdays"}</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl py-2 px-5 text-xs font-bold font-mono tracking-wider transition-all cursor-pointer shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? "إدراج وتفعيل الجدولة الكونية" : "Activate Maintenance Timer"}</span>
            </button>
          </div>
        </form>

        {/* Existing Schedules Registry */}
        {schedulesLoading ? (
          <div className="py-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin text-emerald-400" />
            <span>{isAr ? "جاري سحب قواعد الصيانة المجدولة من المدار..." : "Syncing active schedules with orbit..."}</span>
          </div>
        ) : schedules.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 bg-slate-950/20 rounded-xl border border-slate-850/50">
            {isAr ? "لم يتم إدراج أي قواعد صيانة تلقائية حتى الآن." : "No automatic maintenance schedules exist in this sector."}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-850">
            <table className="w-full text-right text-xs">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-850 text-slate-400 font-mono">
                  <th className="p-3 text-center w-16">{isAr ? "إجراء" : "Actions"}</th>
                  <th className="p-3">{isAr ? "آخر تشغيل" : "Last Execution"}</th>
                  <th className="p-3">{isAr ? "التكرار" : "Frequency"}</th>
                  <th className="p-3">{isAr ? "التوقيت" : "Time"}</th>
                  <th className="p-3">{isAr ? "نوع المهمة" : "Task Type"}</th>
                  <th className="p-3">{isAr ? "الجدولة" : "Schedule"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/40">
                {schedules.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-900/20 transition-all text-slate-300">
                    <td className="p-3 text-center flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleScheduleActive(s.id, s.active)}
                        className={`p-1 rounded-lg border transition-colors cursor-pointer text-[10px] font-bold ${
                          s.active 
                            ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-950/40"
                            : "border-slate-500/20 text-slate-400 bg-slate-500/5 hover:bg-slate-900/40"
                        }`}
                        title={s.active ? (isAr ? "تعطيل الجدولة" : "Pause Schedule") : (isAr ? "تفعيل الجدولة" : "Resume Schedule")}
                      >
                        {s.active ? (isAr ? "إيقاف" : "PAUSE") : (isAr ? "تشغيل" : "RESUME")}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSchedule(s.id)}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-950/45 rounded-lg transition-colors cursor-pointer"
                        title={isAr ? "حذف الجدولة" : "Delete Schedule"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-400">
                      {s.lastRun 
                        ? (isAr ? `✓ تم التشغيل في ${s.lastRun}` : `✓ Ran at ${s.lastRun}`) 
                        : (isAr ? "لم يسبق تشغيله تلقائياً" : "Never executed yet")
                      }
                    </td>
                    <td className="p-3 font-mono text-[11px]">
                      {s.days.join(", ")}
                    </td>
                    <td className="p-3 font-mono font-bold text-indigo-300">
                      {s.time}
                    </td>
                    <td className="p-3 font-semibold text-slate-200">
                      {s.taskType === "clear_cache" 
                        ? (isAr ? "مسح الذاكرة المؤقتة" : "Clear Cache") 
                        : (isAr ? "إعادة تهيئة الأداء" : "Optimize Performance")
                      }
                    </td>
                    <td className="p-3 font-mono text-[10px] text-slate-500">
                      {s.id}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* NEW: Log Detail & User History Footprint Modal Overlay */}
      {selectedDetailLog && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fade-in" style={{ direction: isAr ? "rtl" : "ltr" }}>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden relative shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Top glowing bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-500 animate-pulse" />
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-850 p-5 mt-1">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-950/50 rounded-lg border border-indigo-500/20 text-indigo-400">
                  <Activity className="w-5 h-5 animate-spin-slow" />
                </div>
                <div className="text-right">
                  <h3 className="text-sm font-display font-extrabold text-white">
                    {isAr ? "تفاصيل الطلب والسجل التاريخي للزائر" : "Request Analysis & Visitor Historical Footprint"}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                    UUID: {selectedDetailLog.id}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedDetailLog(null)}
                className="text-slate-400 hover:text-white bg-slate-950/50 p-1.5 rounded-full border border-slate-800 hover:scale-105 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* Modal Content Columns */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Column 1: Detailed Metadata (45%) */}
                <div className="lg:col-span-5 space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-850/50 pb-2 flex items-center gap-1.5 justify-end">
                    <span>{isAr ? "بيانات السجل الشاملة" : "Complete Record Details"}</span>
                    <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                  </h4>
                  
                  <div className="bg-slate-950/40 rounded-2xl border border-slate-850 p-4 space-y-4 text-right">
                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono mb-1">
                        {isAr ? "اسم العضو أو الزائر" : "Visitor Display Name"}
                      </span>
                      <div className="flex items-center gap-2 justify-end text-xs font-bold text-slate-200">
                        <span className="select-all">
                          {selectedDetailLog.userName || selectedDetailLog.user?.split(" (")[0]}
                        </span>
                        <User className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono mb-1">
                        {isAr ? "البريد الإلكتروني للزائر" : "Registered Email"}
                      </span>
                      <div className="text-xs font-mono font-semibold text-indigo-300 select-all">
                        {selectedDetailLog.userEmail || (selectedDetailLog.user?.match(/\(([^)]+)\)/)?.[1] || "system_daemon@hagar.space")}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono mb-1">
                        {isAr ? "تاريخ ووقت الحدث بدقة" : "High-Precision Timestamp"}
                      </span>
                      <div className="text-xs font-mono text-slate-300">
                        {new Date(selectedDetailLog.timestamp).toLocaleString(isAr ? "ar-EG" : "en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit"
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono mb-1">
                        {isAr ? "القسم / الموديول الفرعي" : "System Component Module"}
                      </span>
                      <span className="inline-block px-2 py-0.5 rounded bg-indigo-950/40 text-indigo-300 text-[10px] font-semibold border border-indigo-500/20 font-mono uppercase">
                        {selectedDetailLog.module}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[10px] text-slate-500 font-mono mb-1">
                        {isAr ? "مستوى خطورة الحالة" : "Security Status Rating"}
                      </span>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold border ${
                        selectedDetailLog.status === "success" 
                          ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5"
                          : selectedDetailLog.status === "warning"
                          ? "border-amber-500/20 text-amber-400 bg-amber-500/5"
                          : "border-sky-500/20 text-sky-400 bg-sky-500/5"
                      }`}>
                        {(selectedDetailLog.status || "INFO").toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Complete Log Action details in block style */}
                  <div className="bg-gradient-to-r from-slate-950 to-slate-900/60 border border-slate-800 rounded-2xl p-4 text-right space-y-1.5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {isAr ? "تفاصيل الإجراء والمقصد" : "Captured Action & Intent"}
                    </h5>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                      {selectedDetailLog.action}
                    </p>
                  </div>
                </div>

                {/* Column 2: Specific User History (55%) */}
                <div className="lg:col-span-7 flex flex-col space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-850/50 pb-2">
                    <span className="bg-indigo-950/80 text-indigo-400 border border-indigo-500/20 rounded-xl px-2.5 py-0.5 text-[10px] font-mono font-bold">
                      {userLogs.length} {isAr ? "نشاط مسجل لهذا العضو" : "captured log events"}
                    </span>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 justify-end">
                      <span>{isAr ? "النشاط التاريخي والمستمر للزائر" : "Visitor Activity Footprint"}</span>
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    </h4>
                  </div>

                  <div className="flex-1 overflow-y-auto max-h-[360px] rounded-2xl border border-slate-850/80 bg-slate-950/30 divide-y divide-slate-850/40">
                    {userLogs.length === 0 ? (
                      <div className="py-12 text-center text-xs text-slate-500">
                        {isAr ? "لا يوجد سجل نشاط مسبق للبريد الحالي." : "No historic data traces found."}
                      </div>
                    ) : (
                      userLogs.map((hLog) => (
                        <div 
                          key={hLog.id} 
                          className={`p-3.5 transition-all text-right space-y-1.5 ${
                            hLog.id === selectedDetailLog.id 
                              ? "bg-indigo-650/10 border-r-4 border-indigo-500" 
                              : "hover:bg-slate-900/40"
                          }`}
                        >
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <span className="text-[10px] font-mono text-slate-500">
                              {new Date(hLog.timestamp).toLocaleString(isAr ? "ar-EG" : "en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                second: "2-digit",
                                day: "numeric",
                                month: "short"
                              })}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 text-[9px] font-mono border border-slate-800">
                                {hLog.module}
                              </span>
                              <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-mono font-bold border ${
                                hLog.status === "success" 
                                  ? "border-emerald-500/20 text-emerald-400 bg-emerald-500/5"
                                  : hLog.status === "warning"
                                  ? "border-amber-500/20 text-amber-400 bg-amber-500/5"
                                  : "border-sky-500/20 text-sky-400 bg-sky-500/5"
                              }`}>
                                {(hLog.status || "INFO").toUpperCase()}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed font-sans">
                            {hLog.action}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="bg-slate-950/60 border-t border-slate-850 p-4 shrink-0 flex justify-end gap-2">
              <button
                onClick={() => setSelectedDetailLog(null)}
                className="bg-slate-800 hover:bg-slate-750 text-white rounded-xl py-2 px-6 text-xs font-bold transition-all cursor-pointer border border-slate-700"
              >
                {isAr ? "إغلاق السجل" : "Close Analysis"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
