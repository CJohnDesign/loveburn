// One canvas of embers over the whole site. They drift up from the ground,
// answer to scroll speed and the pointer, and burst when a ticket is torn.
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; hue: number; g: number; w: number };

const HUES = ["255,150,40", "255,205,100", "255,90,30", "190,90,255", "80,200,255", "120,255,140"];

export class Sparks {
  private ctx: CanvasRenderingContext2D | null;
  private ps: P[] = [];
  private sprites: HTMLCanvasElement[] = [];
  private raf = 0;
  private last = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  density = 1;
  wind = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d");
    for (const c of HUES) {
      const s = document.createElement("canvas");
      s.width = s.height = 32;
      const g = s.getContext("2d")!;
      const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255,250,225,1)");
      grad.addColorStop(0.16, `rgba(${c},0.95)`);
      grad.addColorStop(0.42, `rgba(${c},0.22)`);
      grad.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, 32, 32);
      this.sprites.push(s);
    }
    this.resize();
    addEventListener("resize", this.resize);
    document.addEventListener("visibilitychange", this.wake);
    this.wake();
  }

  resize = () => {
    this.dpr = Math.min(devicePixelRatio || 1, 1.5);
    this.w = innerWidth;
    this.h = innerHeight;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
  };

  private wake = () => {
    cancelAnimationFrame(this.raf);
    if (document.hidden) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  };

  burst(x: number, y: number, n = 34, power = 300, hue?: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = power * (0.25 + Math.random() * 0.75);
      const max = 0.6 + Math.random() * 0.9;
      this.ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * 0.25, life: 0, max, r: 2 + Math.random() * 4.5, hue: hue ?? (Math.random() * 3) | 0, g: 260, w: 0 });
    }
  }

  private tick = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const want = Math.min(80, this.w / 17) * this.density;
    const drifting = this.ps.reduce((n, p) => n + (p.g ? 0 : 1), 0);
    if (drifting < want && Math.random() < dt * 34) {
      this.ps.push({
        x: Math.random() * this.w, y: this.h + 10, vx: (Math.random() - 0.5) * 24, vy: -(40 + Math.random() * 120),
        life: 0, max: 4 + Math.random() * 5, r: 1.4 + Math.random() ** 3 * 7, hue: (Math.random() * 3) | 0, g: 0, w: Math.random() * 6.28,
      });
    }
    const c = this.ctx;
    if (c) {
      c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      c.clearRect(0, 0, this.w, this.h);
      c.globalCompositeOperation = "lighter";
      for (const p of this.ps) {
        p.life += dt;
        if (p.g) {
          p.vy += p.g * dt;
          p.vx *= 1 - 1.4 * dt;
          p.vy *= 1 - 1.4 * dt;
        } else p.w += dt * 1.8;
        p.x += (p.vx + (p.g ? 0 : Math.sin(p.w) * 26)) * dt;
        p.y += (p.vy - (p.g ? 0 : this.wind * (0.4 + p.r * 0.12))) * dt;
        const t = p.life / p.max;
        const fade = p.g ? 1 - t : Math.min(1, t * 6) * (1 - t) * (0.65 + 0.35 * Math.sin(p.life * 13 + p.w));
        if (fade <= 0) continue;
        c.globalAlpha = Math.min(1, fade);
        const s = p.r * 3;
        c.drawImage(this.sprites[p.hue], p.x - s / 2, p.y - s / 2, s, s);
      }
      c.globalAlpha = 1;
    }
    this.ps = this.ps.filter((p) => p.life < p.max && p.y > -40);
    this.wind *= 1 - 3 * dt;
    this.raf = requestAnimationFrame(this.tick);
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    removeEventListener("resize", this.resize);
    document.removeEventListener("visibilitychange", this.wake);
  }
}

// The running canvas, shared so any scene can throw sparks.
export const stage: { sparks: Sparks | null } = { sparks: null };
