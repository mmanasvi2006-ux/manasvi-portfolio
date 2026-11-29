import { useState, useEffect, useMemo, useId } from "react";

/* ---------- ASCII orchid ----------
   Orchids are drawn as soft shapes on a hidden canvas, then sampled
   into monospace characters. Stems are tracked separately so they
   can render in olive. */

const RAMP = " .,:;-=+*#%@";
const GLITCH = "01{}<>/\\|[]";

function drawPetal(ctx, ang, len, wid, shade) {
  ctx.save();
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(wid, -len * 0.2, wid * 1.15, -len * 0.85, 0, -len);
  ctx.bezierCurveTo(-wid * 1.15, -len * 0.85, -wid, -len * 0.2, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, -len);
  g.addColorStop(0, `rgba(0,0,0,${shade})`);
  g.addColorStop(0.55, `rgba(0,0,0,${shade * 0.7})`);
  g.addColorStop(1, `rgba(0,0,0,${shade * 0.35})`);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.globalCompositeOperation = "destination-out";
  ctx.strokeStyle = "rgba(0,0,0,.35)";
  ctx.lineWidth = 0.03;
  for (let k = -2; k <= 2; k++) {
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.12);
    ctx.quadraticCurveTo(k * wid * 0.4, -len * 0.5, k * wid * 0.3, -len * 0.92);
    ctx.stroke();
  }
  ctx.restore();
}

function drawFlower(ctx, x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  drawPetal(ctx, 0, 1, 0.3, 0.7);
  drawPetal(ctx, 2.6, 0.95, 0.28, 0.75);
  drawPetal(ctx, -2.6, 0.95, 0.28, 0.75);
  drawPetal(ctx, 1.3, 0.92, 0.55, 0.62);
  drawPetal(ctx, -1.3, 0.92, 0.55, 0.62);
  drawPetal(ctx, Math.PI, 0.55, 0.2, 0.95);
  drawPetal(ctx, 2.65, 0.38, 0.14, 0.95);
  drawPetal(ctx, -2.65, 0.38, 0.14, 0.95);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "rgba(0,0,0,1)";
  ctx.beginPath(); ctx.arc(0, 0.02, 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath(); ctx.arc(0, -0.02, 0.06, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawBud(ctx, x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = "rgba(0,0,0,.9)";
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.55, s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function bez(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

function compose(variant, W, H) {
  const make = () => {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    return [c, c.getContext("2d")];
  };
  const [fc, f] = make();
  const [sc, s] = make();
  s.strokeStyle = "rgba(0,0,0,.85)";
  s.lineCap = "round";

  if (variant === "single") {
    const m = Math.min(W, H);
    s.lineWidth = m * 0.022;
    s.beginPath();
    s.moveTo(W * 0.5, H * 0.55);
    s.bezierCurveTo(W * 0.52, H * 0.8, W * 0.7, H * 0.95, W * 0.86, H * 0.98);
    s.stroke();
    drawFlower(f, W * 0.5, H * 0.5, m * 0.4, 0.08);
    drawBud(f, W * 0.86, H * 0.9, m * 0.06, 1.1);
  } else {
    const P = [[W * 1.02, H * 0.0], [W * 0.45, H * 0.08], [W * 0.95, H * 0.62], [W * 0.18, H * 1.0]];
    s.lineWidth = Math.min(W, H) * 0.014;
    s.beginPath();
    s.moveTo(...P[0]);
    s.bezierCurveTo(...P[1], ...P[2], ...P[3]);
    s.stroke();
    const blooms = [[0.22, 0.2, -0.25, -0.18], [0.45, 0.18, 0.3, 0.12], [0.66, 0.16, -0.2, -0.15], [0.84, 0.13, 0.25, 0.1]];
    blooms.forEach(([t, size, rot, off]) => {
      const [x, y] = bez(...P, t);
      s.beginPath(); s.moveTo(x, y); s.lineTo(x + off * W * 0.35, y + H * 0.02); s.stroke();
      drawFlower(f, x + off * W * 0.35, y + H * 0.02, H * size, rot);
    });
    [[0.06, 1.9], [0.1, 1.4], [0.95, 0.4]].forEach(([t, rot]) => {
      const [x, y] = bez(...P, t);
      drawBud(f, x, y, H * 0.025, rot);
    });
  }
  return [f.getImageData(0, 0, W, H).data, s.getImageData(0, 0, W, H).data];
}

function buildGrid(cols, rows, variant) {
  const cw = 6, ch = 10, W = cols * cw, H = rows * ch;
  const [fd, sd] = compose(variant, W, H);
  const avg = (d, cx, cy) => {
    let a = 0;
    for (let y = cy * ch; y < cy * ch + ch; y += 2)
      for (let x = cx * cw; x < cx * cw + cw; x += 2) a += d[(y * W + x) * 4 + 3];
    return a / (((cw / 2) * ch) / 2) / 255;
  };
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      const fv = avg(fd, c, r), sv = avg(sd, c, r);
      const v = Math.max(fv, sv);
      const ch2 = RAMP[Math.min(RAMP.length - 1, Math.floor(Math.pow(v, 0.8) * RAMP.length))];
      row.push({ ch: ch2, stem: sv > fv && ch2 !== " " });
    }
    grid.push(row);
  }
  return grid;
}

export function asciiOrchidText(cols = 56, rows = 28, variant = "single") {
  return buildGrid(cols, rows, variant).map((r) => r.map((c) => c.ch).join("").replace(/\s+$/, "")).join("\n");
}

export function AsciiOrchid({ cols = 72, rows = 52, variant = "spray", className = "", style }) {
  const [grid, setGrid] = useState(null);
  const [hover, setHover] = useState(null);
  const [tick, setTick] = useState(0);

  useEffect(() => { setGrid(buildGrid(cols, rows, variant)); }, [cols, rows, variant]);
  useEffect(() => {
    if (!hover) return;
    const id = setInterval(() => setTick((t) => t + 1), 90);
    return () => clearInterval(id);
  }, [hover]);

  const lines = useMemo(() => {
    if (!grid) return [];
    return grid.map((row, r) => {
      const spans = [];
      let cur = null;
      row.forEach((cell, c) => {
        let ch = cell.ch, cls = cell.stem ? "st" : "";
        if (hover && ch !== " ") {
          const dx = (c - hover[0]) * 0.6, dy = r - hover[1];
          if (dx * dx + dy * dy < 16 && Math.random() < 0.6) {
            ch = GLITCH[(Math.random() * GLITCH.length) | 0];
            cls = "gl";
          }
        }
        if (cur && cur.cls === cls) cur.text += ch;
        else { cur = { cls, text: ch }; spans.push(cur); }
      });
      return spans;
    });
  }, [grid, hover, tick]);

  const onMove = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    setHover([Math.floor(((e.clientX - b.left) / b.width) * cols), Math.floor(((e.clientY - b.top) / b.height) * rows)]);
  };

  return (
    <pre
      className={`ascii-orchid ${className}`}
      style={style}
      aria-hidden="true"
      onMouseMove={onMove}
      onMouseLeave={() => setHover(null)}
    >
      {lines.map((spans, i) => (
        <span key={i} className="row">
          {spans.map((s, j) => (s.cls ? <span key={j} className={s.cls}>{s.text}</span> : s.text))}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}

/* ---------- lace edge ----------
   A scalloped lace strip in the color of the section below it. */
export function Lace({ color = "var(--burgundy)", className = "" }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg className={`lace-edge ${className}`} width="100%" height="34" aria-hidden="true">
      <defs>
        <pattern id={`lp${id}`} width="48" height="34" patternUnits="userSpaceOnUse">
          <path d="M0 22 A24 17 0 0 1 48 22 L48 34 L0 34 Z" fill="#fff" />
          <circle cx="24" cy="2.6" r="1.8" fill="#fff" />
          <circle cx="11" cy="7.5" r="1.4" fill="#fff" />
          <circle cx="37" cy="7.5" r="1.4" fill="#fff" />
          <circle cx="3.5" cy="15" r="1.2" fill="#fff" />
          <circle cx="44.5" cy="15" r="1.2" fill="#fff" />
          <path d="M6 22 A18 12 0 0 1 42 22" fill="none" stroke="#000" strokeWidth=".8" />
          <circle cx="24" cy="15" r="3.6" fill="#000" />
          <circle cx="24" cy="15" r="1.2" fill="#fff" />
          <circle cx="15" cy="17" r="1.5" fill="#000" />
          <circle cx="33" cy="17" r="1.5" fill="#000" />
          <circle cx="24" cy="8.5" r="1.2" fill="#000" />
          <circle cx="6" cy="28" r="1.3" fill="#000" />
          <circle cx="18" cy="28" r="1.3" fill="#000" />
          <circle cx="30" cy="28" r="1.3" fill="#000" />
          <circle cx="42" cy="28" r="1.3" fill="#000" />
        </pattern>
        <mask id={`lm${id}`}>
          <rect width="100%" height="34" fill={`url(#lp${id})`} />
        </mask>
      </defs>
      <rect width="100%" height="34" mask={`url(#lm${id})`} style={{ fill: color }} />
    </svg>
  );
}
