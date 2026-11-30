import * as THREE from 'three';
import { VehicleKind } from '../drone/AircraftCatalog';
import { AeroTelemetry } from '../physics/AeroPhysicsEngine';

export interface BlackboxFrame {
  t: number;
  px: number;
  py: number;
  pz: number;
  qx: number;
  qy: number;
  qz: number;
  qw: number;
  vx: number;
  vy: number;
  vz: number;
  spRoll: number;
  gyRoll: number;
  spPitch: number;
  gyPitch: number;
  avgRpm: number;
  airspeedKmh: number;
  kind: VehicleKind;
}

export interface CompactGhostFrame {
  t: number;
  p: [number, number, number];
  q: [number, number, number, number];
}

export type ReplayCamMode = 'trackside' | 'orbit' | 'stabilized_4k';

/**
 * 60 Hz Blackbox 16MB Flight Recorder + 3D Holographic Ghost Racer + Instant Cinematic Replay + WebM Clip Exporter
 */
export class BlackboxRecorder {
  private readonly maxFrames = 3600; // 60 seconds at 60 Hz
  public frames: BlackboxFrame[] = [];
  private sampleAccum = 0;

  // Current Lap Ghost Buffer & Best Saved Ghost
  private lapBuffer: CompactGhostFrame[] = [];
  private lapSampleAccum = 0;
  private bestGhost: CompactGhostFrame[] = [];
  public ghostEnabled = true;

  // 3D Holographic Ghost Mesh
  public readonly ghostGroup = new THREE.Group();
  private ghostPos = new THREE.Vector3();
  private ghostQuat = new THREE.Quaternion();

  // Instant Replay State
  public isReplaying = false;
  public replayPaused = false;
  public replayIndex = 0;
  public replaySpeed = 1.0;
  public replayCamMode: ReplayCamMode = 'trackside';
  private replayAccum = 0;

  // WebM MediaRecorder State
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  public isRecordingVideo = false;

  constructor() {
    this.buildGhostMesh();
    this.ghostGroup.visible = false;
  }

  private buildGhostMesh(): void {
    const holoMat = new THREE.MeshBasicMaterial({
      color: 0x38d399,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.42), holoMat);
    const wings = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.05, 0.24), holoMat);
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshBasicMaterial({ color: 0xffd54f, wireframe: true, transparent: true, opacity: 0.85 })
    );
    beacon.position.y = 0.36;
    this.ghostGroup.add(core, wings, beacon);
  }

  public clearSession(): void {
    this.frames.length = 0;
    this.lapBuffer.length = 0;
    this.isReplaying = false;
  }

  public startNewLap(): void {
    this.lapBuffer.length = 0;
    this.lapSampleAccum = 0;
  }

  public recordFrame(
    elapsedSec: number,
    pos: THREE.Vector3,
    quat: THREE.Quaternion,
    vel: THREE.Vector3,
    tele: AeroTelemetry,
    lapTimeSec: number,
    lapActive: boolean,
    dt: number
  ): void {
    if (this.isReplaying) return;

    this.sampleAccum += dt;
    if (this.sampleAccum >= 1 / 60) {
      this.sampleAccum = 0;
      const avgRpm =
        tele.vehicleKind === 'fixed_wing'
          ? tele.motorRpms[0]
          : (tele.motorRpms[0] + tele.motorRpms[1] + tele.motorRpms[2] + tele.motorRpms[3]) * 0.25;

      const frame: BlackboxFrame = {
        t: elapsedSec,
        px: pos.x,
        py: pos.y,
        pz: pos.z,
        qx: quat.x,
        qy: quat.y,
        qz: quat.z,
        qw: quat.w,
        vx: vel.x,
        vy: vel.y,
        vz: vel.z,
        spRoll: tele.setpointRadSec.z,
        gyRoll: tele.gyroRadSec.z,
        spPitch: tele.setpointRadSec.x,
        gyPitch: tele.gyroRadSec.x,
        avgRpm,
        airspeedKmh: tele.airspeedKmh,
        kind: tele.vehicleKind,
      };
      if (this.frames.length >= this.maxFrames) {
        this.frames.shift();
      }
      this.frames.push(frame);
    }

    if (lapActive) {
      this.lapSampleAccum += dt;
      if (this.lapSampleAccum >= 0.08) {
        // 12.5 Hz ghost keyframes (compact for localStorage!)
        this.lapSampleAccum = 0;
        if (this.lapBuffer.length < 1800) {
          this.lapBuffer.push({
            t: Math.round(lapTimeSec * 100) / 100,
            p: [
              Math.round(pos.x * 100) / 100,
              Math.round(pos.y * 100) / 100,
              Math.round(pos.z * 100) / 100,
            ],
            q: [
              Math.round(quat.x * 1000) / 1000,
              Math.round(quat.y * 1000) / 1000,
              Math.round(quat.z * 1000) / 1000,
              Math.round(quat.w * 1000) / 1000,
            ],
          });
        }
      }
    }
  }

  public saveBestLapGhost(circuitKey: string): void {
    if (this.lapBuffer.length < 10) return;
    this.bestGhost = [...this.lapBuffer];
    try {
      localStorage.setItem(`vxl_ghost_${circuitKey}`, JSON.stringify(this.bestGhost));
    } catch {
      // Storage quota full -> keep in memory
    }
  }

  public loadBestLapGhost(circuitKey: string): boolean {
    try {
      const raw = localStorage.getItem(`vxl_ghost_${circuitKey}`);
      if (raw) {
        const parsed = JSON.parse(raw) as CompactGhostFrame[];
        if (Array.isArray(parsed) && parsed.length > 5) {
          this.bestGhost = parsed;
          return true;
        }
      }
    } catch {
      // ignore
    }
    this.bestGhost = [];
    return false;
  }

  public hasGhost(): boolean {
    return this.bestGhost.length > 5;
  }

  public getGhostPosition(): THREE.Vector3 | null {
    return this.ghostGroup.visible ? this.ghostGroup.position : null;
  }

  public updateGhostVisual(lapTimeSec: number, active: boolean): void {
    if (!active || !this.ghostEnabled || this.bestGhost.length < 2) {
      this.ghostGroup.visible = false;
      return;
    }

    const ghost = this.bestGhost;
    let idx = 0;
    while (idx < ghost.length - 2 && ghost[idx + 1].t < lapTimeSec) {
      idx++;
    }
    const a = ghost[idx];
    const b = ghost[idx + 1];
    const span = Math.max(0.001, b.t - a.t);
    const alpha = THREE.MathUtils.clamp((lapTimeSec - a.t) / span, 0, 1);

    this.ghostPos.set(
      THREE.MathUtils.lerp(a.p[0], b.p[0], alpha),
      THREE.MathUtils.lerp(a.p[1], b.p[1], alpha),
      THREE.MathUtils.lerp(a.p[2], b.p[2], alpha)
    );
    const qa = new THREE.Quaternion(a.q[0], a.q[1], a.q[2], a.q[3]);
    const qb = new THREE.Quaternion(b.q[0], b.q[1], b.q[2], b.q[3]);
    this.ghostQuat.copy(qa).slerp(qb, alpha);

    this.ghostGroup.position.copy(this.ghostPos);
    this.ghostGroup.quaternion.copy(this.ghostQuat);
    this.ghostGroup.visible = true;
  }

  // ==================== INSTANT CINEMATIC REPLAY ====================
  public enterReplay(): boolean {
    if (this.frames.length < 20) return false;
    this.isReplaying = true;
    this.replayPaused = false;
    this.replaySpeed = 1.0;
    this.replayIndex = Math.max(0, this.frames.length - 600); // Replay last 10 seconds!
    this.replayAccum = 0;
    return true;
  }

  public exitReplay(): void {
    this.isReplaying = false;
    this.replayPaused = false;
  }

  public stepReplay(dt: number): BlackboxFrame | null {
    if (!this.isReplaying || this.frames.length === 0) return null;
    if (!this.replayPaused) {
      this.replayAccum += dt * 60 * this.replaySpeed;
      while (this.replayAccum >= 1) {
        this.replayAccum -= 1;
        this.replayIndex++;
        if (this.replayIndex >= this.frames.length) {
          this.replayIndex = 0;
        }
      }
    }
    return this.frames[Math.min(this.frames.length - 1, Math.max(0, Math.floor(this.replayIndex)))];
  }

  // ==================== WEBM VIDEO CLIP EXPORT ====================
  public toggleVideoRecording(canvas: HTMLCanvasElement, onSaved?: (msg: string) => void): boolean {
    if (this.isRecordingVideo && this.mediaRecorder) {
      this.mediaRecorder.stop();
      this.isRecordingVideo = false;
      return false;
    }

    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      onSaved?.('MediaRecorder no soportado en este navegador');
      return false;
    }

    try {
      const stream = canvas.captureStream(30);
      const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';
      this.recordedChunks = [];
      this.mediaRecorder = new MediaRecorder(stream, { mimeType });
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.recordedChunks.push(e.data);
      };
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `VXL-FPV-DVR-${Date.now()}.webm`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        onSaved?.('¡Clip DVR .webm descargado!');
      };
      this.mediaRecorder.start();
      this.isRecordingVideo = true;
      return true;
    } catch {
      onSaved?.('Error al iniciar grabación DVR');
      return false;
    }
  }
}
