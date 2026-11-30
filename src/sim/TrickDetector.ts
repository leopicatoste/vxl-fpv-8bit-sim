import * as THREE from 'three';
import { AeroTelemetry } from '../physics/AeroPhysicsEngine';

export interface TrickEvent {
  name: string;
  points: number;
  combo: number;
  totalScore: number;
  tier: 'normal' | 'pro' | 'epic';
}

/**
 * Real-Time FPV Freestyle & Aerobatics Trick + Combo Detector
 * Tracks continuous angular integration, vertical dive energy, proximity to moving actors
 * (freight train / highway traffic), water skims, drifts, and high-G supersonic jet passes!
 */
export class TrickDetector {
  public totalScore = 0;
  public bestComboScore = 0;
  public currentComboCount = 0;
  public currentComboPoints = 0;
  public comboTimer = 0;
  public lastTrickLabel = '';

  private accumPitchRad = 0;
  private accumRollRad = 0;
  private accumYawInvertedRad = 0;
  private diveStartAlt = 0;
  private isDiving = false;
  private driftAccumSec = 0;
  private skimAccumSec = 0;
  private chaseAccumSec = 0;
  private supersonicCooldown = 0;
  private highGCooldown = 0;
  private trickCooldowns = new Map<string, number>();

  private readonly _upVec = new THREE.Vector3();

  public reset(): void {
    this.currentComboCount = 0;
    this.currentComboPoints = 0;
    this.comboTimer = 0;
    this.accumPitchRad = 0;
    this.accumRollRad = 0;
    this.accumYawInvertedRad = 0;
    this.isDiving = false;
    this.driftAccumSec = 0;
    this.skimAccumSec = 0;
    this.chaseAccumSec = 0;
  }

  public update(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    quat: THREE.Quaternion,
    omegaBody: THREE.Vector3,
    telemetry: AeroTelemetry,
    trainPos: THREE.Vector3 | null,
    armed: boolean,
    dt: number
  ): TrickEvent | null {
    // Decay cooldowns
    for (const [k, v] of this.trickCooldowns.entries()) {
      const next = v - dt;
      if (next <= 0) this.trickCooldowns.delete(k);
      else this.trickCooldowns.set(k, next);
    }
    if (this.supersonicCooldown > 0) this.supersonicCooldown -= dt;
    if (this.highGCooldown > 0) this.highGCooldown -= dt;

    // Combo decay
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        if (this.currentComboPoints > this.bestComboScore) {
          this.bestComboScore = this.currentComboPoints;
        }
        this.currentComboCount = 0;
        this.currentComboPoints = 0;
      }
    }

    if (!armed || telemetry.altitudeM < 0.8) {
      this.accumPitchRad *= Math.pow(0.05, dt);
      this.accumRollRad *= Math.pow(0.05, dt);
      this.accumYawInvertedRad = 0;
      this.isDiving = false;
      return null;
    }

    let awarded: TrickEvent | null = null;
    const upY = this._upVec.set(0, 1, 0).applyQuaternion(quat).y;

    // 1. Pitch Flip / Powerloop / Split-S Detection
    if (Math.abs(omegaBody.x) > 1.35) {
      this.accumPitchRad += omegaBody.x * dt;
      if (Math.abs(this.accumPitchRad) >= Math.PI * 1.72) {
        const isBack = this.accumPitchRad > 0;
        const fastFwd = telemetry.airspeedKmh > 46;
        const name = isBack
          ? fastFwd
            ? 'POWERLOOP 360°'
            : 'BACKFLIP ACRO'
          : fastFwd
            ? 'MATTY FLIP'
            : 'FRONTFLIP';
        awarded = this.awardTrick(name, fastFwd ? 450 : 280, fastFwd ? 'epic' : 'pro', 1.4);
        this.accumPitchRad = 0;
      }
    } else {
      this.accumPitchRad *= Math.pow(0.18, dt);
    }

    // 2. Barrel Roll / Juicy Snap Roll Detection
    if (!awarded && Math.abs(omegaBody.z) > 1.7) {
      this.accumRollRad += omegaBody.z * dt;
      if (Math.abs(this.accumRollRad) >= Math.PI * 1.78) {
        const isPlane = telemetry.vehicleKind === 'fixed_wing';
        const name = isPlane ? 'BARREL ROLL JET' : telemetry.airspeedKmh > 65 ? 'JUICY ROLL' : 'AILERON ROLL';
        awarded = this.awardTrick(name, isPlane ? 380 : 250, 'pro', 1.1);
        this.accumRollRad = 0;
      }
    } else {
      this.accumRollRad *= Math.pow(0.18, dt);
    }

    // 3. Inverted Yaw Spin
    if (!awarded && upY < -0.35 && Math.abs(omegaBody.y) > 1.6) {
      this.accumYawInvertedRad += Math.abs(omegaBody.y) * dt;
      if (this.accumYawInvertedRad >= Math.PI * 1.4) {
        awarded = this.awardTrick('INVERTED YAW SPIN', 420, 'epic', 2.0);
        this.accumYawInvertedRad = 0;
      }
    } else {
      this.accumYawInvertedRad *= Math.pow(0.2, dt);
    }

    // 4. Tower / Dam Vertical Dive + Pullout!
    if (vel.y < -14 && telemetry.altitudeM > 18) {
      if (!this.isDiving) {
        this.isDiving = true;
        this.diveStartAlt = telemetry.altitudeM;
      }
    } else if (this.isDiving) {
      const dropM = this.diveStartAlt - telemetry.altitudeM;
      if (dropM > 22 && vel.y > -4 && telemetry.altitudeM < 18) {
        awarded = this.awardTrick(`MEGA DIVE ${Math.round(dropM)}M!`, 520, 'epic', 3.0);
      }
      this.isDiving = false;
    }

    // 5. Power Slide Drift (Quad)
    if (!awarded && telemetry.vehicleKind === 'quad' && telemetry.airspeedKmh > 38 && Math.abs(telemetry.slipAngleDeg) > 36) {
      this.driftAccumSec += dt;
      if (this.driftAccumSec > 1.15) {
        awarded = this.awardTrick('POWER SLIDE DRIFT', 300, 'normal', 2.4);
        this.driftAccumSec = 0;
      }
    } else {
      this.driftAccumSec = Math.max(0, this.driftAccumSec - dt * 1.8);
    }

    // 6. Water Skim over Canal / Dam Pool
    if (!awarded && telemetry.isSkimmingWater) {
      this.skimAccumSec += dt;
      if (this.skimAccumSec > 0.45) {
        awarded = this.awardTrick('WATER SKIM HYDRO!', 480, 'epic', 2.6);
        this.skimAccumSec = 0;
      }
    } else {
      this.skimAccumSec = 0;
    }

    // 7. Freight Train / Highway Proximity Chase (Megapark) or Thermal Soaring (Apex Circuit)
    if (trainPos) {
      const distToTrain = Math.hypot(pos.x - (trainPos.x - 24), pos.z - trainPos.z);
      const nearTrain = distToTrain < 24 && pos.y < 14 && telemetry.airspeedKmh > 35;
      const nearViaduct = Math.abs(pos.z - 98) < 10 && Math.abs(pos.y - 17) < 5 && telemetry.airspeedKmh > 55;
      if (!awarded && (nearTrain || nearViaduct)) {
        this.chaseAccumSec += dt;
        if (this.chaseAccumSec > 1.4) {
          awarded = this.awardTrick(
            nearTrain ? 'TRAIN PROXIMITY CHASE' : 'HIGHWAY DRIFT CHASE',
            460,
            'epic',
            3.2
          );
          this.chaseAccumSec = 0;
        }
      } else {
        this.chaseAccumSec = Math.max(0, this.chaseAccumSec - dt);
      }
    } else if (!awarded && telemetry.inThermalStrength > 0.35) {
      this.chaseAccumSec += dt;
      if (this.chaseAccumSec > 1.2) {
        awarded = this.awardTrick('THERMAL GLIDE SOAR!', 440, 'epic', 3.5);
        this.chaseAccumSec = 0;
      }
    } else {
      this.chaseAccumSec = Math.max(0, this.chaseAccumSec - dt);
    }

    // 8. Fixed-Wing Supersonic Pass & High-G Banked Pull
    if (!awarded && telemetry.airspeedKmh > 195 && this.supersonicCooldown <= 0) {
      const lowAltBonus = telemetry.altitudeM < 18;
      awarded = this.awardTrick(
        lowAltBonus ? 'LOW-ALT JET BUZZ 200+!' : 'SUPERSONIC PASS!',
        lowAltBonus ? 600 : 380,
        'epic',
        4.0
      );
      this.supersonicCooldown = 4.5;
    } else if (!awarded && telemetry.vehicleKind === 'fixed_wing' && telemetry.gForce > 5.5 && this.highGCooldown <= 0) {
      awarded = this.awardTrick(`HIGH-G TURN ${telemetry.gForce.toFixed(1)}G`, 320, 'pro', 3.0);
      this.highGCooldown = 3.2;
    }

    return awarded;
  }

  private awardTrick(name: string, basePoints: number, tier: TrickEvent['tier'], cooldownSec: number): TrickEvent | null {
    if (this.trickCooldowns.has(name)) return null;
    this.trickCooldowns.set(name, cooldownSec);

    this.currentComboCount++;
    this.comboTimer = 4.2;
    const mult = Math.min(8, this.currentComboCount);
    const pts = basePoints * mult;
    this.currentComboPoints += pts;
    this.totalScore += pts;
    if (this.currentComboPoints > this.bestComboScore) {
      this.bestComboScore = this.currentComboPoints;
    }
    this.lastTrickLabel = `${name} ×${mult} (+${pts})`;

    return {
      name,
      points: pts,
      combo: mult,
      totalScore: this.totalScore,
      tier,
    };
  }
}
