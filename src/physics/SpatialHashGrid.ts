import * as THREE from 'three';

export interface StaticAabb {
  min: THREE.Vector3;
  max: THREE.Vector3;
  label?: string;
}

export interface DynamicAabb extends StaticAabb {
  velocity: THREE.Vector3;
  rideable?: boolean;
  actorType?: 'train' | 'car' | 'boat' | 'crane' | 'turbine' | 'blimp' | 'hazard';
}

export interface WaterZone {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  surfaceY: number;
  label: string;
}

/**
 * 2D Spatial Hash Grid for O(1) static AABB collision queries at 600 Hz
 * + fast 3D slab raycast occlusion counting for realistic 5.8 GHz VTX RF propagation!
 */
export class SpatialHashGrid {
  private readonly cellSize: number;
  private readonly cells = new Map<string, StaticAabb[]>();
  private readonly queryResult: StaticAabb[] = [];
  private readonly seenSet = new Set<StaticAabb>();

  constructor(colliders: StaticAabb[], cellSize = 18) {
    this.cellSize = cellSize;
    for (const box of colliders) {
      const x0 = Math.floor(box.min.x / cellSize);
      const x1 = Math.floor(box.max.x / cellSize);
      const z0 = Math.floor(box.min.z / cellSize);
      const z1 = Math.floor(box.max.z / cellSize);
      for (let gx = x0; gx <= x1; gx++) {
        for (let gz = z0; gz <= z1; gz++) {
          const key = `${gx},${gz}`;
          let list = this.cells.get(key);
          if (!list) {
            list = [];
            this.cells.set(key, list);
          }
          list.push(box);
        }
      }
    }
  }

  /**
   * Zero-allocation query returning candidate AABBs near (x, z) within radius.
   * NOTE: Returns a reused internal array; consume synchronously before next call.
   */
  public queryPoint(x: number, z: number, margin: number): StaticAabb[] {
    this.queryResult.length = 0;
    this.seenSet.clear();
    const cs = this.cellSize;
    const x0 = Math.floor((x - margin) / cs);
    const x1 = Math.floor((x + margin) / cs);
    const z0 = Math.floor((z - margin) / cs);
    const z1 = Math.floor((z + margin) / cs);

    for (let gx = x0; gx <= x1; gx++) {
      for (let gz = z0; gz <= z1; gz++) {
        const list = this.cells.get(`${gx},${gz}`);
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          const box = list[i];
          if (!this.seenSet.has(box)) {
            this.seenSet.add(box);
            this.queryResult.push(box);
          }
        }
      }
    }
    return this.queryResult;
  }

  /**
   * Counts how many solid buildings/obstacles intersect the 3D RF line-of-sight
   * segment from `origin` (Pilot Goggles) to `target` (Aircraft VTX antenna).
   */
  public countRfOcclusions(origin: THREE.Vector3, target: THREE.Vector3): number {
    const dx = target.x - origin.x;
    const dy = target.y - origin.y;
    const dz = target.z - origin.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist < 1.5) return 0;

    // Sample cells along the 2D line projection (DDA-lite stepping)
    const steps = Math.min(40, Math.max(4, Math.ceil(dist / (this.cellSize * 0.75))));
    this.seenSet.clear();
    let hits = 0;

    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const px = origin.x + dx * t;
      const pz = origin.z + dz * t;
      const gx = Math.floor(px / this.cellSize);
      const gz = Math.floor(pz / this.cellSize);
      const list = this.cells.get(`${gx},${gz}`);
      if (!list) continue;

      for (let i = 0; i < list.length; i++) {
        const box = list[i];
        if (this.seenSet.has(box)) continue;
        this.seenSet.add(box);
        // Ignore thin fence posts / tiny pillars for RF attenuation
        if (box.max.y - box.min.y < 1.8) continue;
        if (this.segmentIntersectsAabb(origin, dx, dy, dz, box)) {
          hits++;
          if (hits >= 6) return hits;
        }
      }
    }
    return hits;
  }

  private segmentIntersectsAabb(
    o: THREE.Vector3,
    dx: number,
    dy: number,
    dz: number,
    box: StaticAabb
  ): boolean {
    let tMin = 0.02;
    let tMax = 0.98;

    if (Math.abs(dx) < 1e-6) {
      if (o.x < box.min.x || o.x > box.max.x) return false;
    } else {
      const inv = 1 / dx;
      let t1 = (box.min.x - o.x) * inv;
      let t2 = (box.max.x - o.x) * inv;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return false;
    }

    if (Math.abs(dy) < 1e-6) {
      if (o.y < box.min.y || o.y > box.max.y) return false;
    } else {
      const inv = 1 / dy;
      let t1 = (box.min.y - o.y) * inv;
      let t2 = (box.max.y - o.y) * inv;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return false;
    }

    if (Math.abs(dz) < 1e-6) {
      if (o.z < box.min.z || o.z > box.max.z) return false;
    } else {
      const inv = 1 / dz;
      let t1 = (box.min.z - o.z) * inv;
      let t2 = (box.max.z - o.z) * inv;
      if (t1 > t2) {
        const tmp = t1;
        t1 = t2;
        t2 = tmp;
      }
      tMin = Math.max(tMin, t1);
      tMax = Math.min(tMax, t2);
      if (tMin > tMax) return false;
    }

    return true;
  }
}
