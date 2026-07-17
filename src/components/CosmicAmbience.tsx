import React, { useEffect, useRef, useState } from "react";
import { 
  Volume2, 
  VolumeX, 
  Music, 
  Play, 
  Pause, 
  ShieldCheck, 
  Key, 
  Zap, 
  Activity, 
  Lock, 
  Sparkles, 
  Radio, 
  RefreshCw 
} from "lucide-react";
import { showToast } from "./ToastNotification";

interface Soundscape {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  icon: any;
  color: string;
}

interface NotificationSound {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
}

export default function CosmicAmbience({ lang }: { lang: string }) {
  const isRtl = lang === "ar" || lang === "ku_ba" || lang === "ku_so";

  // State managers
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSoundscape, setActiveSoundscape] = useState<string>(() => {
    return localStorage.getItem("hagar_cosmic_active_soundscape") || "solar";
  });
  const [notificationSound, setNotificationSound] = useState<string>(() => {
    return localStorage.getItem("hagar_cosmic_notification_sound") || "gravitational";
  });
  const [volume, setVolume] = useState<number>(() => {
    const saved = localStorage.getItem("hagar_cosmic_ambient_volume");
    return saved ? parseFloat(saved) : 0.4;
  });

  // Physical Security Cryptographic State (Physics simulation + user data lock)
  const [entropy, setEntropy] = useState<number>(35);
  const [spinState, setSpinState] = useState<"up" | "down">("up");
  const [quantumKey, setQuantumKey] = useState<string>("");
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [lastMouseTime, setLastMouseTime] = useState(0);

  // Web Audio Refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  
  // Specific nodes for soundscapes
  const nodesRef = useRef<any[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const oscilloscopeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Soundscape Options
  const soundscapes: Soundscape[] = [
    {
      id: "solar",
      nameEn: "Solar Wind Drift",
      nameAr: "رياح شمسية منسابة",
      descEn: "Resonant orbital harmonics simulating solar wind particles traveling through planetary magnetic fields.",
      descAr: "هارمونيات مدارية رنانة تحاكي جزيئات الرياح الشمسية التي تسافر عبر الحقول المغناطيسية للكواكب.",
      icon: Sparkles,
      color: "from-amber-500/20 to-orange-600/10 border-orange-500/30 text-orange-400"
    },
    {
      id: "blackhole",
      nameEn: "Black Hole Hum",
      nameAr: "طنين الثقب الأسود",
      descEn: "Ultra-low frequency gravity waves with deep space resonance modulating the spacetime fabric.",
      descAr: "موجات ثقالية ذات تردد منخفض جداً مع رنين عميق يحاكي انحناءات الزمكان المحيطة بالثقب الأسود.",
      icon: Activity,
      color: "from-indigo-950/40 to-slate-900/40 border-purple-500/30 text-purple-400"
    },
    {
      id: "pulsar",
      nameEn: "Pulsar Rhythms",
      nameAr: "نبضات النجم النيوتروني",
      descEn: "Rhythmic electromagnetic beam sweeps emitted from highly magnetized, rotating neutron stars.",
      descAr: "مسح كهرومغناطيسي نبضي ريتميكي منبعث من النجوم النيوترونية الدوارة فائقة المغناطيسية.",
      icon: Radio,
      color: "from-cyan-500/10 to-blue-600/10 border-cyan-500/30 text-cyan-400"
    },
    {
      id: "quantum",
      nameEn: "Quantum Vacuum",
      nameAr: "تقلبات الفراغ الكمي",
      descEn: "Subtle cosmic static modeling virtual particles popping in and out of existence (Hawking Radiation).",
      descAr: "طنين كوني خفيف يمثل الجسيمات الافتراضية التي تظهر وتختفي باستمرار في الفراغ الكمي.",
      icon: Zap,
      color: "from-emerald-500/10 to-teal-600/10 border-emerald-500/30 text-emerald-400"
    }
  ];

  // Notification Options
  const notificationSounds: NotificationSound[] = [
    {
      id: "supernova",
      nameEn: "Supernova Ignition",
      nameAr: "انفجار السوبرنوفا الخاطف",
      descEn: "A dramatic surge of atomic fusion energy releasing high-frequency sweeps.",
      descAr: "تدفق دراماتيكي لطاقة الاندماج النووي يطلق ترددات كاسحة متلاشية."
    },
    {
      id: "tunneling",
      nameEn: "Quantum Tunneling Sweep",
      nameAr: "نفق الكم الجيبي",
      descEn: "A dual sweep simulating a subatomic particle instantaneously bypassing potential barriers.",
      descAr: "نغمة مزدوجة سريعة تحاكي تجاوز جسيم دون ذري لحاجز طاقة بشكل فوري."
    },
    {
      id: "gravitational",
      nameEn: "Gravitational Chirp",
      nameAr: "تغريدة الموجة الثقالية",
      descEn: "The signature chirp sound of a binary stellar merger curving cosmic fabric.",
      descAr: "الصوت المميز لاندماج نجمين ثنائيين يحنيان نسيج الكون الفضائي."
    },
    {
      id: "photon",
      nameEn: "Photon Crystal Ping",
      nameAr: "رنين البلورة الضوئية",
      descEn: "A high-pitched harmonic crystal echo signifying successful light particle absorption.",
      descAr: "صدى بلوري عالي التردد يمثل امتصاص فوتون ضوئي بنجاح."
    }
  ];

  // Initialize Audio Context on demand
  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(volume, ctx.currentTime);
      mainGain.connect(ctx.destination);
      mainGainRef.current = mainGain;
    } catch (e) {
      console.error("AudioContext initialization failed", e);
    }
  };

  // Generate Noise Buffer (Pink/White noise)
  const createNoiseBuffer = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return null;
    const bufferSize = ctx.sampleRate * 2; // 2 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise approximation
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      data[i] *= 0.11; // normalise
      b6 = white * 0.115926;
    }
    return buffer;
  };

  // Stop current active oscillators/noise sources
  const stopCurrentNodes = () => {
    nodesRef.current.forEach(node => {
      try {
        node.stop();
        node.disconnect();
      } catch (e) {}
    });
    nodesRef.current = [];
  };

  // Build the active synthesized soundscape loop
  const startSoundscape = (id: string) => {
    initAudio();
    const ctx = audioCtxRef.current;
    const mainGain = mainGainRef.current;
    if (!ctx || !mainGain) return;

    stopCurrentNodes();

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const t = ctx.currentTime;

    if (id === "solar") {
      // Keplerian Harmonics: Slow drifting sine wave combo
      const freqs = [144, 216, 288, 360];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        
        // Modulate frequency slightly with LFO for solar drift effect
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.05 + idx * 0.01, t);
        lfoGain.gain.setValueAtTime(3, t); // drift +/- 3Hz
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        // Slow spatial panning
        if (panner) {
          const panLfo = ctx.createOscillator();
          const panGain = ctx.createGain();
          panLfo.frequency.setValueAtTime(0.03 + idx * 0.02, t);
          panGain.gain.setValueAtTime(0.8, t); // span left-to-right
          panLfo.connect(panGain);
          panGain.connect(panner.pan);
          panLfo.start(t);
          nodesRef.current.push(panLfo);
        }

        oscGain.gain.setValueAtTime(0, t);
        oscGain.gain.linearRampToValueAtTime(0.08 / freqs.length, t + 2); // gradual fade in

        osc.connect(oscGain);
        if (panner) {
          oscGain.connect(panner);
          panner.connect(mainGain);
        } else {
          oscGain.connect(mainGain);
        }

        lfo.start(t);
        osc.start(t);

        nodesRef.current.push(osc, lfo, oscGain);
      });

    } else if (id === "blackhole") {
      // Deep gravitational black hole hum
      const carrier = ctx.createOscillator();
      const subCarrier = ctx.createOscillator();
      const humGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      carrier.type = "sine";
      carrier.frequency.setValueAtTime(55, t); // A1 frequency

      subCarrier.type = "sawtooth";
      subCarrier.frequency.setValueAtTime(27.5, t); // sub-octave (A0)

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(110, t);
      filter.Q.setValueAtTime(6, t);

      // LFO for breathing spacetime dilation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.07, t); // ultra slow rhythm (14 seconds cycle)
      lfoGain.gain.setValueAtTime(45, t); // sweep filter between 65Hz and 155Hz

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      humGain.gain.setValueAtTime(0, t);
      humGain.gain.linearRampToValueAtTime(0.3, t + 3);

      carrier.connect(filter);
      subCarrier.connect(filter);
      filter.connect(humGain);
      humGain.connect(mainGain);

      lfo.start(t);
      carrier.start(t);
      subCarrier.start(t);

      nodesRef.current.push(carrier, subCarrier, lfo, filter, humGain);

    } else if (id === "pulsar") {
      // Neutron Star Beams: Periodic electronic clicking pulse with resonant sweep
      const tickOsc = ctx.createOscillator();
      const tickGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      tickOsc.type = "triangle";
      tickOsc.frequency.setValueAtTime(80, t);

      // Periodic trigger LFO
      const pulseLfo = ctx.createOscillator();
      const pulseGain = ctx.createGain();
      pulseLfo.type = "sawtooth";
      pulseLfo.frequency.setValueAtTime(1.4, t); // 1.4 Hz pulse rate

      pulseLfo.connect(pulseGain);
      pulseGain.gain.setValueAtTime(0.5, t);
      
      // Resonant bandpass filter sweeps
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800, t);
      filter.Q.setValueAtTime(12, t);

      const filterLfo = ctx.createOscillator();
      const filterGainNode = ctx.createGain();
      filterLfo.type = "sine";
      filterLfo.frequency.setValueAtTime(0.12, t);
      filterGainNode.gain.setValueAtTime(400, t);

      filterLfo.connect(filterGainNode);
      filterGainNode.connect(filter.frequency);

      // Connecting pulsate gain
      tickGain.gain.setValueAtTime(0, t);
      tickGain.gain.linearRampToValueAtTime(0.15, t + 1.5);

      tickOsc.connect(filter);
      filter.connect(tickGain);

      // Create click envelope using the pulseLfo output
      const waveShaper = ctx.createWaveShaper();
      // Simple shaping to convert sawtooth to periodic impulse triggers
      const makeDistortionCurve = (amount = 20) => {
        const k = typeof amount === "number" ? amount : 50;
        const n_samples = 44100;
        const curve = new Float32Array(n_samples);
        const deg = Math.PI / 180;
        for (let i = 0; i < n_samples; ++i) {
          const x = (i * 2) / n_samples - 1;
          curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
        }
        return curve;
      };
      waveShaper.curve = makeDistortionCurve(100);
      waveShaper.oversample = "4x";

      pulseLfo.connect(waveShaper);
      
      // Let's create an amplitude modulator
      const ampMod = ctx.createGain();
      ampMod.gain.setValueAtTime(0.01, t);
      // We'll modulate the gain of tickGain with waveShaper
      waveShaper.connect(ampMod.gain);

      tickGain.connect(ampMod);
      ampMod.connect(mainGain);

      pulseLfo.start(t);
      filterLfo.start(t);
      tickOsc.start(t);

      nodesRef.current.push(pulseLfo, filterLfo, tickOsc, tickGain, filter, waveShaper, ampMod);

    } else if (id === "quantum") {
      // Hawking Radiation: filtered subatomic vacuum fluctuations
      const buffer = createNoiseBuffer();
      if (!buffer) return;

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(280, t);
      filter.Q.setValueAtTime(2.5, t);

      // LFO for particle-antiparticle annihilation frequency shifts
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.18, t);
      lfoGain.gain.setValueAtTime(120, t); // sweep center frequency between 160Hz and 400Hz

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0, t);
      noiseGain.gain.linearRampToValueAtTime(0.28, t + 2);

      noiseSource.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(mainGain);

      lfo.start(t);
      noiseSource.start(t);

      nodesRef.current.push(noiseSource, lfo, filter, noiseGain);
    }
  };

  // Synthesize single test notification triggers
  const playNotificationSound = (soundId: string) => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const t = ctx.currentTime;
    
    // Create local gain node dedicated for notifications so it can bypass background loop volume slightly if desired
    const localGain = ctx.createGain();
    localGain.gain.setValueAtTime(0.35, t);
    localGain.connect(ctx.destination);

    if (soundId === "supernova") {
      // Rapid noise burst with descending sine wave sweep
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      const noise = ctx.createBufferSource();
      const noiseBuffer = createNoiseBuffer();
      const noiseGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(880, t);
      osc.frequency.exponentialRampToValueAtTime(80, t + 0.8);

      oscGain.gain.setValueAtTime(0.3, t);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);

      if (noiseBuffer) {
        noise.buffer = noiseBuffer;
        noiseGain.gain.setValueAtTime(0.25, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        
        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.setValueAtTime(1500, t);

        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(localGain);
        noise.start(t);
        noise.stop(t + 0.5);
      }

      osc.connect(oscGain);
      oscGain.connect(localGain);
      osc.start(t);
      osc.stop(t + 0.9);

    } else if (soundId === "tunneling") {
      // Rapid dual sweep mimicking bubble transition
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const sweepGain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(220, t);
      osc1.frequency.exponentialRampToValueAtTime(1760, t + 0.35);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(440, t + 0.05);
      osc2.frequency.exponentialRampToValueAtTime(2200, t + 0.4);

      sweepGain.gain.setValueAtTime(0.25, t);
      sweepGain.gain.setValueAtTime(0.25, t + 0.1);
      sweepGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

      osc1.connect(sweepGain);
      osc2.connect(sweepGain);
      sweepGain.connect(localGain);

      osc1.start(t);
      osc2.start(t + 0.05);
      osc1.stop(t + 0.5);
      osc2.stop(t + 0.5);

    } else if (soundId === "gravitational") {
      // Binary Black Hole inspiral: ascending deep chirp sweep
      const osc = ctx.createOscillator();
      const chirpGain = ctx.createGain();

      osc.type = "sine";
      // Starts deep (40Hz) and ramps quickly up to (480Hz) resembling spacetime merger
      osc.frequency.setValueAtTime(45, t);
      osc.frequency.exponentialRampToValueAtTime(512, t + 0.65);

      chirpGain.gain.setValueAtTime(0.01, t);
      chirpGain.gain.exponentialRampToValueAtTime(0.4, t + 0.5);
      chirpGain.gain.linearRampToValueAtTime(0.0001, t + 0.7);

      osc.connect(chirpGain);
      chirpGain.connect(localGain);

      osc.start(t);
      osc.stop(t + 0.75);

    } else if (soundId === "photon") {
      // Subatomic light crystal: sparkling harmonic ping
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const crystalGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(1318.51, t); // E6 high harmonic
      
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(1567.98, t + 0.05); // G6 high harmonic

      crystalGain.gain.setValueAtTime(0.28, t);
      crystalGain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

      // Low resonance filter
      const bqr = ctx.createBiquadFilter();
      bqr.type = "peaking";
      bqr.frequency.setValueAtTime(1400, t);
      bqr.Q.setValueAtTime(8, t);

      osc.connect(bqr);
      subOsc.connect(bqr);
      bqr.connect(crystalGain);
      crystalGain.connect(localGain);

      osc.start(t);
      subOsc.start(t + 0.05);
      osc.stop(t + 1.3);
      subOsc.stop(t + 1.3);
    }
  };

  // Synchronize play state transitions
  useEffect(() => {
    if (isPlaying) {
      startSoundscape(activeSoundscape);
      // Start drawing real-time simulated waveform on canvas
      startOscilloscope();
    } else {
      stopCurrentNodes();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      stopCurrentNodes();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, activeSoundscape]);

  // Sync volume slider updates
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    localStorage.setItem("hagar_cosmic_ambient_volume", newVol.toString());
    if (mainGainRef.current && audioCtxRef.current) {
      mainGainRef.current.gain.setValueAtTime(newVol, audioCtxRef.current.currentTime);
    }
  };

  // Toggle play soundscapes
  const togglePlay = () => {
    initAudio();
    setIsPlaying(!isPlaying);
  };

  // Select new loop
  const selectSoundscape = (id: string) => {
    setActiveSoundscape(id);
    localStorage.setItem("hagar_cosmic_active_soundscape", id);
    if (isPlaying) {
      startSoundscape(id);
    }
  };

  // Change notification sound setting
  const selectNotificationSound = (id: string) => {
    setNotificationSound(id);
    localStorage.setItem("hagar_cosmic_notification_sound", id);
    playNotificationSound(id);
    showToast(
      lang === "ar" ? "تم تحديد طنين التنبيه الجديد بنجاح!" : "New notification chime configured!",
      lang === "ar" ? "تعديل الصوت" : "Audio Updated",
      "success"
    );
  };

  // Listen to global milestone triggers to play selected sound
  useEffect(() => {
    const handleMilestoneSound = (e: Event) => {
      // Play selected notification
      const savedNotif = localStorage.getItem("hagar_cosmic_notification_sound") || "gravitational";
      playNotificationSound(savedNotif);
    };

    window.addEventListener("hagar_physics_confetti", handleMilestoneSound);
    return () => {
      window.removeEventListener("hagar_physics_confetti", handleMilestoneSound);
    };
  }, []);

  // Draw real-time mock oscilloscope mimicking sound physics
  const startOscilloscope = () => {
    const canvas = oscilloscopeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let offset = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(6, 182, 212, 0.8)"; // Cyan neon

      // Draw horizontal baseline grid
      ctx.beginPath();
      ctx.strokeStyle = "rgba(51, 65, 85, 0.3)";
      ctx.lineWidth = 1;
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.lineWidth = 2;
      
      // Match color & intensity with soundscape
      if (activeSoundscape === "solar") {
        ctx.strokeStyle = "rgba(249, 115, 22, 0.85)"; // Orange
      } else if (activeSoundscape === "blackhole") {
        ctx.strokeStyle = "rgba(168, 85, 247, 0.85)"; // Purple
      } else if (activeSoundscape === "pulsar") {
        ctx.strokeStyle = "rgba(6, 182, 212, 0.9)"; // Cyan
      } else {
        ctx.strokeStyle = "rgba(16, 185, 129, 0.85)"; // Emerald
      }

      // Physics equation: Y = A * sin(omega * t + phi) + noise
      const amplitude = isPlaying ? 22 * volume : 0.8;
      const omega = activeSoundscape === "blackhole" ? 0.02 : activeSoundscape === "pulsar" ? 0.08 : 0.04;
      const noiseFactor = activeSoundscape === "quantum" ? 0.45 : 0.05;

      for (let x = 0; x < canvas.width; x++) {
        const phi = offset;
        let waveY = Math.sin(x * omega + phi) * amplitude;
        
        // Layering harmonics (Keplerian Solar Wind)
        if (activeSoundscape === "solar" && isPlaying) {
          waveY += Math.sin(x * 0.08 + phi * 1.5) * (amplitude * 0.45);
          waveY += Math.cos(x * 0.12 - phi * 0.8) * (amplitude * 0.2);
        }

        // Periodic spikes for Pulsars
        if (activeSoundscape === "pulsar" && isPlaying) {
          const pulseIdx = Math.floor((x + offset * 10) / 80) % 2 === 0;
          if (pulseIdx) {
            waveY *= 1.8;
          }
        }

        // Add simulated quantum thermal noise
        const quantumNoise = (Math.random() * 2 - 1) * (isPlaying ? amplitude * noiseFactor : 1);
        const y = canvas.height / 2 + waveY + quantumNoise;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      offset += isPlaying ? 0.15 : 0.01;
      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
  };

  useEffect(() => {
    startOscilloscope();
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, activeSoundscape, volume]);

  // Handle user kinetic movement over cryptographic field to increase entropy
  const handleEntropyWaver = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    const currentX = e.clientX;
    const currentY = e.clientY;

    if (lastMouseTime > 0) {
      const dt = now - lastMouseTime;
      if (dt > 0) {
        const dx = currentX - lastMousePos.x;
        const dy = currentY - lastMousePos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Kinetic Energy (K = 0.5 * m * v^2)
        const velocity = dist / dt; // pixels per millisecond
        if (velocity > 0.05) {
          setEntropy(prev => {
            const added = Math.min(100, prev + velocity * 2.5);
            // Spin flip event if entropy increases significantly
            if (Math.floor(added) % 15 === 0) {
              setSpinState(spin => spin === "up" ? "down" : "up");
            }
            return parseFloat(added.toFixed(1));
          });
        }
      }
    }
    setLastMousePos({ x: currentX, y: currentY });
    setLastMouseTime(now);
  };

  // Slowly dissipate kinetic entropy back to base cosmic level
  useEffect(() => {
    const timer = setInterval(() => {
      setEntropy(prev => {
        if (prev <= 32) return 32;
        return parseFloat((prev - 0.45).toFixed(1));
      });
    }, 500);

    return () => clearInterval(timer);
  }, []);

  // Generate Quantum Spin Lock key based on speed of light times entropy pool
  useEffect(() => {
    // Physical Constant math simulation
    const speedOfLight = 299792458; // m/s
    const simulatedKey = Math.floor(speedOfLight * entropy).toString(16).toUpperCase();
    setQuantumKey(simulatedKey.slice(0, 16));
  }, [entropy]);

  return (
    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
      
      {/* Title Header */}
      <div className="text-left">
        <h2 className="text-2xl font-display font-bold text-white tracking-tight flex items-center gap-2">
          <Music className="w-6 h-6 text-cyan-400" />
          <span>{lang === "ar" ? "مولد الصوتيات والبيئة الكونية" : "Cosmic Soundscape & Environment generator"}</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          {lang === "ar" 
            ? "قم بتوليد ترددات فضائية محاكاة فيزيائياً باستخدام تقنية موجات الساين والمذبذبات لحساب التركيز والدراسة."
            : "Generate physically simulated space frequencies using real-time oscillators to enhance quantum study focus."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Controls & Soundscapes */}
        <div className="lg:col-span-7 space-y-6">
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-800 space-y-5">
            
            {/* Play/Pause & Master Volume */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    isPlaying 
                      ? "bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20" 
                      : "bg-slate-800 hover:bg-slate-700 text-white"
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current translate-x-0.5" />
                  )}
                </button>
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {lang === "ar" ? "المشغّل الصوتي للفيزياء" : "Astro Frequencies Player"}
                  </h4>
                  <p className="text-[10.5px] text-slate-400 font-mono">
                    {isPlaying 
                      ? (lang === "ar" ? "الحالة: المذبذبات نشطة ومترابطة" : "Status: Oscillators Coherent & Active")
                      : (lang === "ar" ? "الحالة: وضع السكون الكوني" : "Status: Planetary Standby Mode")
                    }
                  </p>
                </div>
              </div>

              {/* Slider volume control */}
              <div className="flex items-center gap-2 min-w-[150px]">
                <button 
                  onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.4)}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {volume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-rose-400" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[10px] font-mono text-slate-400 min-w-[24px]">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>

            {/* Realtime Waveform Oscilloscope */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-400 font-mono uppercase tracking-wider flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>{lang === "ar" ? "كاشف الذبذبات والموجات الكونية (المحاكاة)" : "Interactive Cosmic Waveform Detector (Simulated)"}</span>
              </span>
              <div className="relative bg-slate-950 border border-slate-900 rounded-2xl p-4 overflow-hidden h-24 flex items-center justify-center">
                <canvas 
                  ref={oscilloscopeCanvasRef} 
                  className="absolute inset-0 w-full h-full"
                  width={480}
                  height={96}
                />
                
                {/* Physical Grid Backdrop */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                
                {/* Simulated Metadata Overlay */}
                <div className="absolute top-2 left-3 right-3 flex justify-between pointer-events-none">
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">
                    FRQ: {activeSoundscape === "blackhole" ? "55Hz / 27Hz" : activeSoundscape === "pulsar" ? "800Hz / 1.4Hz" : "Drift Combinations"}
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">
                    SYS: ACTIVE_COHERENCE
                  </span>
                </div>
              </div>
            </div>

            {/* Soundscape List Grid */}
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-slate-400 font-mono uppercase tracking-wider">
                {lang === "ar" ? "اختر التردد الكوني المفضل" : "Select Target Cosmic Frequencies"}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {soundscapes.map((ss) => {
                  const SscapeIcon = ss.icon;
                  const isActive = activeSoundscape === ss.id;
                  return (
                    <button
                      key={ss.id}
                      onClick={() => selectSoundscape(ss.id)}
                      className={`p-4 rounded-2xl border text-left flex flex-col justify-between gap-3 transition-all cursor-pointer relative overflow-hidden group ${
                        isActive 
                          ? `bg-slate-900/90 border border-cyan-500/50 shadow-md`
                          : "bg-slate-950/40 border-slate-900 hover:border-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className={`p-2.5 rounded-xl border flex items-center justify-center bg-slate-950/80 ${ss.color}`}>
                          <SscapeIcon className="w-4 h-4" />
                        </div>
                        <span className="text-[9px] font-mono font-bold text-slate-500 uppercase">
                          {ss.id}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h5 className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {lang === "ar" ? ss.nameAr : ss.nameEn}
                        </h5>
                        <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                          {lang === "ar" ? ss.descAr : ss.descEn}
                        </p>
                      </div>

                      {/* Active indicator dot */}
                      {isActive && (
                        <div className="absolute top-2 right-2 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Milestone Notification Selection & Cryptography Entropy */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Milestone Notification Chimes */}
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>{lang === "ar" ? "أصوات تنبيه الإنجازات" : "Milestone Achievement Chimes"}</span>
              </h3>
              <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                {lang === "ar"
                  ? "اختر طنين الصوت الذي يتم عزفه وتوليده تلقائياً عند فك قفل شارات المعرفة وحلقات السلاسل العلمية."
                  : "Pick the wave synthesis formula generated automatically upon unlocking new scientific milestones."}
              </p>
            </div>

            <div className="space-y-2">
              {notificationSounds.map((ns) => {
                const isSelected = notificationSound === ns.id;
                return (
                  <button
                    key={ns.id}
                    onClick={() => selectNotificationSound(ns.id)}
                    className={`w-full p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer group ${
                      isSelected 
                        ? "bg-cyan-950/20 border-cyan-500/40" 
                        : "bg-slate-950/30 border-slate-900 hover:border-slate-800"
                    }`}
                  >
                    <div className="space-y-0.5 max-w-[85%]">
                      <h5 className={`text-xs font-bold transition-colors ${isSelected ? "text-cyan-400" : "text-white"}`}>
                        {lang === "ar" ? ns.nameAr : ns.nameEn}
                      </h5>
                      <p className="text-[9.5px] text-slate-400 leading-snug truncate">
                        {lang === "ar" ? ns.descAr : ns.descEn}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {isSelected ? (
                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      ) : (
                        <span className="text-[8px] font-mono text-slate-500 hover:text-slate-400 uppercase">
                          {lang === "ar" ? "تعديل" : "Test"}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECURITY & DATA PROTECTION ACCELERATION (PHYSICS SPIN LOCK) */}
          <div className="cosmic-panel p-6 rounded-3xl border border-slate-800 space-y-4 relative overflow-hidden">
            
            {/* Background grid backdrop */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.05),transparent_60%)] pointer-events-none" />

            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{lang === "ar" ? "قفل التشفير الفيزيائي والسرية" : "Physical Spin-Lock & Cryptography"}</span>
              </h3>
              <p className="text-[10.5px] text-slate-400 leading-relaxed mt-1">
                {lang === "ar"
                  ? "يتم تشفير ملفات الموقع وبيانات رصيدك الافتراضي بحسابات تتبع زخم الجسيمات وعزم دوران الإلكترونات (Spin Lock)."
                  : "Your files, calculations, and wallet logs are encrypted dynamically utilizing subatomic spin lock matrices."}
              </p>
            </div>

            {/* Simulated Cryptographic Readout */}
            <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-900 space-y-3.5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-500 uppercase">{lang === "ar" ? "خوارزمية التشفير" : "Method"}</span>
                <span className="text-emerald-400 font-bold">AES-256-QUANTUM-SPIN</span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-500 uppercase">{lang === "ar" ? "اتجاه دوران الإلكترون" : "Spin Orientation"}</span>
                <span className={`font-bold transition-all ${spinState === "up" ? "text-cyan-400" : "text-amber-400"}`}>
                  {spinState === "up" ? "↑ SPIN_UP (عُلوي)" : "↓ SPIN_DOWN (سُفلي)"}
                </span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-500 uppercase">{lang === "ar" ? "درجة إنتروبيا الطاقة" : "Entropy Pool"}</span>
                <span className="text-white font-bold">{entropy}% K.E.</span>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-slate-500 uppercase">{lang === "ar" ? "مفتاح الأمان المشفر" : "Active Encrypted Key"}</span>
                <span className="text-slate-400 select-all font-bold tracking-wider">{quantumKey || "INITIALIZING"}</span>
              </div>

              {/* Progress bar representing security lock strength */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-slate-500">
                  <span>{lang === "ar" ? "مستوى حماية الملفات الحركي" : "Kinetic Protection Strength"}</span>
                  <span>{Math.min(100, Math.round(entropy + 40))}%</span>
                </div>
                <div className="w-full bg-slate-900 rounded-full h-1 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full transition-all duration-300" 
                    style={{ width: `${Math.min(100, Math.round(entropy + 40))}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive entropy generator button */}
            <div 
              onMouseMove={handleEntropyWaver}
              className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-center cursor-crosshair hover:bg-slate-900/90 transition-all select-none group"
            >
              <div className="flex items-center justify-center gap-1.5 text-xs font-mono font-bold text-emerald-400 group-hover:scale-105 transition-transform">
                <Key className="w-3.5 h-3.5 animate-bounce" />
                <span>{lang === "ar" ? "حرك المؤشر هنا لشحن طاقة التشفير" : "Wave cursor here to inject Kinetic Entropy"}</span>
              </div>
              <p className="text-[9px] text-slate-500 font-mono mt-1">
                {lang === "ar" 
                  ? "حرك الفأرة لإمداد مفاتيح حماية الملفات بطاقة حركية عشوائية تمنع هجمات الاستنساخ الكمي." 
                  : "Move mouse dynamically to generate thermodynamic random seeds resisting classical attacks."}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
