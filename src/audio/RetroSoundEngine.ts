import * as THREE from 'three';
import { VehicleKind } from '../drone/AircraftCatalog';

/**
 * RetroSoundEngine v3 (Hardened & Click-Free):
 * - Uses C1-continuous `setTargetAtTime` instead of `cancelScheduledValues`+`setValueAtTime(param.value)`
 *   -> ZERO zipper noise, ZERO popping/clicking, ZERO automation queue buildup!
 * - Click-free 4ms attack / zero-tail envelope on every one-shot SFX & Synthwave note
 * - Automatic global user-gesture unlock + safe async `AudioContext.resume()` handling
 * - Throttled 25 Hz motor & spatial world ambience updates + idempotent `silenceMotors()`
 * - Auto-suspend on hidden browser tab (`visibilitychange`) to prevent return-to-tab audio bursts
 */
export class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;

  // 4-motor quad / twin-EDF synth channels
  private motorOscs: OscillatorNode[] = [];
  private motorSubOscs: OscillatorNode[] = [];
  private motorFilters: BiquadFilterNode[] = [];
  private motorGains: GainNode[] = [];

  // LFSR noise for Propwash / Wind Rush / Afterburner Roar
  private propwashGain: GainNode | null = null;
  private propwashFilter: BiquadFilterNode | null = null;

  // Spatial Ambient World Audio (Dam Waterfall + Train Chug + Turbine Whoosh)
  private ambientNoiseFilter: BiquadFilterNode | null = null;
  private ambientNoiseGain: GainNode | null = null;
  private trainHornCooldown = 0;

  // Adaptive Procedural 8-Bit Synthwave Music Sequencer!
  public musicEnabled = false;
  private musicStepAccum = 0;
  private musicStepIdx = 0;

  public enabled = true;
  private initialized = false;
  private unlockListenersBound = false;
  private lastSnapTime = 0;
  private lastDataTick = 0;
  private lastMotorUpdateMs = 0;
  private lastSpatialUpdateMs = 0;
  private motorsSilenced = true;

  constructor() {
    this.bindGlobalUnlock();
  }

  private bindGlobalUnlock(): void {
    if (this.unlockListenersBound || typeof window === 'undefined') return;
    this.unlockListenersBound = true;

    const unlock = () => {
      if (!this.initialized) {
        this.init();
      } else if (this.ctx && this.ctx.state === 'suspended' && this.enabled) {
        void this.ctx.resume();
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) {
        if (this.ctx.state === 'running') void this.ctx.suspend();
      } else if (this.enabled && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    });
  }

  public async unlockAndReady(): Promise<void> {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Browser policy fallback
      }
    }
  }

  public init(): void {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended' && !document.hidden) {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx({ latencyHint: 'interactive' });

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 20;
    this.compressor.ratio.value = 6;
    this.compressor.attack.value = 0.005;
    this.compressor.release.value = 0.08;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.enabled ? 0.22 : 0;
    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.ctx.destination);

    const detunes = [-11, 8, -5, 13];
    for (let i = 0; i < 4; i++) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = 110;
      osc.detune.value = detunes[i];

      const subOsc = this.ctx.createOscillator();
      subOsc.type = 'triangle';
      subOsc.frequency.value = 55;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 650;
      filter.Q.value = 1.25;

      const gain = this.ctx.createGain();
      gain.gain.value = 0;

      osc.connect(filter);
      subOsc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      subOsc.start();

      this.motorOscs.push(osc);
      this.motorSubOscs.push(subOsc);
      this.motorFilters.push(filter);
      this.motorGains.push(gain);
    }

    // Smooth 8-Bit LFSR Noise Buffer (shared by propwash/afterburner & spatial waterfall/train ambience)
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lfsr = 0xace1;
    for (let i = 0; i < bufferSize; i++) {
      if (i % 5 === 0) {
        const bit = ((lfsr >> 0) ^ (lfsr >> 2) ^ (lfsr >> 3) ^ (lfsr >> 5)) & 1;
        lfsr = (lfsr >> 1) | (bit << 15);
      }
      data[i] = lfsr & 1 ? 0.45 : -0.45;
    }

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    noiseSrc.loop = true;

    this.propwashFilter = this.ctx.createBiquadFilter();
    this.propwashFilter.type = 'bandpass';
    this.propwashFilter.frequency.value = 320;
    this.propwashFilter.Q.value = 1.8;

    this.propwashGain = this.ctx.createGain();
    this.propwashGain.gain.value = 0;

    noiseSrc.connect(this.propwashFilter);
    this.propwashFilter.connect(this.propwashGain);
    this.propwashGain.connect(this.masterGain);

    this.ambientNoiseFilter = this.ctx.createBiquadFilter();
    this.ambientNoiseFilter.type = 'lowpass';
    this.ambientNoiseFilter.frequency.value = 380;

    this.ambientNoiseGain = this.ctx.createGain();
    this.ambientNoiseGain.gain.value = 0;

    noiseSrc.connect(this.ambientNoiseFilter);
    this.ambientNoiseFilter.connect(this.ambientNoiseGain);
    this.ambientNoiseGain.connect(this.masterGain);

    noiseSrc.start();
    this.initialized = true;
    this.motorsSilenced = true;
  }

  private isAudioReady(): boolean {
    return (
      this.initialized &&
      this.enabled &&
      this.ctx !== null &&
      this.masterGain !== null &&
      this.ctx.state === 'running' &&
      !document.hidden
    );
  }

  /**
   * Click-free continuous exponential parameter smoothing (`setTargetAtTime`).
   * Never introduces step discontinuities or zipper noise on rapid updates!
   */
  private smoothTarget(param: AudioParam, target: number, now: number, timeConstSec = 0.03): void {
    const safeTarget = Number.isFinite(target) ? target : 0;
    param.setTargetAtTime(safeTarget, now, Math.max(0.008, timeConstSec));
  }

  /**
   * Click-free one-shot oscillator with 4ms soft attack & clean zero tail before stop().
   */
  private spawnOneShot(
    type: OscillatorType,
    startTime: number,
    duration: number,
    peakGain: number,
    freqSetup: (osc: OscillatorNode, t0: number) => void
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const t0 = Math.max(this.ctx.currentTime + 0.002, startTime);
    const safeDur = Math.max(0.02, duration);
    const safePeak = Math.max(0.002, Math.min(0.45, peakGain));
    const attack = Math.min(0.006, safeDur * 0.25);

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    freqSetup(osc, t0);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(safePeak, t0 + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + safeDur);
    gain.gain.linearRampToValueAtTime(0.0, t0 + safeDur + 0.008);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Already disconnected
      }
    };
    osc.start(t0);
    osc.stop(t0 + safeDur + 0.015);
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.smoothTarget(this.masterGain.gain, this.enabled ? 0.22 : 0, now, 0.025);
    }
    if (!this.enabled) {
      this.silenceMotors(true);
    }
    return this.enabled;
  }

  public updateMotors(
    rpms: number[],
    vrsIntensity: number,
    airspeed: number,
    active: boolean,
    vehicleKind: VehicleKind = 'quad',
    afterburnerLevel = 0,
    dopplerShift = 1.0
  ): void {
    if (!this.initialized || !this.ctx || this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    if (nowMs - this.lastMotorUpdateMs < 38) return;
    this.lastMotorUpdateMs = nowMs;

    if (!active || !this.enabled) {
      if (!this.motorsSilenced) this.silenceMotors();
      return;
    }
    this.motorsSilenced = false;

    const now = this.ctx.currentTime;
    const tc = 0.032;
    const doppler = Math.max(0.8, Math.min(1.25, dopplerShift));

    if (vehicleKind === 'fixed_wing') {
      // Smooth, rich Twin-EDF Turbine + Afterburner rumble (capped to avoid harsh high-freq aliasing!)
      const rpm = Number.isFinite(rpms[0]) ? rpms[0] : 0;
      const norm = Math.min(1, Math.max(0, rpm / 42000));
      const turbineHz = Math.max(95, Math.min(1250, (160 + norm * 980) * 0.85 * doppler));

      for (let i = 0; i < 4; i++) {
        if (i < 2 && rpm > 400) {
          this.smoothTarget(this.motorOscs[i].frequency, turbineHz * (i === 0 ? 1.0 : 1.025), now, tc);
          this.smoothTarget(this.motorSubOscs[i].frequency, turbineHz * 0.48, now, tc);
          this.smoothTarget(this.motorFilters[i].frequency, 380 + norm * 1650, now, tc);
          this.smoothTarget(this.motorGains[i].gain, 0.035 + Math.pow(norm, 1.2) * 0.12, now, tc);
        } else {
          this.smoothTarget(this.motorGains[i].gain, 0, now, tc);
        }
      }

      if (this.propwashGain && this.propwashFilter) {
        const safeAir = Number.isFinite(airspeed) ? Math.max(0, airspeed) : 0;
        const jetRoar = Math.min(0.32, (safeAir / 68) * 0.14 + afterburnerLevel * 0.22 + vrsIntensity * 0.1);
        const jetFreq = Math.max(180, Math.min(1800, (240 + safeAir * 14 + afterburnerLevel * 620) * doppler));
        this.smoothTarget(this.propwashFilter.frequency, jetFreq, now, tc);
        this.smoothTarget(this.propwashGain.gain, jetRoar, now, tc);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const rpm = Number.isFinite(rpms[i]) ? rpms[i] : 0;
        if (rpm < 250) {
          this.smoothTarget(this.motorGains[i].gain, 0, now, tc);
          continue;
        }
        const norm = Math.min(1, Math.max(0, rpm / 42000));
        const bpf = Math.max(70, Math.min(1550, (rpm / 60) * 3 * 0.46 * doppler));
        this.smoothTarget(this.motorOscs[i].frequency, bpf, now, tc);
        this.smoothTarget(this.motorSubOscs[i].frequency, bpf * 0.5, now, tc);
        this.smoothTarget(this.motorFilters[i].frequency, 320 + norm * 2100, now, tc);
        this.smoothTarget(this.motorGains[i].gain, 0.026 + Math.pow(norm, 1.35) * 0.13, now, tc);
      }

      if (this.propwashGain && this.propwashFilter) {
        const safeAir = Number.isFinite(airspeed) ? Math.max(0, airspeed) : 0;
        const safeVrs = Number.isFinite(vrsIntensity) ? Math.max(0, vrsIntensity) : 0;
        const windRush = Math.min(0.14, (safeAir / 48) * 0.11);
        const flutter = Math.min(0.24, safeVrs * 0.18 + windRush);
        const modFreq = 220 + safeAir * 13 + Math.sin(now * 24) * (safeVrs * 75);
        this.smoothTarget(this.propwashFilter.frequency, Math.max(140, Math.min(2000, modFreq)), now, tc);
        this.smoothTarget(this.propwashGain.gain, flutter, now, tc);
      }
    }
  }

  /**
   * Throttled (~18 Hz) 3D Distance-Attenuated Spatial Ambience:
   * - Hydroelectric Dam Waterfall roar near (0, 14, -196)
   * - Freight Train chug & horn when buzzing close to trainPos!
   */
  public updateSpatialWorldAudio(listenerPos: THREE.Vector3, trainPos: THREE.Vector3, dt: number): void {
    if (!this.isAudioReady() || !this.ctx || !this.ambientNoiseGain || !this.ambientNoiseFilter) return;
    if (this.trainHornCooldown > 0) this.trainHornCooldown -= dt;

    const nowMs = performance.now();
    if (nowMs - this.lastSpatialUpdateMs < 55) return;
    this.lastSpatialUpdateMs = nowMs;

    const damDist = Math.hypot(listenerPos.x, listenerPos.z + 196, (listenerPos.y - 14) * 0.6);
    const damVol = Math.max(0, 1 - damDist / 92) * 0.18;

    const trainDist = Math.hypot(listenerPos.x - (trainPos.x - 18), listenerPos.z - trainPos.z, listenerPos.y - 4);
    const trainVol = Math.max(0, 1 - trainDist / 56) * 0.13;

    if (trainDist < 22 && this.trainHornCooldown <= 0) {
      this.playTrainHorn();
      this.trainHornCooldown = 8.0;
    }

    const now = this.ctx.currentTime;
    const totalAmb = Math.min(0.22, damVol + trainVol);
    const targetFreq = damVol >= trainVol ? 480 : 200 + Math.sin(now * 14) * 50;
    this.smoothTarget(this.ambientNoiseGain.gain, totalAmb, now, 0.06);
    this.smoothTarget(this.ambientNoiseFilter.frequency, targetFreq, now, 0.06);
  }

  public silenceMotors(force = false): void {
    if (!this.initialized || !this.ctx) return;
    if (this.motorsSilenced && !force) return;
    this.motorsSilenced = true;
    const now = this.ctx.currentTime;
    for (const g of this.motorGains) {
      this.smoothTarget(g.gain, 0, now, 0.03);
    }
    if (this.propwashGain) {
      this.smoothTarget(this.propwashGain.gain, 0, now, 0.03);
    }
    if (this.ambientNoiseGain) {
      this.smoothTarget(this.ambientNoiseGain.gain, 0, now, 0.04);
    }
  }

  public playPartSnap(pitchIndex = 0): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastSnapTime < 0.065) return;
    this.lastSnapTime = now;

    const base = 310 + pitchIndex * 46 + Math.random() * 28;
    this.spawnOneShot('square', now, 0.085, 0.12, (osc, t0) => {
      osc.frequency.setValueAtTime(base, t0);
      osc.frequency.setValueAtTime(base * 1.5, t0 + 0.022);
      osc.frequency.setValueAtTime(base * 2.0, t0 + 0.048);
    });
  }

  public playLaserSolder(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastSnapTime < 0.055) return;
    this.lastSnapTime = now;

    this.spawnOneShot('sawtooth', now, 0.11, 0.11, (osc, t0) => {
      osc.frequency.setValueAtTime(1440, t0);
      osc.frequency.exponentialRampToValueAtTime(240, t0 + 0.1);
    });
  }

  public playDataPacketTick(stepPhase = 0): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastDataTick < 0.08) return;
    this.lastDataTick = now;

    const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const f = scale[Math.floor(stepPhase * 12) % scale.length];
    this.spawnOneShot('square', now, 0.042, 0.07, (osc, t0) => {
      osc.frequency.setValueAtTime(f, t0);
    });
  }

  public playPowerOnBoot(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, idx) => {
      this.spawnOneShot('triangle', now + idx * 0.045, 0.22, 0.13, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public playEscStartupMelody(): void {
    this.init();
    if (!this.enabled || !this.ctx) return;

    const scheduleNotes = () => {
      if (!this.isAudioReady() || !this.ctx) return;
      const now = this.ctx.currentTime;
      const notes = [
        { f: 1046.5, t: 0.0, d: 0.08 },
        { f: 1174.7, t: 0.09, d: 0.08 },
        { f: 1318.5, t: 0.18, d: 0.12 },
        { f: 1046.5, t: 0.38, d: 0.14 },
        { f: 1567.9, t: 0.56, d: 0.2 },
      ];
      for (const n of notes) {
        this.spawnOneShot('square', now + n.t, n.d, 0.13, (osc, t0) => {
          osc.frequency.setValueAtTime(n.f, t0);
        });
      }
    };

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().then(scheduleNotes);
    } else {
      scheduleNotes();
    }
  }

  public playGateChime(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = [587.33, 880, 1174.66, 1760];
    freqs.forEach((f, idx) => {
      this.spawnOneShot('square', now + idx * 0.05, 0.11, 0.14, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public playTrickCombo(combo: number): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const pitchBoost = 1 + Math.min(6, combo - 1) * 0.09;
    const freqs = [440, 554.37, 659.25, 880];
    freqs.forEach((f, idx) => {
      this.spawnOneShot('triangle', now + idx * 0.036, 0.12, 0.14, (osc, t0) => {
        osc.frequency.setValueAtTime(f * pitchBoost, t0);
      });
    });
  }

  public playCountdownBeep(isGo: boolean): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('square', now, isGo ? 0.3 : 0.12, 0.16, (osc, t0) => {
      osc.frequency.setValueAtTime(isGo ? 1318.5 : 659.25, t0);
    });
  }

  public playWaterSplash(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('sawtooth', now, 0.22, 0.15, (osc, t0) => {
      osc.frequency.setValueAtTime(320, t0);
      osc.frequency.exponentialRampToValueAtTime(68, t0 + 0.2);
    });
  }

  public playTrainHorn(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    for (const f of [220, 277.18]) {
      this.spawnOneShot('sawtooth', now, 0.42, 0.09, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    }
  }

  public playCrashImpact(speedKmh = 35): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const intensity = Math.min(1.0, Math.max(0.25, speedKmh / 90));
    this.spawnOneShot('sawtooth', now, 0.17, 0.22 * intensity, (osc, t0) => {
      osc.frequency.setValueAtTime(160 + intensity * 90, t0);
      osc.frequency.exponentialRampToValueAtTime(36, t0 + 0.15);
    });
  }

  public playWireArcZap(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = [1920, 640, 1650, 420];
    freqs.forEach((f, idx) => {
      this.spawnOneShot('sawtooth', now + idx * 0.028, 0.035, 0.11, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public playFireAlarmBeep(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('square', now, 0.08, 0.11, (osc, t0) => {
      osc.frequency.setValueAtTime(1680, t0);
      osc.frequency.setValueAtTime(1240, t0 + 0.04);
    });
  }

  public playMidAirRepair(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    notes.forEach((f, idx) => {
      this.spawnOneShot('triangle', now + idx * 0.042, 0.15, 0.15, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public toggleMusic(): boolean {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.musicEnabled = !this.musicEnabled;
    this.musicStepAccum = 0;
    return this.musicEnabled;
  }

  /**
   * Adaptive 125 BPM Procedural 8-Bit Synthwave Soundtrack (click-free!)
   */
  public updateAdaptiveMusic(intensity: number, dt: number): void {
    if (!this.musicEnabled || !this.isAudioReady() || !this.ctx) return;
    const stepDuration = 0.12;
    this.musicStepAccum = Math.min(stepDuration * 1.5, this.musicStepAccum + dt);
    if (this.musicStepAccum < stepDuration) return;
    this.musicStepAccum -= stepDuration;

    const now = this.ctx.currentTime;
    const step = this.musicStepIdx % 16;
    const bar = Math.floor(this.musicStepIdx / 16) % 4;
    this.musicStepIdx++;

    const bassRoots = [110.0, 87.31, 130.81, 98.0];
    const arpChords = [
      [220.0, 261.63, 329.63, 440.0],
      [174.61, 220.0, 261.63, 349.23],
      [261.63, 329.63, 392.0, 523.25],
      [196.0, 246.94, 293.66, 392.0],
    ];

    if (step % 2 === 0) {
      const f = bassRoots[bar] * (step % 4 === 2 ? 2.0 : 1.0);
      this.spawnOneShot('sawtooth', now, 0.11, 0.05 + intensity * 0.025, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    }

    const chord = arpChords[bar];
    const arpFreq = chord[step % chord.length] * (intensity > 0.55 && step % 4 === 3 ? 2.0 : 1.0);
    this.spawnOneShot('triangle', now, 0.09, 0.038 + intensity * 0.022, (osc, t0) => {
      osc.frequency.setValueAtTime(arpFreq, t0);
    });

    if (intensity > 0.25 && step % 4 === 0) {
      this.spawnOneShot('sine', now, 0.095, 0.12 * Math.min(1, intensity + 0.2), (osc, t0) => {
        osc.frequency.setValueAtTime(135, t0);
        osc.frequency.exponentialRampToValueAtTime(38, t0 + 0.085);
      });
    }

    if (intensity > 0.65 && (step === 0 || step === 6 || step === 10 || step === 14)) {
      const lead = chord[(step / 2) % chord.length] * 2.0;
      this.spawnOneShot('square', now, 0.13, 0.04, (osc, t0) => {
        osc.frequency.setValueAtTime(lead, t0);
      });
    }
  }

  public playSonicBoom(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('sawtooth', now, 0.42, 0.26, (osc, t0) => {
      osc.frequency.setValueAtTime(190, t0);
      osc.frequency.exponentialRampToValueAtTime(28, t0 + 0.4);
    });
    this.spawnOneShot('square', now + 0.02, 0.14, 0.18, (osc, t0) => {
      osc.frequency.setValueAtTime(620, t0);
      osc.frequency.exponentialRampToValueAtTime(90, t0 + 0.12);
    });
  }

  public playThunder(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('sawtooth', now, 0.85, 0.22, (osc, t0) => {
      osc.frequency.setValueAtTime(95, t0);
      osc.frequency.exponentialRampToValueAtTime(24, t0 + 0.82);
    });
  }

  public playLaserShot(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('square', now, 0.09, 0.13, (osc, t0) => {
      osc.frequency.setValueAtTime(1240, t0);
      osc.frequency.exponentialRampToValueAtTime(260, t0 + 0.085);
    });
  }

  public playBalloonPop(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freqs = [523.25, 783.99, 1046.5, 1567.98];
    freqs.forEach((f, idx) => {
      this.spawnOneShot('square', now + idx * 0.032, 0.09, 0.14, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public playVtolServo(toForward: boolean): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('triangle', now, 0.34, 0.12, (osc, t0) => {
      osc.frequency.setValueAtTime(toForward ? 260 : 540, t0);
      osc.frequency.linearRampToValueAtTime(toForward ? 560 : 240, t0 + 0.32);
    });
  }

  public playPortalWarp(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    // Hyper-dimensional rising sci-fi sweep + shimmering crystalline triad!
    this.spawnOneShot('sawtooth', now, 0.52, 0.18, (osc, t0) => {
      osc.frequency.setValueAtTime(140, t0);
      osc.frequency.exponentialRampToValueAtTime(1280, t0 + 0.46);
    });
    const chord = [523.25, 659.25, 783.99, 1046.5, 1567.98];
    chord.forEach((f, idx) => {
      this.spawnOneShot('triangle', now + 0.08 + idx * 0.045, 0.28, 0.13, (osc, t0) => {
        osc.frequency.setValueAtTime(f, t0);
      });
    });
  }

  public playBoostRing(): void {
    if (!this.isAudioReady() || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.spawnOneShot('sawtooth', now, 0.24, 0.18, (osc, t0) => {
      osc.frequency.setValueAtTime(320, t0);
      osc.frequency.exponentialRampToValueAtTime(1420, t0 + 0.22);
    });
    this.spawnOneShot('square', now + 0.04, 0.16, 0.12, (osc, t0) => {
      osc.frequency.setValueAtTime(880, t0);
      osc.frequency.setValueAtTime(1318.5, t0 + 0.07);
    });
  }
}
