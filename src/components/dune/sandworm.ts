/**
 * Shai-Hulud: a segmented sandworm that tunnels under a sand ridge and breaches
 * it in arcs. Pure canvas code (no React) so the animation loop stays cheap.
 *
 * - The head follows a "dolphin" path over the ridge; the body follows the head's trail.
 * - Everything below the ridge is clipped away, so the worm really goes underground.
 * - The ridge bulges above the buried head, and every breach / dive throws sand.
 */

type Pt = { x: number; y: number };
type Sample = Pt & { ang: number };
type Spray = { x: number; y: number; vx: number; vy: number; life: number; r: number; warm: boolean };
type Ripple = { x: number; y: number; life: number };

export type WormOptions = {
  /** Where the sand surface sits, as a fraction of the viewport height. */
  ground: number;
  /** 1 = full size; smaller worms read as distant. */
  scale: number;
  dir: 1 | -1;
  /** Pixels per frame at 60 fps. */
  speed: number;
  alpha: number;
  segments: number;
  seed: number;
};

export type WormEnv = {
  w: number;
  h: number;
  wind: number;
  freq: number;
  /** 0..1, shockwave energy (seismic pulse). */
  energy: number;
  /** 0..2.5, scroll speed. */
  boost: number;
};

const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export class Sandworm {
  private trail: Pt[] = [];
  private x = 0;
  private y = 0;
  private travelled = 0;
  private above = false;
  /** Pulse energy eased over time, so a click never snaps the body into a new shape. */
  private energy = 0;
  private ready = false;
  private spray: Spray[] = [];
  private ripples: Ripple[] = [];
  private env: WormEnv = { w: 1, h: 1, wind: 1, freq: 1, energy: 0, boost: 0 };
  private r = 20;
  private spacing = 14;
  private bodyLen = 0;
  private cycle = 900;
  private width = 0;

  constructor(private readonly o: WormOptions) {}

  resize(w: number) {
    const base = clamp(w * 0.026, 13, 32);
    this.r = base * this.o.scale;
    this.spacing = this.r * 0.7;
    this.bodyLen = this.spacing * this.o.segments;
    this.cycle = Math.max(w * 0.9, 560) * (0.8 + this.o.scale * 0.4);
    this.width = w;
    this.respawn();
  }

  private respawn() {
    const margin = this.r * 2;
    this.x = this.o.dir > 0 ? -margin : this.width + margin;
    this.trail = [];
    this.ready = false;
  }

  private base(x: number) {
    const { h, freq } = this.env;
    const { ground, seed } = this.o;
    return (
      h * ground +
      Math.sin(x * 0.0045 * freq + seed * 5) * h * 0.035 +
      Math.sin(x * 0.013 * freq + seed * 9) * h * 0.012
    );
  }

  /** Ridge height at x, lifted by the worm tunnelling right under it. */
  private ground(x: number) {
    const buried = clamp((this.y - this.base(this.x)) / (this.r * 4), 0, 1);
    const lift = this.r * 1.3 * buried;
    const near = (x - this.x) / (this.r * 3.2);
    const wake = (x - (this.x - this.o.dir * this.r * 7)) / (this.r * 4);
    return this.base(x) - lift * Math.exp(-near * near) - lift * 0.5 * Math.exp(-wake * wake);
  }

  update(dt: number, env: WormEnv) {
    this.env = env;
    const { dir, scale } = this.o;
    this.energy += (env.energy - this.energy) * Math.min(1, 0.035 * dt);

    const v =
      this.o.speed * (0.6 + 0.4 * env.wind) * (1 + this.energy * 2.2 + env.boost * 0.5) * dt;
    this.x += dir * v;
    this.travelled += v;

    const g0 = this.base(this.x);
    const amp = this.r * (6.5 + this.energy * 2.5);
    const lift = Math.sin((this.travelled / this.cycle) * TAU + this.o.seed * TAU);
    this.y = g0 - amp * (lift - 0.25);

    const last = this.trail[0];
    if (!last || Math.hypot(this.x - last.x, this.y - last.y) >= 3) {
      this.trail.unshift({ x: this.x, y: this.y });
    }
    const max = Math.ceil((this.bodyLen / 3) * 1.6) + 20;
    if (this.trail.length > max) this.trail.length = max;

    const above = this.y < g0;
    if (this.ready && above !== this.above) this.burst(this.x, g0);
    this.above = above;
    this.ready = true;

    const k = 0.6 + scale * 0.6;
    for (const p of this.spray) {
      p.vy += 0.22 * dt;
      p.x += p.vx * dt * k;
      p.y += p.vy * dt * k;
      p.life -= 0.022 * dt;
    }
    this.spray = this.spray.filter((p) => p.life > 0);
    for (const rp of this.ripples) rp.life -= 0.018 * dt;
    this.ripples = this.ripples.filter((rp) => rp.life > 0);

    const gone =
      dir > 0
        ? this.x - this.bodyLen * 1.05 > this.width + this.r * 2
        : this.x + this.bodyLen * 1.05 < -this.r * 2;
    if (gone) this.respawn();
  }

  private burst(x: number, y: number) {
    const k = 0.6 + this.o.scale * 0.6;
    for (let i = 0; i < 14; i++) {
      this.spray.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 3.5 + this.o.dir * 1.2,
        vy: -(2 + Math.random() * 4.5),
        life: 1,
        r: (1 + Math.random() * 1.6) * k,
        warm: Math.random() > 0.45,
      });
    }
    if (this.spray.length > 80) this.spray.splice(0, this.spray.length - 80);
    this.ripples.push({ x, y, life: 1 });
  }

  /** Positions along the body, head first, with the direction of travel. */
  private samples(): Sample[] {
    const pts: Pt[] = [{ x: this.x, y: this.y }, ...this.trail];
    const out: Sample[] = [];
    let acc = 0;
    let k = 0;
    let target = 0;
    for (let i = 1; i < pts.length && k < this.o.segments; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 1e-6) continue;
      while (k < this.o.segments && target <= acc + d) {
        const t = (target - acc) / d;
        out.push({
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t,
          ang: Math.atan2(a.y - b.y, a.x - b.x),
        });
        k++;
        target = k * this.spacing;
      }
      acc += d;
    }
    return out;
  }

  draw(ctx: CanvasRenderingContext2D, tick: number) {
    const { w, h } = this.env;
    const energy = this.energy;
    const { alpha } = this.o;

    const xs: number[] = [];
    const ys: number[] = [];
    for (let x = 0; x <= w + 10; x += 10) {
      xs.push(x);
      ys.push(this.ground(x));
    }
    const ridge = () => {
      ctx.beginPath();
      xs.forEach((x, i) => (i === 0 ? ctx.moveTo(x, ys[i]) : ctx.lineTo(x, ys[i])));
    };

    // Body, clipped to everything above the sand.
    const samples = this.samples();
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, -200);
    xs.forEach((x, i) => ctx.lineTo(x, ys[i]));
    ctx.lineTo(xs[xs.length - 1], -200);
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha = alpha;
    for (let k = samples.length - 1; k >= 1; k--) this.ring(ctx, samples[k], k, tick);
    if (samples.length) {
      this.ring(ctx, samples[0], 0, tick);
      const open = clamp((this.base(this.x) - this.y) / (this.r * 5) + 0.35 + energy * 0.3, 0.15, 1);
      this.mouth(ctx, samples[0], open);
    }
    ctx.restore();

    // The ridge itself (two faint contour lines).
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = `rgba(234, 134, 43, ${0.3 * alpha})`;
    ridge();
    ctx.stroke();
    ctx.save();
    ctx.translate(0, this.r * 0.8);
    ctx.strokeStyle = `rgba(212, 168, 83, ${0.14 * alpha})`;
    ridge();
    ctx.stroke();
    ctx.restore();

    for (const rp of this.ripples) {
      const grow = 1 - rp.life;
      ctx.strokeStyle = `rgba(56, 189, 248, ${rp.life * 0.55 * alpha})`;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, this.r * (0.8 + grow * 5), this.r * (0.15 + grow * 0.9), 0, 0, TAU);
      ctx.stroke();
    }
    for (const p of this.spray) {
      ctx.fillStyle = p.warm
        ? `rgba(234, 134, 43, ${p.life * 0.9 * alpha})`
        : `rgba(212, 168, 83, ${p.life * 0.8 * alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TAU);
      ctx.fill();
    }
    void h;
  }

  private ring(ctx: CanvasRenderingContext2D, p: Sample, k: number, tick: number) {
    const t = k / Math.max(1, this.o.segments - 1);
    const rad = this.r * (1 - 0.62 * Math.pow(t, 1.25)) * (1 + 0.04 * Math.sin(k * 1.1 - tick * 3));
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rad * 0.55, rad, p.ang, 0, TAU);
    ctx.fillStyle = k % 2 ? "#241a12" : "#2b2017";
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = k % 4 === 0 ? "rgba(234, 134, 43, 0.75)" : "rgba(110, 84, 58, 0.85)";
    ctx.stroke();
  }

  /** Crystalline-toothed maw, drawn as a disk just in front of the head. */
  private mouth(ctx: CanvasRenderingContext2D, head: Sample, open: number) {
    const r = this.r;
    const cos = Math.cos(head.ang);
    const sin = Math.sin(head.ang);
    const cx = head.x + cos * r * 0.5;
    const cy = head.y + sin * r * 0.5;
    const rx = r * (0.18 + 0.28 * open);
    const ry = r * 0.92;

    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, head.ang, 0, TAU);
    ctx.fillStyle = "#0f0b08";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(212, 168, 83, 0.9)";
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.55, ry * 0.6, head.ang, 0, TAU);
    ctx.fillStyle = `rgba(56, 189, 248, ${0.15 + open * 0.25})`;
    ctx.fill();

    const toWorld = (u: number, v: number): Pt => ({
      x: cx + u * cos - v * sin,
      y: cy + u * sin + v * cos,
    });
    const teeth = 14;
    ctx.fillStyle = "#d4a853";
    for (let i = 0; i < teeth; i++) {
      const th = (i / teeth) * TAU;
      const rim = toWorld(rx * Math.cos(th), ry * Math.sin(th));
      const tip = toWorld(rx * Math.cos(th) * 0.5, ry * Math.sin(th) * 0.5);
      const tu = -rx * Math.sin(th);
      const tv = ry * Math.cos(th);
      const len = Math.hypot(tu, tv) || 1;
      const half = r * 0.11;
      const b1 = toWorld(rx * Math.cos(th) + (tu / len) * half, ry * Math.sin(th) + (tv / len) * half);
      const b2 = toWorld(rx * Math.cos(th) - (tu / len) * half, ry * Math.sin(th) - (tv / len) * half);
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.closePath();
      ctx.fill();
      void rim;
    }
  }
}
