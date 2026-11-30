/**
 * Interactive 8-Bit Betaflight Actual Rates Curve Preview Canvas
 * Visualizes live deg/s output vs stick deflection (-1..+1) as the user tunes Max Rate, Center Sens & Expo.
 */
export class RatesEditorCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor(canvasId = 'rates-curve-canvas') {
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    this.ctx = this.canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;
  }

  public render(maxRateDeg: number, centerSensDeg: number, expo: number): void {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#0c1018';
    ctx.fillRect(0, 0, w, h);

    // Pixel grid
    ctx.fillStyle = '#1b2538';
    for (let x = 0; x < w; x += 28) ctx.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 18) ctx.fillRect(0, y, w, 1);

    // Center axes
    ctx.fillStyle = '#334155';
    ctx.fillRect(Math.floor(w * 0.5), 0, 1, h);
    ctx.fillRect(0, Math.floor(h * 0.5), w, 1);

    const maxScale = 1050;
    const cen = Math.min(maxRateDeg, centerSensDeg);

    // Reference linear line
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(0, h - 6);
    ctx.lineTo(w, 6);
    ctx.stroke();

    // Actual Rates Curve (Cyan & Gold endpoints)
    ctx.fillStyle = '#38bdf8';
    for (let x = 0; x < w; x += 2) {
      const stick = (x / (w - 1)) * 2 - 1;
      const abs = Math.abs(stick);
      const movement = abs * (Math.pow(abs, 3) * expo + abs * (1 - expo));
      const degPerSec = cen * stick + (maxRateDeg - cen) * Math.sign(stick) * movement;
      const normY = degPerSec / maxScale;
      const y = Math.floor(h * 0.5 - normY * (h * 0.45));
      ctx.fillRect(x, Math.max(2, Math.min(h - 4, y)), 2, 2);
    }

    // Labels
    ctx.fillStyle = '#f2c94c';
    ctx.font = '9px monospace';
    ctx.fillText(`MAX ${maxRateDeg}°/s`, 6, 12);
    ctx.fillStyle = '#38d399';
    ctx.fillText(`CEN ${cen}°/s  EXPO ${expo.toFixed(2)}`, 6, h - 5);
  }
}
