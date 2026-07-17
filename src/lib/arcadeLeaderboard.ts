import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { auth, db } from "./firebaseAuth";

export interface ArcadeLeaderboardEntry {
  id: string;
  name: string;
  score: number;
  level: number;
  gameType: "Orbit" | "Aero";
  avatar: string;
  userId: string;
  createdAt: string;
}

export const INITIAL_RIVALS: ArcadeLeaderboardEntry[] = [
  { id: "galileo", name: "Galileo Galilei", score: 18500, level: 18, gameType: "Aero", avatar: "🪐", userId: "galileo", createdAt: new Date().toISOString() },
  { id: "feynman", name: "Richard Feynman", score: 14200, level: 14, gameType: "Aero", avatar: "⚛️", userId: "feynman", createdAt: new Date().toISOString() },
  { id: "bohr", name: "Niels Bohr", score: 11500, level: 11, gameType: "Aero", avatar: "🌌", userId: "bohr", createdAt: new Date().toISOString() },
  { id: "planck", name: "Max Planck", score: 8200, level: 8, gameType: "Aero", avatar: "⚡", userId: "planck", createdAt: new Date().toISOString() },
  { id: "newton", name: "Isaac Newton", score: 4500, level: 5, gameType: "Aero", avatar: "🍎", userId: "newton", createdAt: new Date().toISOString() }
];

/**
 * Syncs the user's score to the global Firestore leaderboard if authenticated.
 * It checks if an existing score for this game mode is higher before overwriting.
 */
export const syncLeaderboardEntry = async (
  gameType: "Orbit" | "Aero",
  score: number,
  level: number
): Promise<boolean> => {
  const user = auth.currentUser;
  if (!user) {
    console.log("[Arcade Leaderboard] No authenticated user. Skipping Firestore sync.");
    return false;
  }

  // Firestore entry ID is uniquely built as userId_gameType to keep exactly one entry per game mode
  const entryId = `${user.uid}_${gameType}`;
  const docRef = doc(db, "leaderboard", entryId);

  try {
    // 1. Check if an existing high score is already saved
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const existingData = docSnap.data();
      if (existingData.score >= score) {
        console.log(`[Arcade Leaderboard] Existing score (${existingData.score}) is higher/equal than current (${score}). No update needed.`);
        return true;
      }
    }

    // 2. Resolve user's display name
    let uName = user.displayName || user.email?.split("@")[0] || "Dr. Hagar Astro";
    const storedProfile = localStorage.getItem("hagar_user_profile");
    if (storedProfile) {
      try {
        const profile = JSON.parse(storedProfile);
        uName = profile.name || uName;
      } catch (e) {}
    }

    // 3. Resolve suitable avatar
    const avatar = gameType === "Orbit" ? "🚀" : "✈️";

    // 4. Create LeaderboardEntry matching the firestore rules validation schema
    const entryData: ArcadeLeaderboardEntry = {
      id: entryId,
      name: uName,
      score: Math.round(score),
      level: Math.round(level),
      gameType,
      avatar,
      userId: user.uid,
      createdAt: new Date().toISOString()
    };

    await setDoc(docRef, entryData);
    console.log(`[Arcade Leaderboard] Successfully saved score of ${score} to Firestore.`);
    return true;
  } catch (err) {
    console.error("[Arcade Leaderboard] Failed to sync high score to Firestore:", err);
    return false;
  }
};

/**
 * Fetches the global leaderboard from Firestore.
 * If empty, it returns the standard set of physics historical rivals.
 */
export const fetchGlobalLeaderboard = async (): Promise<ArcadeLeaderboardEntry[]> => {
  try {
    const colRef = collection(db, "leaderboard");
    const querySnapshot = await getDocs(colRef);
    const results: ArcadeLeaderboardEntry[] = [];

    querySnapshot.forEach((docSnap) => {
      if (docSnap.exists()) {
        results.push(docSnap.data() as ArcadeLeaderboardEntry);
      }
    });

    if (results.length === 0) {
      return INITIAL_RIVALS;
    }

    // Sort descending by score
    return results.sort((a, b) => b.score - a.score);
  } catch (err) {
    console.error("[Arcade Leaderboard] Error fetching global leaderboard from Firestore:", err);
    // Fall back to simulated rivals if offline or if database read fails
    return INITIAL_RIVALS;
  }
};
