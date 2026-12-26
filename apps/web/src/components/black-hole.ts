// A black hole seen almost edge-on to its disk, written as a tone grid (0 empty, 1 dense) that
// the ASCII field draws in characters. Pure math, no DOM, so it can be rendered anywhere.
//
// What is drawn, back to front:
//   · a field of stars, most faint, a few bright, all twinkling; now and then a shooting star;
//   · dust spiralling slowly in along the disk's plane until the hole takes it;
//   · the far side of the disk, bent by gravity into a broad arc over the shadow and a thinner
//     ring under it (the lensed image);
//   · the photon ring: a thin line of light right at the shadow's edge, slowly breathing;
//   · the shadow, round the event horizon, where nothing comes back;
//   · the near side of the disk: a long band crossing in front, flowing toward us on the left;
//   · the Endurance, a small ring ship on a wide, slow orbit.
// Everything is tilted a little, the band rising to the right.

export const BLACK_HOLE_CHARSET = " .,:;-=+*#%@";

export type BlackHoleStage = { cx: number; cy: number; R: number };

// The page's content frame as a share of the stage's width (1 when the stage is no wider than it).
// The stage runs the full width of the screen; the frame is what the hole is placed against.
// `stage` replaces the placement outright, for other canvases (the social header, say).
// `onDock` hears when a click lands on the Endurance (the page shows the spin rate then).
export const layout: {
  frame: number;
  stage?: (cols: number, rows: number) => BlackHoleStage;
  onDock?: () => void;
} = { frame: 1 };

// Where it sits. On a wide stage: big, straddling the frame's right edge, so the arc runs out
// past the frame's border line. On a narrow one: centred.
export function stageFor(cols: number, rows: number): BlackHoleStage {
  if (layout.stage) return layout.stage(cols, rows);
  const wide = cols > rows * 1.5;
  if (wide) {
    const frame = cols * Math.min(1, layout.frame);
    const right = (cols + frame) / 2;
    const R = Math.min(rows * 0.21, frame * 0.12);
    return { cx: right - R * 0.9, cy: rows * 0.5, R };
  }
  return { cx: cols * 0.56, cy: rows * 0.5, R: Math.min(rows * 0.22, cols * 0.19) };
}

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  length: number;
  bright: number;
};
type Mote = { a: number; r: number; speed: number; bright: number };

const TILT = -0.24; // radians; negative lifts the right side

// The disk turns: inner gas faster than outer (Kepler, ω ∝ r^-1.5). Seen from here the near side
// sweeps right to left, the far side (the arc over the shadow) left to right.
const SPIN = 1.5; // radians a second at the horizon
const SPIN_REF = 1.8; // the radius the pattern as a whole turns with
const SHEAR_PERIOD = 9; // seconds; the shear is reset on this cycle so the arms never wind up tight
const omega = (r: number) => SPIN * r ** -1.5;
const TAU = Math.PI * 2;
const wrap = (a: number) => a - TAU * Math.round(a / TAU);

// The Endurance: a little ring ship on a slow, wide orbit, tipped more open than the disk so it
// swings in front of the hole below and behind it above. Its modules turn as it goes.
// Clicked, it spins up to 68 RPM, as for the docking, holds there a while and winds down again.
const SHIP = { r: 3.1, open: 0.34, period: 52, modules: 10, rx: 2.3, ry: 1.1, spin: 1.4 };
const DOCK_SPIN = (68 * TAU) / 60; // radians a second
const DOCK_TIME = 5; // seconds at full spin, give or take the run up and the wind down

// Bright clumps of gas going round at their own radius; they cross the near side and come back over the top.
const HOTSPOTS = [
  { r: 1.7, a: 0.4, bright: 0.9, size: 0.3 },
  { r: 2.4, a: 3.4, bright: 0.7, size: 0.26 },
  { r: 3.1, a: 1.9, bright: 0.55, size: 0.22 },
];

export function createBlackHole(seed: number) {
  let cols = 0;
  let rows = 0;
  let t = 0;
  let flare = 0;
  let wheel = 0; // the ship's turn so far
  let dock = 0; // seconds of docking spin left
  let shipX = -99; // where the ship was last drawn, in cells
  let shipY = -99;
  let shipShown = false;
  // The pointer: where it is, where the lens has eased to, and how strongly it is felt.
  let px = 0;
  let py = 0;
  let ex = 0;
  let ey = 0;
  let near = 0;
  let felt = 0;
  let stars = new Float32Array(0);
  let starPhase = new Float32Array(0);
  const meteors: Meteor[] = [];
  let nextMeteor = 1.5;
  const motes: Mote[] = [];
  let rand = seed % 2147483647 || 1;
  const rnd = () => (rand = (rand * 16807) % 2147483647) / 2147483647;

  const cos = Math.cos(TILT);
  const sin = Math.sin(TILT);
  const band = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 4)); // flat-topped
  const glow = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 2));
  // The disk's texture at disk radius rd and orbital angle th (0 to π the near side, π to 2π the far):
  // spiral arms and fine streaks that turn with the gas, plus the hotspots. Around 0.85 on average.
  const turning = (rd: number, th: number, phase: number) => {
    const local = (t + phase * SHEAR_PERIOD) % SHEAR_PERIOD;
    const a = th - omega(SPIN_REF) * t - (omega(rd) - omega(SPIN_REF)) * local;
    // Two broad arms with deep gaps between them: big enough to follow as they go round.
    const arms = (0.5 + 0.5 * Math.sin((a + 1.8 * Math.log(rd)) * 2)) ** 1.6;
    const fine = Math.sin(a * 9 + rd * 7 + Math.sin(a * 2) * 2);
    return 0.3 + 0.7 * arms + 0.07 * fine;
  };
  const diskTexture = (rd: number, th: number) => {
    // Two copies half a cycle apart, crossfaded, so the shear resets without a jump.
    const w = Math.abs(1 - 2 * ((t % SHEAR_PERIOD) / SHEAR_PERIOD));
    let tex = turning(rd, th, 0) * (1 - w) + turning(rd, th, 0.5) * w;
    for (const h of HOTSPOTS) {
      const d = wrap(th - h.a - omega(h.r) * t);
      tex += h.bright * Math.exp(-((d / (h.size * 1.6)) ** 2) - ((rd - h.r) / h.size) ** 2);
    }
    return tex;
  };
  const spawnMote = (r: number): Mote => ({
    a: rnd() * Math.PI * 2,
    r,
    speed: 0.04 + rnd() * 0.08,
    bright: 0.25 + rnd() * 0.45,
  });

  return {
    resize(c: number, r: number) {
      cols = c;
      rows = r;
      stars = new Float32Array(c * r);
      starPhase = new Float32Array(c * r);
      for (let i = 0; i < stars.length; i++) {
        if (rnd() < 0.016) {
          // Most faint, one in eight bright.
          stars[i] = rnd() < 0.12 ? 0.55 + rnd() * 0.35 : 0.12 + rnd() * 0.25;
          starPhase[i] = rnd() * Math.PI * 2;
        }
      }
      meteors.length = 0;
      motes.length = 0;
      for (let i = 0; i < 70; i++) motes.push(spawnMote(1.3 + rnd() * 4.5));
    },
    step(dt: number) {
      t += dt;

      // Shooting stars: one every few seconds, across the sky from the upper right.
      nextMeteor -= dt;
      if (nextMeteor <= 0 && cols > 0) {
        nextMeteor = 2.2 + rnd() * 4;
        const speed = (cols + rows) * (0.45 + rnd() * 0.35);
        const angle = Math.PI * (0.82 + rnd() * 0.1); // heading left and a little down
        meteors.push({
          x: cols * (0.25 + rnd() * 0.85),
          y: rows * rnd() * 0.45,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          age: 0,
          life: 0.7 + rnd() * 0.6,
          length: 0.05 + rnd() * 0.05,
          bright: 0.6 + rnd() * 0.4,
        });
      }
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.age += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.age > m.life) meteors.splice(i, 1);
      }

      // Dust: orbits faster inward and sinks slowly, until the hole takes it; then it starts again far out.
      for (const d of motes) {
        d.a += dt * 0.5 * d.r ** -1.5;
        d.r -= dt * d.speed * (0.4 + 0.6 / d.r);
        if (d.r < 1.05) Object.assign(d, spawnMote(3.5 + rnd() * 2.3));
      }

      flare = Math.max(0, flare - dt * 0.7);
      dock = Math.max(0, dock - dt);
      const boost = Math.min(1, dock / 1.2, (DOCK_TIME + 1.5 - dock) / 1.2); // ramps up, holds, winds down
      wheel += dt * (SHIP.spin + (DOCK_SPIN - SHIP.spin) * Math.max(0, boost));
      const k = Math.min(1, dt * 5);
      ex += (px - ex) * k;
      ey += (py - ey) * k;
      felt += (near - felt) * Math.min(1, dt * 3);
      return true;
    },
    move(x: number, y: number) {
      if (felt < 0.02) {
        ex = x;
        ey = y;
      }
      px = x;
      py = y;
      near = 1;
    },
    leave() {
      near = 0;
    },
    press(x: number, y: number) {
      // On the ship: dock. Anywhere else: the disk flares.
      if (shipShown && Math.hypot(x - shipX, (y - shipY) * 1.6) < 4.5) {
        if (dock === 0) layout.onDock?.();
        dock = DOCK_TIME + 1.5;
        return;
      }
      flare = 1;
    },
    render(out: Float32Array) {
      const { cx, cy, R } = stageFor(cols, rows);
      const lift = 1 + flare * 0.5;
      const reach = (R * 1.1) ** 2;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          // Hover: a small gravitational lens follows the pointer, pulling the picture
          // in toward it and lighting what it passes over.
          const dx = i - ex;
          const dy = j - ey;
          const lens = felt > 0.01 ? felt * Math.exp(-(dx * dx + dy * dy) / reach) : 0;
          const x = i - dx * lens * 0.18 - cx;
          const y = j - dy * lens * 0.18 - cy;
          // u runs along the disk, v across it (down is positive).
          const u = (x * cos + y * sin) / R;
          const v = (-x * sin + y * cos) / R;
          const r = Math.hypot(u, v);
          const phi = Math.atan2(v, u);
          let tone = 0;

          // Stars, gone near the hole.
          const s = stars[j * cols + i];
          if (s)
            tone =
              s *
              (0.55 + 0.45 * Math.sin(t * (0.8 + s) + starPhase[j * cols + i])) *
              Math.min(1, Math.max(0, (r - 2.2) / 1.2));

          if (r > 1) {
            // Fine concentric streaks with clumps orbiting along them.
            const streaks = 0.84 + 0.16 * Math.sin(r * 46 + Math.sin(phi * 3 + t * 0.4) * 1.5);
            // The lensed image maps back onto the far side of the disk: over the top
            // directly, under the shadow mirrored, so both move left to right.
            const rd = 1 + (r - 1) * 3.2;
            const clumps = diskTexture(rd, v < 0 ? phi + TAU : TAU - phi);

            // Lensed far side: broad arc over the top, its ends running down into the disk.
            const over = Math.min(1, Math.max(0, (0.35 - v) / 0.5));
            const arc =
              band(r, 1.46, 0.3) *
              over *
              (1 - 0.1 * Math.sin(phi)) *
              (1.05 - 0.4 * Math.abs(r - 1.46));
            // And the thinner ring under the shadow.
            const under = Math.min(1, Math.max(0, (v - 0.05) / 0.3));
            const ring = band(r, 1.38, 0.27) * under * 0.85 * (1.05 - 0.4 * Math.abs(r - 1.38));
            tone = Math.max(tone, Math.max(arc, ring) * streaks * clumps * lift);

            // Photon ring: thin and bright, breathing as light runs round it.
            const breathe = 0.78 + 0.22 * Math.sin(phi * 2 - t * 1.6);
            tone = Math.max(tone, glow(r, 1.035, 0.035) * breathe);
          }

          // The shadow takes everything behind it.
          if (r <= 1) tone = 0;

          // Near side of the disk, in front of all: thicker outward, brighter on the left.
          const vc = 0.12 + u * 0.015;
          const h = 0.2 + 0.05 * Math.abs(u);
          const across = glow(v, vc, h);
          if (across > 0.02) {
            const reach = Math.exp(-Math.max(0, Math.abs(u) - 1.6) / (u < 0 ? 3.6 : 2.6));
            const doppler = 1 - 0.28 * Math.tanh(u / 2.5);
            // Lower on the band is nearer us: read it as depth into the disk's near half.
            const depth = Math.max(0.3, 1.1 + 0.8 * ((v - vc) / h + 1));
            const turn = diskTexture(Math.hypot(u, depth), Math.atan2(depth, u));
            // Wisps flowing along the band.
            const flow = u + t * 0.35;
            const wisps =
              0.8 +
              0.12 * Math.sin(flow * 1.7 + Math.sin(((v - vc) / h) * 2) * 1.2) +
              0.08 * Math.sin(((v - vc) / h) * 6 + flow * 0.6);
            tone = Math.max(tone, across * reach * doppler * wisps * turn * 1.2 * lift);
          }

          out[j * cols + i] = Math.min(1, tone * (1 + lens * 0.45));
        }
      }

      const put = (x: number, y: number, tone: number) => {
        const i = Math.round(x);
        const j = Math.round(y);
        if (i < 0 || j < 0 || i >= cols || j >= rows) return;
        const k = j * cols + i;
        if (tone > out[k]) out[k] = Math.min(1, tone);
      };

      // Dust on the disk's plane, hidden while it passes behind the shadow.
      for (const d of motes) {
        const u = d.r * Math.cos(d.a);
        const v = d.r * Math.sin(d.a) * 0.18;
        if (Math.hypot(u, v) < 1.02 && Math.sin(d.a) < 0) continue;
        const fade = Math.min(1, (d.r - 1.05) / 0.4) * Math.min(1, (6 - d.r) / 0.8);
        put(cx + R * (u * cos - v * sin), cy + R * (u * sin + v * cos), d.bright * fade * lift);
      }

      // The Endurance, hidden while it passes behind the shadow.
      {
        const a = (t / SHIP.period) * TAU + 2.2;
        const u = SHIP.r * Math.cos(a);
        const v = SHIP.r * Math.sin(a) * SHIP.open;
        const behind = Math.sin(a) < 0;
        shipShown = !(behind && Math.hypot(u, v) < 1.15);
        if (shipShown) {
          const sx = cx + R * (u * cos - v * sin);
          const sy = cy + R * (u * sin + v * cos);
          shipX = sx;
          shipY = sy;
          const scale = 0.85 + 0.15 * Math.sin(a); // a touch larger on the near side
          const tone = (behind ? 0.75 : 0.95) * lift;
          for (let k = 0; k < SHIP.modules; k++) {
            const m = (k / SHIP.modules) * TAU + wheel;
            // One module brighter than the rest, so the wheel is seen to turn.
            put(
              sx + Math.cos(m) * SHIP.rx * scale,
              sy + Math.sin(m) * SHIP.ry * scale,
              tone * (k === 0 ? 1 : 0.7),
            );
          }
          put(sx, sy, tone * 0.35);
        }
      }

      // Shooting stars: a bright head and a tail that thins out behind it.
      for (const m of meteors) {
        const life = Math.sin(Math.PI * Math.min(1, m.age / m.life));
        const tail = Math.hypot(m.vx, m.vy) * m.length;
        const steps = Math.ceil(tail);
        for (let k = 0; k <= steps; k++) {
          const f = k / Math.max(1, steps);
          put(
            m.x - (m.vx / Math.hypot(m.vx, m.vy)) * f * tail,
            m.y - (m.vy / Math.hypot(m.vx, m.vy)) * f * tail,
            m.bright * life * (1 - f) ** 1.5,
          );
        }
      }
    },
  };
}
