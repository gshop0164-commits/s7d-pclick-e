// The Star Cartographer — sound, synthesized live with WebAudio: no
// audio files, no network, just oscillators and a little filtered noise.
let audioContext = null;
let masterGain = null;

function ensureAudio() {
  if (audioContext) return audioContext;
  const Ctor = window.AudioContext ?? window.webkitAudioContext;
  if (!Ctor) return null;
  audioContext = new Ctor();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.25;
  masterGain.connect(audioContext.destination);
  return audioContext;
}

/** A short sine blip that slides from `fromHz` to `toHz`. */
function blip(ctx, fromHz, toHz, seconds, delay, volume) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(fromHz, ctx.currentTime + delay);
  osc.frequency.exponentialRampToValueAtTime(toHz, ctx.currentTime + delay + seconds);
  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + seconds);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + seconds + 0.05);
}

/** A soft filtered-noise swell, like wind over the mountain. */
function swell(ctx, seconds, volume) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 320;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + seconds);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start();
}

/**
 * Play one named sound. The first call unlocks the AudioContext from a
 * user gesture; calls before that are silently ignored.
 */
export function playSound(name) {
  const ctx = ensureAudio();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  if (name === 'click') {
    blip(ctx, 660, 440, 0.08, 0, 0.5);
  } else if (name === 'chime') {
    // A gentle rising arpeggio when the lens sharpens the stars.
    blip(ctx, 523, 523, 0.5, 0, 0.4);
    blip(ctx, 659, 659, 0.5, 0.09, 0.4);
    blip(ctx, 784, 784, 0.7, 0.18, 0.45);
    blip(ctx, 1046, 1046, 0.9, 0.27, 0.4);
  } else if (name === 'rumble') {
    // A low cosmic rumble as the orrery wakes and the map completes.
    blip(ctx, 98, 49, 1.6, 0, 0.6);
    blip(ctx, 147, 73, 1.4, 0.1, 0.4);
    swell(ctx, 1.8, 0.25);
    blip(ctx, 784, 784, 0.8, 0.4, 0.3);
    blip(ctx, 1046, 1046, 1.0, 0.55, 0.3);
  }
}
