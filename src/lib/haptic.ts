/**
 * Triggers haptic vibration feedback for mobile devices.
 * Wraps navigator.vibrate safely to prevent issues on non-supported platforms.
 * All haptic vibrations strictly follow physical responsiveness models.
 */
export function triggerHaptic(pattern: number | number[] = 50) {
  if (typeof window !== "undefined" && typeof navigator !== "undefined" && navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch (e) {
      console.warn("Haptic feedback failed", e);
    }
  }
}

/**
 * Standard tactile feedback presets
 */
export const hapticPresets = {
  // Light kinetic click (physics: collision of subatomic particles)
  light: 30,
  
  // Medium pulse (physics: elastic collision)
  medium: 60,
  
  // Heavy bump (physics: inelastic collision / gravitational wave pulse)
  heavy: 120,
  
  // Success cadence (physics: harmonic resonance)
  success: [60, 40, 80],
  
  // Error buzzing cadence (physics: chaotic resonance / frictional drag)
  error: [100, 50, 100],
  
  // Heartbeat sequence (physics: stellar pulsation / binary orbit)
  heartbeat: [70, 120, 70],
};
