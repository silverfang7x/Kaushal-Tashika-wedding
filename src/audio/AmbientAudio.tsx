import { useCallback, useEffect, useState } from 'react';

const TARGET_GAIN = 0.45;
const FADE_SECONDS = 2.5;
const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/theme.mp3`;

type AudioEngine = {
  audio: HTMLAudioElement;
  ctx: AudioContext | null;
  gain: GainNode | null;
  useWebAudio: boolean;
  graphAttempted: boolean;
  started: boolean;
  userMuted: boolean;
  muteTimeout: number | null;
  listeners: Set<(state: { isMuted: boolean; isPlaying: boolean; available: boolean }) => void>;
  isMuted: boolean;
  isPlaying: boolean;
  available: boolean;
};

let singleton: AudioEngine | null = null;

function emit(engine: AudioEngine) {
  const snapshot = {
    isMuted: engine.isMuted,
    isPlaying: engine.isPlaying,
    available: engine.available,
  };
  engine.listeners.forEach((fn) => fn(snapshot));
}

function getAudioEngine(): AudioEngine {
  if (singleton) return singleton;

  const audio = new Audio(AUDIO_SRC);
  audio.loop = true;
  audio.preload = 'auto';
  audio.muted = false;
  audio.volume = 1;

  const engine: AudioEngine = {
    audio,
    ctx: null,
    gain: null,
    useWebAudio: false,
    graphAttempted: false,
    started: false,
    userMuted: false,
    muteTimeout: null,
    listeners: new Set(),
    isMuted: false,
    isPlaying: false,
    available: true,
  };

  audio.addEventListener('error', (event) => {
    engine.available = false;
    engine.isPlaying = false;
    console.error('[AmbientAudio] Audio load error:', audio.error ?? event);
    emit(engine);
  });

  audio.addEventListener('play', () => {
    engine.isPlaying = true;
    emit(engine);
  });

  audio.addEventListener('pause', () => {
    engine.isPlaying = false;
    emit(engine);
  });

  const pauseNow = () => {
    if (engine.muteTimeout !== null) {
      window.clearTimeout(engine.muteTimeout);
      engine.muteTimeout = null;
    }
    engine.audio.pause();
    engine.isPlaying = false;
    emit(engine);
  };

  document.addEventListener('visibilitychange', () => {
    if (!engine.started || engine.userMuted) return;
    if (document.hidden) {
      pauseNow();
    } else {
      resumeEngine(engine, 0.8);
    }
  });

  window.addEventListener('pagehide', pauseNow);

  singleton = engine;
  return engine;
}

function ensureWebAudioGraph(engine: AudioEngine) {
  if (engine.graphAttempted) return;
  engine.graphAttempted = true;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      engine.useWebAudio = false;
      engine.audio.volume = TARGET_GAIN;
      return;
    }

    const ctx = new AudioCtx();
    const source = ctx.createMediaElementSource(engine.audio);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    source.connect(gain);
    gain.connect(ctx.destination);

    engine.ctx = ctx;
    engine.gain = gain;
    engine.useWebAudio = true;
    engine.audio.volume = 1;
  } catch (err) {
    console.error('[AmbientAudio] Web Audio setup failed, falling back to HTMLAudioElement:', err);
    engine.ctx = null;
    engine.gain = null;
    engine.useWebAudio = false;
    engine.audio.volume = TARGET_GAIN;
  }
}

function fadeNativeVolume(engine: AudioEngine, target: number, seconds: number) {
  const clamped = Math.max(0, Math.min(1, target));
  if (seconds <= 0) {
    engine.audio.volume = clamped;
    return;
  }
  const startVol = engine.audio.volume;
  const startTime = performance.now();
  const durationMs = seconds * 1000;

  const step = (now: number) => {
    if (engine.useWebAudio) return;
    const t = Math.min(1, (now - startTime) / durationMs);
    engine.audio.volume = startVol + (clamped - startVol) * t;
    if (t < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
}

// MUST remain synchronous — NO await before audioCtx.resume() / audio.play()
function resumeEngine(engine: AudioEngine, fadeSeconds: number) {
  if (engine.muteTimeout !== null) {
    window.clearTimeout(engine.muteTimeout);
    engine.muteTimeout = null;
  }

  ensureWebAudioGraph(engine);

  const { audio, ctx, gain } = engine;
  audio.muted = false;

  if (engine.useWebAudio && ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch((err) => {
        console.error('[AmbientAudio] AudioContext.resume() failed:', err);
      });
    }
  } else {
    audio.volume = 0.01;
  }

  let playPromise: Promise<void> | undefined;
  try {
    playPromise = audio.play();
  } catch (err) {
    console.error('[AmbientAudio] audio.play() threw synchronously:', err);
    engine.isPlaying = false;
    emit(engine);
    return;
  }

  engine.started = true;
  engine.userMuted = false;
  engine.isMuted = false;

  if (engine.useWebAudio && ctx && gain) {
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(TARGET_GAIN, now + fadeSeconds);
  } else {
    fadeNativeVolume(engine, TARGET_GAIN, fadeSeconds);
  }

  emit(engine);

  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        engine.isPlaying = true;
        emit(engine);
      })
      .catch((err) => {
        console.error('[AmbientAudio] audio.play() rejected:', err);
        engine.isPlaying = false;
        emit(engine);
      });
  }
}

/**
 * Web Audio controller for `${import.meta.env.BASE_URL}audio/theme.mp3`.
 * - Module-level singleton prevents React StrictMode double-init / InvalidStateError.
 * - Starts synchronously inside the user tap handler (NO await before play/resume).
 * - Fades in over ~2.5s via GainNode to 0.45 (falls back to native audio.volume if Web Audio fails).
 * - Pauses automatically on tab hide / pagehide, resumes on return.
 */
export function useAmbientAudio() {
  const [state, setState] = useState(() => {
    const engine = getAudioEngine();
    return {
      isMuted: engine.isMuted,
      isPlaying: engine.isPlaying,
      available: engine.available,
    };
  });

  useEffect(() => {
    const engine = getAudioEngine();
    const listener = (next: { isMuted: boolean; isPlaying: boolean; available: boolean }) => {
      setState(next);
    };
    engine.listeners.add(listener);
    setState({
      isMuted: engine.isMuted,
      isPlaying: engine.isPlaying,
      available: engine.available,
    });
    return () => {
      engine.listeners.delete(listener);
    };
  }, []);

  // MUST be called synchronously inside a tap/click handler — NO await before play/resume
  const startFromTap = useCallback(() => {
    const engine = getAudioEngine();
    if (!engine.available) {
      console.error('[AmbientAudio] Track unavailable at:', AUDIO_SRC);
      return;
    }
    resumeEngine(engine, FADE_SECONDS);
  }, []);

  const toggleMute = useCallback(() => {
    const engine = getAudioEngine();
    if (!engine.available) {
      console.error('[AmbientAudio] Track unavailable at:', AUDIO_SRC);
      return;
    }

    // If audio hasn't started yet or was paused while unmuted, use button tap to start/resume immediately
    if (!engine.started || (engine.audio.paused && !engine.userMuted)) {
      resumeEngine(engine, 1.2);
      return;
    }

    const nextMuted = !engine.userMuted;
    engine.userMuted = nextMuted;
    engine.isMuted = nextMuted;
    emit(engine);

    if (nextMuted) {
      if (engine.muteTimeout !== null) {
        window.clearTimeout(engine.muteTimeout);
      }
      if (engine.useWebAudio && engine.ctx && engine.gain) {
        const now = engine.ctx.currentTime;
        engine.gain.gain.cancelScheduledValues(now);
        engine.gain.gain.setValueAtTime(Math.max(0.01, engine.gain.gain.value), now);
        engine.gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      } else {
        fadeNativeVolume(engine, 0, 0.35);
      }
      engine.muteTimeout = window.setTimeout(() => {
        if (engine.userMuted) {
          engine.audio.pause();
          engine.isPlaying = false;
          emit(engine);
        }
        engine.muteTimeout = null;
      }, 360);
    } else {
      resumeEngine(engine, 0.8);
    }
  }, []);

  const setVolume = useCallback((target: number, seconds = 1.4) => {
    const engine = getAudioEngine();
    if (!engine.started || engine.userMuted) return;
    const clamped = Math.max(0.01, Math.min(0.6, target));
    if (engine.useWebAudio && engine.ctx && engine.gain) {
      const now = engine.ctx.currentTime;
      engine.gain.gain.cancelScheduledValues(now);
      engine.gain.gain.setValueAtTime(Math.max(0.01, engine.gain.gain.value), now);
      engine.gain.gain.linearRampToValueAtTime(clamped, now + seconds);
    } else {
      fadeNativeVolume(engine, clamped, seconds);
    }
  }, []);

  return {
    startFromTap,
    toggleMute,
    setVolume,
    isMuted: state.isMuted,
    isPlaying: state.isPlaying,
    available: state.available,
  };
}

/**
 * Round antique-brass mute button with subtle animated sound-wave lines.
 * Positioned top-right inside mobile safe-area insets.
 */
export function AudioMuteButton({
  isMuted,
  isPlaying,
  visible,
  onToggle,
}: {
  isMuted: boolean;
  isPlaying: boolean;
  visible: boolean;
  onToggle: () => void;
}) {
  if (!visible) return null;

  return (
    <button
      type="button"
      className={`brass-mute-btn ${isPlaying && !isMuted ? 'is-active' : ''}`}
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
      title={isMuted ? 'Unmute music' : 'Mute music'}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <line className="wave-bar wave-bar--1" x1="6" y1="10" x2="6" y2="14" />
        <line className="wave-bar wave-bar--2" x1="10" y1="7" x2="10" y2="17" />
        <line className="wave-bar wave-bar--3" x1="14" y1="9" x2="14" y2="15" />
        <line className="wave-bar wave-bar--4" x1="18" y1="11" x2="18" y2="13" />
        {isMuted && <line className="mute-slash" x1="4" y1="4" x2="20" y2="20" />}
      </svg>
    </button>
  );
}
