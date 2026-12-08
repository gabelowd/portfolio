// -------------------------------------------------------------------------
// PROCEDURAL WEB AUDIO PAPER-TEAR SOUND ENGINE (SUBTLE CELLULOSE FIBERS)
// -------------------------------------------------------------------------
const paperSoundEngine = (() => {
  let audioCtx = null;
  let masterGain = null;
  let bandpassFilter = null;
  let highpassFilter = null;
  let isMuted = true;
  let isInitialized = false;
  let silenceTimer = null;

  function init() {
    if (isInitialized) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      audioCtx = new AudioContextClass();

      // Create 2 seconds of textured pink/brown cellulose noise
      const sampleRate = audioCtx.sampleRate;
      const length = sampleRate * 2;
      const buffer = audioCtx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        // Add tiny micro-pop impulses characteristic of snapping paper fibers
        const fiberSnap = Math.random() > 0.986 ? (Math.random() * 2 - 1) * 0.65 : 0;
        data[i] = (b0 + b1 + b2 + white * 0.18 + fiberSnap) * 0.55;
      }

      const noiseSource = audioCtx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      // Shape frequency response to crisp matte cotton paper
      highpassFilter = audioCtx.createBiquadFilter();
      highpassFilter.type = 'highpass';
      highpassFilter.frequency.value = 520;

      bandpassFilter = audioCtx.createBiquadFilter();
      bandpassFilter.type = 'bandpass';
      bandpassFilter.frequency.value = 1650;
      bandpassFilter.Q.value = 0.85;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0;

      noiseSource.connect(highpassFilter);
      highpassFilter.connect(bandpassFilter);
      bandpassFilter.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      noiseSource.start(0);
      isInitialized = true;
    } catch (e) {
      // Audio blocked or unsupported
    }
  }

  function triggerRipPulse(intensity) {
    if (isMuted) return;
    if (!isInitialized) init();
    if (!audioCtx || !masterGain) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    const clamped = Math.min(1, Math.max(0.08, intensity));
    // Subtle, refined maximum volume (0.048) so it feels tactile and never intrusive
    const targetGain = clamped * 0.048;

    // Slightly vary resonant frequency to mimic changing fiber tension
    if (bandpassFilter) {
      bandpassFilter.frequency.setTargetAtTime(1350 + Math.random() * 680, now, 0.015);
    }

    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(targetGain, now, 0.012);

    clearTimeout(silenceTimer);
    silenceTimer = setTimeout(() => {
      if (audioCtx && masterGain) {
        masterGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 0.025);
      }
    }, 65);
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (isMuted && audioCtx && masterGain) {
      masterGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 0.01);
    }
    if (!isMuted) {
      init();
      if (audioCtx) audioCtx.resume().catch(() => {});
    }
    return !isMuted;
  }

  return { triggerRipPulse, toggleMute };
})();

function toggleTearSound() {
  const active = paperSoundEngine.toggleMute();
  const btn = document.getElementById('btnToggleSound');
  if (btn) {
    btn.textContent = active ? 'Som: Ativo' : 'Som: Mudo';
  }
}
