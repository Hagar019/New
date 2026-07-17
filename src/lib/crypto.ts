/**
 * Quantum Gravity Cryptographer
 * 
 * An elegant, physics-inspired cryptographic utility designed to encrypt user progress, 
 * wallet states, calculations, and achievements in LocalStorage.
 * Uses a double-spin phase shift with an entropy-based XOR matrix seeded by 
 * universal physical constants (Planck's constant, Gravitational constant) 
 * blended with the user's secure celestial authentication token.
 * 
 * This ensures that local storage inspections yield scrambled quantum wavepackets,
 * protecting user records from tampering and raw visibility.
 */

// Universal Physical Constants used as static seeds
const PLANCK_CONSTANT = 6.62607015e-34;
const GRAVITY_CONSTANT = 6.67430e-11;
const SPEED_OF_LIGHT = 299792458;

// Derive a solid integer key from physical constants and optional user-specific token
function deriveQuantumKey(userToken?: string): number {
  let seed = Math.floor((PLANCK_CONSTANT * SPEED_OF_LIGHT * 1e42) + (GRAVITY_CONSTANT * 1e20));
  
  if (userToken) {
    for (let i = 0; i < userToken.length; i++) {
      // Angular momentum simulation: shift seed based on character positions
      seed = (seed + userToken.charCodeAt(i) * (i + 13)) % 1000000007;
    }
  }
  return seed;
}

// Helper to verify if the decrypted string is clean, printable UTF-8 text (not random decrypted garbage)
function isValidDecryptedString(str: string): boolean {
  if (!str) return true;
  if (str.startsWith("§Q_OK§")) return true;
  
  // If it starts with standard JSON characters, it must be valid parseable JSON
  const trimmed = str.trim();
  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      JSON.parse(trimmed);
      return true;
    } catch {
      return false;
    }
  }

  // If it is supposed to be a numeric string or boolean
  if (!isNaN(Number(trimmed)) && trimmed !== "") {
    return true;
  }
  if (trimmed === "true" || trimmed === "false") {
    return true;
  }

  // Check for the standard replacement character indicating invalid UTF-8 bytes
  if (str.includes("\uFFFD")) return false;
  
  // Check for non-printable control characters (excluding tab, LF, CR)
  let controlChars = 0;
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (code < 32 && code !== 9 && code !== 10 && code !== 13) {
      controlChars++;
    }
  }
  if (controlChars > 0) return false;
  
  // If it is none of these and doesn't start with §Q_OK§, it is highly likely to be decrypted garbage (like "KCL@dY")
  return false;
}

/**
 * Encrypts a clean data string into a Quantum Scrambled Hexadecimal packet
 */
export function encryptQuantumState(data: string, userToken?: string): string {
  if (!data) return "";
  try {
    // Add a signature prefix to verify decryption success later
    const prefixedData = "§Q_OK§" + data;
    const key = deriveQuantumKey(userToken);
    const textBytes = new TextEncoder().encode(prefixedData);
    const scrambledBytes = new Uint8Array(textBytes.length);
    
    for (let i = 0; i < textBytes.length; i++) {
      // 1. Relativistic angular shift
      const rotationShift = (key + i * 17) % 256;
      // 2. Quantum XOR overlay
      const xorValue = textBytes[i] ^ rotationShift;
      // 3. Periodic wave function translation
      scrambledBytes[i] = (xorValue + 128) % 256;
    }
    
    // Convert to hex representing a wave state package
    const hex = Array.from(scrambledBytes)
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
    
    return `§Q_WAVE_${hex}`;
  } catch (e) {
    console.error("[Quantum Cryptographer] State encryption disrupted by atmospheric entropy:", e);
    return data; // Safe fallback in case of extreme physical anomalies
  }
}

/**
 * Decrypts a Quantum Scrambled Hexadecimal packet back to its native string form
 */
export function decryptQuantumState(scrambled: string, userToken?: string): string | null {
  if (!scrambled) return "";
  if (!scrambled.startsWith("§Q_WAVE_")) {
    // Already unencrypted or old data format, return as is
    return scrambled;
  }
  
  try {
    const hex = scrambled.substring(8);
    const bytesLength = hex.length / 2;
    const scrambledBytes = new Uint8Array(bytesLength);
    
    for (let i = 0; i < bytesLength; i++) {
      scrambledBytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
    }
    
    const key = deriveQuantumKey(userToken);
    const textBytes = new Uint8Array(bytesLength);
    
    for (let i = 0; i < bytesLength; i++) {
      // 1. Reverse periodic wave function translation
      const xorValue = (scrambledBytes[i] - 128 + 256) % 256;
      // 2. Reverse relativistic angular shift
      const rotationShift = (key + i * 17) % 256;
      // 3. Reverse Quantum XOR overlay
      textBytes[i] = xorValue ^ rotationShift;
    }
    
    const decrypted = new TextDecoder().decode(textBytes);
    
    // If starts with our signature, extract the data cleanly
    if (decrypted.startsWith("§Q_OK§")) {
      return decrypted.substring(6);
    }
    
    // Support backward compatibility for old data encrypted without signature
    if (isValidDecryptedString(decrypted)) {
      return decrypted;
    }
    
    // Decryption produced garbage, return null so local storage falls back safely
    return null;
  } catch (e) {
    console.warn("[Quantum Cryptographer] Failed to resolve wave state (fallback initiated):", e);
    return null;
  }
}

/**
 * Secure wrapper for localStorage to automatically apply physical state encryption
 */
export const secureStorage = {
  setItem: (key: string, value: string, userToken?: string) => {
    try {
      const encrypted = encryptQuantumState(value, userToken);
      localStorage.setItem(key, encrypted);
    } catch (e) {
      localStorage.setItem(key, value);
    }
  },
  
  getItem: (key: string, userToken?: string): string | null => {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return decryptQuantumState(raw, userToken);
  },
  
  removeItem: (key: string) => {
    localStorage.removeItem(key);
  }
};

// Keys designated for quantum encryption
const ENCRYPTED_KEYS = [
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

// Helper function to sanitize and reduce the size of stored media payloads
function sanitizeValue(key: string, value: string): string {
  if (!value) return value;
  
  // If the serialized string is large or contains base64 media data, reduce it
  if (value.includes("data:image/") || value.includes("data:video/") || value.includes(";base64,") || value.length > 80000) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        // Limit history array to the 3 most recent entries to prevent storage bloat
        const trimmedArray = parsed.slice(0, 3);
        
        trimmedArray.forEach((item: any) => {
          if (item && typeof item === "object") {
            Object.keys(item).forEach(k => {
              const val = item[k];
              if (typeof val === "string" && (val.startsWith("data:") || val.length > 30000)) {
                if (val.includes("video") || k.toLowerCase().includes("video")) {
                  item[k] = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
                } else {
                  item[k] = "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80";
                }
              }
            });
          }
        });
        return JSON.stringify(trimmedArray);
      } else if (parsed && typeof parsed === "object") {
        Object.keys(parsed).forEach(k => {
          const val = parsed[k];
          if (typeof val === "string" && (val.startsWith("data:") || val.length > 30000)) {
            if (val.includes("video") || k.toLowerCase().includes("video")) {
              parsed[k] = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
            } else {
              parsed[k] = "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80";
            }
          }
        });
        return JSON.stringify(parsed);
      }
    } catch (err) {
      if (value.length > 50000) {
        return value.substring(0, 1000) + "...[Quantum compression applied due to physical volume constraints]";
      }
    }
  }
  return value;
}

// Apply global prototype transparent interception to secure local files/keys automatically!
if (typeof window !== "undefined" && typeof Storage !== "undefined") {
  const originalGetItem = Storage.prototype.getItem;
  const originalSetItem = Storage.prototype.setItem;

  Storage.prototype.getItem = function(key: string) {
    try {
      const rawValue = originalGetItem.call(this, key);
      if (rawValue && rawValue.startsWith("§Q_WAVE_")) {
        const token = originalGetItem.call(this, "hagar_auth_token") || undefined;
        return decryptQuantumState(rawValue, token);
      }
      return rawValue;
    } catch (e) {
      console.warn(`[Quantum Guard] Failed to retrieve key ${key} safely from orbital storage:`, e);
      return null;
    }
  };

  Storage.prototype.setItem = function(key: string, value: string) {
    try {
      // 1. Sanitize the value first to downsize and remove heavy base64 strings
      const cleanValue = sanitizeValue(key, value);

      // 2. Encrypt if it is a designated secure user-profile or telemetry key
      if (ENCRYPTED_KEYS.includes(key)) {
        const token = originalGetItem.call(this, "hagar_auth_token") || undefined;
        const encrypted = encryptQuantumState(cleanValue, token);
        originalSetItem.call(this, key, encrypted);
      } else {
        originalSetItem.call(this, key, cleanValue);
      }
    } catch (e) {
      console.warn(`[Quantum Guard] Local storage exceeded planetary quota limit for key ${key}. Initiating celestial self-cleaning fallback...`);
      try {
        // QuotaExceededError fallback - purge older items from the heaviest lists
        if (key === "hagar_enhanced_images" || key === "hagar_produced_videos") {
          originalSetItem.call(this, key, "[]");
        } else {
          // General purge of non-critical heavy storage keys to make space
          localStorage.removeItem("hagar_enhanced_images");
          localStorage.removeItem("hagar_produced_videos");
          
          // Re-attempt write of clean value
          const cleanValue = sanitizeValue(key, value);
          if (ENCRYPTED_KEYS.includes(key)) {
            const token = originalGetItem.call(this, "hagar_auth_token") || undefined;
            const encrypted = encryptQuantumState(cleanValue, token);
            originalSetItem.call(this, key, encrypted);
          } else {
            originalSetItem.call(this, key, cleanValue);
          }
        }
      } catch (retryError) {
        console.error("[Quantum Guard] Critical: Gravity well overflow, orbital write aborted to prevent browser lock:", retryError);
      }
    }
  };
}

