import type { ControlSticks } from '../physics/AeroPhysicsEngine';

export type TxChannelMap = 'xbox_mode2' | 'aetr' | 'taer' | 'directinput';

export interface GamepadCalibration {
  map: TxChannelMap;
  deadband: number;
  invertThrottle: boolean;
  invertYaw: boolean;
  invertPitch: boolean;
  invertRoll: boolean;
  /** True = full physical gimbal [-1..1] -> [0..1] (FPV TX); False = spring-centered stick (Xbox/PS5: center=hover, up=accelerate, down=brake). */
  fullRangeThrottle: boolean;
}

export interface GamepadPollResult {
  connected: boolean;
  name: string;
  sticks: ControlSticks;
  rawAxes: [number, number, number, number]; // throttle(-1..1), yaw, pitch, roll
  /** Intentional signed throttle command (-1 = full brake/descend, 0 = rest, +1 = full accelerate) for auto-arm & auto-detect! */
  throttleIntent: number;
  /** True when L2/LT or full-down brake is actively held (also triggers airbrake on Jet!) */
  brakeActive: boolean;
  /** True when user actually moved any stick or trigger away from rest */
  hasActiveInput: boolean;
  armTogglePressed: boolean;
  modeCyclePressed: boolean;
  resetPressed: boolean;
  repairPressed: boolean;
}

const STORAGE_KEY = 'vxl_fpv_gamepad_cal_v2';

/**
 * Plug-and-play USB Gamepad (Xbox / PS4 / PS5 / Switch / DirectInput) & FPV Radio Transmitter
 * (RadioMaster TX16S/Boxer/Pocket/Zorro, TBS Tango 2, OpenTX/EdgeTX, FrSky, FlySky, BetaFPV) Manager.
 *
 * Fixes:
 * - Spring-centered gamepads map center (0) -> neutral hover/cruise (0.33), UP (+1) -> 100% gas,
 *   DOWN (-1) -> 0% brake/descend, plus R2/RT accelerate & L2/LT brake!
 * - Exposes `throttleIntent` & `hasActiveInput` so resting sticks never false-trigger and pushing
 *   UP/R2 cleanly auto-arms and accelerates immediately!
 */
export class GamepadManager {
  public calibration: GamepadCalibration = {
    map: 'xbox_mode2',
    deadband: 0.06,
    invertThrottle: true,
    invertYaw: false,
    invertPitch: true,
    invertRoll: false,
    fullRangeThrottle: false,
  };

  private prevButtons: boolean[] = [];
  private detectedName = '';
  private autoConfiguredForId = '';
  private userCustomized = false;
  private txSawLowThrottle = false;

  constructor() {
    this.loadSavedCalibration();
  }

  private loadSavedCalibration(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<GamepadCalibration>;
      if (parsed.map) {
        this.calibration = { ...this.calibration, ...parsed };
        this.userCustomized = true;
      }
    } catch {
      // Ignore storage errors
    }
  }

  public saveCalibration(): void {
    this.userCustomized = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.calibration));
    } catch {
      // Ignore storage errors
    }
  }

  public applyPreset(map: TxChannelMap): void {
    this.calibration.map = map;
    if (map === 'aetr' || map === 'taer') {
      this.calibration.fullRangeThrottle = true;
      this.calibration.invertThrottle = false;
      this.calibration.invertPitch = false;
      this.calibration.invertYaw = false;
      this.calibration.invertRoll = false;
      this.calibration.deadband = 0.02;
    } else {
      this.calibration.fullRangeThrottle = false;
      this.calibration.invertThrottle = true;
      this.calibration.invertPitch = true;
      this.calibration.invertYaw = false;
      this.calibration.invertRoll = false;
      this.calibration.deadband = 0.06;
    }
    this.txSawLowThrottle = false;
    this.saveCalibration();
  }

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
    this.txSawLowThrottle = false;
    if (this.userCustomized) return;

    const lower = pad.id.toLowerCase();
    const isFpvTx =
      lower.includes('opentx') ||
      lower.includes('edgetx') ||
      lower.includes('radiomaster') ||
      lower.includes('tbs') ||
      lower.includes('frsky') ||
      lower.includes('taranis') ||
      lower.includes('flysky') ||
      lower.includes('radiolink') ||
      lower.includes('spektrum') ||
      lower.includes('jumper') ||
      lower.includes('betafpv') ||
      lower.includes('literadio') ||
      lower.includes('elrs') ||
      lower.includes('tx16') ||
      lower.includes('tx12') ||
      lower.includes('zorro') ||
      lower.includes('boxer');

    if (isFpvTx) {
      this.calibration.map = 'aetr';
      this.calibration.fullRangeThrottle = true;
      this.calibration.invertThrottle = false;
      this.calibration.invertPitch = false;
      this.calibration.deadband = 0.02;
    } else if (pad.mapping === 'standard') {
      this.calibration.map = 'xbox_mode2';
      this.calibration.fullRangeThrottle = false;
      this.calibration.invertThrottle = true;
      this.calibration.invertPitch = true;
      this.calibration.deadband = 0.06;
    } else {
      // Non-standard USB gamepad (DirectInput / generic PC controller):
      // Left Stick = axes[0] (X) & axes[1] (Y), Right Stick = axes[2] & axes[5] (fallback axes[3])
      this.calibration.map = pad.axes.length >= 6 ? 'directinput' : 'xbox_mode2';
      this.calibration.fullRangeThrottle = false;
      this.calibration.invertThrottle = true;
      this.calibration.invertPitch = true;
      this.calibration.deadband = 0.07;
    }
  }

  private applyDeadband(val: number, db: number): number {
    if (!Number.isFinite(val)) return 0;
    if (Math.abs(val) <= db) return 0;
    return Math.sign(val) * ((Math.abs(val) - db) / (1 - db));
  }

  public poll(): GamepadPollResult {
    const pad = this.getActivePad();
    if (!pad) {
      this.detectedName = '';
      this.prevButtons = [];
      return {
        connected: false,
        name: '',
        sticks: { throttle: 0, yaw: 0, pitch: 0, roll: 0 },
        rawAxes: [0, 0, 0, 0],
        throttleIntent: 0,
        brakeActive: false,
        hasActiveInput: false,
        armTogglePressed: false,
        modeCyclePressed: false,
        resetPressed: false,
        repairPressed: false,
      };
    }

    this.detectedName = pad.id.slice(0, 36);
    this.autoDetectProfile(pad);

    const a = pad.axes;
    let rawT = 0;
    let rawY = 0;
    let rawP = 0;
    let rawR = 0;

    if (this.calibration.map === 'aetr') {
      // EdgeTX / OpenTX AETR: 0=Roll(A), 1=Pitch(E), 2=Throttle(T), 3=Yaw(R)
      rawR = a[0] ?? 0;
      rawP = a[1] ?? 0;
      rawT = a[2] ?? 0;
      rawY = a[3] ?? 0;
    } else if (this.calibration.map === 'taer') {
      // Spektrum / TBS TAER: 0=Throttle, 1=Roll, 2=Pitch, 3=Yaw
      rawT = a[0] ?? 0;
      rawR = a[1] ?? 0;
      rawP = a[2] ?? 0;
      rawY = a[3] ?? 0;
    } else if (this.calibration.map === 'directinput') {
      // Common Windows DirectInput USB gamepads: Left(0,1), Right(2,5 or 2,3)
      rawY = a[0] ?? 0;
      rawT = a[1] ?? 0;
      rawR = a[2] ?? 0;
      rawP = (a[5] !== undefined && Math.abs(a[5]) > 0.01) ? a[5] : (a[3] ?? 0);
    } else {
      // Standard Gamepad Mode 2 (Xbox / PS4 / PS5 / Switch): Left(0=Yaw, 1=Throttle) | Right(2=Roll, 3=Pitch)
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
    const yaw = this.applyDeadband(ySigned, db);
    const pitch = this.applyDeadband(pSigned, db);
    const roll = this.applyDeadband(rSigned, db);

    let throttle = 0;
    let throttleIntent = 0;
    let brakeActive = false;

    if (this.calibration.fullRangeThrottle) {
      // Real FPV Radio Transmitter: physical bottom (-1) = 0%, top (+1) = 100%
      throttle = Math.max(0, Math.min(1, (tSigned + 1) * 0.5));
      if (throttle < 0.08) this.txSawLowThrottle = true;
      throttleIntent = this.txSawLowThrottle ? throttle : 0;
      brakeActive = throttle < 0.06;
    } else {
      // Spring-Centered Gamepad (Xbox / PS5 / Generic USB):
      // - Left Stick UP (+1) or R2/RT -> Accelerate smoothly (0.33 -> 1.00)
      // - Left Stick CENTER (0)      -> Neutral hover/cruise (0.33)
      // - Left Stick DOWN (-1) or L2/LT -> Brake / Descend smoothly (0.33 -> 0.00)
      const tAxis = this.applyDeadband(tSigned, db);
      const rt = Math.max(0, Math.min(1, pad.buttons[7]?.value ?? 0));
      const lt = Math.max(0, Math.min(1, pad.buttons[6]?.value ?? 0));
      const dpadUp = pad.buttons[12]?.pressed ? 0.85 : 0;
      const dpadDown = pad.buttons[13]?.pressed ? 0.85 : 0;

      const net = Math.max(-1, Math.min(1, tAxis + rt + dpadUp - lt - dpadDown));
      throttleIntent = net;
      brakeActive = net < -0.35 || lt > 0.35;

      const hoverNeutral = 0.33;
      if (net >= 0) {
        throttle = hoverNeutral + net * (1.0 - hoverNeutral);
      } else {
        throttle = hoverNeutral * (1.0 + net);
      }
      throttle = Math.max(0, Math.min(1, throttle));
    }

    const isPressedEdge = (idx: number): boolean => {
      const now = Boolean(pad.buttons[idx]?.pressed);
      const prev = this.prevButtons[idx] ?? false;
      this.prevButtons[idx] = now;
      return now && !prev;
    };

    const armTogglePressed = isPressedEdge(0) || isPressedEdge(4) || isPressedEdge(9); // A / LB / Start
    const modeCyclePressed = isPressedEdge(3) || isPressedEdge(5);                     // Y / RB
    const resetPressed = isPressedEdge(1) || isPressedEdge(8);                         // B / Back
    const repairPressed = isPressedEdge(2);                                            // X

    const hasActiveInput =
      Math.abs(roll) > 0.16 ||
      Math.abs(pitch) > 0.16 ||
      Math.abs(yaw) > 0.16 ||
      Math.abs(throttleIntent) > 0.18 ||
      armTogglePressed ||
      modeCyclePressed ||
      resetPressed;

    return {
      connected: true,
      name: this.detectedName,
      sticks: { throttle, yaw, pitch, roll },
      rawAxes: [tSigned, ySigned, pSigned, rSigned],
      throttleIntent,
      brakeActive,
      hasActiveInput,
      armTogglePressed,
      modeCyclePressed,
      resetPressed,
      repairPressed,
    };
  }
}
