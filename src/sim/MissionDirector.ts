import * as THREE from 'three';
import { RaceGate } from '../world/FpvWorld3D';
import { AeroTelemetry } from '../physics/AeroPhysicsEngine';

export type MissionMode = 'free' | 'race_ai' | 'dogfight' | 'chase_cam' | 'balloons' | 'academy';

export const MISSION_LABELS: Record<MissionMode, string> = {
  free: 'Vuelo Libre + IA',
  race_ai: '🏁 Carrera vs 3 IA',
  dogfight: '⚔️ Dogfight Aéreo',
  chase_cam: '🎥 Chase Cam Cine',
  balloons: '🎈 Caza de Globos',
  academy: '🎓 Academia FPV',
};

interface AiRival {
  group: THREE.Group;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  gateProgress: number; // continuous index along circuit
  speedMps: number;
  hp: number;
  respawnTimer: number;
  orbitAngle: number;
  orbitRadius: number;
  orbitAlt: number;
  colorHex: number;
  name: string;
}

interface LaserBolt {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
}

interface BalloonTarget {
  group: THREE.Group;
  position: THREE.Vector3;
  baseY: number;
  phase: number;
  popped: boolean;
}

interface ConfettiCube {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
}

export interface MissionUpdateResult {
  hudTitle: string;
  hudProgress: string;
  hudSub: string;
  scoreDelta: number;
  bannerMsg: string | null;
  sfxEvent: 'pop' | 'hit' | 'complete' | null;
  lockedTargetWorld: THREE.Vector3 | null;
  lockedTargetLabel: string;
  lockedTargetDist: number;
  aiPositions: THREE.Vector3[];
}

interface AcademyLesson {
  title: string;
  instruction: string;
  check: (pos: THREE.Vector3, tele: AeroTelemetry, armed: boolean, holdSec: number) => { progress: number; done: boolean };
}

/**
 * Unified v3.0 Action & Mission Director:
 * - 3 Live 8-Bit AI Rival Jets/Drones (Race AI + Dogfight Targets + Ambient Sky Pilots)
 * - 8-Bit Plasma Laser Bolts + Voxel Confetti Explosions
 * - Chase Cam Cinema Framing Challenge
 * - 12 Supersonic Hot-Air Balloons over Megapark Landmarks
 * - 6-Lesson Interactive FPV & Jet Flight Academy
 */
export class MissionDirector {
  public readonly group = new THREE.Group();
  public mode: MissionMode = 'free';

  private rivals: AiRival[] = [];
  private bolts: LaserBolt[] = [];
  private boltCursor = 0;
  private balloons: BalloonTarget[] = [];
  private confetti: ConfettiCube[] = [];
  private confettiCursor = 0;

  // Mission counters
  public dogfightKills = 0;
  public balloonsPopped = 0;
  public cinemaShotPct = 0;
  public cinemaTakesCompleted = 0;
  public academyStep = 0;
  private academyHoldSec = 0;
  private fireCooldown = 0;

  private readonly academyLessons: AcademyLesson[] = [
    {
      title: '1/6 · Despegue & Estabilización',
      instruction: 'Arma motores [W] y mantén altitud > 6m durante 2 segundos',
      check: (_pos, t, armed, hold) => ({
        progress: Math.min(1, hold / 2.0),
        done: armed && t.altitudeM > 6 && hold >= 2.0,
      }),
    },
    {
      title: '2/6 · Velocidad Crucero (>70 km/h)',
      instruction: 'Inclina el morro hacia delante y supera los 70 km/h estables',
      check: (_pos, t, armed) => ({
        progress: Math.min(1, t.airspeedKmh / 70),
        done: armed && t.airspeedKmh >= 72,
      }),
    },
    {
      title: '3/6 · Viraje de Altas G (>2.6 G)',
      instruction: 'Ladea y tira un viraje cerrado superando 2.6 G en vuelo',
      check: (_pos, t, armed) => ({
        progress: Math.min(1, Math.max(0, (t.gForce - 1.0) / 1.6)),
        done: armed && t.altitudeM > 4 && t.gForce >= 2.6,
      }),
    },
    {
      title: '4/6 · Trepada de Altura (>45m AGL)',
      instruction: 'Sube por encima de 45 metros para preparar un picado',
      check: (_pos, t, armed) => ({
        progress: Math.min(1, t.altitudeM / 45),
        done: armed && t.altitudeM >= 45,
      }),
    },
    {
      title: '5/6 · Picado Controlado (Vz < -12 m/s)',
      instruction: 'Corta gas y realiza un picado rápido bajando a más de 12 m/s',
      check: (_pos, t, armed) => ({
        progress: Math.min(1, Math.max(0, -t.verticalSpeedMps / 12)),
        done: armed && t.verticalSpeedMps <= -12,
      }),
    },
    {
      title: '6/6 · ¡Graduación Supersónica (>140 km/h)!',
      instruction: 'Pulsa [SHIFT] (o cambia al Avión Jet [B]) y supera 140 km/h',
      check: (_pos, t, armed) => ({
        progress: Math.min(1, t.airspeedKmh / 140),
        done: armed && t.airspeedKmh >= 140,
      }),
    },
  ];

  constructor() {
    this.buildAiSquadron();
    this.buildLaserBolts();
    this.buildBalloons();
    this.buildConfettiPool();
  }

  private buildAiSquadron(): void {
    const configs = [
      { name: 'ACE-RED', color: 0xff3b5c, speed: 34, r: 95, alt: 46, ang: 0 },
      { name: 'VIPER-CYAN', color: 0x38bdf8, speed: 39, r: 128, alt: 58, ang: 2.1 },
      { name: 'GOLD-HAWK', color: 0xfacc15, speed: 31, r: 78, alt: 34, ang: 4.2 },
    ];

    for (const c of configs) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.4 });
      const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
      const glowMat = new THREE.MeshBasicMaterial({ color: c.color });

      const fuse = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 1.8), bodyMat);
      const wings = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.65), bodyMat);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.52, 0.42), darkMat);
      tail.position.set(0, 0.28, 0.72);
      const plume = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.9), glowMat);
      plume.position.set(0, 0, 1.32);
      // High-vis overhead diamond marker so you can spot AI rivals from 200m away!
      const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), glowMat);
      marker.position.set(0, 1.35, 0);

      g.add(fuse, wings, tail, plume, marker);
      this.group.add(g);

      this.rivals.push({
        group: g,
        position: new THREE.Vector3(Math.cos(c.ang) * c.r, c.alt, Math.sin(c.ang) * c.r),
        velocity: new THREE.Vector3(),
        gateProgress: c.ang * 0.4,
        speedMps: c.speed,
        hp: 2,
        respawnTimer: 0,
        orbitAngle: c.ang,
        orbitRadius: c.r,
        orbitAlt: c.alt,
        colorHex: c.color,
        name: c.name,
      });
    }
  }

  private buildLaserBolts(): void {
    const geo = new THREE.BoxGeometry(0.16, 0.16, 2.8);
    const mat = new THREE.MeshBasicMaterial({ color: 0x38d399 });
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      this.group.add(m);
      this.bolts.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }
  }

  private buildBalloons(): void {
    const coords: [number, number, number, number][] = [
      [0, 26, -45, 0xff5a1f],
      [-79, 44, -86, 0x38bdf8],
      [-124, 78, -64, 0xfacc15],
      [0, 44, -185, 0x38d399],
      [134, 28, -18, 0xec4899],
      [196, 56, -86, 0xa855f7],
      [118, 40, 176, 0xff3b5c],
      [0, 28, 98, 0xfacc15],
      [-142, 34, 144, 0x38bdf8],
      [-185, 62, 160, 0x38d399],
      [64, 24, -40, 0xff6b2b],
      [-64, 34, -22, 0xec4899],
    ];

    for (let i = 0; i < coords.length; i++) {
      const [x, y, z, hex] = coords[i];
      const g = new THREE.Group();
      const env = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 6.4, 5.6),
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.45, emissive: hex, emissiveIntensity: 0.22 })
      );
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(5.9, 1.4, 5.9),
        new THREE.MeshBasicMaterial({ color: 0xf8fafc })
      );
      const basket = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 1.4, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x78350f })
      );
      basket.position.y = -4.6;
      g.add(env, stripe, basket);
      g.position.set(x, y, z);
      g.visible = false;
      this.group.add(g);

      this.balloons.push({
        group: g,
        position: new THREE.Vector3(x, y, z),
        baseY: y,
        phase: i * 0.9,
        popped: false,
      });
    }
  }

  private buildConfettiPool(): void {
    const geo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
    const colors = [0xff5a1f, 0xffd54f, 0x38bdf8, 0x38d399, 0xec4899, 0xffffff];
    for (let i = 0; i < 64; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colors[i % colors.length] }));
      m.visible = false;
      this.group.add(m);
      this.confetti.push({ mesh: m, vel: new THREE.Vector3(), life: 0 });
    }
  }

  private emitExplosion(origin: THREE.Vector3, count = 20): void {
    for (let i = 0; i < count; i++) {
      const c = this.confetti[this.confettiCursor];
      this.confettiCursor = (this.confettiCursor + 1) % this.confetti.length;
      c.mesh.visible = true;
      c.mesh.position.copy(origin);
      c.vel.set(
        (Math.random() - 0.5) * 24,
        4 + Math.random() * 14,
        (Math.random() - 0.5) * 24
      );
      c.life = 0.9 + Math.random() * 0.6;
    }
  }

  public setMode(mode: MissionMode): void {
    this.mode = mode;
    this.cinemaShotPct = 0;
    this.academyHoldSec = 0;

    // Reset balloons when entering Balloons mode
    const showBalloons = mode === 'balloons';
    this.balloonsPopped = 0;
    for (const b of this.balloons) {
      b.popped = false;
      b.group.visible = showBalloons;
    }

    // Reset AI rivals HP & race gate progress
    this.rivals.forEach((r, idx) => {
      r.hp = 2;
      r.respawnTimer = 0;
      r.group.visible = true;
      r.gateProgress = idx * 0.18;
    });
  }

  public fireLaser(origin: THREE.Vector3, quat: THREE.Quaternion, craftVel: THREE.Vector3): boolean {
    if (this.fireCooldown > 0) return false;
    this.fireCooldown = 0.16;

    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(quat).normalize();
    const b = this.bolts[this.boltCursor];
    this.boltCursor = (this.boltCursor + 1) % this.bolts.length;
    b.mesh.visible = true;
    b.mesh.position.copy(origin).addScaledVector(fwd, 1.4);
    b.mesh.quaternion.copy(quat);
    b.vel.copy(fwd).multiplyScalar(175).add(craftVel);
    b.life = 1.35;
    return true;
  }

  public update(
    playerPos: THREE.Vector3,
    playerQuat: THREE.Quaternion,
    tele: AeroTelemetry,
    armed: boolean,
    circuitGates: RaceGate[],
    playerGateProgress: number,
    trainPos: THREE.Vector3,
    dt: number,
    timeSec: number
  ): MissionUpdateResult {
    if (this.fireCooldown > 0) this.fireCooldown -= dt;

    let scoreDelta = 0;
    let bannerMsg: string | null = null;
    let sfxEvent: MissionUpdateResult['sfxEvent'] = null;

    // 1. Update 3 AI Rivals
    const aiPositions: THREE.Vector3[] = [];
    for (let i = 0; i < this.rivals.length; i++) {
      const r = this.rivals[i];
      if (r.respawnTimer > 0) {
        r.respawnTimer -= dt;
        r.group.visible = false;
        if (r.respawnTimer <= 0) {
          r.hp = 2;
          r.group.visible = true;
        }
        continue;
      }

      const prevPos = r.position.clone();
      if (this.mode === 'race_ai' && circuitGates.length >= 2) {
        const total = circuitGates.length;
        const gIdx = Math.floor(r.gateProgress) % total;
        const nextIdx = (gIdx + 1) % total;
        const a = circuitGates[gIdx].position;
        const b = circuitGates[nextIdx].position;
        const segLen = Math.max(12, a.distanceTo(b));
        r.gateProgress += (r.speedMps / segLen) * dt;
        const frac = r.gateProgress - Math.floor(r.gateProgress);
        const curA = circuitGates[Math.floor(r.gateProgress) % total].position;
        const curB = circuitGates[(Math.floor(r.gateProgress) + 1) % total].position;
        r.position.lerpVectors(curA, curB, frac);
        r.position.y += Math.sin(frac * Math.PI) * 3.2 + (i - 1) * 1.4;
      } else {
        // Dynamic sweeping figure-8 / orbital patrol across Megapark!
        r.orbitAngle += (r.speedMps / r.orbitRadius) * dt;
        const x = Math.cos(r.orbitAngle) * r.orbitRadius;
        const z = Math.sin(r.orbitAngle * (i === 1 ? 2 : 1)) * r.orbitRadius * 0.85;
        const y = r.orbitAlt + Math.sin(timeSec * 0.9 + i * 2) * 12;
        r.position.set(x, y, z);
      }

      r.velocity.copy(r.position).sub(prevPos).divideScalar(Math.max(0.005, dt));
      r.group.position.copy(r.position);
      if (r.velocity.lengthSq() > 0.5) {
        const targetLook = r.position.clone().add(r.velocity);
        r.group.lookAt(targetLook);
        // Flip lookAt (+Z -> -Z) and add subtle banking roll
        r.group.rotateY(Math.PI);
        r.group.rotateZ(Math.sin(timeSec * 1.5 + i) * 0.35);
      }
      aiPositions.push(r.position);
    }

    // 2. Update Laser Bolts & Collisions against AI Rivals + Balloons!
    for (const b of this.bolts) {
      if (b.life <= 0) continue;
      b.life -= dt;
      b.mesh.position.addScaledVector(b.vel, dt);
      if (b.life <= 0) {
        b.mesh.visible = false;
        continue;
      }

      // Check AI rival hit in Dogfight!
      for (const r of this.rivals) {
        if (r.respawnTimer > 0) continue;
        if (b.mesh.position.distanceTo(r.position) < 4.6) {
          b.life = 0;
          b.mesh.visible = false;
          r.hp--;
          this.emitExplosion(r.position, r.hp <= 0 ? 24 : 8);
          if (r.hp <= 0) {
            r.respawnTimer = 6.0;
            this.dogfightKills++;
            scoreDelta += 1000;
            sfxEvent = 'pop';
            bannerMsg = `💥 ¡DERROTASTE A ${r.name}! (+1000 PTS · TOTAL: ${this.dogfightKills})`;
          } else {
            scoreDelta += 250;
            sfxEvent = 'hit';
            bannerMsg = `🎯 IMPACTO EN ${r.name}!`;
          }
          break;
        }
      }

      // Check Balloon hit!
      if (this.mode === 'balloons' && b.life > 0) {
        for (const bl of this.balloons) {
          if (bl.popped) continue;
          if (b.mesh.position.distanceTo(bl.position) < 5.5) {
            b.life = 0;
            b.mesh.visible = false;
            this.popBalloon(bl);
            scoreDelta += 450;
            sfxEvent = 'pop';
            bannerMsg = `🎈 ¡GLOBO EXPLOTADO ${this.balloonsPopped}/${this.balloons.length}! (+450)`;
            break;
          }
        }
      }
    }

    // 3. Update Confetti Explosion Voxels
    for (const c of this.confetti) {
      if (c.life <= 0) continue;
      c.life -= dt;
      c.vel.y -= 12 * dt;
      c.mesh.position.addScaledVector(c.vel, dt);
      c.mesh.rotation.x += 9 * dt;
      c.mesh.rotation.y += 7 * dt;
      if (c.life <= 0) c.mesh.visible = false;
    }

    // 4. Mode-Specific Logic & Radar Target Lock
    let hudTitle = MISSION_LABELS[this.mode];
    let hudProgress = '';
    let hudSub = '';
    let lockedTargetWorld: THREE.Vector3 | null = null;
    let lockedTargetLabel = '';
    let lockedTargetDist = 0;

    if (this.mode === 'race_ai') {
      let rank = 1;
      for (const r of this.rivals) {
        if (r.gateProgress > playerGateProgress) rank++;
      }
      hudProgress = `POSICIÓN: ${rank}º / 4`;
      hudSub = 'Pasa las gates antes que el escuadrón IA';
    } else if (this.mode === 'dogfight') {
      // Lock onto nearest alive AI rival!
      let best: AiRival | null = null;
      let bestDist = Infinity;
      for (const r of this.rivals) {
        if (r.respawnTimer > 0) continue;
        const d = playerPos.distanceTo(r.position);
        if (d < bestDist) {
          bestDist = d;
          best = r;
        }
      }
      if (best) {
        lockedTargetWorld = best.position;
        lockedTargetLabel = `LOCK ${best.name}`;
        lockedTargetDist = bestDist;
      }
      hudProgress = `DERRIBOS: ${this.dogfightKills}`;
      hudSub = 'Pulsa [Z] para disparar láser plasma 8-Bit';
    } else if (this.mode === 'chase_cam') {
      // Frame the moving Freight Train locomotive!
      const targetPos = new THREE.Vector3(trainPos.x - 10, trainPos.y + 3.0, trainPos.z);
      const toTarget = targetPos.clone().sub(playerPos);
      const dist = toTarget.length();
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(playerQuat);
      const align = dist > 0.1 ? fwd.dot(toTarget.clone().divideScalar(dist)) : 0;

      lockedTargetWorld = targetPos;
      lockedTargetLabel = 'SUJETO: TREN';
      lockedTargetDist = dist;

      const goodShot = armed && dist >= 5 && dist <= 36 && align > 0.72;
      if (goodShot) {
        this.cinemaShotPct = Math.min(100, this.cinemaShotPct + dt * 22);
        if (this.cinemaShotPct >= 100) {
          this.cinemaShotPct = 0;
          this.cinemaTakesCompleted++;
          scoreDelta += 1200;
          sfxEvent = 'complete';
          bannerMsg = `🎬 ¡TOMA DE PELÍCULA #${this.cinemaTakesCompleted} COMPLETADA! (+1200 PTS)`;
        }
      } else {
        this.cinemaShotPct = Math.max(0, this.cinemaShotPct - dt * 8);
      }
      hudProgress = `TOMA CINE: ${Math.round(this.cinemaShotPct)}% (${this.cinemaTakesCompleted} OK)`;
      hudSub = goodShot ? '✓ ¡ENFOCA PERFECTO! MANTÉN EL PLANO' : 'Acércate al Tren (6–35m) y céntralo';
    } else if (this.mode === 'balloons') {
      let nearestBalloon: BalloonTarget | null = null;
      let bestDist = Infinity;
      for (const bl of this.balloons) {
        if (bl.popped) continue;
        bl.position.y = bl.baseY + Math.sin(timeSec * 1.4 + bl.phase) * 2.2;
        bl.group.position.copy(bl.position);
        const d = playerPos.distanceTo(bl.position);
        if (d < 5.6) {
          this.popBalloon(bl);
          scoreDelta += 500;
          sfxEvent = 'pop';
          bannerMsg = `🎈 ¡GLOBO ATRAVESADO ${this.balloonsPopped}/${this.balloons.length}! (+500)`;
          continue;
        }
        if (d < bestDist) {
          bestDist = d;
          nearestBalloon = bl;
        }
      }
      if (this.balloonsPopped >= this.balloons.length) {
        sfxEvent = 'complete';
        bannerMsg = '🏆 ¡TODOS LOS GLOBOS CAZADOS! REINICIANDO OLEADA...';
        this.balloonsPopped = 0;
        for (const bl of this.balloons) {
          bl.popped = false;
          bl.group.visible = true;
        }
      } else if (nearestBalloon) {
        lockedTargetWorld = nearestBalloon.position;
        lockedTargetLabel = 'GLOBO';
        lockedTargetDist = bestDist;
      }
      hudProgress = `GLOBOS: ${this.balloonsPopped} / ${this.balloons.length}`;
      hudSub = 'Atraviesa globos a toda velocidad o dispara [Z]';
    } else if (this.mode === 'academy') {
      const lesson = this.academyLessons[this.academyStep % this.academyLessons.length];
      if (armed && tele.altitudeM > 6) this.academyHoldSec += dt;
      else this.academyHoldSec = 0;

      const res = lesson.check(playerPos, tele, armed, this.academyHoldSec);
      if (res.done) {
        this.academyStep = (this.academyStep + 1) % this.academyLessons.length;
        this.academyHoldSec = 0;
        scoreDelta += 500;
        sfxEvent = 'complete';
        bannerMsg = `🎓 ¡LECCIÓN SUPERADA! ${lesson.title} (+500 PTS)`;
      }
      hudTitle = `🎓 ${lesson.title}`;
      hudProgress = `PROGRESO: ${Math.round(res.progress * 100)}%`;
      hudSub = lesson.instruction;
    } else {
      hudProgress = '3 PILOTOS IA EN EL CIELO';
      hudSub = 'Pulsa [Z] láser · [X] Airbrake/VTOL · [O] PiP';
    }

    return {
      hudTitle,
      hudProgress,
      hudSub,
      scoreDelta,
      bannerMsg,
      sfxEvent,
      lockedTargetWorld,
      lockedTargetLabel,
      lockedTargetDist,
      aiPositions,
    };
  }

  private popBalloon(bl: BalloonTarget): void {
    bl.popped = true;
    bl.group.visible = false;
    this.balloonsPopped++;
    this.emitExplosion(bl.position, 22);
  }
}
