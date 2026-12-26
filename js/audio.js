/* ==========================================================================
   NEON CHRONOS – Synthetische Web-Audio-Klangwelten & Ambient-Space-Drone
   ========================================================================== */
(function (NC) {
  "use strict";

  let audioCtx = null;
  let mechParity = false;
  let droneNodes = null;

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
    return (v / 70);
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

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (isSpecial ? 0.19 : 0.055));
    } else if (soundMode === "mech") {
      mechParity = !mechParity;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(mechParity ? 1650 : 1320, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.022);

      gain.gain.setValueAtTime(0.04 * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.028);

      if (isSpecial) {
        const chime = audioCtx.createOscillator();
        const cGain = audioCtx.createGain();
        chime.type = "sine";
        chime.frequency.setValueAtTime(1046.5, now + 0.01);
        cGain.gain.setValueAtTime(0.045 * scale, now + 0.01);
        cGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
        chime.connect(cGain);
        cGain.connect(audioCtx.destination);
        chime.start(now + 0.01);
        chime.stop(now + 0.26);
      }
    } else if (soundMode === "sonar") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(isSpecial ? 1480 : 987, now);
      gain.gain.setValueAtTime((isSpecial ? 0.05 : 0.024) * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSpecial ? 0.34 : 0.18));

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (isSpecial ? 0.36 : 0.2));
    } else if (soundMode === "terminal") {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(isSpecial ? 880 : 440, now);
      gain.gain.setValueAtTime((isSpecial ? 0.026 : 0.014) * scale, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isSpecial ? 0.07 : 0.025));

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + (isSpecial ? 0.075 : 0.03));
    } else if (soundMode === "heart") {
      // Sanfter Doppel-Impuls ("Lub-Dub")
      [0, 0.14].forEach((offset, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 0 ? 92 : 76, now + offset);
        osc.frequency.exponentialRampToValueAtTime(38, now + offset + 0.09);

        gain.gain.setValueAtTime((i === 0 ? 0.065 : 0.045) * scale, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.11);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.12);
      });
    }
  }

  function playCelebrationSound(volume = 70) {
    if (document.hidden || volume <= 0) return;
    if (!audioCtx || audioCtx.state !== "running") return;

    const now = audioCtx.currentTime;
    const scale = getGainScale(volume);
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5-E5-G5-C6 Neon-Akkord

    notes.forEach((freq, idx) => {
      const t = now + idx * 0.07;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.042 * scale, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  function stopAmbientDrone() {
    if (!droneNodes) return;
    const nodes = droneNodes;
    droneNodes = null;
    try {
      const now = audioCtx ? audioCtx.currentTime : 0;
      nodes.master.gain.cancelScheduledValues(now);
      nodes.master.gain.setTargetAtTime(0.0001, now, 0.15);
      setTimeout(() => {
        try {
          nodes.osc1.stop();
          nodes.osc2.stop();
          nodes.lfo.stop();
          nodes.osc1.disconnect();
          nodes.osc2.disconnect();
          nodes.lfo.disconnect();
          nodes.filter.disconnect();
          nodes.master.disconnect();
        } catch {}
      }, 650);
    } catch {}
  }

  function syncAmbientDrone(enabled, volume = 70) {
    if (!enabled || document.hidden || volume <= 0) {
      stopAmbientDrone();
      return;
    }
    if (!audioCtx || audioCtx.state !== "running") return;

    const targetGain = 0.022 * getGainScale(volume);
    const now = audioCtx.currentTime;

    if (droneNodes) {
      droneNodes.master.gain.setTargetAtTime(targetGain, now, 0.2);
      return;
    }

    // Weicher, sphärischer Space-Drone (2 leicht verstimmte Tiefen + Filter-LFO)
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    const master = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(65.41, now); // C2
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(98.2, now);  // leicht schwebendes G2

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);
    filter.Q.setValueAtTime(1.5, now);

    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.14, now);
    lfoGain.gain.setValueAtTime(70, now);

    master.gain.setValueAtTime(0.0001, now);
    master.gain.setTargetAtTime(targetGain, now, 0.6);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(master);
    master.connect(audioCtx.destination);

    osc1.start(now);
    osc2.start(now);
    lfo.start(now);

    droneNodes = { osc1, osc2, lfo, filter, master };
  }

  NC.audio = {
    ensureAudioContext,
    playTickSound,
    playCelebrationSound,
    syncAmbientDrone,
    stopAmbientDrone
  };
})(window.NeonChronos = window.NeonChronos || {});
