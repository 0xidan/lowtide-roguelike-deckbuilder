// Tiny WebAudio synth: bell tolls, splashes and card snaps. No audio files.
let ctx = null;

function audioContext() {
  if (typeof window === 'undefined') return null; // headless play-tests
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, gain, slideTo) {
  const ac = audioContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ac.currentTime + dur);
  amp.gain.setValueAtTime(gain, ac.currentTime);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

export const sfx = {
  card: () => tone(620, 0.08, 'triangle', 0.08, 880),
  hit: () => tone(160, 0.14, 'sawtooth', 0.10, 70),
  soakedHit: () => { tone(300, 0.2, 'sine', 0.12, 90); tone(900, 0.12, 'triangle', 0.06, 1400); },
  brace: () => tone(240, 0.12, 'square', 0.05, 320),
  bell: () => { tone(523, 0.7, 'sine', 0.14); tone(784, 0.55, 'sine', 0.08); tone(1046, 0.4, 'sine', 0.05); },
  splash: () => tone(420, 0.25, 'sine', 0.09, 120),
  hurt: () => tone(110, 0.25, 'sawtooth', 0.12, 60),
  win: () => { tone(523, 0.3, 'triangle', 0.1); setTimeout(() => tone(659, 0.3, 'triangle', 0.1), 140); setTimeout(() => tone(784, 0.5, 'triangle', 0.12), 280); },
  lose: () => tone(220, 0.9, 'sine', 0.12, 55),
  pearl: () => tone(1320, 0.1, 'sine', 0.07, 1760),
};
