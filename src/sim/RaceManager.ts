import { CircuitId } from '../world/FpvWorld3D';

export interface GateSplitEvent {
  gateNum: number;
  totalGates: number;
  lapCompleted: boolean;
  lapTimeSec: number;
  isNewBest: boolean;
  splitDeltaSec: number | null; // negative = faster than PB!
}

interface StoredLapRecord {
  bestLapSec: number;
  splits: number[];
}

/**
 * Race & Lap Timing Manager:
 * - Optional 3-2-1-GO! race countdown
 * - Live lap timing, sector splits (+/- delta vs Personal Best)
 * - Persistent Personal Best records per Circuit in localStorage
 */
export class RaceManager {
  public circuitId: CircuitId = 'grand_tour';
  public gatesPassedInLap = 0;
  public totalGates = 16;
  public lapActive = false;
  public lapTimeSec = 0;
  public bestLapSec: number | null = null;
  public lastLapSec: number | null = null;
  public lastSplitDeltaSec: number | null = null;
  public countdownTimer = 0;
  public lastCountdownBeep = 0;

  private currentSplits: number[] = [];
  private bestSplits: number[] = [];

  public setCircuit(circuitId: CircuitId, gateCount: number): void {
    this.circuitId = circuitId;
    this.totalGates = gateCount;
    this.resetLap();
    this.loadRecord();
  }

  public resetLap(): void {
    this.gatesPassedInLap = 0;
    this.lapActive = false;
    this.lapTimeSec = 0;
    this.currentSplits = [];
    this.lastSplitDeltaSec = null;
  }

  public startCountdown(): void {
    this.resetLap();
    this.countdownTimer = 3.0;
    this.lastCountdownBeep = 4;
  }

  public update(dt: number, armed: boolean): { countdownText: string | null; beepType: 'tick' | 'go' | null } {
    let countdownText: string | null = null;
    let beepType: 'tick' | 'go' | null = null;

    if (this.countdownTimer > 0) {
      this.countdownTimer = Math.max(0, this.countdownTimer - dt);
      const ceilSec = Math.ceil(this.countdownTimer);
      if (ceilSec > 0) {
        countdownText = `SALIDA EN ${ceilSec}...`;
        if (ceilSec < this.lastCountdownBeep) {
          this.lastCountdownBeep = ceilSec;
          beepType = 'tick';
        }
      } else {
        countdownText = '¡GO! ¡A VOLAR!';
        beepType = 'go';
        this.lapActive = true;
        this.lapTimeSec = 0;
      }
    } else if (this.lapActive && armed) {
      this.lapTimeSec += dt;
    }

    return { countdownText, beepType };
  }

  public onGatePassed(): GateSplitEvent {
    if (!this.lapActive) {
      this.lapActive = true;
      this.lapTimeSec = 0;
      this.currentSplits = [];
    }

    this.gatesPassedInLap++;
    const splitIdx = this.gatesPassedInLap - 1;
    this.currentSplits[splitIdx] = this.lapTimeSec;

    let splitDelta: number | null = null;
    if (this.bestSplits[splitIdx] !== undefined) {
      splitDelta = this.lapTimeSec - this.bestSplits[splitIdx];
    }
    this.lastSplitDeltaSec = splitDelta;

    if (this.gatesPassedInLap >= this.totalGates) {
      const finishedTime = this.lapTimeSec;
      this.lastLapSec = finishedTime;
      const isNewBest = this.bestLapSec === null || finishedTime < this.bestLapSec;
      if (isNewBest) {
        this.bestLapSec = finishedTime;
        this.bestSplits = [...this.currentSplits];
        this.saveRecord();
      }
      this.gatesPassedInLap = 0;
      this.lapTimeSec = 0;
      this.currentSplits = [];

      return {
        gateNum: this.totalGates,
        totalGates: this.totalGates,
        lapCompleted: true,
        lapTimeSec: finishedTime,
        isNewBest,
        splitDeltaSec: splitDelta,
      };
    }

    return {
      gateNum: this.gatesPassedInLap,
      totalGates: this.totalGates,
      lapCompleted: false,
      lapTimeSec: this.lapTimeSec,
      isNewBest: false,
      splitDeltaSec: splitDelta,
    };
  }

  private getStorageKey(): string {
    return `vxl_pb_${this.circuitId}`;
  }

  private loadRecord(): void {
    this.bestLapSec = null;
    this.bestSplits = [];
    try {
      const raw = localStorage.getItem(this.getStorageKey());
      if (raw) {
        const rec = JSON.parse(raw) as StoredLapRecord;
        if (typeof rec.bestLapSec === 'number') {
          this.bestLapSec = rec.bestLapSec;
          this.bestSplits = Array.isArray(rec.splits) ? rec.splits : [];
        }
      }
    } catch {
      // ignore
    }
  }

  private saveRecord(): void {
    if (this.bestLapSec === null) return;
    try {
      const rec: StoredLapRecord = { bestLapSec: this.bestLapSec, splits: this.bestSplits };
      localStorage.setItem(this.getStorageKey(), JSON.stringify(rec));
    } catch {
      // ignore
    }
  }
}
