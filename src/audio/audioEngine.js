// Cognitive Music AI Platform - Web Audio API Sound Engine (61 Agents Modular Synthesizer)

class CognitiveAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.isPlaying = false;
    this.activeAgents = [1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 14, 15, 26, 27, 39, 42, 45, 59, 60, 61]; // Default active agents

    // Synthesizer nodes
    this.binauralOscL = null;
    this.binauralOscR = null;
    this.binauralGain = null;
    
    // Ambient Pad Synth nodes
    this.padOscillators = [];
    this.padFilter = null;
    this.padGain = null;
    this.padLfo = null;
    this.padLfoGain = null;
    this.spatialPanner = null;
    this.spatialLfo = null;
    
    // Noise & Soundscape Generator nodes
    this.noiseNode = null;
    this.noiseFilter = null;
    this.noiseGain = null;

    // Sub-bass drone oscillator (Somatosensory Resonance 13)
    this.subDroneOsc = null;
    this.subDroneGain = null;

    // Isochronic modulation nodes (29 / 40)
    this.isochronicGain = null;
    this.isochronicLfo = null;

    // Arpeggiator / Melodic Pulse settings
    this.pulseInterval = null;
    this.pulseGain = null;
    
    // Generative Drum / Rhythmic loop settings
    this.drumInterval = null;

    // Recording engine nodes
    this.mediaStreamDest = null;
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.isRecording = false;
    this.recordingStartTime = null;

    // Parameters (defaults)
    this.params = {
      bpm: 60,
      soundDensity: 0.5,
      harmonicComplexity: 0.3,
      temporalModulation: 0.4,
      binauralFreq: 10,
      noiseLevel: 0.2,
      masterVolume: 0.5,
      tonePreset: 'focus'
    };

    // Standard scales in equal temperament (A4 = 440Hz)
    this.scales440 = {
      calm: [130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00],
      focus: [146.83, 164.81, 185.00, 220.00, 246.94, 293.66, 329.63, 369.99, 440.00, 493.88],
      adhd: [110.00, 130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00],
      recovery: [130.81, 155.56, 174.61, 196.00, 233.08, 261.63, 311.13, 349.23, 392.00, 466.16]
    };

    // Solfeggio 432Hz tuned scales (A4 = 432Hz)
    this.scales432 = {
      calm: [128.43, 144.16, 161.81, 192.43, 216.00, 256.87, 288.33, 323.63, 384.87, 432.00],
      focus: [144.16, 161.81, 181.62, 216.00, 242.45, 288.33, 323.63, 363.25, 432.00, 484.90],
      adhd: [108.00, 128.43, 144.16, 161.81, 192.43, 216.00, 256.87, 288.33, 323.63, 384.87],
      recovery: [128.43, 152.71, 171.43, 192.43, 228.82, 256.87, 305.41, 342.87, 392.00, 457.65]
    };
  }

  init() {
    if (this.ctx) return;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.params.masterVolume, this.ctx.currentTime);
    
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    
    this.isochronicGain = this.ctx.createGain();
    this.isochronicGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
    
    this.isochronicGain.connect(this.masterGain);
    this.masterGain.connect(this.analyser);
    this.analyser.connect(this.ctx.destination);

    // Recording destination — captures the final mixed audio output
    this.mediaStreamDest = this.ctx.createMediaStreamDestination();
    this.masterGain.connect(this.mediaStreamDest);
  }

  start() {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    if (this.isPlaying) return;
    this.isPlaying = true;

    this.startBinauralBeats();
    this.startAmbientPads();
    this.startNoiseGenerator();
    this.startMelodicPulse();
    this.startSubBassDrone();
    this.startRhythmTracks();
    this.startIsochronicModulator();
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.binauralOscL) { this.binauralOscL.stop(); this.binauralOscL = null; }
    if (this.binauralOscR) { this.binauralOscR.stop(); this.binauralOscR = null; }
    
    this.padOscillators.forEach(osc => {
      try { osc.stop(); } catch(e) {}
    });
    this.padOscillators = [];
    if (this.padLfo) { this.padLfo.stop(); this.padLfo = null; }
    if (this.spatialLfo) { this.spatialLfo.stop(); this.spatialLfo = null; }

    if (this.noiseNode) { this.noiseNode.stop(); this.noiseNode = null; }
    if (this.subDroneOsc) { this.subDroneOsc.stop(); this.subDroneOsc = null; }
    if (this.isochronicLfo) { this.isochronicLfo.stop(); this.isochronicLfo = null; }

    if (this.pulseInterval) { clearInterval(this.pulseInterval); this.pulseInterval = null; }
    if (this.drumInterval) { clearInterval(this.drumInterval); this.drumInterval = null; }
  }

  updateParams(newParams) {
    if (newParams.activeAgents !== undefined) {
      this.activeAgents = newParams.activeAgents;
    }
    
    this.params = { ...this.params, ...newParams };
    
    if (!this.isPlaying) return;

    let activeBpm = this.params.bpm;
    if (this.activeAgents.includes(7)) {
      activeBpm = Math.min(Math.max(activeBpm, 50), 90);
    }
    if (this.activeAgents.includes(19)) {
      activeBpm = 52;
    }

    let activeVolume = this.params.masterVolume;
    if (this.activeAgents.includes(4)) {
      activeVolume = Math.min(activeVolume, 0.42);
    }

    this.updateBinauralBeats();
    this.updateAmbientPads();
    this.updateNoiseLevel();
    this.updateSubBassDrone();
    this.updateMelodicPulseRate(activeBpm);
    this.updateRhythmTracks(activeBpm);
    this.updateIsochronicModulator();
    
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(activeVolume, this.ctx.currentTime, 0.1);
    }
  }

  get scales() {
    return this.activeAgents.includes(31) ? this.scales432 : this.scales440;
  }

  // --- BINAURAL BEATS ENGINE ---
  startBinauralBeats() {
    this.binauralGain = this.ctx.createGain();
    const volume = this.activeAgents.includes(1) ? 0.15 : 0.0;
    this.binauralGain.gain.setValueAtTime(volume, this.ctx.currentTime);
    
    const carrier = this.activeAgents.includes(30) ? 528 : 150;
    let beat = this.params.binauralFreq;
    if (this.activeAgents.includes(34)) beat = 2;
    else if (this.activeAgents.includes(33)) beat = 40;

    this.binauralOscL = this.ctx.createOscillator();
    this.binauralOscL.type = 'sine';
    this.binauralOscL.frequency.setValueAtTime(carrier - beat / 2, this.ctx.currentTime);
    const pannerL = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    
    this.binauralOscR = this.ctx.createOscillator();
    this.binauralOscR.type = 'sine';
    this.binauralOscR.frequency.setValueAtTime(carrier + beat / 2, this.ctx.currentTime);
    const pannerR = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    if (pannerL && pannerR) {
      pannerL.pan.setValueAtTime(-1, this.ctx.currentTime);
      pannerR.pan.setValueAtTime(1, this.ctx.currentTime);
      this.binauralOscL.connect(pannerL);
      pannerL.connect(this.binauralGain);
      this.binauralOscR.connect(pannerR);
      pannerR.connect(this.binauralGain);
    } else {
      this.binauralOscL.connect(this.binauralGain);
      this.binauralOscR.connect(this.binauralGain);
    }

    this.binauralGain.connect(this.isochronicGain);
    this.binauralOscL.start();
    this.binauralOscR.start();
  }

  updateBinauralBeats() {
    if (!this.binauralOscL || !this.binauralOscR || !this.binauralGain) return;
    
    const targetVolume = this.activeAgents.includes(1) ? 0.15 : 0.0;
    this.binauralGain.gain.setTargetAtTime(targetVolume, this.ctx.currentTime, 0.2);

    const carrier = this.activeAgents.includes(30) ? 528 : 150;
    let beat = this.params.binauralFreq;
    if (this.activeAgents.includes(34)) beat = 2;
    else if (this.activeAgents.includes(33)) beat = 40;
    
    this.binauralOscL.frequency.setTargetAtTime(carrier - beat / 2, this.ctx.currentTime, 0.5);
    this.binauralOscR.frequency.setTargetAtTime(carrier + beat / 2, this.ctx.currentTime, 0.5);
  }

  // --- AMBIENT CHORD PADS (Agent 6) ---
  startAmbientPads() {
    this.padGain = this.ctx.createGain();
    const volume = this.activeAgents.includes(6) ? 0.25 : 0.0;
    this.padGain.gain.setValueAtTime(volume, this.ctx.currentTime);

    this.padFilter = this.ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.setValueAtTime(320, this.ctx.currentTime);
    this.padFilter.Q.setValueAtTime(1, this.ctx.currentTime);

    this.spatialPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    
    if (this.spatialPanner) {
      this.padGain.connect(this.padFilter);
      this.padFilter.connect(this.spatialPanner);
      this.spatialPanner.connect(this.isochronicGain);
      
      this.spatialLfo = this.ctx.createOscillator();
      this.spatialLfo.frequency.setValueAtTime(0.04, this.ctx.currentTime);
      
      const spatialLfoGain = this.ctx.createGain();
      spatialLfoGain.gain.setValueAtTime(this.activeAgents.includes(41) ? 0.8 : 0.0, this.ctx.currentTime);
      
      this.spatialLfo.connect(spatialLfoGain);
      spatialLfoGain.connect(this.spatialPanner.pan);
      this.spatialLfo.start();
    } else {
      this.padGain.connect(this.padFilter);
      this.padFilter.connect(this.isochronicGain);
    }

    this.padLfo = this.ctx.createOscillator();
    this.padLfoGain = this.ctx.createGain();
    
    const lfoRate = this.activeAgents.includes(15) ? 0.10 : (0.12 + this.params.temporalModulation * 0.12);
    this.padLfo.frequency.setValueAtTime(lfoRate, this.ctx.currentTime);

    const lfoDepth = this.activeAgents.includes(2) ? 140 : 0;
    this.padLfoGain.gain.setValueAtTime(lfoDepth, this.ctx.currentTime);
    
    this.padLfo.connect(this.padLfoGain);
    this.padLfoGain.connect(this.padFilter.frequency);
    this.padLfo.start();

    const activeScale = this.scales[this.params.tonePreset] || this.scales.focus;
    let voices = [activeScale[0] / 2, activeScale[2] / 2, activeScale[4] / 2];

    if (this.activeAgents.includes(18)) {
      voices = [...voices, activeScale[0], activeScale[4] * 1.5];
    }
    if (this.activeAgents.includes(14)) {
      voices.push(activeScale[0] / 4);
    }

    voices.forEach(freq => {
      const osc = this.ctx.createOscillator();
      if (this.activeAgents.includes(28)) {
        osc.type = 'sawtooth';
      } else if (this.activeAgents.includes(9)) {
        osc.type = 'triangle';
      } else {
        osc.type = 'sine';
      }
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.connect(this.padGain);
      osc.start();
      this.padOscillators.push(osc);
    });
  }

  updateAmbientPads() {
    if (!this.padFilter || !this.padLfo || !this.padGain || !this.padLfoGain) return;

    const targetVolume = this.activeAgents.includes(6) ? 0.25 : 0.0;
    this.padGain.gain.setTargetAtTime(targetVolume, this.ctx.currentTime, 0.3);

    const targetLfoDepth = this.activeAgents.includes(2) ? 145 : 0;
    this.padLfoGain.gain.setTargetAtTime(targetLfoDepth, this.ctx.currentTime, 0.3);

    const targetLfoRate = this.activeAgents.includes(15) ? 0.10 : (0.08 + this.params.temporalModulation * 0.16);
    this.padLfo.frequency.setTargetAtTime(targetLfoRate, this.ctx.currentTime, 0.8);

    let baseFreq = 200 + (this.params.harmonicComplexity * 450);
    if (this.activeAgents.includes(56)) {
      baseFreq = 160;
    }
    this.padFilter.frequency.setTargetAtTime(baseFreq, this.ctx.currentTime, 0.8);

    const activeScale = this.scales[this.params.tonePreset] || this.scales.focus;
    let voiceFreqs = [activeScale[0] / 2, activeScale[2] / 2, activeScale[4] / 2];

    if (this.activeAgents.includes(18)) {
      voiceFreqs = [...voiceFreqs, activeScale[0], activeScale[4] * 1.5];
    }
    if (this.activeAgents.includes(14)) {
      voiceFreqs.push(activeScale[0] / 4);
    }

    this.padOscillators.forEach((osc, idx) => {
      if (voiceFreqs[idx]) {
        if (this.activeAgents.includes(28)) {
          osc.type = 'sawtooth';
        } else if (this.activeAgents.includes(9)) {
          osc.type = 'triangle';
        } else {
          osc.type = 'sine';
        }
        osc.frequency.setTargetAtTime(voiceFreqs[idx], this.ctx.currentTime, 1.5);
      }
    });
  }

  // --- SUB-BASS DRONE (Somatosensory Resonance 13) ---
  startSubBassDrone() {
    this.subDroneGain = this.ctx.createGain();
    const volume = this.activeAgents.includes(13) ? 0.15 : 0.0;
    this.subDroneGain.gain.setValueAtTime(volume, this.ctx.currentTime);

    this.subDroneOsc = this.ctx.createOscillator();
    this.subDroneOsc.type = 'sine';
    this.subDroneOsc.frequency.setValueAtTime(65.4, this.ctx.currentTime);

    this.subDroneOsc.connect(this.subDroneGain);
    this.subDroneGain.connect(this.isochronicGain);
    this.subDroneOsc.start();
  }

  updateSubBassDrone() {
    if (!this.subDroneOsc || !this.subDroneGain) return;
    const targetVolume = this.activeAgents.includes(13) ? 0.15 : 0.0;
    this.subDroneGain.gain.setTargetAtTime(targetVolume, this.ctx.currentTime, 0.4);
    
    const baseFreq = this.activeAgents.includes(31) ? 64.2 : 65.4;
    this.subDroneOsc.frequency.setTargetAtTime(baseFreq, this.ctx.currentTime, 1.0);
  }

  // --- ISOCHRONIC MODULATOR (Entrainment 29 / 40) ---
  startIsochronicModulator() {
    this.updateIsochronicModulator();
  }

  updateIsochronicModulator() {
    if (!this.ctx || !this.isochronicGain) return;

    if (this.isochronicLfo) {
      this.isochronicLfo.stop();
      this.isochronicLfo = null;
    }

    const isIsochronic = this.activeAgents.includes(29) || this.activeAgents.includes(40);
    
    if (isIsochronic) {
      const pulseRate = this.activeAgents.includes(40) ? 15 : 10;

      this.isochronicLfo = this.ctx.createOscillator();
      this.isochronicLfo.type = 'square';
      this.isochronicLfo.frequency.setValueAtTime(pulseRate, this.ctx.currentTime);

      const lfoDepth = this.ctx.createGain();
      lfoDepth.gain.setValueAtTime(0.5, this.ctx.currentTime);
      
      const bias = this.ctx.createGain();
      bias.gain.setValueAtTime(0.5, this.ctx.currentTime);

      this.isochronicLfo.connect(lfoDepth);
      lfoDepth.connect(this.isochronicGain.gain);
      this.isochronicGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      
      this.isochronicLfo.start();
    } else {
      this.isochronicGain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.1);
    }
  }

  // --- WHITE/BROWN/PINK NOISE GENERATOR ---
  startNoiseGenerator() {
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (this.activeAgents.includes(35)) {
        output[i] = (lastOut + (0.12 * white)) / 1.12;
      } else {
        output[i] = (lastOut + (0.02 * white)) / 1.02;
      }
      lastOut = output[i];
      output[i] *= 3.5;
    }

    this.noiseNode = this.ctx.createBufferSource();
    this.noiseNode.buffer = noiseBuffer;
    this.noiseNode.loop = true;

    this.noiseFilter = this.ctx.createBiquadFilter();
    this.noiseFilter.type = 'lowpass';
    this.noiseFilter.frequency.setValueAtTime(280, this.ctx.currentTime);

    this.noiseGain = this.ctx.createGain();
    
    const baseVolume = this.getNoiseVolume();
    this.noiseGain.gain.setValueAtTime(baseVolume, this.ctx.currentTime);

    this.noiseNode.connect(this.noiseFilter);
    this.noiseFilter.connect(this.noiseGain);
    this.noiseGain.connect(this.isochronicGain);

    this.noiseNode.start();
  }

  getNoiseVolume() {
    let vol = 0.0;
    if (this.activeAgents.includes(3)) vol += this.params.noiseLevel * 0.05;
    if (this.activeAgents.includes(35)) vol += 0.04;
    if (this.activeAgents.includes(36)) vol += 0.03;
    if (this.activeAgents.includes(44)) vol += 0.06;
    if (this.activeAgents.includes(51)) vol += 0.05;
    return vol;
  }

  updateNoiseLevel() {
    if (!this.noiseGain || !this.noiseFilter) return;
    
    const targetVolume = this.getNoiseVolume();
    this.noiseGain.gain.setTargetAtTime(targetVolume, this.ctx.currentTime, 0.5);

    let targetCutoff = 140 + (this.params.soundDensity * 350);
    if (this.activeAgents.includes(51)) {
      targetCutoff = 350 + Math.sin(Date.now() / 1500) * 150;
    }
    this.noiseFilter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.5);
  }

  // --- MELODIC PULSE GENERATOR (Arpeggiator) ---
  startMelodicPulse() {
    this.pulseGain = this.ctx.createGain();
    this.pulseGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.pulseGain.connect(this.isochronicGain);

    this.updateMelodicPulseRate(this.params.bpm);
  }

  updateMelodicPulseRate(activeBpm) {
    if (this.pulseInterval) {
      clearInterval(this.pulseInterval);
      this.pulseInterval = null;
    }

    if (!this.isPlaying) return;

    const targetBpm = activeBpm || this.params.bpm;
    const beatLengthMs = (60 / targetBpm) * 1000;
    
    let intervalMs = beatLengthMs;
    if (this.activeAgents.includes(10)) {
      intervalMs = beatLengthMs / 3; // Harp arpeggiates fast
    } else if (this.params.soundDensity > 0.7) {
      intervalMs = beatLengthMs / 2;
    } else if (this.params.soundDensity < 0.3) {
      intervalMs = beatLengthMs * 2;
    }

    this.pulseInterval = setInterval(() => {
      this.triggerMelodicNote();
    }, intervalMs);
  }

  triggerMelodicNote() {
    if (!this.isPlaying || !this.ctx) return;
    
    // Forest Birds (47) chirp trigger
    if (this.activeAgents.includes(47) && Math.random() > 0.6) {
      this.triggerBirdChirp();
    }

    if (Math.random() > (0.35 + this.params.soundDensity * 0.5)) return;

    const activeScale = this.scales[this.params.tonePreset] || this.scales.focus;
    
    let scaleSlice = activeScale;
    if (this.activeAgents.includes(24)) {
      scaleSlice = activeScale.slice(0, 3);
    } else {
      const maxIdx = Math.floor(3 + this.params.harmonicComplexity * 6);
      scaleSlice = activeScale.slice(0, Math.min(maxIdx, activeScale.length));
    }
    
    let freq = scaleSlice[Math.floor(Math.random() * scaleSlice.length)];
    if (this.activeAgents.includes(14) && Math.random() > 0.8) {
      freq *= 1.122; // shift pitch
    }

    // --- SYNTHESIZE DEDICATED MUSICAL INSTRUMENT TIMBRES ---
    // If any instrument agent (9 to 18) is active, we trigger a dedicated synthesizer voice.
    
    // 9. Rhodes Warmth
    if (this.activeAgents.includes(9)) {
      this.synthesizeRhodes(freq);
    }
    // 10. Concert Harp
    if (this.activeAgents.includes(10)) {
      this.synthesizeHarp(freq);
    }
    // 11. Handpan Zen
    if (this.activeAgents.includes(11)) {
      this.synthesizeHandpan(freq);
    }
    // 12. Acoustic Guitar Pluck
    if (this.activeAgents.includes(12)) {
      this.synthesizeGuitar(freq);
    }
    // 13. Tibetan Bowls
    if (this.activeAgents.includes(13) && Math.random() > 0.7) {
      this.synthesizeBowl(freq);
    }
    // 15. Bamboo Flute
    if (this.activeAgents.includes(15)) {
      this.synthesizeFlute(freq);
    }
    // 16. Vibraphone Pulse
    if (this.activeAgents.includes(16)) {
      this.synthesizeVibraphone(freq);
    }
    // 17. Celeste Chimes
    if (this.activeAgents.includes(17) && Math.random() > 0.5) {
      this.synthesizeChime(freq);
    }
  }

  // --- INDIVIDUAL INSTRUMENT SYNTHESIZERS ---

  synthesizeRhodes(freq) {
    const time = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const tremolo = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, time);
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time); // warm overtone

    // Tremolo LFO at 4Hz to simulate Rhodes electric piano effect
    const tremoloLfo = this.ctx.createOscillator();
    tremoloLfo.frequency.setValueAtTime(4, time);
    const tremoloLfoGain = this.ctx.createGain();
    tremoloLfoGain.gain.setValueAtTime(0.3, time);
    
    tremoloLfo.connect(tremoloLfoGain);
    tremoloLfoGain.connect(tremolo.gain);
    tremolo.gain.setValueAtTime(0.7, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.12, time + 0.05); // quick warm attack
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.0); // smooth release

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(tremolo);
    tremolo.connect(this.isochronicGain);

    tremoloLfo.start(time);
    osc1.start(time);
    osc2.start(time);

    tremoloLfo.stop(time + 2.1);
    osc1.stop(time + 2.1);
    osc2.stop(time + 2.1);
  }

  synthesizeHarp(freq) {
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Harp has high sweet register
    osc.frequency.setValueAtTime(freq * 2, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.07, time + 0.01); // fast pluck
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.2);

    // Simple delay line for harp resonance
    const delay = this.ctx.createDelay();
    delay.delayTime.setValueAtTime(0.3, time);
    const delayGain = this.ctx.createGain();
    delayGain.gain.setValueAtTime(0.4, time);

    osc.connect(gain);
    gain.connect(this.isochronicGain);

    gain.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(delay);
    delayGain.connect(this.isochronicGain);

    osc.start(time);
    osc.stop(time + 1.5);
  }

  synthesizeHandpan(freq) {
    const time = this.ctx.currentTime;
    const carrier = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Handpan note is built of a fundamental (carrier) and a tuned fifth/octave overtone
    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(freq, time);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 1.5, time); // tuned perfect fifth harmonic

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.09, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.8);

    carrier.connect(gain);
    overtone.connect(gain);
    gain.connect(this.isochronicGain);

    carrier.start(time);
    overtone.start(time);
    carrier.stop(time + 2);
    overtone.stop(time + 2);
  }

  synthesizeGuitar(freq) {
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    // Simulate plucked string with triangle wave and rapid decay
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.08, time + 0.008); // sharp pluck
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.0);

    osc.connect(gain);
    gain.connect(this.isochronicGain);
    osc.start(time);
    osc.stop(time + 1.1);
  }

  synthesizeBowl(freq) {
    const time = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq + 1.2, time); // slightly mistuned to create acoustic beating

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.05, time + 0.5); // very slow bowed bowl attack
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 5.0); // extremely long decay

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.isochronicGain);

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 5.5);
    osc2.stop(time + 5.5);
  }

  synthesizeFlute(freq) {
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 2, time);

    // Flute breath vibrato at 6Hz
    const vibrato = this.ctx.createOscillator();
    vibrato.frequency.setValueAtTime(6, time);
    const vibratoGain = this.ctx.createGain();
    vibratoGain.gain.setValueAtTime(4, time); // pitch sweep depth

    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.06, time + 0.15); // soft blow attack
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.2);

    osc.connect(gain);
    gain.connect(this.isochronicGain);

    vibrato.start(time);
    osc.start(time);
    
    vibrato.stop(time + 2.3);
    osc.stop(time + 2.3);
  }

  synthesizeVibraphone(freq) {
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const tremolo = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    // Vibraphone metal tremolo at 6.5Hz
    const tremoloLfo = this.ctx.createOscillator();
    tremoloLfo.frequency.setValueAtTime(6.5, time);
    const tremoloLfoGain = this.ctx.createGain();
    tremoloLfoGain.gain.setValueAtTime(0.4, time);

    tremoloLfo.connect(tremoloLfoGain);
    tremoloLfoGain.connect(tremolo.gain);
    tremolo.gain.setValueAtTime(0.6, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.09, time + 0.01); // fast bell attack
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 3.0); // long ringing metal bar decay

    osc.connect(gain);
    gain.connect(tremolo);
    tremolo.connect(this.isochronicGain);

    tremoloLfo.start(time);
    osc.start(time);

    tremoloLfo.stop(time + 3.1);
    osc.stop(time + 3.1);
  }

  synthesizeChime(freq) {
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    // Very high pitch bell
    osc.frequency.setValueAtTime(freq * 4, time);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.05, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.5);

    osc.connect(gain);
    gain.connect(this.isochronicGain);
    
    osc.start(time);
    osc.stop(time + 2.6);
  }

  triggerBirdChirp() {
    if (!this.isPlaying || !this.ctx) return;
    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    
    const baseFreq = 2200 + Math.random() * 800;
    osc.frequency.setValueAtTime(baseFreq, time);
    
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, time + 0.04);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.85, time + 0.12);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.035, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.18);

    osc.connect(gain);
    gain.connect(this.isochronicGain);
    
    osc.start(time);
    osc.stop(time + 0.22);
  }

  // --- LO-FI BEAT & TECHNO PULSE ---
  startRhythmTracks() {
    this.updateRhythmTracks(this.params.bpm);
  }

  updateRhythmTracks(activeBpm) {
    if (this.drumInterval) {
      clearInterval(this.drumInterval);
      this.drumInterval = null;
    }

    if (!this.isPlaying) return;

    const targetBpm = activeBpm || this.params.bpm;
    const beatMs = (60 / targetBpm) * 1000;

    this.drumInterval = setInterval(() => {
      this.triggerDrumPulses();
    }, beatMs / 2);
  }

  triggerDrumPulses() {
    if (!this.isPlaying || !this.ctx) return;
    
    const time = this.ctx.currentTime;
    
    if (this.activeAgents.includes(25) && Math.random() > 0.8) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(120, time);
      osc.frequency.exponentialRampToValueAtTime(45, time + 0.15);

      gain.gain.setValueAtTime(0.2, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.25);

      osc.connect(gain);
      gain.connect(this.isochronicGain);
      osc.start(time);
      osc.stop(time + 0.3);
    }

    if (this.activeAgents.includes(55) && Math.random() > 0.7) {
      const clickOsc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(2500, time);
      clickGain.gain.setValueAtTime(0.015, time);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.02);

      clickOsc.connect(clickGain);
      clickGain.connect(this.isochronicGain);
      clickOsc.start(time);
      clickOsc.stop(time + 0.05);
    }
  }

  // --- RECORDING ENGINE ---

  /**
   * Detects the best supported audio MIME type for MediaRecorder.
   * Priority: WebM/Opus > WebM > MP4 > OGG/Opus > OGG > fallback
   */
  getSupportedMimeType() {
    const types = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
      'audio/ogg'
    ];
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) return type;
    }
    return '';
  }

  /**
   * Starts recording the master audio output.
   * Automatically initializes the AudioContext if needed.
   */
  startRecording() {
    this.init();
    if (this.isRecording) return;

    this.recordedChunks = [];
    const mimeType = this.getSupportedMimeType();

    const options = {};
    if (mimeType) options.mimeType = mimeType;

    this.mediaRecorder = new MediaRecorder(this.mediaStreamDest.stream, options);

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        this.recordedChunks.push(e.data);
      }
    };

    this.mediaRecorder.start(100); // Collect data chunks every 100ms
    this.isRecording = true;
    this.recordingStartTime = Date.now();
  }

  /**
   * Stops recording and returns a Promise that resolves with { blob, mimeType }.
   * The blob can be downloaded as a playable audio file.
   */
  stopRecording() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || !this.isRecording) {
        resolve(null);
        return;
      }

      this.mediaRecorder.onstop = () => {
        const mimeType = this.mediaRecorder.mimeType || 'audio/webm';
        const blob = new Blob(this.recordedChunks, { type: mimeType });
        this.recordedChunks = [];
        this.isRecording = false;
        this.recordingStartTime = null;
        resolve({ blob, mimeType });
      };

      this.mediaRecorder.stop();
    });
  }

  /**
   * Returns the current recording duration in seconds, or 0 if not recording.
   */
  getRecordingDuration() {
    if (!this.isRecording || !this.recordingStartTime) return 0;
    return Math.floor((Date.now() - this.recordingStartTime) / 1000);
  }
}

const instance = new CognitiveAudioEngine();
export default instance;
