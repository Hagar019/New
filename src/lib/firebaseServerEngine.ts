import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDocs, collection, deleteDoc } from "firebase/firestore";
import fs from "fs";
import path from "path";

// Define Data Types matching server.ts
export interface UserData {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  bio: string;
  createdAt: string;
  token?: string;
  syncedData?: Record<string, any>;
  rankId?: string;
}

export interface Advertiser {
  id: string;
  name: string;
  nameAr: string;
  logoUrl?: string;
  website?: string;
  createdAt: string;
}

export interface GuestOfHonor {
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
  isHighlighted?: boolean;
}

export interface RankPermissions {
  canUseCalculator: boolean;
  canUseSocialSuite: boolean;
  canUseVideoEditor: boolean;
  canUseImageEnhancer: boolean;
  canUseDownloader: boolean;
  canUsePdfMaker: boolean;
  canAccessVault: boolean;
}

export interface RankData {
  id: string;
  name: string;
  nameAr: string;
  color: string;
  permissions: RankPermissions;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  active: boolean;
}

export interface GiveawayParticipant {
  userId: string;
  name: string;
  email?: string;
  joinedAt: string;
}

export interface Giveaway {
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

export interface MaintenanceSchedule {
  id: string;
  taskType: string;
  time: string;
  days: string[];
  active: boolean;
  lastRun: string | null;
}

// 1. Initialize Firebase from Applet Config
const configPath = path.join(process.cwd(), "firebase-applet-config.json");
let db: any;

try {
  if (fs.existsSync(configPath)) {
    const firebaseConfig = JSON.parse(fs.readFileSync(configPath, "utf8"));
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId || "(default)");
    console.log(`[Firebase Server Engine] Firestore initialized with database ID: ${firebaseConfig.firestoreDatabaseId || "(default)"}`);
  } else {
    console.warn(`[Firebase Server Engine] Config file not found at ${configPath}. Operations will fallback.`);
  }
} catch (err) {
  console.error("[Firebase Server Engine] Error initializing Firebase app:", err);
}

// Helper to check if Firestore is ready
export function isFirestoreReady(): boolean {
  return !!db;
}

// -----------------------------------------------------------------
// COLD START SYNCHRONIZATION: pull Firestore collections to Local DB
// -----------------------------------------------------------------
export async function syncFirestoreToLocal(dataDir: string) {
  if (!isFirestoreReady()) {
    console.warn("[Firebase Server Engine] Firestore not ready. Skipping sync.");
    return;
  }

  console.log("[Firebase Server Engine] Launching deep astrophysical cold-start sync...");

  try {
    // A. Sync Users
    const usersCol = collection(db, "users");
    const usersSnapshot = await getDocs(usersCol);
    const usersMap: Record<string, UserData> = {};
    usersSnapshot.forEach((d) => {
      usersMap[d.id] = d.data() as UserData;
    });

    if (Object.keys(usersMap).length > 0) {
      const usersFile = path.join(dataDir, "users_db.json");
      // Check if file starts with JSON or is encrypted.
      // We write to the local file using standard save mechanism in server.ts
      console.log(`[Firebase Server Engine] Pulled ${Object.keys(usersMap).length} users from Firestore.`);
      // Return the pulled users so server.ts can save them encrypted
      return {
        users: usersMap,
        banned: await syncBannedUsersToLocal(),
        honors: await syncHonorsToLocal(),
        ranks: await syncRanksToLocal(),
        subscribers: await syncSubscribersToLocal(),
        schedules: await syncSchedulesToLocal(),
        giveaways: await syncGiveawaysToLocal()
      };
    }
  } catch (err) {
    console.error("[Firebase Server Engine] Error during deep sync:", err);
  }
  return null;
}

async function syncBannedUsersToLocal(): Promise<string[]> {
  try {
    const col = collection(db, "banned_users");
    const snapshot = await getDocs(col);
    const list: string[] = [];
    snapshot.forEach((d) => {
      list.push(d.id);
    });
    return list;
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching banned users:", err);
    return [];
  }
}

async function syncHonorsToLocal(): Promise<{ advertisers: Advertiser[]; guestsOfHonor: GuestOfHonor[] }> {
  const result = { advertisers: [] as Advertiser[], guestsOfHonor: [] as GuestOfHonor[] };
  try {
    const advCol = collection(db, "advertisers");
    const advSnapshot = await getDocs(advCol);
    advSnapshot.forEach((d) => {
      result.advertisers.push(d.data() as Advertiser);
    });

    const guestCol = collection(db, "guests_of_honor");
    const guestSnapshot = await getDocs(guestCol);
    guestSnapshot.forEach((d) => {
      result.guestsOfHonor.push(d.data() as GuestOfHonor);
    });
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching honors:", err);
  }
  return result;
}

async function syncRanksToLocal(): Promise<Record<string, RankData>> {
  const result: Record<string, RankData> = {};
  try {
    const col = collection(db, "ranks");
    const snapshot = await getDocs(col);
    snapshot.forEach((d) => {
      result[d.id] = d.data() as RankData;
    });
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching ranks:", err);
  }
  return result;
}

// -----------------------------------------------------------------
// MUTATION PROPAGATION: write-through cache to Firestore
// -----------------------------------------------------------------

export async function dbSaveUser(user: UserData) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "users", user.id);
    await setDoc(docRef, user);
    console.log(`[Firebase Server Engine] Propagated user state for ${user.email} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save user ${user.id} to Firestore:`, err);
  }
}

export async function dbSaveBannedUsers(bannedIds: string[]) {
  if (!isFirestoreReady()) return;
  try {
    // For ban lists, we want to write them as entries
    // For simplicity, we write each userId as a document in banned_users collection
    // 1. Get existing documents to clear
    const colRef = collection(db, "banned_users");
    const snapshot = await getDocs(colRef);
    for (const docSnap of snapshot.docs) {
      await deleteDoc(doc(db, "banned_users", docSnap.id));
    }
    // 2. Add the new ones
    for (const userId of bannedIds) {
      const docRef = doc(db, "banned_users", userId);
      await setDoc(docRef, { userId, bannedAt: new Date().toISOString() });
    }
    console.log(`[Firebase Server Engine] Propagated ${bannedIds.length} banned users to Firestore.`);
  } catch (err) {
    console.error("[Firebase Server Engine] Failed to save banned users to Firestore:", err);
  }
}

export async function dbSaveAdvertiser(adv: Advertiser) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "advertisers", adv.id);
    await setDoc(docRef, adv);
    console.log(`[Firebase Server Engine] Propagated advertiser partner ${adv.name} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save advertiser ${adv.id} to Firestore:`, err);
  }
}

export async function dbDeleteAdvertiser(id: string) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "advertisers", id);
    await deleteDoc(docRef);
    console.log(`[Firebase Server Engine] Deleted advertiser partner ${id} from Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to delete advertiser ${id} from Firestore:`, err);
  }
}

export async function dbSaveGuest(guest: GuestOfHonor) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "guests_of_honor", guest.id);
    await setDoc(docRef, guest);
    console.log(`[Firebase Server Engine] Propagated guest of honor ${guest.name} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save guest ${guest.id} to Firestore:`, err);
  }
}

export async function dbDeleteGuest(id: string) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "guests_of_honor", id);
    await deleteDoc(docRef);
    console.log(`[Firebase Server Engine] Deleted guest of honor ${id} from Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to delete guest ${id} from Firestore:`, err);
  }
}

async function syncSubscribersToLocal(): Promise<NewsletterSubscriber[]> {
  const list: NewsletterSubscriber[] = [];
  try {
    const col = collection(db, "newsletter_subscribers");
    const snapshot = await getDocs(col);
    snapshot.forEach((d) => {
      list.push(d.data() as NewsletterSubscriber);
    });
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching subscribers:", err);
  }
  return list;
}

export async function dbSaveSubscriber(subscriber: NewsletterSubscriber) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "newsletter_subscribers", subscriber.id);
    await setDoc(docRef, subscriber);
    console.log(`[Firebase Server Engine] Propagated newsletter subscription for ${subscriber.email} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save subscriber ${subscriber.id} to Firestore:`, err);
  }
}

export async function dbDeleteSubscriber(id: string) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "newsletter_subscribers", id);
    await deleteDoc(docRef);
    console.log(`[Firebase Server Engine] Deleted newsletter subscriber ${id} from Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to delete subscriber ${id} from Firestore:`, err);
  }
}

export async function dbSaveRank(rank: RankData) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "ranks", rank.id);
    await setDoc(docRef, rank);
    console.log(`[Firebase Server Engine] Propagated permission rank ${rank.name} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save rank ${rank.id} to Firestore:`, err);
  }
}

async function syncSchedulesToLocal(): Promise<MaintenanceSchedule[]> {
  const list: MaintenanceSchedule[] = [];
  try {
    const col = collection(db, "maintenance_schedules");
    const snapshot = await getDocs(col);
    snapshot.forEach((d) => {
      list.push(d.data() as MaintenanceSchedule);
    });
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching maintenance schedules:", err);
  }
  return list;
}

export async function dbSaveSchedule(schedule: MaintenanceSchedule) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "maintenance_schedules", schedule.id);
    await setDoc(docRef, schedule);
    console.log(`[Firebase Server Engine] Saved maintenance schedule ${schedule.id} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save schedule ${schedule.id} to Firestore:`, err);
  }
}

export async function dbDeleteSchedule(id: string) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "maintenance_schedules", id);
    await deleteDoc(docRef);
    console.log(`[Firebase Server Engine] Deleted maintenance schedule ${id} from Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to delete schedule ${id} from Firestore:`, err);
  }
}

async function syncGiveawaysToLocal(): Promise<Giveaway[]> {
  const list: Giveaway[] = [];
  try {
    const col = collection(db, "giveaways");
    const snapshot = await getDocs(col);
    snapshot.forEach((d) => {
      list.push(d.data() as Giveaway);
    });
  } catch (err) {
    console.error("[Firebase Server Engine] Error fetching giveaways:", err);
  }
  return list;
}

export async function dbSaveGiveaway(giveaway: Giveaway) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "giveaways", giveaway.id);
    await setDoc(docRef, giveaway);
    console.log(`[Firebase Server Engine] Saved giveaway ${giveaway.id} to Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to save giveaway ${giveaway.id} to Firestore:`, err);
  }
}

export async function dbDeleteGiveaway(id: string) {
  if (!isFirestoreReady()) return;
  try {
    const docRef = doc(db, "giveaways", id);
    await deleteDoc(docRef);
    console.log(`[Firebase Server Engine] Deleted giveaway ${id} from Firestore.`);
  } catch (err) {
    console.error(`[Firebase Server Engine] Failed to delete giveaway ${id} from Firestore:`, err);
  }
}
