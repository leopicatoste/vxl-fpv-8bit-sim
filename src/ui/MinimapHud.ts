import * as THREE from 'three';
import { PortalTrigger, RaceGate, ThermalZone, WorldId } from '../world/WorldTypes';

/**
 * Dual-World 8-Bit GPS Minimap / Radar HUD rendered onto a crisp pixel canvas.
 * Supports:
 * 1) Megapark (512m x 512m) — districts, canal, railway, viaduct, live train, gates & East Dimensional Portal!
 * 2) Apex Sky-Canyon Grand Circuit (1,400m x 1,400m) — Emerald River Gorge, Central Citadel,
 *    Floating Sky-Islands, Golden Thermal Updrafts, Return Portal & 24-Gate Grand Circuit!
 */
export class MinimapHud {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private container: HTMLElement;
  public visible = true;

  constructor() {
    this.canvas = document.getElementById('minimap-canvas') as HTMLCanvasElement;
    this.container = document.getElementById('minimap-box')!;
    this.ctx = this.canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;
  }

  public toggle(): boolean {
    this.visible = !this.visible;
    this.container.classList.toggle('hidden', !this.visible);
    return this.visible;
  }

  private toPx(val: number, halfSpan: number, dim: number): number {
    return ((val + halfSpan) / (halfSpan * 2)) * dim;
  }

  public update(
    worldId: WorldId,
    pos: THREE.Vector3,
    quat: THREE.Quaternion,
    circuitGates: RaceGate[],
    activeGateIdx: number,
    trainPos: THREE.Vector3 | null,
    portals: PortalTrigger[],
    thermals: ThermalZone[],
    isPlane: boolean,
    timeSec: number
  ): void {
    if (!this.visible) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const halfSpan = worldId === 'apex_circuit' ? 700 : 256;
    const span = halfSpan * 2;
    const mx = (v: number) => this.toPx(v, halfSpan, w);
    const mz = (v: number) => this.toPx(v, halfSpan, h);

    // Dark tactical radar backdrop
    ctx.fillStyle = worldId === 'apex_circuit' ? '#0b101d' : '#0c111b';
    ctx.fillRect(0, 0, w, h);

    // Subtle 8-bit radar grid
    ctx.fillStyle = '#182234';
    for (let gx = 27; gx < w; gx += 27) ctx.fillRect(gx, 0, 1, h);
    for (let gy = 24; gy < h; gy += 24) ctx.fillRect(0, gy, w, 1);

    if (worldId === 'megapark') {
      // Water Bodies (Dam Pool + Canal)
      ctx.fillStyle = '#0ea5c6';
      ctx.fillRect(mx(-80), mz(-200), (160 / span) * w, (42 / span) * h);
      ctx.fillRect(mx(118), mz(-130), (32 / span) * w, (194 / span) * h);

      // Major District Footprints
      ctx.fillStyle = '#2c3648';
      ctx.fillRect(mx(-138), mz(-104), (96 / span) * w, (130 / span) * h); // Bando
      ctx.fillRect(mx(165), mz(-124), (74 / span) * w, (112 / span) * h);  // Downtown
      ctx.fillRect(mx(68), mz(138), (98 / span) * w, (76 / span) * h);     // Stadium

      // Runway, Boulevard, Viaduct & Railway
      ctx.fillStyle = '#475569';
      ctx.fillRect(mx(-7), mz(-124), Math.max(3, (14 / span) * w), (150 / span) * h);
      ctx.fillRect(mx(-132), mz(32), (244 / span) * w, 2);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(mx(-144), mz(93), (288 / span) * w, 3);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, mz(-142), w, 2);

      // Live Freight Train Bar
      if (trainPos) {
        const tx = mx(trainPos.x - 30);
        const ty = mz(trainPos.z);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(tx, ty - 2, (66 / span) * w, 3);
      }
    } else {
      // APEX SKY-CANYON GRAND CIRCUIT (1,400m x 1,400m)
      // Emerald Gorge River & Central Citadel Lake
      ctx.fillStyle = '#0ea5c6';
      ctx.fillRect(mx(-494), mz(-210), Math.max(4, (70 / span) * w), (445 / span) * h);
      ctx.fillRect(mx(-120), mz(-210), (210 / span) * w, (150 / span) * h);

      // Central Monumental Mesa Citadel
      ctx.fillStyle = '#8b4d32';
      ctx.fillRect(mx(-99), mz(-219), (128 / span) * w, (108 / span) * h);

      // East Red-Sandstone Slalom Floor
      ctx.fillStyle = 'rgba(184, 93, 59, 0.35)';
      ctx.fillRect(mx(35), mz(-240), (310 / span) * w, (320 / span) * h);

      // North Floating Sky-Islands Archipelago (bright emerald pads!)
      ctx.fillStyle = '#34d399';
      for (const [ix, iz] of [[310, -485], [185, -515], [45, -505], [-85, -480]]) {
        ctx.fillRect(mx(ix) - 4, mz(iz) - 2, 8, 5);
      }

      // Start/Finish Sky-Grid Deck & SW Neon Coliseum
      ctx.fillStyle = '#475569';
      ctx.fillRect(mx(-24), mz(205), Math.max(5, (48 / span) * w), (200 / span) * h);
      ctx.fillStyle = 'rgba(217, 70, 239, 0.35)';
      ctx.fillRect(mx(-380), mz(280), (220 / span) * w, (180 / span) * h);

      // Rising Golden Thermal Updraft Columns
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.lineWidth = 1;
      for (const tz of thermals) {
        ctx.beginPath();
        ctx.arc(mx(tz.x), mz(tz.z), Math.max(3, (tz.radius / span) * w), 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Circuit Gates & Connecting Route
    if (circuitGates.length > 0) {
      ctx.strokeStyle = worldId === 'apex_circuit' ? 'rgba(56, 211, 153, 0.45)' : 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = worldId === 'apex_circuit' ? 1.5 : 1;
      ctx.beginPath();
      circuitGates.forEach((g, idx) => {
        const gx = mx(g.position.x);
        const gz = mz(g.position.z);
        if (idx === 0) ctx.moveTo(gx, gz);
        else ctx.lineTo(gx, gz);
      });
      ctx.closePath();
      ctx.stroke();

      const nextIdx = (activeGateIdx + 1) % circuitGates.length;
      circuitGates.forEach((g, idx) => {
        const gx = mx(g.position.x);
        const gz = mz(g.position.z);
        if (idx === activeGateIdx) {
          ctx.fillStyle = '#38d399';
          ctx.fillRect(gx - 3, gz - 3, 6, 6);
        } else if (idx === nextIdx) {
          ctx.fillStyle = '#ffd54f';
          ctx.fillRect(gx - 2, gz - 2, 5, 5);
        } else {
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(gx - 1, gz - 1, 2.5, 2.5);
        }
      });
    }

    // Pulsing Dimensional Portal Markers!
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 6.0);
    for (const pt of portals) {
      const ptx = mx(pt.position.x);
      const ptz = mz(pt.position.z);
      ctx.strokeStyle = pt.targetWorld === 'apex_circuit' ? '#c084fc' : '#38d399';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ptx, ptz, 4 + pulse * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = pt.targetWorld === 'apex_circuit' ? '#a855f7' : '#38d399';
      ctx.fillRect(ptx - 2.5, ptz - 2.5, 5, 5);
    }

    // Player Position + Heading Cone
    const px = mx(pos.x);
    const pz = mz(pos.z);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(quat);
    const heading = Math.atan2(fwd.x, fwd.z);

    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-heading + Math.PI);
    ctx.fillStyle = isPlane ? 'rgba(255, 59, 92, 0.28)' : 'rgba(255, 213, 79, 0.24)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-8, -16);
    ctx.lineTo(8, -16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = isPlane ? '#ff3b5c' : '#ffd54f';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.5, 3.5);
    ctx.lineTo(0, 1.5);
    ctx.lineTo(-3.5, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
