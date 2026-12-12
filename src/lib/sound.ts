let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextCtor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainValue = 0.06,
  delaySec = 0,
  endFrequency?: number,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);
    if (endFrequency !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFrequency), start + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(gainValue, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // Abaikan error AudioContext jika diblokir oleh kebijakan autoplay browser
  }
}

export function playCardPush(): void {
  playTone(440, 0.07, 'triangle', 0.05, 0, 620);
}

export function playRevenueChime(isRabbitHole = false): void {
  if (isRabbitHole) {
    playTone(659.25, 0.09, 'sine', 0.06, 0);
    playTone(880, 0.11, 'sine', 0.06, 0.06);
    playTone(1174.66, 0.18, 'triangle', 0.07, 0.12);
  } else {
    playTone(587.33, 0.08, 'sine', 0.05, 0);
    playTone(880, 0.14, 'sine', 0.055, 0.06);
  }
}

export function playRabbitHole(): void {
  playTone(330, 0.12, 'sawtooth', 0.035, 0, 440);
  playTone(493.88, 0.14, 'triangle', 0.05, 0.08, 659.25);
  playTone(740, 0.2, 'sine', 0.055, 0.16);
}

export function playDangerPulse(): void {
  playTone(220, 0.1, 'square', 0.028, 0, 180);
}

export function playGameOver(): void {
  playTone(392, 0.16, 'sawtooth', 0.045, 0);
  playTone(311.13, 0.18, 'sawtooth', 0.045, 0.14);
  playTone(220, 0.34, 'triangle', 0.055, 0.28, 130);
}
