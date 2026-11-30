import { BUILD_STEPS } from '../drone/DroneBuilder3D';
import { BlackboxFrame } from '../sim/BlackboxRecorder';

/**
 * Live 8-Bit Engineering Terminal + Real-Time Pixel Oscilloscope Canvas
 * Upgraded with:
 * - Interactive Betaflight CLI command prompt (type `help`, `status`, `dump`, `set ...`, `blackbox`)
 * - Live Blackbox Flight Trace Explorer mode (plots real recorded Setpoint vs Gyro vs RPM!)
 */
export class EngineeringConsole {
  private logContainer: HTMLElement;
  private progressFill: HTMLElement;
  private progressLabel: HTMLElement;
  private modeBadge: HTMLElement;
  private scopeCanvas: HTMLCanvasElement;
  private scopeCtx: CanvasRenderingContext2D;
  private cliInput: HTMLInputElement | null;

  private lastRenderedKey = '';
  private phase = 0;
  private customCliLogs: string[] = [];
  private blackboxViewMode = false;
  private commandHandler?: (cmd: string) => string[];

  constructor() {
    this.logContainer = document.getElementById('eng-cli-log')!;
    this.progressFill = document.getElementById('eng-flash-fill')!;
    this.progressLabel = document.getElementById('eng-flash-label')!;
    this.modeBadge = document.getElementById('eng-scope-mode')!;
    this.scopeCanvas = document.getElementById('eng-oscilloscope') as HTMLCanvasElement;
    this.scopeCtx = this.scopeCanvas.getContext('2d')!;
    this.scopeCtx.imageSmoothingEnabled = false;
    this.cliInput = document.getElementById('eng-cli-input') as HTMLInputElement | null;

    if (this.cliInput) {
      this.cliInput.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter' && this.cliInput) {
          const cmd = this.cliInput.value.trim();
          this.cliInput.value = '';
          if (cmd) this.executeCliCommand(cmd);
        }
      });
    }
  }

  public setCommandHandler(handler: (cmd: string) => string[]): void {
    this.commandHandler = handler;
  }

  public setBlackboxViewMode(enabled: boolean): void {
    this.blackboxViewMode = enabled;
  }

  public pushLog(line: string): void {
    this.customCliLogs.push(line);
    if (this.customCliLogs.length > 24) this.customCliLogs.shift();
    this.lastRenderedKey = ''; // force re-render
  }

  private executeCliCommand(cmd: string): void {
    this.pushLog(`# ${cmd}`);
    if (cmd.toLowerCase() === 'clear') {
      this.customCliLogs = [];
      this.lastRenderedKey = '';
      return;
    }
    if (cmd.toLowerCase() === 'blackbox') {
      this.blackboxViewMode = !this.blackboxViewMode;
      this.pushLog(
        this.blackboxViewMode
          ? '[BBX] Osciloscopio en modo BLACKBOX REAL [OK]'
          : '[BBX] Osciloscopio en modo CAD/PID estándar'
      );
      return;
    }
    const responses = this.commandHandler ? this.commandHandler(cmd) : [`[CLI] Comando desconocido: ${cmd}`];
    for (const r of responses) this.pushLog(r);
  }

  public update(
    currentStep: number,
    stepProgress: number,
    benchRpms: number[],
    dt: number,
    blackboxFrames?: BlackboxFrame[]
  ): void {
    this.phase += dt;

    const totalPct = Math.min(
      100,
      Math.round(((currentStep + stepProgress) / BUILD_STEPS.length) * 100)
    );
    this.progressFill.style.width = `${totalPct}%`;

    const hasBbx = Boolean(this.blackboxViewMode && blackboxFrames && blackboxFrames.length > 20);

    if (hasBbx) {
      this.progressLabel.textContent = `BLACKBOX LOG: ${blackboxFrames!.length} FRAMES (60Hz)`;
      this.modeBadge.textContent = 'BLACKBOX // GYRO REAL';
    } else if (currentStep === 9) {
      const flashPct = Math.round(stepProgress * 100);
      this.progressLabel.textContent = `FLASH STM32F722: ${flashPct}%`;
      this.modeBadge.textContent = 'USB-DFU // SPI 24MHz';
    } else if (currentStep === 10) {
      const calPct = Math.round(stepProgress * 100);
      this.progressLabel.textContent = `BLHELI_32 & IMU: ${calPct}%`;
      this.modeBadge.textContent = 'PID STEP // GYRO XYZ';
    } else {
      this.progressLabel.textContent = `ENSAMBLAJE TOTAL: ${totalPct}%`;
      this.modeBadge.textContent = currentStep === 2 ? 'SOLDADURA LÁSER 380°C' : 'CAD // CONTINUIDAD';
    }

    const lines: { text: string; active: boolean }[] = [];
    if (this.customCliLogs.length > 0) {
      this.customCliLogs.forEach((text, i) => {
        lines.push({ text, active: i === this.customCliLogs.length - 1 });
      });
    } else {
      for (let s = Math.max(0, currentStep - 2); s < currentStep; s++) {
        for (const line of BUILD_STEPS[s].cliLogs) {
          lines.push({ text: line, active: false });
        }
      }
      const curLogs = BUILD_STEPS[currentStep].cliLogs;
      const revealedCount = Math.max(1, Math.min(curLogs.length, Math.ceil(stepProgress * curLogs.length + 0.05)));
      for (let i = 0; i < revealedCount; i++) {
        lines.push({ text: curLogs[i], active: i === revealedCount - 1 });
      }
    }

    const renderKey =
      this.customCliLogs.length > 0
        ? `custom:${this.customCliLogs.length}:${this.customCliLogs[this.customCliLogs.length - 1]}`
        : `${currentStep}:${lines.length}`;

    if (renderKey !== this.lastRenderedKey) {
      this.lastRenderedKey = renderKey;
      const tail = lines.slice(-9);
      this.logContainer.innerHTML = tail
        .map((entry) => {
          let cls = 'cli-line';
          if (entry.text.startsWith('[CLI]') || entry.text.startsWith('[FLASH]') || entry.text.startsWith('#'))
            cls += ' cli-cyan';
          else if (entry.text.startsWith('[LASER]') || entry.text.startsWith('[POWER]') || entry.text.startsWith('[BBX]'))
            cls += ' cli-gold';
          else if (
            entry.text.includes('[OK]') ||
            entry.text.includes('[PASS]') ||
            entry.text.includes('[LISTO]') ||
            entry.text.includes('LISTO')
          )
            cls += ' cli-mint';
          if (entry.active) cls += ' cli-active';
          return `<div class="${cls}">${entry.text}</div>`;
        })
        .join('');
      this.logContainer.scrollTop = this.logContainer.scrollHeight;
    }

    if (hasBbx && blackboxFrames) {
      this.drawBlackboxTraces(blackboxFrames);
    } else {
      this.drawOscilloscope(currentStep, stepProgress, benchRpms);
    }
  }

  private drawBlackboxTraces(frames: BlackboxFrame[]): void {
    const ctx = this.scopeCtx;
    const w = this.scopeCanvas.width;
    const h = this.scopeCanvas.height;

    ctx.fillStyle = '#0d121a';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1c2638';
    for (let x = 0; x < w; x += 20) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 1);

    const midY = Math.floor(h * 0.5);
    const windowCount = Math.min(frames.length, 140);
    const startIdx = frames.length - windowCount;

    for (let i = 0; i < windowCount; i++) {
      const f = frames[startIdx + i];
      const x = Math.floor((i / Math.max(1, windowCount - 1)) * (w - 2));

      // Gold: Setpoint Roll
      const spY = Math.max(4, Math.min(h - 4, Math.floor(midY - (f.spRoll / 10) * (h * 0.38))));
      ctx.fillStyle = '#ffd54f';
      ctx.fillRect(x, spY, 2, 2);

      // Cyan: Actual Gyro Roll
      const gyY = Math.max(4, Math.min(h - 4, Math.floor(midY - (f.gyRoll / 10) * (h * 0.38))));
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x, gyY, 2, 2);

      // Mint: Normalized Motor RPM / Speed
      const rpmY = Math.max(4, Math.min(h - 3, Math.floor(h - 5 - (f.avgRpm / 42000) * 26)));
      ctx.fillStyle = '#38d399';
      ctx.fillRect(x, rpmY, 2, 2);
    }
  }

  private drawOscilloscope(currentStep: number, stepProgress: number, benchRpms: number[]): void {
    const ctx = this.scopeCtx;
    const w = this.scopeCanvas.width;
    const h = this.scopeCanvas.height;

    ctx.fillStyle = '#0d121a';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#1c2638';
    for (let x = 0; x < w; x += 20) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 16) ctx.fillRect(0, y, w, 1);

    const midY = Math.floor(h * 0.5);
    const t = this.phase;
    const avgRpm = (benchRpms[0] + benchRpms[1] + benchRpms[2] + benchRpms[3]) * 0.25;

    if (currentStep === 9) {
      ctx.fillStyle = '#38bdf8';
      for (let x = 0; x < w; x += 4) {
        const bit = Math.sin(x * 0.22 + t * 26) > 0 ? 1 : -1;
        const y = midY - bit * 18;
        ctx.fillRect(x, y, 4, 2);
        if (x % 8 === 0) ctx.fillRect(x, midY - 18, 2, 36);
      }
      ctx.fillStyle = '#38d399';
      for (let x = 0; x < w; x += 4) {
        const bit = Math.cos(x * 0.35 - t * 32) > 0.2 ? 1 : -1;
        ctx.fillRect(x, h - 18 - bit * 7, 3, 2);
      }
    } else if (currentStep === 10 || avgRpm > 400) {
      ctx.fillStyle = '#ffd54f';
      for (let x = 0; x < w; x += 2) {
        const u = x / w;
        const stepVal = u > 0.18 && u < 0.78 ? 1 : 0;
        const y = Math.floor(h * 0.76 - stepVal * h * 0.48);
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.fillStyle = '#38bdf8';
      for (let x = 0; x < w; x += 2) {
        const u = x / w;
        let resp = 0;
        if (u > 0.18 && u < 0.78) {
          const dtStep = (u - 0.18) * 18;
          resp = 1 - Math.exp(-dtStep * 1.45) * Math.cos(dtStep * 1.8);
        } else if (u >= 0.78) {
          const dtFall = (u - 0.78) * 18;
          resp = Math.exp(-dtFall * 1.55) * Math.cos(dtFall * 1.6);
        }
        const ripple = avgRpm > 400 ? Math.sin(x * 0.6 + t * 35) * 0.04 : 0;
        const y = Math.floor(h * 0.76 - (resp + ripple) * h * 0.48);
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.fillStyle = '#ff6b2b';
      const rpmAmp = Math.max(4, (avgRpm / 24000) * 20);
      for (let x = 0; x < w; x += 3) {
        const y = Math.floor(h - 10 - Math.abs(Math.sin(x * 0.18 + t * 24)) * rpmAmp);
        ctx.fillRect(x, y, 2, 2);
      }
    } else {
      const isSolder = currentStep === 2;
      ctx.fillStyle = isSolder ? '#ffd54f' : '#38d399';
      const energy = 6 + Math.sin(stepProgress * Math.PI) * (isSolder ? 24 : 15);
      for (let x = 0; x < w; x += 3) {
        const wave =
          Math.sin(x * 0.11 + t * 14) * energy +
          Math.cos(x * 0.27 - t * 22) * (energy * 0.45);
        const y = Math.floor(midY + wave);
        ctx.fillRect(x, y, 2, 2);
      }
      ctx.fillStyle = '#38bdf8';
      for (let x = 0; x < w; x += 4) {
        const y = Math.floor(midY + Math.sin(x * 0.06 - t * 8) * 10);
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
}
