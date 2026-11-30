import { ControlSticks } from '../physics/AeroPhysicsEngine';

export type TxChannelMap = 'aetr' | 'taer' | 'xbox_mode2';

export interface GamepadCalibration {
  map: TxChannelMap;
  deadband: number;
  invertThrottle: boolean;
  invertYaw: boolean;
  invertPitch: boolean;
  invertRoll: boolean;
  /** When true, throttle uses full [-1..1] gimbal range (real FPV TX); when false, uses [0..1] upper half (spring-centered Xbox/PS5 stick). */
  fullRangeThrottle: boolean;
}

export interface GamepadPollResult {
  connected: boolean;
  name: string;
  sticks: ControlSticks;
  rawAxes: [number, number, number, number]; // throttle, yaw, pitch, roll raw -1..1
  armTogglePressed: boolean;
  modeCyclePressed: boolean;
  resetPressed: boolean;
  repairPressed: boolean;
}

/**
 * Plug-and-play USB FPV Radio Transmitter (RadioMaster TX16S/Boxer/Pocket, TBS Tango 2, OpenTX/EdgeTX)
 * & Standard Gamepad (Xbox / DualSense) Manager with live calibration & channel mapping.
 */
export class GamepadManager {
  public calibration: GamepadCalibration = {
    map: 'xbox_mode2',
    deadband: 0.04,
    invertThrottle: true,
    invertYaw: false,
    invertPitch: true,
    invertRoll: false,
    fullRangeThrottle: false,
  };

  private prevButtons: boolean[] = [];
  private detectedName = '';
  private autoConfiguredForId = '';

  public isConnected(): boolean {
    return this.getActivePad() !== null;
  }

  public getConnectedName(): string {
    return this.detectedName;
  }

  private getActivePad(): Gamepad | null {
    if (!navigator.getGamepads) return null;
    const pads = navigator.getGamepads();
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      if (p && p.connected) return p;
    }
    return null;
  }

  private autoDetectProfile(pad: Gamepad): void {
    if (this.autoConfiguredForId === pad.id) return;
    this.autoConfiguredForId = pad.id;
    const lower = pad.id.toLowerCase();
    const isFpvTx =
      lower.includes('opentx') ||
      lower.includes('edgetx') ||
      lower.includes('radiomaster') ||
      lower.includes('tbs') ||
      lower.includes('frsky') ||
      lower.includes('jumper') ||
      lower.includes('betafpv') ||
      lower.includes('elrs');

    if (isFpvTx) {
      this.calibration.map = 'aetr';
      this.calibration.fullRangeThrottle = true;
      this.calibration.invertThrottle = false;
      this.calibration.invertPitch = false;
      this.calibration.deadband = 0.015;
    } else {
      this.calibration.map = 'xbox_mode2';
      this.calibration.fullRangeThrottle = false;
      this.calibration.invertThrottle = true;
      this.calibration.invertPitch = true;
      this.calibration.deadband = 0.05;
    }
  }

  private applyDeadband(val: number, db: number): number {
    if (Math.abs(val) <= db) return 0;
    return Math.sign(val) * ((Math.abs(val) - db) / (1 - db));
  }

  public poll(): GamepadPollResult {
    const pad = this.getActivePad();
    if (!pad) {
      this.detectedName = '';
      return {
        connected: false,
        name: '',
        sticks: { throttle: 0, yaw: 0, pitch: 0, roll: 0 },
        rawAxes: [0, 0, 0, 0],
        armTogglePressed: false,
        modeCyclePressed: false,
        resetPressed: false,
        repairPressed: false,
      };
    }

    this.detectedName = pad.id.slice(0, 34);
    this.autoDetectProfile(pad);

    const a = pad.axes;
    let rawT = 0;
    let rawY = 0;
    let rawP = 0;
    let rawR = 0;

    if (this.calibration.map === 'aetr') {
      // Standard EdgeTX/OpenTX AETR: 0=Roll(A), 1=Pitch(E), 2=Throttle(T), 3=Yaw(R)
      rawR = a[0] ?? 0;
      rawP = a[1] ?? 0;
      rawT = a[2] ?? 0;
      rawY = a[3] ?? 0;
    } else if (this.calibration.map === 'taer') {
      // Spektrum/TBS TAER: 0=Throttle, 1=Roll, 2=Pitch, 3=Yaw
      rawT = a[0] ?? 0;
      rawR = a[1] ?? 0;
      rawP = a[2] ?? 0;
      rawY = a[3] ?? 0;
    } else {
      // Standard Gamepad Mode 2 (Xbox/PS5): Left Stick (0=Yaw, 1=Throttle) | Right Stick (2=Roll, 3=Pitch)
      rawY = a[0] ?? 0;
      rawT = a[1] ?? 0;
      rawR = a[2] ?? 0;
      rawP = a[3] ?? 0;
    }

    const tSigned = this.calibration.invertThrottle ? -rawT : rawT;
    const ySigned = this.calibration.invertYaw ? -rawY : rawY;
    const pSigned = this.calibration.invertPitch ? -rawP : rawP;
    const rSigned = this.calibration.invertRoll ? -rawR : rawR;

    const db = this.calibration.deadband;
    let throttle = 0;
    if (this.calibration.fullRangeThrottle) {
      throttle = Math.max(0, Math.min(1, (tSigned + 1) * 0.5));
    } else {
      // Xbox/PS5 spring-centered left stick OR right trigger boost (button 7)
      const triggerBoost = pad.buttons[7]?.value ?? 0;
      const stickThr = Math.max(0, Math.min(1, (tSigned + 1) * 0.5));
      throttle = Math.max(stickThr, triggerBoost);
    }

    const yaw = this.applyDeadband(ySigned, db);
    const pitch = this.applyDeadband(pSigned, db);
    const roll = this.applyDeadband(rSigned, db);

    const isPressedEdge = (idx: number): boolean => {
      const now = Boolean(pad.buttons[idx]?.pressed);
      const prev = this.prevButtons[idx] ?? false;
      this.prevButtons[idx] = now;
      return now && !prev;
    };

    const armTogglePressed = isPressedEdge(0) || isPressedEdge(4);  // A / LB / AUX1
    const modeCyclePressed = isPressedEdge(3) || isPressedEdge(5);  // Y / RB / AUX2
    const resetPressed = isPressedEdge(1) || isPressedEdge(8);      // B / Back
    const repairPressed = isPressedEdge(2);                         // X

    return {
      connected: true,
      name: this.detectedName,
      sticks: { throttle, yaw, pitch, roll },
      rawAxes: [tSigned, ySigned, pSigned, rSigned],
      armTogglePressed,
      modeCyclePressed,
      resetPressed,
      repairPressed,
    };
  }
}
