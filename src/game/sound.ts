// Procedural offline Web Audio API sound synthesizer (no external assets required)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private engineOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;

  // Industrial workshop ambient loop state
  private ambientDesired = false;
  private ambientActive = false;
  private ambientMasterGain: GainNode | null = null;
  private ambientNoiseSource: AudioBufferSourceNode | null = null;
  private ambientToolTimer: number | null = null;
  private unlockListenerAttached = false;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopEngineIdle();
      this.stopWorkshopAmbient(false);
    } else if (this.ambientDesired) {
      this.startWorkshopAmbient();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  isWorkshopAmbientDesired(): boolean {
    return this.ambientDesired;
  }

  isWorkshopAmbientActive(): boolean {
    return this.ambientActive;
  }

  private attachUnlockListener(): void {
    if (this.unlockListenerAttached || typeof window === 'undefined') return;
    this.unlockListenerAttached = true;

    const unlock = () => {
      if (this.ctx && this.ctx.state === 'suspended' && this.enabled) {
        this.ctx
          .resume()
          .then(() => {
            if (this.ambientDesired && this.enabled && !this.ambientActive) {
              this.beginWorkshopAmbientNodes();
            }
          })
          .catch(() => {});
      }
      if (!this.ctx || this.ctx.state === 'running') {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
        this.unlockListenerAttached = false;
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.attachUnlockListener();
      this.ctx
        .resume()
        .then(() => {
          if (this.ambientDesired && this.enabled && !this.ambientActive) {
            this.beginWorkshopAmbientNodes();
          }
        })
        .catch(() => {});
    }
    return this.ctx;
  }

  playTap(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.05);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playWrench(airGun = false): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (airGun) {
      // Air impact wrench burst
      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        const t = now + i * 0.035;
        osc.frequency.setValueAtTime(340 - i * 35, t);
        osc.frequency.exponentialRampToValueAtTime(140, t + 0.03);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.032);
      }
      return;
    }

    // Metallic ratchet click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.06);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playSparkTest(good: boolean): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = good ? 'sine' : 'sawtooth';
    osc.frequency.setValueAtTime(good ? 880 : 190, now);
    osc.frequency.setValueAtTime(good ? 1174 : 150, now + 0.07);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  playCoin(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [987.77, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.075;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.23);
    });
  }

  playTeaClink(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [2200, 2750].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.06;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.17);
    });
  }

  playWarning(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.2);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.23);
  }

  playSuccessFanfare(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + idx * 0.08;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  startEngineIdle(initialHz = 55): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.stopEngineIdle();

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(initialHz, ctx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, ctx.currentTime);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();

    this.engineOsc = osc;
    this.engineFilter = filter;
    this.engineGain = gain;
  }

  updateEngineRpm(rpmRatio: number): void {
    if (!this.ctx || !this.engineOsc || !this.engineFilter) return;
    const clamped = Math.max(0, Math.min(1, rpmRatio));
    const hz = 42 + clamped * 95;
    this.engineOsc.frequency.setTargetAtTime(hz, this.ctx.currentTime, 0.04);
    this.engineFilter.frequency.setTargetAtTime(160 + clamped * 420, this.ctx.currentTime, 0.04);
  }

  playPartSnap(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.055);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);
  }

  playEngineRev(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(48, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.24);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.55);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.24);
    filter.frequency.exponentialRampToValueAtTime(240, now + 0.55);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  stopEngineIdle(): void {
    try {
      if (this.engineOsc) {
        this.engineOsc.stop();
        this.engineOsc.disconnect();
      }
      if (this.engineFilter) this.engineFilter.disconnect();
      if (this.engineGain) this.engineGain.disconnect();
    } catch {
      // Ignore already stopped
    }
    this.engineOsc = null;
    this.engineFilter = null;
    this.engineGain = null;
  }

  startWorkshopAmbient(): void {
    this.ambientDesired = true;
    if (!this.enabled || typeof window === 'undefined') return;
    if (this.ambientActive) return;

    const ctx = this.getContext();
    if (!ctx) return;

    if (ctx.state === 'running') {
      this.beginWorkshopAmbientNodes();
    } else {
      this.attachUnlockListener();
    }
  }

  private beginWorkshopAmbientNodes(): void {
    if (!this.ctx || !this.enabled || !this.ambientDesired || this.ambientActive) return;
    const ctx = this.ctx;

    // Master low-volume ambient bus so workshop noise stays subtle beneath SFX
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 0.8);
    masterGain.connect(ctx.destination);

    // 3-second seamless brown-tinted garage hum buffer (distant compressor / sanayi atmosphere)
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 3);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.025 * white) / 1.025;
      // Fade edges softly to avoid loop click
      const edge = Math.min(1, i / 400, (length - 1 - i) / 400);
      data[i] = lastOut * 2.4 * edge;
    }

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = buffer;
    noiseSrc.loop = true;

    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.setValueAtTime(175, ctx.currentTime);

    const humGain = ctx.createGain();
    humGain.gain.setValueAtTime(0.032, ctx.currentTime);

    noiseSrc.connect(humFilter);
    humFilter.connect(humGain);
    humGain.connect(masterGain);
    noiseSrc.start(ctx.currentTime);

    this.ambientMasterGain = masterGain;
    this.ambientNoiseSource = noiseSrc;
    this.ambientActive = true;

    this.scheduleNextDistantToolSound();
  }

  private scheduleNextDistantToolSound(): void {
    if (!this.ambientActive || !this.ambientDesired || !this.enabled || typeof window === 'undefined') {
      return;
    }
    const delayMs = 2400 + Math.floor(Math.random() * 3200);
    this.ambientToolTimer = window.setTimeout(() => {
      if (!this.ambientActive || !this.ambientDesired || !this.enabled) return;
      this.playDistantWorkshopDetail();
      this.scheduleNextDistantToolSound();
    }, delayMs);
  }

  private playDistantWorkshopDetail(): void {
    if (!this.ctx || !this.ambientMasterGain || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const kind = Math.random();

    if (kind < 0.45) {
      // Distant metallic wrench clank / anvil ring
      const baseFreq = 980 + Math.random() * 680;
      [1, 1.48].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(baseFreq * mult, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * mult * 0.94, now + 0.22);

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1350, now);
        filter.Q.setValueAtTime(2.2, now);

        gain.gain.setValueAtTime(idx === 0 ? 0.022 : 0.011, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ambientMasterGain!);
        osc.start(now);
        osc.stop(now + 0.26);
      });
    } else if (kind < 0.78) {
      // Distant double hammer / metal knock
      [0, 0.14].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t = now + offset;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360 + idx * 45, t);
        osc.frequency.exponentialRampToValueAtTime(140, t + 0.07);
        gain.gain.setValueAtTime(0.024, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
        osc.connect(gain);
        gain.connect(this.ambientMasterGain!);
        osc.start(t);
        osc.stop(t + 0.09);
      });
    } else {
      // Faint distant pneumatic air-gun / compressor release hiss
      const len = Math.floor(ctx.sampleRate * 0.22);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2100, now);
      filter.Q.setValueAtTime(1.1, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientMasterGain!);
      src.start(now);
      src.stop(now + 0.22);
    }
  }

  stopWorkshopAmbient(clearDesired = true): void {
    if (clearDesired) {
      this.ambientDesired = false;
    }
    if (this.ambientToolTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.ambientToolTimer);
      this.ambientToolTimer = null;
    }
    try {
      if (this.ambientNoiseSource) {
        this.ambientNoiseSource.stop();
        this.ambientNoiseSource.disconnect();
      }
      if (this.ambientMasterGain) {
        this.ambientMasterGain.disconnect();
      }
    } catch {
      // Ignore already stopped
    }
    this.ambientNoiseSource = null;
    this.ambientMasterGain = null;
    this.ambientActive = false;
  }
}

export const soundEngine = new SoundEngine();
