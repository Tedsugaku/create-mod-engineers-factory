/* =====================================================================
   CREATE // LAB — Subtle Web Audio Mechanical Foley Engine
   Tactile cog ticks, wrench ratchets, ponder chimes & overstress clanks
   ===================================================================== */

window.CreateAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freq = 320, endFreq = null, duration = 0.08, type = 'triangle', gain = 0.08, delay = 0 }) {
    const c = ensureContext();
    if (!c) return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (enabled) this.click();
      return enabled;
    },
    click() {
      playTone({ freq: 440, endFreq: 210, duration: 0.055, type: 'square', gain: 0.045 });
    },
    ratchet() {
      playTone({ freq: 290, endFreq: 520, duration: 0.06, type: 'triangle', gain: 0.075 });
      playTone({ freq: 520, endFreq: 390, duration: 0.05, type: 'square', gain: 0.04, delay: 0.055 });
    },
    ponderStep(stepIndex) {
      const notes = [330, 392, 494, 587];
      const base = notes[stepIndex % notes.length];
      playTone({ freq: base, endFreq: base * 1.12, duration: 0.14, type: 'triangle', gain: 0.08 });
      playTone({ freq: base * 1.5, duration: 0.12, type: 'sine', gain: 0.05, delay: 0.06 });
    },
    overstress() {
      playTone({ freq: 145, endFreq: 95, duration: 0.22, type: 'sawtooth', gain: 0.07 });
      playTone({ freq: 120, endFreq: 80, duration: 0.18, type: 'square', gain: 0.05, delay: 0.09 });
    },
    stamp() {
      playTone({ freq: 190, endFreq: 90, duration: 0.09, type: 'triangle', gain: 0.1 });
      playTone({ freq: 620, duration: 0.12, type: 'sine', gain: 0.045, delay: 0.07 });
    }
  };
})();
