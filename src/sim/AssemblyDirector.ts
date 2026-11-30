import * as THREE from 'three';
import { BUILD_STEPS, DroneModel3D } from '../drone/DroneBuilder3D';
import { RetroSoundEngine } from '../audio/RetroSoundEngine';

/**
 * Orchestrates the 11-Stage Engineering Build & Live Firmware Programming Sequence:
 * - Stages 0..8: Mechanical & Electronic Assembly (165+ components, robotic laser soldering, torque ticks)
 * - Stage 9: STM32F722 DFU Firmware Flashing + Betaflight 4.5 CLI programming (3D USB data packets!)
 * - Stage 10: BLHeli_32 ESC Flashing + 3-Axis Gyro Calibration + Live Sequential Motor & PID Oscilloscope Test!
 */
export class AssemblyDirector {
  public currentStep = 0;
  public stepProgress = 0;
  public autoPlay = true;
  public fastLoadingMode = false;
  public explodeAmount = 0;
  public speedMultiplier = 1.0;

  private benchTestTimer = -1;
  public benchRpms: [number, number, number, number] = [0, 0, 0, 0];

  private onStepChanged?: (step: number) => void;
  private onComplete?: () => void;

  constructor(
    private drone: DroneModel3D,
    private sound: RetroSoundEngine,
    onStepChanged?: (step: number) => void,
    onComplete?: () => void
  ) {
    this.onStepChanged = onStepChanged;
    this.onComplete = onComplete;
    this.drone.setSnapSoundCallback((stepIdx, type) => {
      if (type === 'solder') this.sound.playLaserSolder();
      else if (type === 'boot') this.sound.playPowerOnBoot();
      else this.sound.playPartSnap(stepIdx);
    });
  }

  public getOverallProgress(): number {
    return THREE.MathUtils.clamp(
      (this.currentStep + this.stepProgress) / BUILD_STEPS.length,
      0,
      1
    );
  }

  public startFastLoadingSequence(): void {
    this.fastLoadingMode = true;
    this.autoPlay = true;
    this.explodeAmount = 0;
    this.speedMultiplier = 1.0;
    this.currentStep = 0;
    this.stepProgress = 0;
    this.benchTestTimer = -1;
    this.benchRpms = [0, 0, 0, 0];
    this.drone.resetSnapsForStep(0);
    this.onStepChanged?.(0);
  }

  public setStep(step: number, replay = true): void {
    const clamped = THREE.MathUtils.clamp(step, 0, BUILD_STEPS.length - 1);
    this.currentStep = clamped;
    this.stepProgress = replay ? 0.0 : 1.0;
    this.drone.resetSnapsForStep(clamped);

    const lastStep = BUILD_STEPS.length - 1;
    if (clamped === lastStep && replay) {
      this.triggerBenchMotorSequence();
    } else if (clamped < lastStep) {
      this.benchTestTimer = -1;
      this.benchRpms = [0, 0, 0, 0];
    }

    this.onStepChanged?.(this.currentStep);
  }

  public completeAllInstantly(forFlight = false): void {
    this.autoPlay = false;
    this.explodeAmount = 0;
    this.currentStep = BUILD_STEPS.length - 1;
    this.stepProgress = 1.0;
    this.benchTestTimer = -1;
    this.benchRpms = [0, 0, 0, 0];
    this.drone.updateAssemblyState(this.currentStep, 1.0, 0, 0.016, forFlight);
    this.onStepChanged?.(this.currentStep);
  }

  public triggerBenchMotorSequence(): void {
    this.benchTestTimer = 0;
    this.sound.playEscStartupMelody();
  }

  public update(dt: number, timeSec: number): void {
    const effDt = dt * this.speedMultiplier;
    const lastStep = BUILD_STEPS.length - 1;
    // Clean, rhythmic audiovisual pacing during intro (~7.2s total so every snap, laser weld, hex flash & ESC melody syncs!)
    const stepDuration = this.fastLoadingMode
      ? this.currentStep === 10
        ? 1.55
        : this.currentStep === 9
          ? 0.85
          : 0.56
      : this.currentStep >= 9
        ? 2.2
        : 1.35;

    if (this.autoPlay) {
      this.stepProgress += effDt / stepDuration;

      // Play subtle chiptune hex data packet ticks while flashing STM32F722!
      if (this.currentStep === 9 && this.stepProgress > 0.15 && this.stepProgress < 0.95) {
        this.sound.playDataPacketTick(this.stepProgress);
      }

      if (this.stepProgress >= 1.0) {
        if (this.currentStep < lastStep) {
          this.currentStep++;
          this.stepProgress = 0;
          this.drone.resetSnapsForStep(this.currentStep);
          if (this.currentStep === lastStep) {
            this.triggerBenchMotorSequence();
          } else if (this.currentStep === 9) {
            this.sound.playPowerOnBoot();
          } else {
            this.sound.playPartSnap(this.currentStep);
          }
          this.onStepChanged?.(this.currentStep);
        } else {
          this.stepProgress = 1.0;
          this.autoPlay = false;
          const wasLoading = this.fastLoadingMode;
          this.fastLoadingMode = false;
          this.onStepChanged?.(this.currentStep);
          if (wasLoading) {
            this.onComplete?.();
            return;
          }
        }
      }
    } else if (this.stepProgress < 1.0) {
      this.stepProgress = Math.min(1.0, this.stepProgress + effDt / (this.currentStep >= 9 ? 1.8 : 0.95));
      if (this.currentStep === 9 && this.stepProgress > 0.15 && this.stepProgress < 0.95) {
        this.sound.playDataPacketTick(this.stepProgress);
      }
    }

    this.drone.updateAssemblyState(this.currentStep, this.stepProgress, this.explodeAmount, dt, false);

    this.benchRpms = [0, 0, 0, 0];
    const benchThrusts = [0, 0, 0, 0];

    if (this.benchTestTimer >= 0) {
      this.benchTestTimer += dt;
      const t = this.benchTestTimer - 0.72;
      if (t >= 0 && t < 1.6) {
        const activeIdx = Math.min(3, Math.floor(t / 0.4));
        const subT = (t % 0.4) / 0.4;
        const rpm = Math.sin(subT * Math.PI) * 19500;
        this.benchRpms[activeIdx] = rpm;
        benchThrusts[activeIdx] = (rpm / 19500) * 9.0;
      } else if (t >= 1.6 && t < 2.45) {
        const subT = (t - 1.6) / 0.85;
        const rpm = Math.sin(subT * Math.PI) * 24000;
        for (let i = 0; i < 4; i++) {
          this.benchRpms[i] = rpm;
          benchThrusts[i] = (rpm / 24000) * 11.5;
        }
      } else if (t >= 2.45) {
        this.benchTestTimer = -1;
      }

      this.sound.updateMotors(this.benchRpms, 0, 0, true);
      this.drone.updateRotorsAndVectors(
        this.benchRpms,
        benchThrusts,
        [0, 0, 0, 0],
        new THREE.Vector3(),
        new THREE.Vector3(),
        true,
        dt,
        timeSec
      );
    } else {
      this.sound.silenceMotors();
      this.drone.updateRotorsAndVectors(
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        new THREE.Vector3(),
        new THREE.Vector3(),
        false,
        dt,
        timeSec
      );
    }
  }
}
