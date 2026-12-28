/* ==========================================================================
   NEON CHRONOS – Web-Audio-Klangwelten, 4-Kanal-Mixer & Stündliches Signal
   ========================================================================== */
(function (NC) {
  "use strict";

  let audioCtx = null;
  let mechParity = false;
  let noiseBuffer = null;
  const mixerChannels = {};

  function ensureAudioContext() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function getGainScale(volume) {
    const v = Number.isFinite(volume) ? Math.max(0, Math.min(100, volume)) : 70;
    return v / 70;
  }

  function getNoiseBuffer() {
    if (!audioCtx) return null;
    if (noiseBuffer) return noiseBuffer;
    const len = audioCtx.sampleRate * 3;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.8;
    }
    noiseBuffer = buf;
    return buf;
  }

  function playTickSound(soundMode, isSpecial, volume = 70) {
    if (soundMode === "off" || document.hidden || volume <= 0) return;
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const scale = getGainScale(volume);

    if (soundMode === "scifi") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(isSpecial ? 1046 : 740, now);
      osc.frequency.exponentialRampToValueAtTime(isSpecial ? 1318 : 520, now + 0.045);
      gain.gain.setValueAtTime((isSpecial ? 0.055 : 0.028) * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSpecial ? 0.18 : 0.05));
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + (isSpecial ? 0.19 : 0.055));
    } else if (soundMode === "mech") {
      mechParity = !mechParity;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(mechParity ? 1650 : 1320, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.022);
      gain.gain.setValueAtTime(0.04 * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.028);

      if (isSpecial) {
        const chime = audioCtx.createOscillator();
        const cGain = audioCtx.createGain();
        chime.type = "sine";
        chime.frequency.setValueAtTime(1046.5, now + 0.01);
        cGain.gain.setValueAtTime(0.045 * scale, now + 0.01);
        cGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        chime.connect(cGain); cGain.connect(audioCtx.destination);
        chime.start(now + 0.01); chime.stop(now + 0.26);
      }
    } else if (soundMode === "sonar") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(isSpecial ? 1480 : 987, now);
      gain.gain.setValueAtTime((isSpecial ? 0.05 : 0.024) * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSpecial ? 0.34 : 0.18));
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + (isSpecial ? 0.36 : 0.2));
    } else if (soundMode === "terminal") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(isSpecial ? 880 : 440, now);
      gain.gain.setValueAtTime((isSpecial ? 0.026 : 0.014) * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSpecial ? 0.07 : 0.025));
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + (isSpecial ? 0.075 : 0.03));
    } else if (soundMode === "heart") {
      [0, 0.14].forEach((offset, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 0 ? 92 : 76, now + offset);
        osc.frequency.exponentialRampToValueAtTime(38, now + offset + 0.09);
        gain.gain.setValueAtTime((i === 0 ? 0.065 : 0.045) * scale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.11);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(now + offset); osc.stop(now + offset + 0.12);
      });
    }
  }

  function playCelebrationSound(volume = 70) {
    if (document.hidden || volume <= 0) return;
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const scale = getGainScale(volume);
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.07;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.042 * scale, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.38);
    });
  }

  function playHourlyChime(volume = 70) {
    if (document.hidden || volume <= 0) return;
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const scale = getGainScale(volume);
    [659.25, 987.77].forEach((freq, idx) => {
      const t = now + idx * 0.22;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.055 * scale, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.7);
    });
  }

  function playGameTone(freq = 660, dur = 0.12, volume = 70) {
    if (document.hidden || volume <= 0) return;
    ensureAudioContext();
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.05 * getGainScale(volume), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + dur + 0.02);
  }

  // ====================
  // SEKUNDEN-MELODIE / SONIFIKATION (#3 – 100% Web Audio Synthese, 0 Dateien)
  // ====================
  const MELODY_SCALES = {
    pentatonic: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00],
    minor:      [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
    cyber:      [196.00, 233.08, 261.63, 293.66, 349.23, 392.00, 466.16, 523.25, 587.33, 698.46]
  };

  function playDigitNote(digit, scaleName = "pentatonic", volume = 70, delaySec = 0, isChord = false) {
    if (document.hidden || volume <= 0) return;
    ensureAudioContext();
    if (!audioCtx || audioCtx.state !== "running") return;

    const scale = MELODY_SCALES[scaleName] || MELODY_SCALES.pentatonic;
    const idx = Math.max(0, Math.min(9, Number(digit) || 0));
    const baseFreq = scale[idx];
    const now = audioCtx.currentTime + Math.max(0, delaySec);
    const freqs = isChord ? [baseFreq, baseFreq * 1.25, baseFreq * 1.5] : [baseFreq];

    freqs.forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = i === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime((isChord ? 0.032 : 0.045) * getGainScale(volume), now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isChord ? 0.55 : 0.32));
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + (isChord ? 0.58 : 0.35));
    });
  }

  function playNumberArpeggio(numStr, scaleName = "pentatonic", volume = 70, onNote = null) {
    const digits = String(numStr || "0").replace(/\D/g, "").slice(-12);
    if (!digits.length) return;
    ensureAudioContext();
    for (let i = 0; i < digits.length; i++) {
      const d = Number(digits[i]);
      playDigitNote(d, scaleName, volume, i * 0.13, i === digits.length - 1);
      if (onNote) {
        setTimeout(() => onNote(d, i), i * 130);
      }
    }
  }

  // ====================
  // SCI-FI-BORDCOMPUTER / VORLESE-STIMME (#7 – Browser Web Speech API, 0 Dateien)
  // ====================
  function isSpeechSupported() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined";
  }

  function speakText(text, lang = "de", volume = 70) {
    if (!isSpeechSupported() || document.hidden || volume <= 0 || !text) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = lang === "en" ? "en-US" : "de-DE";
      u.rate = 0.98;
      u.pitch = 0.92;
      u.volume = Math.max(0.05, Math.min(1, volume / 100));
      window.speechSynthesis.speak(u);
      return true;
    } catch {
      return false;
    }
  }

  // ====================
  // 4-KANAL AMBIENT-SOUND-MIXER (#23)
  // ====================
  function stopChannel(name) {
    const ch = mixerChannels[name];
    if (!ch) return;
    delete mixerChannels[name];
    try {
      const now = audioCtx ? audioCtx.currentTime : 0;
      ch.master.gain.cancelScheduledValues(now);
      ch.master.gain.setTargetAtTime(0.0001, now, 0.12);
      setTimeout(() => {
        try {
          ch.stops.forEach(n => n.stop());
          ch.nodes.forEach(n => n.disconnect());
        } catch {}
      }, 450);
    } catch {}
  }

  function startChannel(name, targetGain) {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.setTargetAtTime(targetGain, now, 0.35);
    master.connect(audioCtx.destination);

    if (name === "space") {
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      osc1.type = "sine"; osc1.frequency.setValueAtTime(65.41, now);
      osc2.type = "triangle"; osc2.frequency.setValueAtTime(98.2, now);
      filter.type = "lowpass"; filter.frequency.setValueAtTime(220, now);
      lfo.type = "sine"; lfo.frequency.setValueAtTime(0.14, now);
      lfoGain.gain.setValueAtTime(70, now);
      lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
      osc1.connect(filter); osc2.connect(filter); filter.connect(master);
      osc1.start(now); osc2.start(now); lfo.start(now);
      mixerChannels[name] = { master, stops: [osc1, osc2, lfo], nodes: [osc1, osc2, lfo, lfoGain, filter, master] };
      return;
    }

    const buf = getNoiseBuffer();
    if (!buf) return;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    const stops = [src];
    const nodes = [src, filter, master];

    if (name === "rain") {
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(0.6, now);
      src.connect(filter);
      filter.connect(master);
    } else if (name === "ocean") {
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(340, now);
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.12, now);
      lfoGain.gain.setValueAtTime(210, now);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      src.connect(filter);
      filter.connect(master);
      lfo.start(now);
      stops.push(lfo);
      nodes.push(lfo, lfoGain);
    } else {
      // brown
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(240, now);
      src.connect(filter);
      filter.connect(master);
    }

    src.start(now);
    mixerChannels[name] = { master, stops, nodes };
  }

  function syncAmbientMixer(mixer, masterVolume = 70) {
    const names = ["space", "rain", "ocean", "brown"];
    const baseScale = getGainScale(masterVolume);
    const channelMax = { space: 0.025, rain: 0.045, ocean: 0.06, brown: 0.05 };

    for (const name of names) {
      const level = (mixer && Number.isFinite(mixer[name])) ? mixer[name] : 0;
      if (document.hidden || masterVolume <= 0 || level <= 0) {
        stopChannel(name);
        continue;
      }
      if (!audioCtx || audioCtx.state !== "running") continue;

      const targetGain = channelMax[name] * (level / 100) * baseScale;
      if (mixerChannels[name]) {
        mixerChannels[name].master.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.15);
      } else {
        startChannel(name, targetGain);
      }
    }
  }

  function stopAllAmbient() {
    Object.keys(mixerChannels).forEach(stopChannel);
  }

  // Abwärtskompatibilität zu altem Drone-Switch
  function syncAmbientDrone(enabled, volume = 70) {
    const mixer = NC.state ? { ...NC.state.meta.audioMixer } : { space: enabled ? 70 : 0 };
    if (enabled && (!mixer.space || mixer.space === 0)) mixer.space = 70;
    if (!enabled) mixer.space = 0;
    syncAmbientMixer(mixer, volume);
  }

  NC.audio = {
    ensureAudioContext,
    playTickSound,
    playCelebrationSound,
    playHourlyChime,
    playGameTone,
    playDigitNote,
    playNumberArpeggio,
    isSpeechSupported,
    speakText,
    syncAmbientMixer,
    syncAmbientDrone,
    stopAmbientDrone: stopAllAmbient,
    stopAllAmbient
  };
})(window.NeonChronos = window.NeonChronos || {});
