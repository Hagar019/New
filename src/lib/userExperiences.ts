import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { auth, db } from "./firebaseAuth";
import { logWalletTransaction } from "../types";

export interface UserExperience {
  id: string; // Document ID (usually same as userId)
  userId: string;
  name: string;
  avatar: string;
  text: string;
  createdAt: string;
  rewardGranted: boolean;
}

export const INITIAL_EXPERIENCES: UserExperience[] = [
  {
    id: "exp_omar",
    userId: "exp_omar",
    name: "م. عمر الفاروق (قناة فيزياء الكون)",
    avatar: "🪐",
    text: "استخدمت أدوات محاكاة الجاذبية والآركيد الفلكي لإنتاج فيديو عن الثقوب السوداء على يوتيوب. بفضل الشرح المبسط والرسوم المتحركة بالذكاء الاصطناعي، تضاعفت المشاهدات وتلقيت عروض رعاية ممتازة بكلفة نقرة (CPC) عالية جداً! موقع فضاء حجر هو الكنز الحقيقي لصناع المحتوى العلمي.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 5).toISOString(),
    rewardGranted: true
  },
  {
    id: "exp_sara",
    userId: "exp_sara",
    name: "د. سارة الأحمدي (مدونة فيزياء الجسيمات)",
    avatar: "⚛️",
    text: "سهلت لي حاسبة معادلات أينشتاين والنسبية العامة تصميم دروس تفاعلية مذهلة لطلابي. منصة صناعة المحتوى هنا وفرت عليّ ساعات من تصميم الجرافيك ومونتاج الرندرة المعقد. أنصح كل كاتب ومقدم محتوى علمي باعتماد هذا الفضاء كبيئة عمل أساسية.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 12).toISOString(),
    rewardGranted: true
  },
  {
    id: "exp_hassan",
    userId: "exp_hassan",
    name: "الأستاذ حسن الوجيه (معد في قنوات علمية)",
    avatar: "🌌",
    text: "ميكروفونات العزل الصوتي والبرمجيات الموصى بها في أكاديمية منشئي المحتوى رفعت من جودة إنتاجنا الصوتي بشكل لا يصدق. أداة محاكاة اعتراض المقذوفات الأيروديناميكية ممتعة وممتازة للتطبيق العملي الفوري في الفيديوهات التفاعلية.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 20).toISOString(),
    rewardGranted: true
  }
];

/**
 * Fetches all user experiences from Firestore.
 * Falls back to initial high-quality curated reviews if Firestore is empty or fails.
 */
export const fetchUserExperiences = async (): Promise<UserExperience[]> => {
  try {
    const colRef = collection(db, "user_experiences");
    const querySnapshot = await getDocs(colRef);
    const results: UserExperience[] = [];

    querySnapshot.forEach((docSnap) => {
      if (docSnap.exists()) {
        results.push(docSnap.data() as UserExperience);
      }
    });

    if (results.length === 0) {
      return INITIAL_EXPERIENCES;
    }

    // Sort descending by createdAt
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (err) {
    console.error("[User Experiences] Error fetching from Firestore:", err);
    return INITIAL_EXPERIENCES;
  }
};

/**
 * Submits a user experience.
 * Grants a $100 wallet bonus exactly once per user.
 */
export const submitUserExperience = async (
  text: string
): Promise<{ success: boolean; alreadyRewarded: boolean; error?: string }> => {
  const user = auth.currentUser;
  if (!user) {
    return { success: false, alreadyRewarded: false, error: "Authentication required" };
  }

  const userId = user.uid;
  const docId = userId; // One experience per user
  const docRef = doc(db, "user_experiences", docId);

  try {
    // 1. Check if they have already posted or if they were already rewarded
    const docSnap = await getDoc(docRef);
    const localClaimKey = `hagar_exp_rewarded_${userId}`;
    const localClaimed = localStorage.getItem(localClaimKey) === "true";

    let alreadyRewarded = localClaimed;
    if (docSnap.exists()) {
      const existing = docSnap.data();
      if (existing.rewardGranted) {
        alreadyRewarded = true;
      }
    }

    // 2. Determine display name and avatar
    let uName = user.displayName || user.email?.split("@")[0] || "مستكشف فيزيائي";
    const storedProfile = localStorage.getItem("hagar_user_profile");
    if (storedProfile) {
      try {
        const profile = JSON.parse(storedProfile);
        uName = profile.name || uName;
      } catch (e) {}
    }

    const avatars = ["🪐", "🚀", "☄️", "🌌", "⚛️", "⚡", "🔬", "🛰️"];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    const uAvatar = user.photoURL || randomAvatar;

    // 3. Write/Update doc in Firestore
    const experienceData: UserExperience = {
      id: docId,
      userId,
      name: uName,
      avatar: uAvatar,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      rewardGranted: true // They will be rewarded
    };

    await setDoc(docRef, experienceData);

    // 4. Pay reward if not already rewarded
    if (!alreadyRewarded) {
      logWalletTransaction(
        "earn",
        100.00,
        "One-time User Experience Reward",
        "مكافأة نشر تجربة المستخدم في المنصة لمرة واحدة"
      );
      localStorage.setItem(localClaimKey, "true");
    }

    return { success: true, alreadyRewarded };
  } catch (err: any) {
    console.error("[User Experiences] Error saving experience:", err);
    return { success: false, alreadyRewarded: false, error: err.message || "Failed to save" };
  }
};
