/* ==========================================================================
   REE Mastery Studio — Offline Accessible SVG Diagram Engine (69 Diagrams)
   Exposes window.REEGuideDiagrams = { render(spec, opts), has(id), listIds() }
   Uses ONLY safe DOM createElementNS calls (zero raw HTML strings, zero SVG id refs).
   ========================================================================== */
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const r1 = (n) => Math.round(n * 10) / 10;

  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null && v !== false) {
          node.setAttribute(k, String(v));
        }
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function fillForStroke(cls) {
    if (!cls) return "dg-ink-fill";
    if (cls.includes("accent")) return "dg-accent-fill";
    if (cls.includes("warn")) return "dg-warn-fill";
    if (cls.includes("good")) return "dg-good-fill";
    if (cls.includes("bad")) return "dg-bad-fill";
    if (cls.includes("gap")) return "dg-gap-fill";
    if (cls.includes("muted")) return "dg-muted-fill";
    return "dg-ink-fill";
  }

  function line(p, x1, y1, x2, y2, opts = {}) {
    return el("line", {
      x1: r1(x1), y1: r1(y1), x2: r1(x2), y2: r1(y2),
      class: opts.cls || "dg-ink",
      "stroke-width": opts.sw ?? 1.6,
      "stroke-dasharray": opts.dash || null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function rect(p, x, y, w, h, opts = {}) {
    return el("rect", {
      x: r1(x), y: r1(y), width: r1(w), height: r1(h),
      rx: opts.rx ?? null, ry: opts.ry ?? null,
      class: opts.cls || "dg-box",
      "stroke-width": opts.sw ?? null,
      "stroke-dasharray": opts.dash || null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function circle(p, cx, cy, r, opts = {}) {
    return el("circle", {
      cx: r1(cx), cy: r1(cy), r: r1(r),
      class: opts.cls || "dg-box",
      "stroke-width": opts.sw ?? null,
      "stroke-dasharray": opts.dash || null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function ellipse(p, cx, cy, rx, ry, opts = {}) {
    return el("ellipse", {
      cx: r1(cx), cy: r1(cy), rx: r1(rx), ry: r1(ry),
      class: opts.cls || "dg-ink",
      "stroke-width": opts.sw ?? 1.5,
      "stroke-dasharray": opts.dash || null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function path(p, d, opts = {}) {
    return el("path", {
      d,
      class: opts.cls || "dg-ink",
      "stroke-width": opts.sw ?? null,
      "stroke-dasharray": opts.dash || null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function poly(p, pts, opts = {}) {
    const str = pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ");
    return el("polygon", {
      points: str,
      class: opts.cls || "dg-ink-fill",
      "stroke-width": opts.sw ?? null,
      opacity: opts.opacity ?? null,
    }, p);
  }

  function txt(p, x, y, content, opts = {}) {
    const t = el("text", {
      x: r1(x),
      y: r1(y),
      "text-anchor": opts.anchor || "middle",
      "dominant-baseline": opts.base || null,
      class: opts.cls || "dg-lbl",
      "font-size": opts.size ?? null,
      "font-weight": opts.weight ?? null,
      "font-style": opts.italic ? "italic" : null,
      transform: opts.rotate ? `rotate(${opts.rotate} ${r1(x)} ${r1(y)})` : null,
    }, p);
    if (Array.isArray(content)) {
      const dy = opts.dy ?? 14;
      content.forEach((lineStr, idx) => {
        const ts = el("tspan", { x: r1(x), dy: idx === 0 ? 0 : dy }, t);
        ts.textContent = String(lineStr);
      });
    } else {
      t.textContent = String(content);
    }
    return t;
  }

  function arrowHead(p, tipX, tipY, angleRad, size, fillCls) {
    const ux = Math.cos(angleRad);
    const uy = Math.sin(angleRad);
    const px = -uy;
    const py = ux;
    const halfW = size * 0.44;
    const baseX = tipX - ux * size;
    const baseY = tipY - uy * size;
    return poly(p, [
      [tipX, tipY],
      [baseX + px * halfW, baseY + py * halfW],
      [baseX - px * halfW, baseY - py * halfW],
    ], { cls: fillCls });
  }

  function arrow(p, x1, y1, x2, y2, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const fCls = opts.fillCls || fillForStroke(cls);
    const head = opts.head ?? 7.5;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    const trim = head * 0.72;
    const sx = opts.both ? x1 + (dx / len) * trim : x1;
    const sy = opts.both ? y1 + (dy / len) * trim : y1;
    const ex = x2 - (dx / len) * trim;
    const ey = y2 - (dy / len) * trim;
    line(p, sx, sy, ex, ey, { cls, sw: opts.sw ?? 1.7, dash: opts.dash });
    arrowHead(p, x2, y2, ang, head, fCls);
    if (opts.both) arrowHead(p, x1, y1, ang + Math.PI, head, fCls);
  }

  function curvedArrow(p, d, tipX, tipY, angleDeg, opts = {}) {
    const cls = opts.cls || "dg-accent";
    const fCls = opts.fillCls || fillForStroke(cls);
    path(p, d, { cls, sw: opts.sw ?? 1.7, dash: opts.dash });
    arrowHead(p, tipX, tipY, (angleDeg * Math.PI) / 180, opts.head ?? 7, fCls);
  }

  function dimArrow(p, x1, y1, x2, y2, label, opts = {}) {
    const cls = opts.cls || "dg-muted-stroke";
    const lblCls = opts.lblCls || "dg-sub";
    arrow(p, x1, y1, x2, y2, { cls, sw: opts.sw ?? 1.3, head: 6, both: true });
    if (opts.ticks) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const px = (-dy / len) * 5;
      const py = (dx / len) * 5;
      line(p, x1 - px, y1 - py, x1 + px, y1 + py, { cls, sw: 1.1 });
      line(p, x2 - px, y2 - py, x2 + px, y2 + py, { cls, sw: 1.1 });
    }
    if (label) {
      const mx = (x1 + x2) / 2 + (opts.ox ?? 0);
      const my = (y1 + y2) / 2 + (opts.oy ?? -7);
      txt(p, mx, my, label, { cls: lblCls, anchor: opts.anchor || "middle", size: opts.size });
    }
  }

  function axes(p, ox, oy, xEnd, yEnd, opts = {}) {
    const xStart = opts.xStart ?? ox;
    const yStart = opts.yStart ?? oy;
    arrow(p, xStart, oy, xEnd, oy, { cls: "dg-ink", sw: 1.5, head: 6.5 });
    arrow(p, ox, yStart, ox, yEnd, { cls: "dg-ink", sw: 1.5, head: 6.5 });
    if (opts.xLabel) {
      txt(p, opts.xLblX ?? xEnd, opts.xLblY ?? (oy + 16), opts.xLabel, {
        anchor: opts.xAnchor || "end", cls: "dg-lbl", size: opts.size ?? 12,
      });
    }
    if (opts.yLabel) {
      txt(p, opts.yLblX ?? (ox - 6), opts.yLblY ?? (yEnd + 2), opts.yLabel, {
        anchor: opts.yAnchor || "end", cls: "dg-lbl", size: opts.size ?? 12,
      });
    }
  }

  function plotCurve(p, fn, x0, x1, steps, mapX, mapY, opts = {}) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const y = fn(x);
      if (Number.isFinite(y)) pts.push([mapX(x), mapY(y)]);
    }
    if (!pts.length) return null;
    const d = pts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${r1(px)} ${r1(py)}`).join(" ");
    if (opts.fillBaseY !== undefined) {
      const first = pts[0];
      const last = pts[pts.length - 1];
      const areaD = `${d} L${r1(last[0])} ${r1(opts.fillBaseY)} L${r1(first[0])} ${r1(opts.fillBaseY)} Z`;
      path(p, areaD, { cls: opts.fillCls || "dg-accent-soft", opacity: opts.fillOpacity ?? 0.65 });
    }
    return path(p, d, {
      cls: opts.cls || "dg-accent",
      sw: opts.sw ?? 2.2,
      dash: opts.dash,
      opacity: opts.opacity,
    });
  }

  function nodeDot(p, x, y, filled = true, cls) {
    if (filled) {
      return circle(p, x, y, 3.2, { cls: cls || "dg-ink-fill" });
    }
    return circle(p, x, y, 3.5, { cls: cls || "dg-node-open" });
  }

  function badge(p, x, y, w, h, label, opts = {}) {
    rect(p, x, y, w, h, { cls: opts.cls || "dg-box", rx: opts.rx ?? 6, sw: opts.sw ?? 1.5, dash: opts.dash });
    const lines = Array.isArray(label) ? label : [label];
    const dy = opts.dy ?? 14;
    const startY = y + h / 2 - ((lines.length - 1) * dy) / 2 + 4;
    txt(p, x + w / 2, startY, lines, { cls: opts.lblCls || "dg-lbl", size: opts.size ?? 12, dy });
  }

  function hatchRect(p, x, y, w, h, step = 7) {
    const g = el("g", { class: "dg-grid" }, p);
    for (let d = -h; d < w + h; d += step) {
      const x1 = Math.max(x, x + d);
      const y1 = y + Math.max(0, -d);
      const x2 = Math.min(x + w, x + d + h);
      const y2 = y + Math.min(h, w - d);
      if (x2 > x1 && y2 > y1) line(g, x1, y1, x2, y2, { cls: "dg-grid", sw: 1 });
    }
  }

  // ---------- Electrical & Mechanical Symbols ----------
  function resistorH(p, x1, x2, y, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const sw = opts.sw ?? 1.8;
    const amp = opts.amp ?? 6.5;
    const seg = (x2 - x1) / 8;
    const pts = [
      [x1, y], [x1 + seg * 1, y],
      [x1 + seg * 1.5, y - amp], [x1 + seg * 2.5, y + amp],
      [x1 + seg * 3.5, y - amp], [x1 + seg * 4.5, y + amp],
      [x1 + seg * 5.5, y - amp], [x1 + seg * 6.5, y + amp],
      [x1 + seg * 7, y], [x2, y],
    ];
    const d = pts.map(([x, yy], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(yy)}`).join(" ");
    return path(p, d, { cls, sw });
  }

  function resistorV(p, x, y1, y2, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const sw = opts.sw ?? 1.8;
    const amp = opts.amp ?? 6.5;
    const seg = (y2 - y1) / 8;
    const pts = [
      [x, y1], [x, y1 + seg * 1],
      [x - amp, y1 + seg * 1.5], [x + amp, y1 + seg * 2.5],
      [x - amp, y1 + seg * 3.5], [x + amp, y1 + seg * 4.5],
      [x - amp, y1 + seg * 5.5], [x + amp, y1 + seg * 6.5],
      [x, y1 + seg * 7], [x, y2],
    ];
    const d = pts.map(([xx, yy], i) => `${i === 0 ? "M" : "L"}${r1(xx)} ${r1(yy)}`).join(" ");
    return path(p, d, { cls, sw });
  }

  function inductorH(p, x1, x2, y, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const sw = opts.sw ?? 1.8;
    const pad = (x2 - x1) * 0.12;
    const inner = x2 - x1 - 2 * pad;
    const loop = inner / 4;
    const r = loop / 2;
    let d = `M${r1(x1)} ${r1(y)} L${r1(x1 + pad)} ${r1(y)}`;
    for (let i = 0; i < 4; i++) {
      const nx = x1 + pad + (i + 1) * loop;
      d += ` A${r1(r)} ${r1(r * 1.15)} 0 0 1 ${r1(nx)} ${r1(y)}`;
    }
    d += ` L${r1(x2)} ${r1(y)}`;
    return path(p, d, { cls, sw });
  }

  function inductorV(p, x, y1, y2, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const sw = opts.sw ?? 1.8;
    const pad = (y2 - y1) * 0.12;
    const inner = y2 - y1 - 2 * pad;
    const loop = inner / 4;
    const r = loop / 2;
    let d = `M${r1(x)} ${r1(y1)} L${r1(x)} ${r1(y1 + pad)}`;
    for (let i = 0; i < 4; i++) {
      const ny = y1 + pad + (i + 1) * loop;
      d += ` A${r1(r * 1.15)} ${r1(r)} 0 0 1 ${r1(x)} ${r1(ny)}`;
    }
    d += ` L${r1(x)} ${r1(y2)}`;
    return path(p, d, { cls, sw });
  }

  function capacitorV(p, x, y1, y2, opts = {}) {
    const cls = opts.cls || "dg-ink";
    const sw = opts.sw ?? 1.8;
    const mid = (y1 + y2) / 2;
    const gap = opts.gap ?? 4;
    const hw = opts.hw ?? 11;
    line(p, x, y1, x, mid - gap, { cls, sw });
    line(p, x - hw, mid - gap, x + hw, mid - gap, { cls, sw: sw + 0.4 });
    line(p, x - hw, mid + gap, x + hw, mid + gap, { cls, sw: sw + 0.4 });
    line(p, x, mid + gap, x, y2, { cls, sw });
  }

  function sourceCircle(p, cx, cy, r, kind = "dc", opts = {}) {
    circle(p, cx, cy, r, { cls: opts.cls || "dg-box", sw: 1.7 });
    if (kind === "dc") {
      txt(p, cx, cy - r * 0.22, "+", { cls: "dg-lbl", size: 12 });
      txt(p, cx, cy + r * 0.62, "−", { cls: "dg-lbl", size: 12 });
    } else if (kind === "ac") {
      const a = r * 0.5;
      path(p, `M${r1(cx - a)} ${r1(cy)} Q${r1(cx - a / 2)} ${r1(cy - a)} ${r1(cx)} ${r1(cy)} T${r1(cx + a)} ${r1(cy)}`, {
        cls: "dg-ink", sw: 1.6,
      });
    } else if (kind === "curr") {
      arrow(p, cx, cy + r * 0.58, cx, cy - r * 0.58, { cls: "dg-ink", sw: 1.6, head: 6 });
    }
  }

  function ground(p, x, y, cls = "dg-ink") {
    line(p, x, y, x, y + 7, { cls, sw: 1.6 });
    line(p, x - 10, y + 7, x + 10, y + 7, { cls, sw: 1.7 });
    line(p, x - 6.5, y + 11, x + 6.5, y + 11, { cls, sw: 1.5 });
    line(p, x - 3, y + 15, x + 3, y + 15, { cls, sw: 1.4 });
  }

  function opampTri(p, x, cy, w, h) {
    poly(p, [[x, cy - h / 2], [x, cy + h / 2], [x + w, cy]], { cls: "dg-box", sw: 1.7 });
    txt(p, x + 9, cy - h * 0.16, "−", { cls: "dg-lbl", size: 13 });
    txt(p, x + 9, cy + h * 0.30, "+", { cls: "dg-lbl", size: 13 });
  }

  function pinSupport(p, x, y) {
    poly(p, [[x, y], [x - 9, y + 14], [x + 9, y + 14]], { cls: "dg-box", sw: 1.5 });
    line(p, x - 13, y + 14, x + 13, y + 14, { cls: "dg-ink", sw: 1.6 });
  }

  function rollerSupport(p, x, y) {
    poly(p, [[x, y], [x - 8, y + 10], [x + 8, y + 10]], { cls: "dg-box", sw: 1.5 });
    circle(p, x - 4, y + 13, 2.5, { cls: "dg-box", sw: 1.3 });
    circle(p, x + 4, y + 13, 2.5, { cls: "dg-box", sw: 1.3 });
    line(p, x - 13, y + 16, x + 13, y + 16, { cls: "dg-ink", sw: 1.6 });
  }

  function gateSymbol(p, kind, x, y, w, h) {
    const cy = y + h / 2;
    const isInv = kind === "NOT" || kind === "NAND" || kind === "NOR";
    const bodyW = isInv ? w - 8 : w;
    if (kind === "AND" || kind === "NAND") {
      const r = h / 2;
      const straight = Math.max(4, bodyW - r);
      path(p, `M${r1(x)} ${r1(y)} L${r1(x + straight)} ${r1(y)} A${r1(r)} ${r1(r)} 0 0 1 ${r1(x + straight)} ${r1(y + h)} L${r1(x)} ${r1(y + h)} Z`, {
        cls: "dg-box", sw: 1.7,
      });
    } else if (kind === "OR" || kind === "NOR" || kind === "XOR") {
      const ox = kind === "XOR" ? x + 5 : x;
      const bw = kind === "XOR" ? bodyW - 5 : bodyW;
      if (kind === "XOR") {
        path(p, `M${r1(x)} ${r1(y)} Q${r1(x + 9)} ${r1(cy)} ${r1(x)} ${r1(y + h)}`, { cls: "dg-ink", sw: 1.7 });
      }
      path(p, `M${r1(ox)} ${r1(y)} Q${r1(ox + bw * 0.6)} ${r1(y)} ${r1(ox + bw)} ${r1(cy)} Q${r1(ox + bw * 0.6)} ${r1(y + h)} ${r1(ox)} ${r1(y + h)} Q${r1(ox + 9)} ${r1(cy)} ${r1(ox)} ${r1(y)} Z`, {
        cls: "dg-box", sw: 1.7,
      });
    } else if (kind === "NOT") {
      poly(p, [[x, y], [x, y + h], [x + bodyW, cy]], { cls: "dg-box", sw: 1.7 });
    }
    if (isInv) {
      circle(p, x + bodyW + 4, cy, 4, { cls: "dg-node-open", sw: 1.6 });
    }
  }

  // ==========================================================================
  // REGISTRY OF ALL 69 CANONICAL ENGINEERING & MATH DIAGRAMS
  // ==========================================================================
  const REGISTRY = {

    // ------------------------------------------------------------------------
    // EE-01: ELECTROMAGNETICS (4)
    // ------------------------------------------------------------------------
    "emag-right-hand-solenoid": {
      title: "Right-Hand Rule & Solenoid Magnetic Field",
      caption: "Curled fingers trace magnetic field B around a wire (left) and point from South to North inside a solenoid coil (right).",
      aria: "Two-part electromagnetics diagram: left shows a straight vertical wire carrying current I upward with concentric counter-clockwise magnetic field rings B; right shows a helical solenoid with uniform internal field lines pointing from S pole to N pole.",
      w: 520, h: 240,
      draw(svg) {
        // Left panel: Straight wire
        rect(svg, 12, 12, 198, 216, { cls: "dg-panel", rx: 8 });
        txt(svg, 111, 31, "Straight Wire (Right-Hand Rule)", { cls: "dg-head", size: 12 });
        line(svg, 111, 188, 111, 52, { cls: "dg-ink", sw: 2.6 });
        arrow(svg, 111, 90, 111, 52, { cls: "dg-warn", sw: 2.6, head: 8 });
        txt(svg, 124, 62, "I (thumb)", { cls: "dg-lbl-warn", anchor: "start" });
        // Concentric B field ellipses
        [28, 52].forEach((rx, idx) => {
          const ry = rx * 0.34;
          ellipse(svg, 111, 130, rx, ry, { cls: "dg-accent", sw: 1.8 });
          // Directional arrowhead on front bottom arc pointing right (CCW from above)
          arrowHead(svg, 111 + rx * 0.45, 130 + ry * 0.89, -0.18, 6.5, "dg-accent-fill");
          if (idx === 1) {
            arrowHead(svg, 111 - rx * 0.45, 130 - ry * 0.89, Math.PI - 0.18, 6.5, "dg-accent-fill");
          }
        });
        txt(svg, 165, 152, "B (fingers)", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        txt(svg, 111, 194, "B = μ₀I / (2πr)", { cls: "dg-lbl", size: 12 });
        txt(svg, 111, 212, "Decreases as 1/r from wire", { cls: "dg-sub", size: 11 });

        // Right panel: Solenoid
        rect(svg, 224, 12, 284, 216, { cls: "dg-panel", rx: 8 });
        txt(svg, 366, 31, "Solenoid Core & Field Lines", { cls: "dg-head", size: 12 });
        // Core body
        rect(svg, 284, 88, 164, 52, { cls: "dg-box-accent", rx: 6, sw: 1.2, opacity: 0.45 });
        // External looping flux lines
        path(svg, "M452 104 C495 104, 495 52, 366 52 C237 52, 237 104, 280 104", { cls: "dg-accent", sw: 1.4, dash: "4 3" });
        arrowHead(svg, 362, 52, Math.PI, 6, "dg-accent-fill");
        path(svg, "M452 124 C495 124, 495 176, 366 176 C237 176, 237 124, 280 124", { cls: "dg-accent", sw: 1.4, dash: "4 3" });
        arrowHead(svg, 362, 176, Math.PI, 6, "dg-accent-fill");
        // Internal uniform B arrows (S -> N)
        arrow(svg, 276, 104, 456, 104, { cls: "dg-accent", sw: 1.8, head: 6.5 });
        arrow(svg, 276, 114, 456, 114, { cls: "dg-accent", sw: 1.8, head: 6.5 });
        arrow(svg, 276, 124, 456, 124, { cls: "dg-accent", sw: 1.8, head: 6.5 });
        // Helical coil loops
        for (let i = 0; i < 6; i++) {
          const cx = 296 + i * 26;
          path(svg, `M${cx} 82 C${cx + 8} 82, ${cx + 12} 146, ${cx + 4} 146`, { cls: "dg-warn", sw: 2.3 });
          path(svg, `M${cx} 82 C${cx - 6} 82, ${cx - 8} 92, ${cx - 6} 98`, { cls: "dg-warn", sw: 1.5, opacity: 0.7 });
        }
        // Leads + I arrows
        line(svg, 290, 146, 290, 168, { cls: "dg-warn", sw: 2 });
        line(svg, 434, 146, 434, 168, { cls: "dg-warn", sw: 2 });
        arrow(svg, 290, 168, 290, 150, { cls: "dg-warn", sw: 1.8, head: 6 });
        txt(svg, 278, 165, "I", { cls: "dg-lbl-warn", anchor: "end" });
        // Poles
        txt(svg, 260, 118, "S", { cls: "dg-head", size: 14 });
        txt(svg, 472, 118, "N", { cls: "dg-lbl-accent", size: 14 });
        txt(svg, 366, 198, "Uniform inside: B = μ₀μᵣ(N/L)I", { cls: "dg-lbl", size: 12 });
        txt(svg, 366, 215, "N turns over length L", { cls: "dg-sub", size: 11 });
      },
    },

    "emag-bh-hysteresis": {
      title: "Magnetic B-H Hysteresis Loop",
      caption: "Flux density B lags magnetizing force H; the enclosed loop area represents hysteresis energy lost per AC cycle.",
      aria: "B-H hysteresis loop plotted on horizontal H and vertical B axes, showing the dashed virgin magnetization curve from origin to saturation +Bsat, retentivity +Br on the B axis, coercivity -Hc on the H axis, and shaded loop area representing hysteresis loss per cycle.",
      w: 520, h: 250,
      draw(svg) {
        const cx = 210, cy = 128;
        // Axes
        axes(svg, cx, cy, 378, 22, { xStart: 42, yStart: 232, xLabel: "H (A·t/m)", yLabel: "B (T)", xLblX: 378, xLblY: 146, yLblX: 202, yLblY: 28 });
        // Loop fill and upper/lower sigmoid branches
        const upper = [], lower = [];
        for (let i = 0; i <= 50; i++) {
          const u = -1 + (2 * i) / 50; // -1 to 1
          const hVal = u * 120;
          const bUp = 82 * Math.tanh(2.4 * (u + 0.28));
          const bLo = 82 * Math.tanh(2.4 * (u - 0.28));
          upper.push([cx + hVal, cy - bUp]);
          lower.push([cx + hVal, cy - bLo]);
        }
        const loopPts = [...upper, ...lower.slice().reverse()];
        const loopD = loopPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" ") + " Z";
        path(svg, loopD, { cls: "dg-accent-soft", opacity: 0.65 });
        path(svg, upper.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-accent", sw: 2.3 });
        path(svg, lower.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-accent", sw: 2.3 });
        // Virgin curve (origin -> +Bsat)
        plotCurve(svg, (u) => 82 * Math.tanh(2.6 * u), 0, 1, 24, (u) => cx + u * 120, (b) => cy - b, {
          cls: "dg-muted-stroke", sw: 1.5, dash: "4 3",
        });
        // Direction arrows along loop
        arrowHead(svg, cx + 22, cy - 82 * Math.tanh(2.4 * (22 / 120 + 0.28)), Math.PI + 0.28, 6.5, "dg-accent-fill");
        arrowHead(svg, cx - 22, cy - 82 * Math.tanh(2.4 * (-22 / 120 - 0.28)), 0.28, 6.5, "dg-accent-fill");
        // Key dots
        const brY = cy - 82 * Math.tanh(2.4 * 0.28);
        const hcX = cx - 0.28 * 120;
        const satX = cx + 120, satY = cy - 82 * Math.tanh(2.4 * 1.28);
        nodeDot(svg, cx, brY, true, "dg-warn-fill");
        nodeDot(svg, hcX, cy, true, "dg-bad-fill");
        nodeDot(svg, satX, satY, true, "dg-accent-fill");
        // Labels
        txt(svg, cx + 10, brY - 4, "+Bᵣ (Retentivity)", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        txt(svg, hcX - 8, cy - 10, "−H꜀", { cls: "dg-lbl-bad", anchor: "end", size: 12 });
        txt(svg, hcX - 8, cy + 16, "(Coercivity)", { cls: "dg-sub", anchor: "end", size: 11 });
        txt(svg, satX + 6, satY + 4, "+Bₛₐₜ", { cls: "dg-lbl-accent", anchor: "start", size: 12 });
        txt(svg, cx + 56, cy - 28, "Virgin", { cls: "dg-sub", anchor: "start", size: 11 });

        // Right callout box
        rect(svg, 386, 48, 122, 152, { cls: "dg-panel", rx: 8 });
        txt(svg, 447, 70, "Key Takeaways", { cls: "dg-head", size: 12 });
        txt(svg, 447, 94, ["Loop Area =", "Loss / cycle"], { cls: "dg-lbl-accent", size: 11.5, dy: 15 });
        txt(svg, 447, 132, ["Narrow loop:", "Transformer steel", "(low loss)"], { cls: "dg-sub", size: 11, dy: 14 });
        txt(svg, 447, 178, ["Wide loop:", "Permanent magnet"], { cls: "dg-sub", size: 11, dy: 14 });
      },
    },

    "emag-capacitor-dielectric": {
      title: "Parallel-Plate Capacitor with Dielectric",
      caption: "Polarized dipoles inside the dielectric oppose the external electric field E₀, lowering net field E and boosting capacitance by εᵣ.",
      aria: "Cross-section of a parallel-plate capacitor with top +Q plate and bottom -Q plate separated by distance d, containing a dielectric slab with aligned dipoles producing an opposing polarization field Ep against external field E0.",
      w: 520, h: 240,
      draw(svg) {
        // Plates
        rect(svg, 68, 42, 232, 14, { cls: "dg-box-warn", rx: 2 });
        rect(svg, 68, 182, 232, 14, { cls: "dg-box-accent", rx: 2 });
        txt(svg, 184, 34, "Top Plate (+Q, Area A)", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 184, 214, "Bottom Plate (−Q, Area A)", { cls: "dg-lbl-accent", size: 12 });
        // Plus/minus charges on inner edges
        for (let i = 0; i < 6; i++) {
          const x = 90 + i * 38;
          txt(svg, x, 53, "+", { cls: "dg-lbl-warn", size: 12 });
          txt(svg, x, 193, "−", { cls: "dg-lbl-accent", size: 12 });
        }
        // Dielectric slab
        rect(svg, 80, 68, 208, 102, { cls: "dg-box-gap", rx: 5, sw: 1.4 });
        txt(svg, 184, 123, "Dielectric (εᵣ > 1)", { cls: "dg-lbl-gap", size: 12 });
        // Dipole ovals inside slab
        [108, 158, 210, 260].forEach((x) => {
          ellipse(svg, x, 90, 9, 13, { cls: "dg-box", sw: 1.2 });
          txt(svg, x, 86, "−", { cls: "dg-lbl-accent", size: 11 });
          txt(svg, x, 99, "+", { cls: "dg-lbl-warn", size: 11 });
          ellipse(svg, x, 148, 9, 13, { cls: "dg-box", sw: 1.2 });
          txt(svg, x, 144, "−", { cls: "dg-lbl-accent", size: 11 });
          txt(svg, x, 157, "+", { cls: "dg-lbl-warn", size: 11 });
        });
        // E0 arrow (down) and Ep arrow (up)
        arrow(svg, 38, 66, 38, 174, { cls: "dg-warn", sw: 2 });
        txt(svg, 25, 123, "E₀", { cls: "dg-lbl-warn", anchor: "end", size: 12.5 });
        dimArrow(svg, 314, 56, 314, 182, "d", { ticks: true, ox: 12, oy: 4, anchor: "start", lblCls: "dg-lbl" });

        // Right summary box
        rect(svg, 344, 34, 164, 172, { cls: "dg-panel", rx: 8 });
        txt(svg, 426, 56, "Dielectric Effects", { cls: "dg-head", size: 12 });
        txt(svg, 426, 84, "C = ε₀ εᵣ A / d", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 426, 110, ["Dipoles oppose E₀,", "so E = E₀ / εᵣ"], { cls: "dg-sub", size: 11.5, dy: 15 });
        txt(svg, 426, 152, ["Same V → holds", "εᵣ × more charge Q"], { cls: "dg-lbl", size: 11.5, dy: 15 });
        txt(svg, 426, 192, "E = V / d (V/m)", { cls: "dg-sub", size: 11.5 });
      },
    },

    "emag-magnetic-circuit": {
      title: "Magnetic Core with Air Gap & Electric Analogy",
      caption: "Coil MMF (F = NI) drives flux Φ around the core and air gap, analogous to a voltage source driving current through series resistors.",
      aria: "Left shows a rectangular ferromagnetic C-core with an air gap lg on the right leg, an N-turn coil carrying current I on the left leg, and circulating flux Phi. Right shows the equivalent series reluctance circuit with MMF source NI, core reluctance Rc, and air-gap reluctance Rg.",
      w: 520, h: 240,
      draw(svg) {
        // Left: C-core with air gap
        rect(svg, 14, 14, 240, 212, { cls: "dg-panel", rx: 8 });
        txt(svg, 134, 33, "Physical Magnetic Core", { cls: "dg-head", size: 12 });
        // Outer core path minus air gap
        path(svg, "M58 56 H210 V106 H184 V80 H84 V168 H184 V142 H210 V192 H58 Z", { cls: "dg-box", sw: 1.8 });
        // Mean flux path dashed centerline
        path(svg, "M71 68 H197 V180 H71 Z", { cls: "dg-accent", sw: 1.5, dash: "5 3" });
        arrowHead(svg, 140, 68, 0, 6.5, "dg-accent-fill");
        arrowHead(svg, 130, 180, Math.PI, 6.5, "dg-accent-fill");
        txt(svg, 134, 62, "Φ", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 134, 128, "Mean path l꜀", { cls: "dg-sub", size: 11.5 });
        // Coil on left leg
        for (let i = 0; i < 5; i++) {
          const yy = 94 + i * 14;
          line(svg, 50, yy, 90, yy + 5, { cls: "dg-warn", sw: 2.4 });
        }
        txt(svg, 34, 128, ["N turns", "I"], { cls: "dg-lbl-warn", size: 11.5, dy: 14 });
        // Air gap highlight
        rect(svg, 184, 106, 26, 36, { cls: "dg-warn-soft", opacity: 0.7 });
        dimArrow(svg, 219, 106, 219, 142, "l_g", { ticks: true, ox: 12, oy: 4, anchor: "start", lblCls: "dg-lbl-warn" });
        txt(svg, 134, 212, "Most reluctance sits in the air gap!", { cls: "dg-sub", size: 11 });

        // Right: Electric-circuit analogy
        rect(svg, 268, 14, 238, 212, { cls: "dg-panel", rx: 8 });
        txt(svg, 387, 33, "Series Reluctance Analogy", { cls: "dg-head", size: 12 });
        // Circuit loop
        sourceCircle(svg, 310, 114, 18, "dc");
        txt(svg, 310, 146, "F = NI", { cls: "dg-lbl-warn", size: 12 });
        line(svg, 310, 96, 310, 64, { cls: "dg-ink", sw: 1.7 });
        line(svg, 310, 64, 360, 64, { cls: "dg-ink", sw: 1.7 });
        arrow(svg, 326, 56, 352, 56, { cls: "dg-accent", sw: 1.8, head: 6 });
        txt(svg, 339, 50, "Φ", { cls: "dg-lbl-accent", size: 12 });
        resistorH(svg, 360, 442, 64, { cls: "dg-ink" });
        txt(svg, 401, 51, "ℜ꜀ (core)", { cls: "dg-lbl", size: 11.5 });
        line(svg, 442, 64, 466, 64, { cls: "dg-ink", sw: 1.7 });
        line(svg, 466, 64, 466, 86, { cls: "dg-ink", sw: 1.7 });
        resistorV(svg, 466, 86, 144, { cls: "dg-warn" });
        txt(svg, 449, 118, "ℜ_g", { cls: "dg-lbl-warn", anchor: "end", size: 12 });
        line(svg, 466, 144, 466, 166, { cls: "dg-ink", sw: 1.7 });
        line(svg, 466, 166, 310, 166, { cls: "dg-ink", sw: 1.7 });
        line(svg, 310, 166, 310, 132, { cls: "dg-ink", sw: 1.7 });
        txt(svg, 387, 192, "Φ = NI / (ℜ꜀ + ℜ_g)", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 387, 211, "Analogy: F↔V, Φ↔I, ℜ=l/(μA)↔R", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // EE-02-05: CIRCUITS (5)
    // ------------------------------------------------------------------------
    "ckt-thevenin-norton": {
      title: "Thévenin & Norton Equivalent Conversion",
      caption: "Any linear two-terminal network simplifies to a series voltage source (Thévenin) or a parallel current source (Norton) with identical resistance.",
      aria: "Side-by-side schematics showing a Thevenin equivalent (Vth in series with Rth connected to terminals a and b and load RL) converting via a double-headed arrow to a Norton equivalent (IN in parallel with RN connected to terminals a and b and load RL).",
      w: 520, h: 235,
      draw(svg) {
        // Left: Thevenin
        rect(svg, 12, 14, 196, 178, { cls: "dg-panel", rx: 8 });
        txt(svg, 110, 33, "Thévenin Equivalent", { cls: "dg-head", size: 12 });
        sourceCircle(svg, 48, 112, 16, "dc");
        txt(svg, 26, 116, "Vₜₕ", { cls: "dg-lbl-accent", anchor: "end", size: 11.5 });
        line(svg, 48, 96, 48, 66, { cls: "dg-ink" });
        line(svg, 48, 66, 68, 66, { cls: "dg-ink" });
        resistorH(svg, 68, 134, 66, { cls: "dg-ink" });
        txt(svg, 101, 54, "Rₜₕ", { cls: "dg-lbl", size: 12 });
        line(svg, 134, 66, 152, 66, { cls: "dg-ink" });
        line(svg, 48, 128, 48, 162, { cls: "dg-ink" });
        line(svg, 48, 162, 152, 162, { cls: "dg-ink" });
        // Terminals a, b + Load RL
        line(svg, 152, 66, 182, 66, { cls: "dg-accent" });
        resistorV(svg, 182, 66, 162, { cls: "dg-accent" });
        line(svg, 152, 162, 182, 162, { cls: "dg-accent" });
        nodeDot(svg, 152, 66, false);
        nodeDot(svg, 152, 162, false);
        txt(svg, 152, 56, "a", { cls: "dg-sub", size: 11.5 });
        txt(svg, 152, 178, "b", { cls: "dg-sub", size: 11.5 });
        txt(svg, 196, 118, "R_L", { cls: "dg-lbl-accent", size: 11.5 });

        // Center conversion
        arrow(svg, 218, 96, 302, 96, { cls: "dg-warn", sw: 2, head: 7, both: true });
        txt(svg, 260, 74, "I_N = Vₜₕ / Rₜₕ", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 260, 118, "Vₜₕ = I_N R_N", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 260, 136, "Rₜₕ = R_N", { cls: "dg-lbl", size: 11.5 });

        // Right: Norton
        rect(svg, 312, 14, 196, 178, { cls: "dg-panel", rx: 8 });
        txt(svg, 410, 33, "Norton Equivalent", { cls: "dg-head", size: 12 });
        sourceCircle(svg, 348, 114, 16, "curr");
        txt(svg, 326, 118, "I_N", { cls: "dg-lbl-accent", anchor: "end", size: 11.5 });
        line(svg, 348, 98, 348, 66, { cls: "dg-ink" });
        line(svg, 348, 66, 446, 66, { cls: "dg-ink" });
        line(svg, 348, 130, 348, 162, { cls: "dg-ink" });
        line(svg, 348, 162, 446, 162, { cls: "dg-ink" });
        resistorV(svg, 404, 66, 162, { cls: "dg-ink" });
        nodeDot(svg, 404, 66, true);
        nodeDot(svg, 404, 162, true);
        txt(svg, 391, 118, "R_N", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        line(svg, 446, 66, 480, 66, { cls: "dg-accent" });
        resistorV(svg, 480, 66, 162, { cls: "dg-accent" });
        line(svg, 446, 162, 480, 162, { cls: "dg-accent" });
        nodeDot(svg, 446, 66, false);
        nodeDot(svg, 446, 162, false);
        txt(svg, 446, 56, "a", { cls: "dg-sub", size: 11.5 });
        txt(svg, 446, 178, "b", { cls: "dg-sub", size: 11.5 });
        txt(svg, 495, 118, "R_L", { cls: "dg-lbl-accent", size: 11.5 });

        // Bottom rule strip
        txt(svg, 260, 215, "Maximum Power Transfer: R_L = Rₜₕ   (AC: Z_L = Zₜₕ*)", { cls: "dg-lbl-good", size: 12 });
      },
    },

    "ckt-power-triangle": {
      title: "AC Power Triangle & Power Factor Correction",
      caption: "Real power P, reactive power Q, and apparent power S form a right triangle; adding shunt capacitors Q꜀ shrinks Q and lowers S.",
      aria: "Two AC power triangles: left shows real power P horizontal, inductive reactive power +Q vertical, apparent power S hypotenuse, and power factor angle theta; right shows capacitor reactive power QC pointing downward to reduce Q1 to Q2 and improve power factor from cos theta1 to cos theta2.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Standard power triangle
        rect(svg, 12, 12, 232, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 128, 32, "Inductive Power Triangle", { cls: "dg-head", size: 12 });
        const x0 = 36, y0 = 186, x1 = 198, y1 = 76;
        poly(svg, [[x0, y0], [x1, y0], [x1, y1]], { cls: "dg-accent-soft", opacity: 0.55 });
        arrow(svg, x0, y0, x1, y0, { cls: "dg-good", sw: 2.2 });
        arrow(svg, x1, y0, x1, y1, { cls: "dg-warn", sw: 2.2 });
        arrow(svg, x0, y0, x1, y1, { cls: "dg-accent", sw: 2.4 });
        // Right angle mark
        path(svg, `M${x1 - 12} ${y0} V${y0 - 12} H${x1}`, { cls: "dg-ink", sw: 1.2 });
        // Angle arc
        path(svg, `M${x0 + 36} ${y0} A36 36 0 0 0 ${r1(x0 + 30)} ${r1(y0 - 20)}`, { cls: "dg-ink", sw: 1.4 });
        txt(svg, x0 + 48, y0 - 7, "θ", { cls: "dg-lbl", size: 12.5 });
        txt(svg, (x0 + x1) / 2, y0 + 18, "P = S cos θ (kW)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, x1 + 8, (y0 + y1) / 2 + 4, ["+Q", "(kVAR)"], { cls: "dg-lbl-warn", anchor: "start", size: 11.5, dy: 14 });
        txt(svg, 102, 118, "S (kVA)", { cls: "dg-lbl-accent", anchor: "end", size: 12 });
        txt(svg, 128, 222, "S² = P² + Q²  |  PF = cos θ = P / S", { cls: "dg-sub", size: 11 });

        // Right: PF Correction
        rect(svg, 258, 12, 250, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 383, 32, "Power Factor Correction (+Cap)", { cls: "dg-head", size: 12 });
        const ax = 280, ay = 186, bx = 434, by1 = 68, by2 = 132;
        poly(svg, [[ax, ay], [bx, ay], [bx, by2]], { cls: "dg-good-soft", opacity: 0.6 });
        line(svg, ax, ay, bx, ay, { cls: "dg-good", sw: 2.2 });
        line(svg, ax, ay, bx, by1, { cls: "dg-muted-stroke", sw: 1.8, dash: "5 3" });
        arrow(svg, ax, ay, bx, by2, { cls: "dg-accent", sw: 2.4 });
        line(svg, bx, ay, bx, by2, { cls: "dg-ink", sw: 1.6 });
        arrow(svg, bx + 12, by1, bx + 12, by2, { cls: "dg-warn", sw: 2.2, head: 7 });
        line(svg, bx, by1, bx + 16, by1, { cls: "dg-muted-stroke", sw: 1, dash: "3 2" });
        line(svg, bx, by2, bx + 16, by2, { cls: "dg-muted-stroke", sw: 1, dash: "3 2" });
        txt(svg, bx + 20, (by1 + by2) / 2 + 4, "Q꜀", { cls: "dg-lbl-warn", anchor: "start", size: 12 });
        txt(svg, bx + 10, (ay + by2) / 2 + 4, "Q₂", { cls: "dg-lbl", anchor: "start", size: 11.5 });
        txt(svg, 350, 108, "S₁ (old)", { cls: "dg-sub", anchor: "end", size: 11.5 });
        txt(svg, 376, 152, "S₂ (new)", { cls: "dg-lbl-accent", anchor: "end", size: 11.5 });
        txt(svg, 356, ay + 16, "P (unchanged)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 383, 222, "Q꜀ = P(tan θ₁ − tan θ₂)", { cls: "dg-lbl-warn", size: 11.5 });
      },
    },

    "ckt-rc-rl-transient": {
      title: "First-Order RC & RL Transient Response",
      caption: "After one time constant τ, a charging circuit reaches 63.2% of its target while a decaying circuit drops to 36.8%; steady state arrives by 5τ.",
      aria: "Two side-by-side exponential curves: left shows charging response 1 minus e to the negative t over tau reaching 63.2% at 1 tau and 99.3% at 5 tau with initial slope intersecting 100% at 1 tau; right shows decay e to the negative t over tau dropping to 36.8% at 1 tau.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Growth 1 - e^(-t/tau)
        rect(svg, 12, 12, 242, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 133, 30, "Growth: 1 − e^(−t/τ)", { cls: "dg-head", size: 12 });
        const ox1 = 44, oy1 = 182, w1 = 186, h1 = 122;
        axes(svg, ox1, oy1, ox1 + w1 + 12, oy1 - h1 - 14, { xLabel: "t", yLabel: "V, I", xLblX: ox1 + w1 + 12, xLblY: oy1 + 15, yLblX: ox1 - 6, yLblY: oy1 - h1 - 10 });
        const mx1 = (t) => ox1 + (t / 5.4) * w1;
        const my1 = (v) => oy1 - v * h1;
        // Final asymptote
        line(svg, ox1, my1(1), mx1(5.4), my1(1), { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });
        txt(svg, ox1 - 5, my1(1) + 4, "100%", { cls: "dg-sub", anchor: "end", size: 10.5 });
        // Initial tangent hits 100% at t = 1 tau
        line(svg, ox1, oy1, mx1(1), my1(1), { cls: "dg-warn", sw: 1.3, dash: "3 3" });
        // Curve
        plotCurve(svg, (t) => 1 - Math.exp(-t), 0, 5.3, 50, mx1, my1, { cls: "dg-accent", sw: 2.3 });
        // 1 tau & 5 tau markers
        const y1t = 1 - Math.exp(-1);
        line(svg, mx1(1), oy1, mx1(1), my1(y1t), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        line(svg, ox1, my1(y1t), mx1(1), my1(y1t), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        nodeDot(svg, mx1(1), my1(y1t), true, "dg-accent-fill");
        txt(svg, mx1(1), oy1 + 14, "1τ", { cls: "dg-lbl", size: 11 });
        txt(svg, mx1(1) + 6, my1(y1t) + 12, "63.2%", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        line(svg, mx1(5), oy1, mx1(5), my1(0.993), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        nodeDot(svg, mx1(5), my1(0.993), true, "dg-good-fill");
        txt(svg, mx1(5), oy1 + 14, "5τ", { cls: "dg-lbl", size: 11 });
        txt(svg, mx1(5) - 6, my1(0.993) + 17, "99.3%", { cls: "dg-lbl-good", anchor: "end", size: 11 });
        txt(svg, 133, 218, "RC: τ = R·C   |   RL: τ = L / R", { cls: "dg-lbl", size: 11.5 });

        // Right: Decay e^(-t/tau)
        rect(svg, 266, 12, 242, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 387, 30, "Decay: e^(−t/τ)", { cls: "dg-head", size: 12 });
        const ox2 = 298, oy2 = 182;
        axes(svg, ox2, oy2, ox2 + w1 + 12, oy2 - h1 - 14, { xLabel: "t", yLabel: "V, I", xLblX: ox2 + w1 + 12, xLblY: oy2 + 15, yLblX: ox2 - 6, yLblY: oy2 - h1 - 10 });
        const mx2 = (t) => ox2 + (t / 5.4) * w1;
        const my2 = (v) => oy2 - v * h1;
        txt(svg, ox2 - 5, my2(1) + 4, "V₀", { cls: "dg-sub", anchor: "end", size: 11 });
        plotCurve(svg, (t) => Math.exp(-t), 0, 5.3, 50, mx2, my2, { cls: "dg-warn", sw: 2.3 });
        const yd = Math.exp(-1);
        line(svg, mx2(1), oy2, mx2(1), my2(yd), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        line(svg, ox2, my2(yd), mx2(1), my2(yd), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        nodeDot(svg, mx2(1), my2(yd), true, "dg-warn-fill");
        txt(svg, mx2(1), oy2 + 14, "1τ", { cls: "dg-lbl", size: 11 });
        txt(svg, mx2(1) + 8, my2(yd) - 4, "36.8%", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        nodeDot(svg, mx2(5), my2(0.007), true, "dg-good-fill");
        txt(svg, mx2(5), oy2 + 14, "5τ", { cls: "dg-lbl", size: 11 });
        txt(svg, mx2(5) - 6, oy2 - 12, "0.7%", { cls: "dg-lbl-good", anchor: "end", size: 11 });
        txt(svg, 387, 218, "x(t) = x(∞) + [x(0) − x(∞)]e^(−t/τ)", { cls: "dg-sub", size: 11 });
      },
    },

    "ckt-rlc-resonance": {
      title: "Series RLC Resonance & Half-Power Bandwidth",
      caption: "Current peaks at f₀ where X_L = X_C; half-power points at 0.707 I_max define bandwidth BW = f₂ − f₁ = f₀ / Q.",
      aria: "Frequency response curve of current I versus frequency f for a series RLC circuit, showing a sharp high-Q peak at resonant frequency f0, a broader dashed low-Q curve, a horizontal 0.707 Imax line intersecting at f1 and f2 with bandwidth BW marked, and capacitive and inductive regions labeled on left and right.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 56, oy = 198, xEnd = 492, yEnd = 24;
        axes(svg, ox, oy, xEnd, yEnd, { xLabel: "Frequency f", yLabel: "I(f)", xLblX: 492, xLblY: 215, yLblX: 48, yLblY: 30 });
        const mx = (u) => ox + ((u - 0.3) / 1.7) * 414; // u = f/f0 in [0.3, 2.0]
        const my = (v) => oy - v * 148;
        const resp = (u, Q) => 1 / Math.hypot(1, Q * (u - 1 / u));
        // Low Q curve (dashed)
        plotCurve(svg, (u) => resp(u, 1.5), 0.34, 1.95, 70, mx, my, { cls: "dg-muted-stroke", sw: 1.7, dash: "5 4" });
        // High Q curve (solid)
        plotCurve(svg, (u) => resp(u, 4.5), 0.34, 1.95, 90, mx, my, { cls: "dg-accent", sw: 2.4, fillBaseY: oy, fillCls: "dg-accent-soft", fillOpacity: 0.4 });
        // f0 vertical line
        const xf0 = mx(1);
        line(svg, xf0, oy, xf0, my(1), { cls: "dg-accent", sw: 1.3, dash: "4 3" });
        nodeDot(svg, xf0, my(1), true, "dg-accent-fill");
        txt(svg, xf0, my(1) - 10, "I_max = V / R  (Z = R)", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, xf0, oy + 16, "f₀", { cls: "dg-lbl-accent", size: 12.5 });

        // Half-power 0.707 line for Q = 4.5: f1, f2 = sqrt(1 + 1/(4Q^2)) +/- 1/(2Q)
        const Q = 4.5;
        const root = Math.sqrt(1 + 1 / (4 * Q * Q));
        const u1 = root - 1 / (2 * Q);
        const u2 = root + 1 / (2 * Q);
        const y707 = my(0.707);
        line(svg, ox, y707, mx(u2) + 20, y707, { cls: "dg-warn", sw: 1.3, dash: "3 3" });
        txt(svg, ox - 6, y707 + 4, "0.707", { cls: "dg-lbl-warn", anchor: "end", size: 11 });
        line(svg, mx(u1), oy, mx(u1), y707, { cls: "dg-warn", sw: 1.1, dash: "3 2" });
        line(svg, mx(u2), oy, mx(u2), y707, { cls: "dg-warn", sw: 1.1, dash: "3 2" });
        nodeDot(svg, mx(u1), y707, true, "dg-warn-fill");
        nodeDot(svg, mx(u2), y707, true, "dg-warn-fill");
        txt(svg, mx(u1) - 4, oy + 16, "f₁", { cls: "dg-lbl-warn", anchor: "end", size: 11.5 });
        txt(svg, mx(u2) + 4, oy + 16, "f₂", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        dimArrow(svg, mx(u1), y707 - 16, mx(u2), y707 - 16, "BW = f₀/Q", { cls: "dg-warn", lblCls: "dg-lbl-warn", oy: -7 });

        // Regions & curve labels
        txt(svg, 134, 152, ["Capacitive", "(X꜀ > X_L)"], { cls: "dg-sub", size: 11.5, dy: 14 });
        txt(svg, 396, 148, ["Inductive", "(X_L > X꜀)"], { cls: "dg-sub", size: 11.5, dy: 14 });
        txt(svg, 360, 88, "Low Q (wider)", { cls: "dg-sub", anchor: "start", size: 11 });
        txt(svg, 260, 236, "f₀ = 1 / (2π√LC)   |   Half-power (−3 dB): P = ½ P_max", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "ckt-three-phase-wye-delta": {
      title: "Balanced Three-Phase Wye (Y) vs Delta (Δ)",
      caption: "Wye multiplies voltage by √3 with equal currents; Delta multiplies current by √3 with equal voltages; both share P = √3 V_L I_L cos θ.",
      aria: "Left shows a three-phase Wye connection with neutral node N and phase legs A, B, C noting VL equals square root of 3 times Vphi and IL equals Iphi. Right shows a Delta triangle between terminals A, B, C noting VL equals Vphi and IL equals square root of 3 times Iphi.",
      w: 520, h: 250,
      draw(svg) {
        // Left: Wye (Y)
        rect(svg, 12, 12, 240, 196, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 29, "Wye (Y) Connection", { cls: "dg-head", size: 12 });
        const nx = 132, ny = 112;
        const pa = [132, 56], pb = [82, 142], pc = [182, 142];
        [pa, pb, pc].forEach(([tx, ty]) => {
          line(svg, nx, ny, tx, ty, { cls: "dg-accent", sw: 2.2 });
          nodeDot(svg, tx, ty, true, "dg-ink-fill");
        });
        nodeDot(svg, nx, ny, false);
        txt(svg, nx + 11, ny + 4, "N", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, pa[0] + 13, pa[1] + 4, "A", { cls: "dg-lbl", size: 12 });
        txt(svg, pb[0] - 12, pb[1] + 5, "B", { cls: "dg-lbl", size: 12 });
        txt(svg, pc[0] + 12, pc[1] + 5, "C", { cls: "dg-lbl", size: 12 });
        // Dimension VL vs Vphi
        line(svg, pb[0], pb[1] + 11, pc[0], pc[1] + 11, { cls: "dg-muted-stroke", sw: 1.2, dash: "3 2" });
        txt(svg, 132, 173, "V_L = √3 · V_φ  (leads 30°)", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 191, "I_L = I_φ", { cls: "dg-lbl", size: 12 });

        // Right: Delta
        rect(svg, 268, 12, 240, 196, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 29, "Delta (Δ) Connection", { cls: "dg-head", size: 12 });
        const da = [388, 56], db = [332, 142], dc = [444, 142];
        poly(svg, [da, db, dc], { cls: "dg-warn-soft", opacity: 0.4 });
        line(svg, da[0], da[1], db[0], db[1], { cls: "dg-warn", sw: 2.2 });
        line(svg, db[0], db[1], dc[0], dc[1], { cls: "dg-warn", sw: 2.2 });
        line(svg, dc[0], dc[1], da[0], da[1], { cls: "dg-warn", sw: 2.2 });
        [da, db, dc].forEach(([tx, ty]) => nodeDot(svg, tx, ty, true, "dg-ink-fill"));
        txt(svg, da[0] + 14, da[1] + 4, "A", { cls: "dg-lbl", size: 12 });
        txt(svg, db[0] - 12, db[1] + 5, "B", { cls: "dg-lbl", size: 12 });
        txt(svg, dc[0] + 12, dc[1] + 5, "C", { cls: "dg-lbl", size: 12 });
        txt(svg, 388, 173, "I_L = √3 · I_φ  (lags 30°)", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 388, 191, "V_L = V_φ", { cls: "dg-lbl", size: 12 });

        // Bottom unified formula
        rect(svg, 32, 215, 456, 26, { cls: "dg-box-good", rx: 6, sw: 1.2 });
        txt(svg, 260, 232, "Balanced 3-Phase Power (both Y & Δ):  P = √3 V_L I_L cos θ", { cls: "dg-lbl-good", size: 12 });
      },
    },

    // ------------------------------------------------------------------------
    // EE-06-07: ELECTRICAL MACHINES (4)
    // ------------------------------------------------------------------------
    "mach-dc-circuits": {
      title: "DC Shunt Generator vs DC Shunt Motor",
      caption: "In a generator, armature current leaves the armature so Vₜ = Eₐ − IₐRₐ; in a motor, current enters so E_b = Vₜ − IₐRₐ.",
      aria: "Two side-by-side DC shunt machine circuits: left is a DC shunt generator with Ia splitting into load current IL and shunt field current If, giving Vt = Ea - IaRa; right is a DC shunt motor where supply current IL splits into Ia and If, giving back-EMF Eb = Vt - IaRa.",
      w: 520, h: 250,
      draw(svg) {
        const drawShunt = (ox, title, isGen) => {
          rect(svg, ox, 12, 242, 224, { cls: "dg-panel", rx: 8 });
          txt(svg, ox + 121, 31, title, { cls: "dg-head", size: 12 });
          const ax = ox + 52, fx = ox + 136, tx = ox + 206;
          // Top & bottom rails
          line(svg, ax, 56, tx, 56, { cls: "dg-ink", sw: 1.7 });
          line(svg, ax, 174, tx, 174, { cls: "dg-ink", sw: 1.7 });
          // Armature branch: Ra + armature circle
          resistorV(svg, ax, 56, 98, { cls: "dg-ink" });
          txt(svg, ax - 11, 80, "Rₐ", { cls: "dg-sub", anchor: "end", size: 11 });
          circle(svg, ax, 126, 17, { cls: isGen ? "dg-box-good" : "dg-box-accent", sw: 1.8 });
          txt(svg, ax, 130, isGen ? "Eₐ" : "E_b", { cls: isGen ? "dg-lbl-good" : "dg-lbl-accent", size: 12 });
          // Brushes
          rect(svg, ax - 5, 105, 10, 4, { cls: "dg-ink-fill" });
          rect(svg, ax - 5, 143, 10, 4, { cls: "dg-ink-fill" });
          line(svg, ax, 143, ax, 174, { cls: "dg-ink", sw: 1.7 });
          // Shunt field branch
          resistorV(svg, fx, 68, 162, { cls: "dg-ink" });
          line(svg, fx, 56, fx, 68, { cls: "dg-ink", sw: 1.7 });
          line(svg, fx, 162, fx, 174, { cls: "dg-ink", sw: 1.7 });
          nodeDot(svg, fx, 56, true);
          nodeDot(svg, fx, 174, true);
          txt(svg, fx + 12, 118, "R_f", { cls: "dg-sub", anchor: "start", size: 11.5 });
          // Field current If arrow (always downward)
          arrow(svg, fx - 12, 74, fx - 12, 98, { cls: "dg-muted-stroke", sw: 1.4, head: 5.5 });
          txt(svg, fx - 16, 90, "I_f", { cls: "dg-sub", anchor: "end", size: 11 });
          // Terminals + / -
          nodeDot(svg, tx, 56, false);
          nodeDot(svg, tx, 174, false);
          txt(svg, tx + 11, 60, "+", { cls: "dg-lbl", size: 12 });
          txt(svg, tx + 11, 178, "−", { cls: "dg-lbl", size: 12 });
          txt(svg, tx + 6, 118, "Vₜ", { cls: "dg-lbl", size: 12 });

          // Current arrows contrasting Gen vs Motor
          if (isGen) {
            arrow(svg, ax + 14, 48, ax + 48, 48, { cls: "dg-good", sw: 1.9, head: 6.5 });
            txt(svg, ax + 31, 44, "Iₐ", { cls: "dg-lbl-good", size: 11.5 });
            arrow(svg, fx + 16, 48, fx + 52, 48, { cls: "dg-warn", sw: 1.9, head: 6.5 });
            txt(svg, fx + 34, 44, "I_L", { cls: "dg-lbl-warn", size: 11.5 });
            txt(svg, ox + 121, 198, "Iₐ = I_L + I_f", { cls: "dg-lbl-good", size: 12 });
            txt(svg, ox + 121, 218, "Vₜ = Eₐ − IₐRₐ  (Eₐ > Vₜ)", { cls: "dg-lbl", size: 11.5 });
          } else {
            arrow(svg, ax + 48, 48, ax + 14, 48, { cls: "dg-accent", sw: 1.9, head: 6.5 });
            txt(svg, ax + 31, 44, "Iₐ", { cls: "dg-lbl-accent", size: 11.5 });
            arrow(svg, fx + 52, 48, fx + 16, 48, { cls: "dg-warn", sw: 1.9, head: 6.5 });
            txt(svg, fx + 34, 44, "I_L", { cls: "dg-lbl-warn", size: 11.5 });
            txt(svg, ox + 121, 198, "I_L = Iₐ + I_f", { cls: "dg-lbl-accent", size: 12 });
            txt(svg, ox + 121, 218, "E_b = Vₜ − IₐRₐ  (E_b < Vₜ)", { cls: "dg-lbl", size: 11.5 });
          }
        };
        drawShunt(12, "DC Shunt Generator", true);
        drawShunt(266, "DC Shunt Motor", false);
      },
    },

    "mach-transformer-equiv": {
      title: "Transformer Equivalent Circuit (Referred to Primary)",
      caption: "Shunt elements R꜀ and jX_m model core loss and magnetizing current; series R_eq1 and jX_eq1 combine both windings via turns ratio a = N₁/N₂.",
      aria: "Transformer approximate equivalent circuit referred to primary: input voltage V1 and current I1 feed a parallel core-loss resistor Rc and magnetizing inductor jXm, followed by series equivalent resistor Req1 and leakage reactance jXeq1 carrying I2 prime to output terminals V2 prime equals a times V2.",
      w: 520, h: 240,
      draw(svg) {
        // Top and bottom rails
        const topY = 66, botY = 176;
        line(svg, 56, topY, 240, topY, { cls: "dg-ink", sw: 1.8 });
        line(svg, 412, topY, 456, topY, { cls: "dg-ink", sw: 1.8 });
        line(svg, 56, botY, 456, botY, { cls: "dg-ink", sw: 1.8 });

        // Primary terminals
        nodeDot(svg, 56, topY, false);
        nodeDot(svg, 56, botY, false);
        txt(svg, 36, 72, "+", { cls: "dg-lbl" });
        txt(svg, 36, 180, "−", { cls: "dg-lbl" });
        txt(svg, 36, 126, "V₁", { cls: "dg-lbl-accent", size: 13 });
        arrow(svg, 70, 56, 108, 56, { cls: "dg-accent", sw: 1.9, head: 6.5 });
        txt(svg, 89, 49, "I₁", { cls: "dg-lbl-accent", size: 12 });

        // Shunt magnetizing branch (Rc || jXm)
        const rcX = 132, xmX = 194;
        line(svg, rcX, topY, rcX, 88, { cls: "dg-ink", sw: 1.6 });
        resistorV(svg, rcX, 88, 152, { cls: "dg-warn" });
        line(svg, rcX, 152, rcX, botY, { cls: "dg-ink", sw: 1.6 });
        txt(svg, rcX - 14, 124, "R꜀", { cls: "dg-lbl-warn", anchor: "end", size: 12 });

        line(svg, xmX, topY, xmX, 88, { cls: "dg-ink", sw: 1.6 });
        inductorV(svg, xmX, 88, 152, { cls: "dg-warn" });
        line(svg, xmX, 152, xmX, botY, { cls: "dg-ink", sw: 1.6 });
        txt(svg, xmX + 14, 124, "jX_m", { cls: "dg-lbl-warn", anchor: "start", size: 12 });

        nodeDot(svg, rcX, topY, true);
        nodeDot(svg, xmX, topY, true);
        nodeDot(svg, rcX, botY, true);
        nodeDot(svg, xmX, botY, true);
        txt(svg, 163, 195, "No-load / Open-circuit branch (I₀)", { cls: "dg-sub", size: 11 });

        // Series impedance Req1 + jXeq1
        resistorH(svg, 240, 316, topY, { cls: "dg-accent", sw: 1.9 });
        line(svg, 316, topY, 332, topY, { cls: "dg-accent", sw: 1.9 });
        inductorH(svg, 332, 412, topY, { cls: "dg-accent", sw: 1.9 });
        txt(svg, 278, 48, "R_eq1", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 372, 48, "jX_eq1", { cls: "dg-lbl-accent", size: 12 });
        arrow(svg, 418, 56, 448, 56, { cls: "dg-good", sw: 1.8, head: 6 });
        txt(svg, 433, 47, "I₂'", { cls: "dg-lbl-good", size: 12 });

        // Secondary referred terminals
        nodeDot(svg, 456, topY, false);
        nodeDot(svg, 456, botY, false);
        txt(svg, 476, 118, "V₂'", { cls: "dg-lbl-good", size: 13 });
        txt(svg, 476, 134, "= aV₂", { cls: "dg-sub", size: 11.5 });

        // Bottom formulas
        txt(svg, 260, 224, "a = N₁/N₂   |   R_eq1 = R₁ + a²R₂   |   X_eq1 = X₁ + a²X₂   |   I₂' = I₂/a", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "mach-induction-torque-slip": {
      title: "3-Phase Induction Motor Torque–Speed / Slip Curve",
      caption: "Normal operation sits on the steep stable slope near synchronous speed nₛ; adding rotor resistance shifts s_max left without changing peak torque T_max.",
      aria: "Induction motor torque versus rotor speed n and slip s curve, showing starting torque Tstart at s=1, breakdown peak torque Tmax at smax, full-load operating point TFL in the stable region near synchronous speed ns (s=0), and a dashed curve for higher rotor resistance R2.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 58, oy = 194, w = 396, h = 140;
        axes(svg, ox, oy, ox + w + 28, oy - h - 24, { xLabel: "Speed n", yLabel: "Torque T", xLblX: ox + w + 28, xLblY: oy - 7, yLblX: ox + 6, yLblY: 42, yAnchor: "start" });
        // Top slip axis label bar
        line(svg, ox, 26, ox + w, 26, { cls: "dg-muted-stroke", sw: 1.1 });
        txt(svg, ox, 19, "s = 1 (Locked)", { cls: "dg-sub", anchor: "start", size: 11 });
        txt(svg, ox + w, 19, "s = 0 (n = nₛ)", { cls: "dg-sub", anchor: "end", size: 11 });

        const mx = (nFrac) => ox + nFrac * w; // n/ns from 0 to 1
        // Exact Thevenin torque shape: T(s) = k * (R2/s) / ((Rth + R2/s)^2 + Xtot^2)
        const torqueFn = (nFrac, r2) => {
          const s = Math.max(0.0005, 1 - nFrac);
          const rth = 0.08, xtot = 0.65;
          const denom = (rth + r2 / s) ** 2 + xtot ** 2;
          const raw = (r2 / s) / denom;
          // normalize so peak at r2=0.14 is ~0.92
          const peak = 1 / (2 * (rth + Math.hypot(rth, xtot)));
          return (raw / peak) * 0.92;
        };
        const my = (t) => oy - t * h;

        // Shaded stable operating zone (s from 0 to smax ~ 0.21)
        const smax1 = 0.14 / Math.hypot(0.08, 0.65); // ~0.214
        rect(svg, mx(1 - smax1), oy - h - 4, w * smax1, h + 4, { cls: "dg-good-soft", opacity: 0.48 });

        // Higher R2 dashed curve (same Tmax, higher Tstart!)
        plotCurve(svg, (u) => torqueFn(u, 0.36), 0, 1, 90, mx, my, { cls: "dg-warn", sw: 1.8, dash: "5 4" });
        // Normal R2 solid curve
        plotCurve(svg, (u) => torqueFn(u, 0.14), 0, 1, 100, mx, my, { cls: "dg-accent", sw: 2.5 });

        // Key points on normal curve
        const tStart = torqueFn(0, 0.14);
        const nMax = 1 - smax1;
        const tMax = torqueFn(nMax, 0.14);
        const nFL = 0.95;
        const tFL = torqueFn(nFL, 0.14);

        nodeDot(svg, mx(0), my(tStart), true, "dg-accent-fill");
        txt(svg, mx(0) + 8, my(tStart) + 14, "T_start", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });

        nodeDot(svg, mx(nMax), my(tMax), true, "dg-accent-fill");
        line(svg, mx(nMax), oy, mx(nMax), my(tMax), { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        txt(svg, mx(nMax), my(tMax) - 9, "T_max (Breakdown)", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, mx(nMax), oy + 15, "s_max", { cls: "dg-sub", size: 11 });

        nodeDot(svg, mx(nFL), my(tFL), true, "dg-good-fill");
        txt(svg, mx(nFL) - 10, my(tFL) + 4, "T_FL", { cls: "dg-lbl-good", anchor: "end", size: 11.5 });
        txt(svg, mx(1), oy + 15, "nₛ", { cls: "dg-lbl", size: 12 });

        // Labels for high R2 and stable region
        txt(svg, 178, 80, ["Higher R₂' (wound rotor):", "Higher T_start, same T_max"], { cls: "dg-lbl-warn", size: 11, dy: 14 });
        txt(svg, mx(0.89), 178, "Stable", { cls: "dg-lbl-good", size: 11 });
        txt(svg, 260, 234, "nₛ = 120f / P   |   s = (nₛ − n) / nₛ   |   T_max independent of R₂'", { cls: "dg-sub", size: 11 });
      },
    },

    "mach-sync-phasor": {
      title: "Synchronous Generator Phasor Diagram (Lagging PF)",
      caption: "Internal EMF Eₐ leads terminal voltage Vₜ by torque angle δ; over-excitation (larger Eₐ) supplies lagging reactive power +Q to the grid.",
      aria: "Phasor diagram for a lagging power factor synchronous generator showing horizontal reference phasor Vt, lagging current Ia at angle minus theta, small voltage drop IaRa parallel to Ia, perpendicular drop jIaXs leading Ia by 90 degrees, and internal EMF Ea at torque angle delta above Vt.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 54, oy = 178;
        // Horizontal reference axis
        line(svg, ox - 12, oy, 330, oy, { cls: "dg-grid", sw: 1.1, dash: "4 3" });
        // Vt phasor
        const vtX = ox + 178, vtY = oy;
        arrow(svg, ox, oy, vtX, vtY, { cls: "dg-ink", sw: 2.3, head: 7.5 });
        txt(svg, ox + 132, oy + 18, "Vₜ ∠0° (Ref)", { cls: "dg-lbl", size: 12 });

        // Lagging Ia at -28 deg
        const theta = (28 * Math.PI) / 180;
        const iaLen = 104;
        const iaX = ox + iaLen * Math.cos(theta);
        const iaY = oy + iaLen * Math.sin(theta);
        arrow(svg, ox, oy, iaX, iaY, { cls: "dg-good", sw: 2.1, head: 7 });
        txt(svg, iaX + 8, iaY + 4, "Iₐ (lagging)", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        // theta arc
        path(svg, `M${ox + 44} ${oy} A44 44 0 0 1 ${r1(ox + 44 * Math.cos(theta))} ${r1(oy + 44 * Math.sin(theta))}`, { cls: "dg-good", sw: 1.4 });
        txt(svg, ox + 55, oy + 15, "θ", { cls: "dg-lbl-good", size: 12 });

        // Ia*Ra parallel to Ia (small)
        const raLen = 24;
        const rEndX = vtX + raLen * Math.cos(theta);
        const rEndY = vtY + raLen * Math.sin(theta);
        arrow(svg, vtX, vtY, rEndX, rEndY, { cls: "dg-muted-stroke", sw: 1.8, head: 5.5 });
        txt(svg, rEndX + 8, rEndY + 6, "IₐRₐ", { cls: "dg-sub", anchor: "start", size: 11 });

        // j*Ia*Xs perpendicular to Ia (angle = -theta + 90 deg -> up-right: angle = 90 - 28 = 62 deg above horizontal!)
        const xsLen = 138;
        const eaX = rEndX + xsLen * Math.sin(theta);
        const eaY = rEndY - xsLen * Math.cos(theta);
        arrow(svg, rEndX, rEndY, eaX, eaY, { cls: "dg-warn", sw: 2.1, head: 7 });
        txt(svg, (rEndX + eaX) / 2 + 12, (rEndY + eaY) / 2 + 4, "j Iₐ Xₛ", { cls: "dg-lbl-warn", anchor: "start", size: 12 });

        // Ea phasor from origin to (eaX, eaY)
        arrow(svg, ox, oy, eaX, eaY, { cls: "dg-accent", sw: 2.5, head: 8 });
        txt(svg, (ox + eaX) / 2 - 12, (oy + eaY) / 2 - 12, "Eₐ ∠δ", { cls: "dg-lbl-accent", anchor: "end", size: 12.5 });

        // delta arc
        const delta = Math.atan2(oy - eaY, eaX - ox);
        path(svg, `M${ox + 58} ${oy} A58 58 0 0 0 ${r1(ox + 58 * Math.cos(delta))} ${r1(oy - 58 * Math.sin(delta))}`, { cls: "dg-accent", sw: 1.5 });
        txt(svg, ox + 68, oy - 12, "δ", { cls: "dg-lbl-accent", size: 12.5 });

        // Right summary card
        rect(svg, 344, 24, 164, 200, { cls: "dg-panel", rx: 8 });
        txt(svg, 426, 46, "Excitation & Power", { cls: "dg-head", size: 12 });
        txt(svg, 426, 72, "Eₐ = Vₜ + Iₐ(Rₐ + jXₛ)", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 426, 102, ["Real Power (3φ):", "P = (3 Vₜ Eₐ / Xₛ) sin δ"], { cls: "dg-lbl", size: 11.5, dy: 15 });
        txt(svg, 426, 144, ["Over-excited:", "Eₐ cos δ > Vₜ → +Q"], { cls: "dg-lbl-warn", size: 11, dy: 14 });
        txt(svg, 426, 186, ["Pull-out limit:", "δ = 90° (max P)"], { cls: "dg-sub", size: 11, dy: 14 });
      },
    },

    // ------------------------------------------------------------------------
    // EE-08-09: POWER SYSTEMS & PROTECTION (4)
    // ------------------------------------------------------------------------
    "pwr-per-unit-zones": {
      title: "Per-Unit Base Voltage Zones Across Transformers",
      caption: "One system-wide S_base applies everywhere, while V_base steps at each transformer turns ratio to set Z_base = V_base² / S_base in every zone.",
      aria: "Single-line power system split into three shaded zones: Zone 1 generator at 13.8 kV, transformer T1 stepping 13.8 to 138 kV into Zone 2 transmission line at 138 kV, and transformer T2 stepping 138 to 13.8 kV into Zone 3 motor load at 13.8 kV, all sharing one constant Sbase.",
      w: 520, h: 235,
      draw(svg) {
        // Banner
        rect(svg, 16, 12, 488, 28, { cls: "dg-box-accent", rx: 6, sw: 1.2 });
        txt(svg, 260, 30, "Single Common S_base (e.g., 100 MVA) Across ALL Zones", { cls: "dg-lbl-accent", size: 12 });

        // Three Zone panels
        rect(svg, 16, 48, 146, 144, { cls: "dg-panel", rx: 6 });
        rect(svg, 186, 48, 148, 144, { cls: "dg-box-warn", rx: 6, sw: 1.1, opacity: 0.45 });
        rect(svg, 358, 48, 146, 144, { cls: "dg-panel", rx: 6 });

        txt(svg, 89, 68, "Zone 1: Gen", { cls: "dg-head", size: 11.5 });
        txt(svg, 260, 68, "Zone 2: Line", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 431, 68, "Zone 3: Motor", { cls: "dg-head", size: 11.5 });

        // One-line diagram at y = 114
        const y = 114;
        // Generator
        circle(svg, 64, y, 16, { cls: "dg-box", sw: 1.8 });
        txt(svg, 64, y + 4, "G", { cls: "dg-head", size: 13 });
        line(svg, 80, y, 152, y, { cls: "dg-ink", sw: 2 });
        // Bus 1
        line(svg, 124, y - 16, 124, y + 16, { cls: "dg-ink", sw: 3 });

        // Transformer T1 (overlapping circles at 164, 184)
        circle(svg, 164, y, 13, { cls: "dg-box", sw: 1.7 });
        circle(svg, 184, y, 13, { cls: "dg-box", sw: 1.7 });
        txt(svg, 174, y - 19, "T₁", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 174, y + 29, "13.8/138", { cls: "dg-sub", size: 10.5 });

        // Transmission line
        line(svg, 197, y, 323, y, { cls: "dg-warn", sw: 2.3 });
        line(svg, 214, y - 16, 214, y + 16, { cls: "dg-ink", sw: 3 });
        line(svg, 306, y - 16, 306, y + 16, { cls: "dg-ink", sw: 3 });
        txt(svg, 260, y - 10, "Z_line", { cls: "dg-lbl-warn", size: 11.5 });

        // Transformer T2 (at 336, 356)
        circle(svg, 336, y, 13, { cls: "dg-box", sw: 1.7 });
        circle(svg, 356, y, 13, { cls: "dg-box", sw: 1.7 });
        txt(svg, 346, y - 19, "T₂", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 346, y + 29, "138/13.8", { cls: "dg-sub", size: 10.5 });

        // Motor
        line(svg, 369, y, 440, y, { cls: "dg-ink", sw: 2 });
        line(svg, 396, y - 16, 396, y + 16, { cls: "dg-ink", sw: 3 });
        circle(svg, 456, y, 16, { cls: "dg-box", sw: 1.8 });
        txt(svg, 456, y + 4, "M", { cls: "dg-head", size: 13 });

        // Base labels inside zones
        txt(svg, 89, 164, "V_B1 = 13.8 kV", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 89, 181, "Z_B1 = V_B1²/S_B", { cls: "dg-sub", size: 10.5 });
        txt(svg, 260, 164, "V_B2 = 138 kV", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 260, 181, "Z_B2 = 100 × Z_B1", { cls: "dg-sub", size: 10.5 });
        txt(svg, 431, 164, "V_B3 = 13.8 kV", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 431, 181, "Z_B3 = V_B3²/S_B", { cls: "dg-sub", size: 10.5 });

        // Change-of-base formula
        txt(svg, 260, 217, "Base change:  Z_pu,new = Z_pu,old · (V_old / V_new)² · (S_new / S_old)", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "pwr-tline-nominal-pi": {
      title: "Medium Transmission Line — Nominal-Π Model",
      caption: "Series impedance Z = R + jX_L connects sending and receiving ends, while total shunt admittance Y is split into Y/2 at each end.",
      aria: "Nominal Pi transmission line equivalent circuit showing sending voltage Vs and current Is on the left, series impedance block Z = R + jXL across the top, two shunt admittance branches Y/2 to neutral at both ends, and receiving voltage Vr and current Ir on the right, with ABCD constants listed below.",
      w: 520, h: 235,
      draw(svg) {
        const topY = 70, botY = 166;
        // Rails
        line(svg, 68, topY, 198, topY, { cls: "dg-ink", sw: 1.9 });
        line(svg, 322, topY, 452, topY, { cls: "dg-ink", sw: 1.9 });
        line(svg, 68, botY, 452, botY, { cls: "dg-ink", sw: 1.9 });

        // Series impedance box Z
        badge(svg, 198, 52, 124, 36, "Z = R + jX_L", { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 5 });

        // Shunt Y/2 branches
        [136, 384].forEach((sx, idx) => {
          line(svg, sx, topY, sx, 92, { cls: "dg-ink", sw: 1.7 });
          capacitorV(svg, sx, 92, 146, { cls: "dg-warn", sw: 1.8 });
          line(svg, sx, 146, sx, botY, { cls: "dg-ink", sw: 1.7 });
          nodeDot(svg, sx, topY, true);
          nodeDot(svg, sx, botY, true);
          txt(svg, idx === 0 ? sx - 16 : sx + 16, 123, "Y / 2", {
            cls: "dg-lbl-warn", anchor: idx === 0 ? "end" : "start", size: 12,
          });
        });

        // Sending & Receiving terminals & arrows
        nodeDot(svg, 68, topY, false);
        nodeDot(svg, 68, botY, false);
        txt(svg, 42, 122, "V_S", { cls: "dg-lbl-accent", size: 13 });
        txt(svg, 48, 76, "+", { cls: "dg-lbl" });
        txt(svg, 48, 170, "−", { cls: "dg-lbl" });
        arrow(svg, 80, 58, 118, 58, { cls: "dg-accent", sw: 1.9, head: 6.5 });
        txt(svg, 99, 50, "I_S", { cls: "dg-lbl-accent", size: 12 });

        nodeDot(svg, 452, topY, false);
        nodeDot(svg, 452, botY, false);
        txt(svg, 478, 122, "V_R", { cls: "dg-lbl-good", size: 13 });
        txt(svg, 472, 76, "+", { cls: "dg-lbl" });
        txt(svg, 472, 170, "−", { cls: "dg-lbl" });
        arrow(svg, 404, 58, 442, 58, { cls: "dg-good", sw: 1.9, head: 6.5 });
        txt(svg, 423, 50, "I_R", { cls: "dg-lbl-good", size: 12 });

        txt(svg, 260, 124, "Shunt charging: Y = jωC", { cls: "dg-sub", size: 11.5 });
        // Bottom ABCD constants box
        rect(svg, 26, 188, 468, 36, { cls: "dg-panel", rx: 7 });
        txt(svg, 260, 210, "A = D = 1 + YZ/2   |   B = Z   |   C = Y(1 + YZ/4)   |   AD − BC = 1", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "pwr-symmetrical-components": {
      title: "Fortescue Symmetrical Components (Positive, Negative, Zero)",
      caption: "Any unbalanced 3-phase phasor set decomposes into balanced positive (a-b-c), reversed negative (a-c-b), and in-phase zero sequences.",
      aria: "Three symmetrical component phasor panels: left shows Positive Sequence Va1, Vb1, Vc1 spaced 120 degrees in a-b-c order; center shows Negative Sequence Va2, Vc2, Vb2 in reversed a-c-b order; right shows Zero Sequence Va0, Vb0, Vc0 as three parallel in-phase vectors.",
      w: 520, h: 245,
      draw(svg) {
        const drawTriad = (cx, cy, title, sub, angles, labels, colorCls) => {
          rect(svg, cx - 76, 14, 152, 186, { cls: "dg-panel", rx: 8 });
          txt(svg, cx, 33, title, { cls: "dg-head", size: 12 });
          txt(svg, cx, 49, sub, { cls: "dg-sub", size: 11 });
          const r = 46;
          angles.forEach((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const ex = cx + r * Math.cos(rad);
            const ey = cy - r * Math.sin(rad);
            arrow(svg, cx, cy, ex, ey, { cls: colorCls, sw: 2.1, head: 6.5 });
            const lx = cx + (r + 14) * Math.cos(rad);
            const ly = cy - (r + 14) * Math.sin(rad) + 4;
            txt(svg, lx, ly, labels[idx], { cls: colorCls.replace("dg-", "dg-lbl-"), size: 11.5 });
          });
          nodeDot(svg, cx, cy, true);
        };
        drawTriad(92, 124, "Positive Seq (1)", "Balanced a-b-c", [90, 210, 330], ["Vₐ₁", "V_b1", "V꜀₁"], "dg-accent");
        drawTriad(260, 124, "Negative Seq (2)", "Reversed a-c-b", [90, 330, 210], ["Vₐ₂", "V_b2", "V꜀₂"], "dg-warn");

        // Zero sequence: three parallel in-phase vectors
        rect(svg, 352, 14, 156, 186, { cls: "dg-panel", rx: 8 });
        txt(svg, 430, 33, "Zero Seq (0)", { cls: "dg-head", size: 12 });
        txt(svg, 430, 49, "In-phase (0° shift)", { cls: "dg-sub", size: 11 });
        [394, 430, 466].forEach((x, idx) => {
          arrow(svg, x, 158, x, 86, { cls: "dg-good", sw: 2.2, head: 6.5 });
          txt(svg, x, 174, ["Vₐ₀", "V_b0", "V꜀₀"][idx], { cls: "dg-lbl-good", size: 11.5 });
        });

        txt(svg, 260, 224, "Vₐ = Vₐ₀ + Vₐ₁ + Vₐ₂   |   Operator a = 1∠120°,  1 + a + a² = 0", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "pwr-relay-tcc": {
      title: "Overcurrent Relay Coordination (TCC Curves)",
      caption: "The upstream backup relay sits above the downstream primary relay by a Coordination Time Interval (CTI ≈ 0.3–0.4 s) at maximum fault current.",
      aria: "Log-log time-current characteristic plot showing fault current on the horizontal axis and relay operating time on the vertical axis, with downstream primary relay R1 below upstream backup relay R2 and a vertical dashed line at Ifault marking the coordination time interval CTI between t1 and t2.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 64, oy = 198, w = 414, h = 158;
        axes(svg, ox, oy, ox + w + 18, oy - h - 18, {
          xLabel: "Fault Current I (log)", yLabel: "Time t (s)",
          xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 28, yAnchor: "start",
        });
        // Subtle log grid lines
        [0.2, 0.4, 0.6, 0.8].forEach((f) => {
          line(svg, ox + w * f, oy, ox + w * f, oy - h, { cls: "dg-grid", sw: 0.9, dash: "3 4" });
          line(svg, ox, oy - h * f, ox + w, oy - h * f, { cls: "dg-grid", sw: 0.9, dash: "3 4" });
        });
        const mx = (u) => ox + u * w;
        const my = (v) => oy - v * h;
        // Inverse-time curves (log-like smooth decay)
        const r1Fn = (u) => 0.14 + 0.68 * Math.exp(-3.4 * (u - 0.12));
        const r2Fn = (u) => 0.34 + 0.64 * Math.exp(-2.8 * (u - 0.18));

        // Primary relay R1 with instantaneous drop (50) at u = 0.78
        plotCurve(svg, r1Fn, 0.12, 0.78, 50, mx, my, { cls: "dg-accent", sw: 2.5 });
        line(svg, mx(0.78), my(r1Fn(0.78)), mx(0.78), my(0.06), { cls: "dg-accent", sw: 2.3 });
        line(svg, mx(0.78), my(0.06), mx(0.95), my(0.06), { cls: "dg-accent", sw: 2.3 });
        txt(svg, mx(0.84), my(0.06) - 8, "Inst. (50)", { cls: "dg-lbl-accent", size: 11 });

        // Backup relay R2
        plotCurve(svg, r2Fn, 0.18, 0.94, 55, mx, my, { cls: "dg-warn", sw: 2.4, dash: "6 3" });

        // Vertical fault current line Ifault at u = 0.56
        const uf = 0.56;
        const y1 = my(r1Fn(uf));
        const y2 = my(r2Fn(uf));
        line(svg, mx(uf), oy, mx(uf), y2 - 12, { cls: "dg-bad", sw: 1.5, dash: "4 3" });
        nodeDot(svg, mx(uf), y1, true, "dg-accent-fill");
        nodeDot(svg, mx(uf), y2, true, "dg-warn-fill");
        txt(svg, mx(uf), oy + 16, "I_fault,max", { cls: "dg-lbl-bad", size: 11.5 });

        // CTI bracket
        dimArrow(svg, mx(uf) + 18, y1, mx(uf) + 18, y2, "CTI = t₂ − t₁", {
          cls: "dg-good", lblCls: "dg-lbl-good", ticks: true, ox: 46, oy: 4, anchor: "middle",
        });

        // Curve callouts
        txt(svg, mx(0.32), my(r2Fn(0.32)) - 12, "Upstream Backup (R₂)", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        txt(svg, mx(0.24), oy - 16, "Downstream Primary (R₁)", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        txt(svg, 260, 234, "CTI ≈ 0.3–0.4 s allows breaker clearing + relay overtravel + safety margin", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // EE-10: ILLUMINATION & PEC (3)
    // ------------------------------------------------------------------------
    "illum-inverse-square-cosine": {
      title: "Inverse-Square & Cosine-Cubed Illuminance Law",
      caption: "Illuminance on a horizontal work plane falls with distance squared (1/d²) and tilts by cos θ, giving E_h = (I cos³θ) / h².",
      aria: "Point light source of intensity I at height h directly above point P0 on a horizontal surface, emitting a slant ray of length d at angle theta from vertical to point P at horizontal distance r, showing surface normal and angle theta with formula Eh = I cos theta / d^2 = I cos^3 theta / h^2.",
      w: 520, h: 245,
      draw(svg) {
        const lx = 104, ly = 44, gy = 188, px = 286;
        // Work plane
        line(svg, 32, gy, 336, gy, { cls: "dg-ink", sw: 2.2 });
        hatchRect(svg, 32, gy, 304, 10, 9);
        txt(svg, 336, gy - 7, "Work Plane", { cls: "dg-sub", anchor: "end", size: 11 });
        // Lamp source
        circle(svg, lx, ly, 12, { cls: "dg-box-warn", sw: 1.8 });
        txt(svg, lx, ly + 4, "I", { cls: "dg-lbl-warn", size: 12.5 });
        txt(svg, lx - 18, ly + 4, "Lamp (cd)", { cls: "dg-sub", anchor: "end", size: 11 });
        // Vertical height h
        line(svg, lx, ly + 12, lx, gy, { cls: "dg-muted-stroke", sw: 1.5, dash: "4 3" });
        txt(svg, lx - 10, (ly + gy) / 2, "h", { cls: "dg-lbl", anchor: "end", size: 12.5 });
        nodeDot(svg, lx, gy, true);
        txt(svg, lx, gy + 24, "P₀ (θ=0°)", { cls: "dg-sub", size: 11 });

        // Slant ray d
        arrow(svg, lx + 10, ly + 8, px - 2, gy - 2, { cls: "dg-warn", sw: 2.2, head: 7.5 });
        txt(svg, (lx + px) / 2 + 12, (ly + gy) / 2 - 8, "d = √(h² + r²)", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        // Angle theta at lamp
        path(svg, `M${lx} ${ly + 42} A42 42 0 0 0 ${r1(lx + 31)} ${r1(ly + 29)}`, { cls: "dg-accent", sw: 1.5 });
        txt(svg, lx + 17, ly + 56, "θ", { cls: "dg-lbl-accent", size: 12 });

        // Normal at P and angle theta
        line(svg, px, gy, px, gy - 70, { cls: "dg-accent", sw: 1.4, dash: "4 3" });
        txt(svg, px + 6, gy - 62, "Normal", { cls: "dg-lbl-accent", anchor: "start", size: 11 });
        path(svg, `M${px} ${gy - 38} A38 38 0 0 0 ${r1(px - 29)} ${r1(gy - 25)}`, { cls: "dg-accent", sw: 1.5 });
        txt(svg, px - 16, gy - 43, "θ", { cls: "dg-lbl-accent", size: 12 });
        nodeDot(svg, px, gy, true, "dg-accent-fill");
        txt(svg, px, gy + 24, "P", { cls: "dg-lbl-accent", size: 12 });
        dimArrow(svg, lx, gy + 10, px, gy + 10, "r", { cls: "dg-muted-stroke", oy: 13, lblCls: "dg-lbl" });

        // Right equation box
        rect(svg, 348, 28, 160, 178, { cls: "dg-panel", rx: 8 });
        txt(svg, 428, 50, "Point-by-Point Law", { cls: "dg-head", size: 12 });
        txt(svg, 428, 78, "E_h = (I cos θ) / d²", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 428, 104, "Since d = h / cos θ:", { cls: "dg-sub", size: 11 });
        txt(svg, 428, 128, "E_h = (I cos³θ) / h²", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 428, 158, ["Directly below:", "E₀ = I / h² (lux)"], { cls: "dg-lbl", size: 11.5, dy: 15 });
        txt(svg, 428, 194, "1 fc = 10.764 lux", { cls: "dg-sub", size: 11 });
      },
    },

    "illum-room-cavity": {
      title: "Zonal Cavity Method — Three Room Cavities",
      caption: "A room splits vertically into Ceiling, Room, and Floor cavities; the Room Cavity Ratio (RCR) determines the Coefficient of Utilization.",
      aria: "Vertical room cross-section showing ceiling plane, suspended luminaire plane, work plane, and floor plane, dividing the room into Ceiling Cavity hcc, highlighted Room Cavity hrc, and Floor Cavity hfc, with cavity ratio formula RCR = 5 hrc (L + W) / (L W) on the right.",
      w: 520, h: 245,
      draw(svg) {
        const x = 56, w = 236;
        // Three cavities
        rect(svg, x, 28, w, 38, { cls: "dg-box-warn", sw: 1.2, opacity: 0.4 });
        rect(svg, x, 66, w, 102, { cls: "dg-box-accent", sw: 1.5, opacity: 0.55 });
        rect(svg, x, 168, w, 40, { cls: "dg-panel", sw: 1.2 });
        // Room outer walls
        rect(svg, x, 28, w, 180, { cls: "dg-ink", sw: 2 });
        // Planes
        line(svg, x, 66, x + w, 66, { cls: "dg-warn", sw: 1.5, dash: "5 3" });
        line(svg, x, 168, x + w, 168, { cls: "dg-accent", sw: 1.6, dash: "5 3" });
        // Suspended luminaires
        [106, 174, 242].forEach((lx) => {
          line(svg, lx, 28, lx, 62, { cls: "dg-ink", sw: 1.3 });
          rect(svg, lx - 14, 62, 28, 7, { cls: "dg-box-warn", rx: 2 });
        });
        // Desk on work plane
        rect(svg, 126, 168, 96, 6, { cls: "dg-ink-fill" });
        line(svg, 134, 174, 134, 208, { cls: "dg-ink", sw: 1.8 });
        line(svg, 214, 174, 214, 208, { cls: "dg-ink", sw: 1.8 });

        // Cavity titles inside
        txt(svg, x + w / 2, 50, "Ceiling Cavity", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, x + w / 2, 116, "Room Cavity", { cls: "dg-lbl-accent", size: 13 });
        txt(svg, x + w / 2, 134, "(Luminaire → Work Plane)", { cls: "dg-sub", size: 11 });
        txt(svg, x + w / 2, 194, "Floor Cavity (~0.8 m)", { cls: "dg-sub", size: 11.5 });

        // Height dimension arrows on left
        dimArrow(svg, 40, 28, 40, 66, "h꜀꜀", { ticks: true, ox: -8, oy: 4, anchor: "end", lblCls: "dg-lbl-warn", size: 11 });
        dimArrow(svg, 40, 66, 40, 168, "hᵣ꜀", { ticks: true, ox: -8, oy: 4, anchor: "end", lblCls: "dg-lbl-accent", size: 11.5 });
        dimArrow(svg, 40, 168, 40, 208, "h_fc", { ticks: true, ox: -8, oy: 4, anchor: "end", lblCls: "dg-sub", size: 11 });
        dimArrow(svg, x, 224, x + w, 224, "Room Width W (and Length L)", { ticks: true, oy: 14, lblCls: "dg-sub" });

        // Right formula card
        rect(svg, 312, 28, 196, 180, { cls: "dg-panel", rx: 8 });
        txt(svg, 410, 52, "Cavity Ratio Formula", { cls: "dg-head", size: 12 });
        txt(svg, 410, 82, "RCR = 5 hᵣ꜀ (L + W)", { cls: "dg-lbl-accent", size: 12.5 });
        line(svg, 348, 90, 472, 90, { cls: "dg-accent", sw: 1.3 });
        txt(svg, 410, 106, "L · W", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 410, 136, ["Same formula for CCR", "(h꜀꜀) and FCR (h_fc)"], { cls: "dg-sub", size: 11.5, dy: 15 });
        txt(svg, 410, 182, "N = (E · A) / (Φ · CU · MF)", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "pec-voltage-drop-hierarchy": {
      title: "PEC Voltage Drop Limits: Feeder + Branch Circuit",
      caption: "The Philippine Electrical Code recommends at most 3% voltage drop on a feeder or branch circuit, and 5% maximum combined to the farthest load.",
      aria: "Horizontal distribution flow from Service Main Panel through Feeder labeled 3 percent max to Sub-Panel, then through Branch Circuit labeled 3 percent max to Farthest Outlet, with an overall bracket underneath showing Total Combined maximum 5 percent.",
      w: 520, h: 235,
      draw(svg) {
        const y = 78;
        // Three boxes
        badge(svg, 18, 48, 102, 60, ["Service /", "Main Panel"], { cls: "dg-box", rx: 7, size: 12 });
        badge(svg, 210, 48, 100, 60, ["Distribution", "Sub-Panel"], { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 7, size: 12 });
        badge(svg, 400, 48, 102, 60, ["Farthest", "Outlet / Load"], { cls: "dg-box-warn", lblCls: "dg-lbl-warn", rx: 7, size: 12 });

        // Feeder arrow
        arrow(svg, 120, y, 210, y, { cls: "dg-accent", sw: 2.6, head: 8 });
        txt(svg, 165, 62, "Feeder", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 165, 98, "≤ 3% VD", { cls: "dg-lbl-accent", size: 12 });

        // Branch circuit arrow
        arrow(svg, 310, y, 400, y, { cls: "dg-warn", sw: 2.6, head: 8 });
        txt(svg, 355, 62, "Branch Ckt", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 355, 98, "≤ 3% VD", { cls: "dg-lbl-warn", size: 12 });

        // Total combined bracket
        line(svg, 69, 114, 69, 140, { cls: "dg-good", sw: 1.5 });
        line(svg, 451, 114, 451, 140, { cls: "dg-good", sw: 1.5 });
        dimArrow(svg, 69, 136, 451, 136, "Combined Feeder + Branch Total ≤ 5% (PEC Recommended)", {
          cls: "dg-good", lblCls: "dg-lbl-good", oy: 18,
        });

        // Formula box
        rect(svg, 26, 174, 468, 48, { cls: "dg-panel", rx: 8 });
        txt(svg, 260, 194, "1-Phase:  VD = 2 · I · L · R   (round-trip factor = 2)", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 260, 213, "3-Phase:  VD = √3 · I · L · (R cos θ + X sin θ)   |   %VD = (VD / V) × 100%", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // EE ELECTRONICS & COMMUNICATIONS (4)
    // ------------------------------------------------------------------------
    "elec-diode-rectifier": {
      title: "Full-Wave Bridge Rectifier & Capacitor Filter",
      caption: "Four diodes invert negative AC half-cycles so current always flows one way through R_L; the shunt capacitor smooths peaks into low-ripple DC.",
      aria: "Left shows a 4-diode bridge rectifier fed by an AC source with load resistor RL and filter capacitor C; right shows the dashed AC sine wave, rectified full-wave pulses, and smooth sawtooth filtered DC output with peak-to-peak ripple Vr(pp).",
      w: 520, h: 245,
      draw(svg) {
        // Helper for an angled diode along (x1,y1) -> (x2,y2)
        const drawDiodeSeg = (x1, y1, x2, y2, cls = "dg-accent") => {
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const ang = Math.atan2(y2 - y1, x2 - x1);
          const ux = Math.cos(ang), uy = Math.sin(ang);
          const px = -uy, py = ux;
          const s = 7;
          line(svg, x1, y1, mx - ux * s, my - uy * s, { cls: "dg-ink", sw: 1.6 });
          line(svg, mx + ux * s, my + uy * s, x2, y2, { cls: "dg-ink", sw: 1.6 });
          poly(svg, [
            [mx - ux * s + px * 6, my - uy * s + py * 6],
            [mx - ux * s - px * 6, my - uy * s - py * 6],
            [mx + ux * s, my + uy * s],
          ], { cls: fillForStroke(cls) });
          line(svg, mx + ux * s + px * 6.5, my + uy * s + py * 6.5, mx + ux * s - px * 6.5, my + uy * s - py * 6.5, { cls, sw: 2 });
        };

        // Left: Bridge schematic
        rect(svg, 12, 12, 232, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 128, 31, "Full-Wave Bridge + Filter", { cls: "dg-head", size: 12 });
        const cx = 104, cy = 114, d = 40;
        const top = [cx, cy - d], bot = [cx, cy + d], lft = [cx - d, cy], rgt = [cx + d, cy];
        // Diodes pointing right-ward to + output (rgt) from - output (lft):
        // AC in at top & bot; DC out at rgt (+) and lft (-)
        drawDiodeSeg(top[0], top[1], rgt[0], rgt[1], "dg-accent");
        drawDiodeSeg(bot[0], bot[1], rgt[0], rgt[1], "dg-accent");
        drawDiodeSeg(lft[0], lft[1], top[0], top[1], "dg-warn");
        drawDiodeSeg(lft[0], lft[1], bot[0], bot[1], "dg-warn");
        [top, bot, lft, rgt].forEach(([nx, ny]) => nodeDot(svg, nx, ny, true));

        // AC source on left feeding top & bot
        sourceCircle(svg, 38, cy, 14, "ac");
        line(svg, 38, cy - 14, 38, top[1], { cls: "dg-ink", sw: 1.5 });
        line(svg, 38, top[1], top[0], top[1], { cls: "dg-ink", sw: 1.5 });
        line(svg, 38, cy + 14, 38, bot[1], { cls: "dg-ink", sw: 1.5 });
        line(svg, 38, bot[1], bot[0], bot[1], { cls: "dg-ink", sw: 1.5 });

        // DC output rails from rgt (+) and lft (-) to C || RL
        line(svg, rgt[0], rgt[1], 224, rgt[1], { cls: "dg-ink", sw: 1.6 });
        line(svg, lft[0], lft[1], lft[0], 178, { cls: "dg-ink", sw: 1.6 });
        line(svg, lft[0], 178, 224, 178, { cls: "dg-ink", sw: 1.6 });
        capacitorV(svg, 176, rgt[1], 178, { cls: "dg-good", sw: 1.7 });
        resistorV(svg, 224, rgt[1], 178, { cls: "dg-ink", sw: 1.7 });
        nodeDot(svg, 176, rgt[1], true);
        nodeDot(svg, 176, 178, true);
        txt(svg, 160, 148, "C", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 208, 148, "R_L", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 198, 107, "+V_out", { cls: "dg-lbl-good", size: 11 });
        txt(svg, 128, 214, "f_ripple = 2 f_in   |   PIV = V_p − V_D", { cls: "dg-sub", size: 11 });

        // Right: Waveforms
        rect(svg, 256, 12, 252, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 382, 31, "Rectified & Filtered Output", { cls: "dg-head", size: 12 });
        const ox = 282, oy = 148, ww = 162, hh = 84;
        axes(svg, ox, oy, ox + ww + 12, oy - hh - 14, { yStart: 184, xLabel: "t", yLabel: "V", xLblX: ox + ww + 12, xLblY: oy + 15, yLblX: ox - 6, yLblY: 54 });
        const mx = (u) => ox + u * ww;
        const my = (v) => oy - v * hh;
        // AC input sine (dashed)
        plotCurve(svg, (u) => Math.sin(u * 2 * Math.PI), 0, 1, 60, mx, my, { cls: "dg-muted-stroke", sw: 1.3, dash: "3 3" });
        // Full-wave pulses |sin|
        plotCurve(svg, (u) => Math.abs(Math.sin(u * 2 * Math.PI)), 0, 1, 70, mx, my, { cls: "dg-warn", sw: 1.5, dash: "5 3" });
        // Capacitor filtered ripple waveform
        const filtPts = [];
        for (let i = 0; i <= 80; i++) {
          const u = i / 80;
          const phase = (u * 2) % 1; // 2 pulses in [0,1]
          let v;
          if (phase < 0.25) v = Math.max(0.74 + 0.1 * (0.25 - phase), Math.sin(phase * 2 * Math.PI));
          else if (phase < 0.92) v = 1.0 - 0.26 * ((phase - 0.25) / 0.67);
          else v = Math.max(0.74, Math.abs(Math.sin(phase * 2 * Math.PI)));
          filtPts.push([mx(u), my(v)]);
        }
        path(svg, filtPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-good", sw: 2.3 });
        // Ripple bracket cleanly to the right of waveform
        const brX = ox + ww + 12;
        line(svg, mx(0.76), my(1.0), brX + 4, my(1.0), { cls: "dg-accent", sw: 1, dash: "2 2" });
        line(svg, mx(0.92), my(0.74), brX + 4, my(0.74), { cls: "dg-accent", sw: 1, dash: "2 2" });
        dimArrow(svg, brX, my(1.0), brX, my(0.74), "V_r(pp)", { cls: "dg-accent", lblCls: "dg-lbl-accent", ox: 6, oy: 4, anchor: "start", size: 11 });
        txt(svg, 382, 200, "Filtered DC (green) vs Pulses (amber)", { cls: "dg-lbl-good", size: 11 });
        txt(svg, 382, 217, "V_r(pp) ≈ I_L / (2 f C)", { cls: "dg-sub", size: 11 });
      },
    },

    "elec-bjt-loadline": {
      title: "BJT Collector Curves, DC Load Line & Q-Point",
      caption: "The DC load line links saturation (I_C = V_CC/R_dc) to cutoff (V_CE = V_CC); biasing sets the Q-point near mid-active for maximum undistorted swing.",
      aria: "Graph of collector current IC versus collector-emitter voltage VCE showing four base-current curves IB1 through IB4, shaded saturation and cutoff zones, a straight DC load line from (0, VCC/Rdc) to (VCC, 0), and a marked Q-point in the center active region.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 64, oy = 198, w = 310, h = 154;
        // Shaded Saturation & Cutoff regions
        rect(svg, ox, oy - h, 36, h, { cls: "dg-warn-soft", opacity: 0.65 });
        rect(svg, ox, oy - 18, w, 18, { cls: "dg-bad-soft", opacity: 0.6 });
        axes(svg, ox, oy, ox + w + 18, oy - h - 18, { xLabel: "V_CE (V)", yLabel: "I_C (mA)", xLblX: ox + w + 16, xLblY: oy - 7, yLblX: ox - 6, yLblY: 30 });

        const mx = (v) => ox + v * w;
        const my = (ic) => oy - ic * h;
        // 4 IB curves
        [0.18, 0.38, 0.58, 0.78].forEach((lvl, idx) => {
          plotCurve(svg, (u) => lvl * (1 - Math.exp(-16 * u)) * (1 + 0.06 * u), 0, 0.94, 45, mx, my, {
            cls: "dg-muted-stroke", sw: 1.4,
          });
          txt(svg, mx(0.95), my(lvl * 1.05) + 4, `I_B${idx + 1}`, { cls: "dg-sub", anchor: "start", size: 10.5 });
        });
        // DC load line: (0, 0.92) -> (0.88, 0)
        line(svg, mx(0), my(0.92), mx(0.88), my(0), { cls: "dg-accent", sw: 2.5 });
        nodeDot(svg, mx(0), my(0.92), true, "dg-accent-fill");
        nodeDot(svg, mx(0.88), my(0), true, "dg-accent-fill");
        txt(svg, ox - 6, my(0.92) + 4, "V_CC/R_dc", { cls: "dg-lbl-accent", anchor: "end", size: 10.5 });
        txt(svg, mx(0.88), oy + 16, "V_CC", { cls: "dg-lbl-accent", size: 11.5 });

        // Q-point near center of load line (u = 0.44, ic = 0.46)
        const qx = mx(0.44), qy = my(0.46);
        line(svg, qx, oy, qx, qy, { cls: "dg-good", sw: 1.3, dash: "4 3" });
        line(svg, ox, qy, qx, qy, { cls: "dg-good", sw: 1.3, dash: "4 3" });
        circle(svg, qx, qy, 5, { cls: "dg-good-fill" });
        txt(svg, qx + 8, qy - 10, "Q-point", { cls: "dg-lbl-good", anchor: "start", size: 12 });
        txt(svg, qx, oy + 16, "V_CEQ", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, ox - 6, qy + 4, "I_CQ", { cls: "dg-lbl-good", anchor: "end", size: 11.5 });

        // Region labels
        txt(svg, ox + 18, oy - 122, "Sat.", { cls: "dg-lbl-warn", size: 10.5 });
        txt(svg, ox + 190, oy - 134, "Active Region (Amplifier)", { cls: "dg-lbl", size: 11.5 });
        txt(svg, ox + 190, oy - 5, "Cutoff (I_B = 0, Switch OFF)", { cls: "dg-lbl-bad", size: 10.5 });

        // Right summary box
        rect(svg, 404, 34, 106, 172, { cls: "dg-panel", rx: 8 });
        txt(svg, 457, 56, "Bias Rules", { cls: "dg-head", size: 11.5 });
        txt(svg, 457, 82, ["DC Load Line:", "I_C = (V_CC−V_CE)", "/ (R_C + R_E)"], { cls: "dg-sub", size: 10.5, dy: 14 });
        txt(svg, 457, 134, ["Midpoint Q:", "V_CEQ ≈ V_CC/2", "Max swing!"], { cls: "dg-lbl-good", size: 10.5, dy: 14 });
        txt(svg, 457, 186, "I_C = β I_B", { cls: "dg-lbl-accent", size: 11.5 });
      },
    },

    "elec-opamp-configs": {
      title: "Ideal Op-Amp: Inverting vs Non-Inverting Amplifiers",
      caption: "Negative feedback forces virtual short (v₊ ≈ v₋) and zero input current, setting closed-loop voltage gain solely by resistor ratio R_f / R₁.",
      aria: "Two op-amp circuits side by side: left is an inverting amplifier with Vin through R1 to the minus terminal, Rf feedback, and plus grounded, gain Av = -Rf/R1; right is a non-inverting amplifier with Vin into the plus terminal, R1 to ground and Rf feedback on the minus terminal, gain Av = 1 + Rf/R1.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Inverting
        rect(svg, 12, 12, 242, 198, { cls: "dg-panel", rx: 8 });
        txt(svg, 133, 31, "Inverting Amplifier", { cls: "dg-head", size: 12 });
        opampTri(svg, 132, 124, 52, 52);
        // R1 from Vin to (-)
        nodeDot(svg, 32, 114, false);
        txt(svg, 32, 104, "v_in", { cls: "dg-lbl-accent", size: 11.5 });
        line(svg, 32, 114, 48, 114, { cls: "dg-ink" });
        resistorH(svg, 48, 102, 114, { cls: "dg-ink" });
        txt(svg, 75, 102, "R₁", { cls: "dg-lbl", size: 11.5 });
        line(svg, 102, 114, 132, 114, { cls: "dg-ink" });
        nodeDot(svg, 114, 114, true);
        // Feedback Rf
        line(svg, 114, 114, 114, 66, { cls: "dg-accent", sw: 1.7 });
        line(svg, 114, 66, 124, 66, { cls: "dg-accent", sw: 1.7 });
        resistorH(svg, 124, 186, 66, { cls: "dg-accent", sw: 1.8 });
        txt(svg, 155, 55, "R_f", { cls: "dg-lbl-accent", size: 11.5 });
        line(svg, 186, 66, 200, 66, { cls: "dg-accent", sw: 1.7 });
        line(svg, 200, 66, 200, 124, { cls: "dg-accent", sw: 1.7 });
        line(svg, 184, 124, 224, 124, { cls: "dg-ink" });
        nodeDot(svg, 200, 124, true);
        nodeDot(svg, 224, 124, false);
        txt(svg, 226, 112, "v_out", { cls: "dg-lbl-good", size: 11.5 });
        // (+) to ground
        line(svg, 132, 134, 114, 134, { cls: "dg-ink" });
        line(svg, 114, 134, 114, 154, { cls: "dg-ink" });
        ground(svg, 114, 154);
        txt(svg, 133, 196, "A_v = −R_f / R₁   (180° phase flip)", { cls: "dg-lbl-accent", size: 11.5 });

        // Right: Non-inverting
        rect(svg, 266, 12, 242, 198, { cls: "dg-panel", rx: 8 });
        txt(svg, 387, 31, "Non-Inverting Amplifier", { cls: "dg-head", size: 12 });
        opampTri(svg, 384, 118, 52, 52);
        // Vin to (+)
        nodeDot(svg, 294, 128, false);
        txt(svg, 294, 118, "v_in", { cls: "dg-lbl-accent", size: 11.5 });
        line(svg, 294, 128, 384, 128, { cls: "dg-ink" });
        // (-) feedback divider Rf & R1 to ground
        line(svg, 384, 108, 354, 108, { cls: "dg-ink" });
        nodeDot(svg, 354, 108, true);
        line(svg, 354, 108, 354, 62, { cls: "dg-warn", sw: 1.7 });
        resistorH(svg, 354, 452, 62, { cls: "dg-warn", sw: 1.8 });
        txt(svg, 403, 51, "R_f", { cls: "dg-lbl-warn", size: 11.5 });
        line(svg, 452, 62, 452, 118, { cls: "dg-warn", sw: 1.7 });
        line(svg, 436, 118, 476, 118, { cls: "dg-ink" });
        nodeDot(svg, 452, 118, true);
        nodeDot(svg, 476, 118, false);
        txt(svg, 478, 106, "v_out", { cls: "dg-lbl-good", size: 11.5 });
        // R1 to ground
        resistorV(svg, 354, 108, 160, { cls: "dg-ink" });
        txt(svg, 340, 146, "R₁", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        ground(svg, 354, 160);
        txt(svg, 387, 196, "A_v = 1 + (R_f / R₁)   (In-phase, ≥ 1)", { cls: "dg-lbl-warn", size: 11.5 });

        txt(svg, 260, 231, "Ideal Op-Amp Golden Rules:  v₊ = v₋ (virtual short)  &  i₊ = i₋ = 0", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "comms-am-fm-spectrum": {
      title: "AM vs FM Frequency-Domain Spectrum & Bandwidth",
      caption: "Standard AM produces just two sidebands (BW = 2f_m), whereas FM spreads energy across Bessel sidebands bounded by Carson's rule BW ≈ 2(Δf + f_m).",
      aria: "Two frequency spectra side by side: left shows AM carrier at fc flanked by lower and upper sidebands at fc minus fm and fc plus fm with bandwidth 2fm; right shows FM carrier J0 and multiple symmetric Bessel sideband pairs with Carson's rule bandwidth 2(delta f + fm).",
      w: 520, h: 245,
      draw(svg) {
        // Left: AM
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "AM (DSB-FC) Spectrum", { cls: "dg-head", size: 12 });
        const ox1 = 30, oy = 166;
        axes(svg, ox1, oy, 236, 54, { xLabel: "f", yLabel: "Amp", xLblX: 236, xLblY: oy + 15, yLblX: 46, yLblY: 50, yAnchor: "start" });
        const fc1 = 132;
        // Carrier + 2 sidebands
        arrow(svg, fc1, oy, fc1, 74, { cls: "dg-accent", sw: 2.6, head: 6.5 });
        arrow(svg, fc1 - 52, oy, fc1 - 52, 118, { cls: "dg-warn", sw: 2.2, head: 6 });
        arrow(svg, fc1 + 52, oy, fc1 + 52, 118, { cls: "dg-warn", sw: 2.2, head: 6 });
        txt(svg, fc1, 66, "A_c", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, fc1 - 52, 110, "LSB", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, fc1 + 52, 110, "USB", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, fc1 - 52, oy + 15, "f_c−f_m", { cls: "dg-sub", size: 10.5 });
        txt(svg, fc1, oy + 15, "f_c", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, fc1 + 52, oy + 15, "f_c+f_m", { cls: "dg-sub", size: 10.5 });
        dimArrow(svg, fc1 - 52, 194, fc1 + 52, 194, "BW_AM = 2 f_m", { cls: "dg-good", lblCls: "dg-lbl-good", ticks: true, oy: 15 });
        txt(svg, 132, 222, "Sideband amp = m·A_c / 2", { cls: "dg-sub", size: 11 });

        // Right: FM
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "FM Spectrum (Bessel Lines)", { cls: "dg-head", size: 12 });
        const ox2 = 286;
        axes(svg, ox2, oy, 494, 54, { xLabel: "f", yLabel: "Amp", xLblX: 494, xLblY: oy + 15, yLblX: 302, yLblY: 50, yAnchor: "start" });
        const fc2 = 388;
        // Carrier J0 + sidebands J1..J4 (approx |Jn(2)|)
        const heights = [36, 76, 52, 26, 12];
        arrow(svg, fc2, oy, fc2, oy - heights[0], { cls: "dg-accent", sw: 2.5, head: 6 });
        for (let n = 1; n <= 4; n++) {
          const dx = n * 21;
          arrow(svg, fc2 - dx, oy, fc2 - dx, oy - heights[n], { cls: "dg-warn", sw: 2, head: 5.5 });
          arrow(svg, fc2 + dx, oy, fc2 + dx, oy - heights[n], { cls: "dg-warn", sw: 2, head: 5.5 });
        }
        txt(svg, fc2, oy - heights[0] - 8, "J₀", { cls: "dg-lbl-accent", size: 11 });
        txt(svg, fc2 + 21, oy - heights[1] - 8, "J₁", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, fc2 + 42, oy - heights[2] - 8, "J₂", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, fc2, oy + 15, "f_c", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, fc2 - 64, oy + 15, "f_c−nf_m", { cls: "dg-sub", size: 10.5 });
        txt(svg, fc2 + 64, oy + 15, "f_c+nf_m", { cls: "dg-sub", size: 10.5 });
        dimArrow(svg, fc2 - 84, 194, fc2 + 84, 194, "Carson: BW ≈ 2(Δf + f_m)", { cls: "dg-good", lblCls: "dg-lbl-good", ticks: true, oy: 15 });
        txt(svg, 388, 222, "Mod. index β = Δf / f_m", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // EE INSTRUMENTATION, CONTROL & RESEARCH (4)
    // ------------------------------------------------------------------------
    "ctrl-wheatstone-bridge": {
      title: "Balanced Wheatstone Bridge Sensor Circuit",
      caption: "When the detector reads zero (V_CD = 0), opposite arm products are equal (R₁Rₓ = R₂R₃), letting you solve unknown resistance Rₓ precisely.",
      aria: "Diamond Wheatstone bridge with excitation source Vs across top node A and bottom node B, resistors R1, R2, R3, and unknown Rx on the four arms, and galvanometer G between middle nodes C and D with null condition R1 Rx = R2 R3.",
      w: 520, h: 245,
      draw(svg) {
        const cx = 186, cy = 122, d = 76;
        const A = [cx, cy - d], B = [cx, cy + d], C = [cx - d, cy], D = [cx + d, cy];
        // Source Vs connected on left from A to B
        sourceCircle(svg, 52, cy, 17, "dc");
        txt(svg, 24, cy + 4, "Vₛ", { cls: "dg-lbl-accent", size: 12.5 });
        line(svg, 52, cy - 17, 52, A[1], { cls: "dg-ink", sw: 1.6 });
        line(svg, 52, A[1], A[0], A[1], { cls: "dg-ink", sw: 1.6 });
        line(svg, 52, cy + 17, 52, B[1], { cls: "dg-ink", sw: 1.6 });
        line(svg, 52, B[1], B[0], B[1], { cls: "dg-ink", sw: 1.6 });

        // Diamond arms with resistor boxes along diagonals
        const drawArm = (p1, p2, label, ox, oy, cls, lblCls) => {
          line(svg, p1[0], p1[1], p2[0], p2[1], { cls, sw: 2 });
          const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
          const ang = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
          const g = el("g", { transform: `translate(${r1(mx)} ${r1(my)}) rotate(${r1(ang)})` }, svg);
          rect(g, -18, -7, 36, 14, { cls: cls === "dg-warn" ? "dg-box-warn" : "dg-box", rx: 2, sw: 1.5 });
          txt(svg, mx + ox, my + oy, label, { cls: lblCls, size: 12 });
        };
        drawArm(A, C, "R₁", -22, -10, "dg-ink", "dg-lbl");
        drawArm(A, D, "R₂", 22, -10, "dg-ink", "dg-lbl");
        drawArm(C, B, "R₃", -22, 16, "dg-ink", "dg-lbl");
        drawArm(D, B, "Rₓ", 24, 16, "dg-warn", "dg-lbl-warn");

        // Galvanometer between C and D
        line(svg, C[0], C[1], cx - 17, cy, { cls: "dg-accent", sw: 1.8 });
        line(svg, cx + 17, cy, D[0], D[1], { cls: "dg-accent", sw: 1.8 });
        circle(svg, cx, cy, 17, { cls: "dg-box-accent", sw: 1.8 });
        arrow(svg, cx - 6, cy + 7, cx + 7, cy - 7, { cls: "dg-accent", sw: 1.5, head: 5 });
        txt(svg, cx, cy + 28, "G (I_G = 0)", { cls: "dg-lbl-accent", size: 11 });

        // Nodes
        [A, B, C, D].forEach(([nx, ny]) => nodeDot(svg, nx, ny, true));
        txt(svg, A[0], A[1] - 9, "A", { cls: "dg-sub", size: 11.5 });
        txt(svg, B[0], B[1] + 16, "B", { cls: "dg-sub", size: 11.5 });
        txt(svg, C[0] - 12, C[1] + 4, "C", { cls: "dg-sub", size: 11.5 });
        txt(svg, D[0] + 12, D[1] + 4, "D", { cls: "dg-sub", size: 11.5 });

        // Right callout box
        rect(svg, 314, 28, 194, 188, { cls: "dg-panel", rx: 8 });
        txt(svg, 411, 52, "Null Balance Condition", { cls: "dg-head", size: 12 });
        txt(svg, 411, 80, "V_CD = 0  and  I_G = 0", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 411, 108, "R₁ · Rₓ = R₂ · R₃", { cls: "dg-lbl-warn", size: 13 });
        txt(svg, 411, 134, "Rₓ = R₃ · (R₂ / R₁)", { cls: "dg-lbl", size: 12 });
        txt(svg, 411, 166, ["Independent of Vₛ!", "Used in strain gauges,", "RTDs & precision Ohms"], { cls: "dg-sub", size: 11, dy: 14 });
      },
    },

    "ctrl-feedback-loop": {
      title: "Canonical Negative-Feedback Control System",
      caption: "Feedback H(s) compares actual output C(s) against reference R(s) to form error E(s), yielding closed-loop transfer function G / (1 + GH).",
      aria: "Negative feedback block diagram: input R(s) enters a summing junction with plus on left and minus from bottom, outputting error E(s) into forward plant block G(s) to output C(s), with feedback block H(s) returning B(s) to the minus input.",
      w: 520, h: 235,
      draw(svg) {
        const y = 78;
        // Input R(s) -> Summing junction
        arrow(svg, 22, y, 102, y, { cls: "dg-ink", sw: 2 });
        txt(svg, 56, y - 10, "R(s)", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 56, y + 16, "Reference", { cls: "dg-sub", size: 10.5 });

        // Summing junction
        circle(svg, 118, y, 16, { cls: "dg-box", sw: 1.9 });
        txt(svg, 110, y + 4, "+", { cls: "dg-lbl-good", size: 13 });
        txt(svg, 118, y + 12, "−", { cls: "dg-lbl-bad", size: 13 });

        // Error E(s) -> G(s)
        arrow(svg, 134, y, 228, y, { cls: "dg-warn", sw: 2 });
        txt(svg, 181, y - 10, "E(s) = R − B", { cls: "dg-lbl-warn", size: 11.5 });

        // Forward block G(s)
        badge(svg, 228, 52, 112, 52, ["Forward Path", "G(s)"], { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 7, dy: 16 });

        // Output C(s)
        arrow(svg, 340, y, 492, y, { cls: "dg-good", sw: 2.2 });
        txt(svg, 444, y - 10, "C(s)", { cls: "dg-lbl-good", size: 12.5 });
        txt(svg, 444, y + 16, "Output", { cls: "dg-sub", size: 10.5 });
        nodeDot(svg, 404, y, true, "dg-ink-fill");

        // Feedback path through H(s)
        line(svg, 404, y, 404, 152, { cls: "dg-ink", sw: 1.8 });
        arrow(svg, 404, 152, 340, 152, { cls: "dg-ink", sw: 1.8 });
        badge(svg, 228, 130, 112, 44, ["Sensor / Feedback", "H(s)"], { cls: "dg-box-warn", lblCls: "dg-lbl-warn", rx: 7, dy: 15, size: 11.5 });
        line(svg, 228, 152, 118, 152, { cls: "dg-ink", sw: 1.8 });
        arrow(svg, 118, 152, 118, y + 16, { cls: "dg-ink", sw: 1.8 });
        txt(svg, 174, 144, "B(s) = H(s)C(s)", { cls: "dg-sub", size: 11 });

        // Closed-loop transfer function bar
        rect(svg, 28, 190, 464, 34, { cls: "dg-panel", rx: 7 });
        txt(svg, 260, 211, "Closed-Loop:  T(s) = G(s) / [1 + G(s)H(s)]   (use − for positive feedback)", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "ctrl-step-response": {
      title: "Underdamped 2nd-Order Unit Step Response",
      caption: "Key time-domain metrics: rise time tᵣ, peak time tₚ, percent overshoot %OS (set purely by damping ratio ζ), and ±2% settling time tₛ.",
      aria: "Plot of underdamped second-order step response y(t) versus time t showing steady-state line 1.0 with shaded plus-or-minus 2 percent settling band, rise time tr, peak time tp, maximum overshoot percent OS above 1.0, and settling time ts.",
      w: 520, h: 255,
      draw(svg) {
        const ox = 56, oy = 204, w = 428, h = 160;
        const mx = (t) => ox + (t / 15) * w;
        const my = (y) => oy - (y / 1.55) * h;

        // Settling band +/- 2% (exaggerated slightly to +/- 3.5% visually for clarity)
        rect(svg, ox, my(1.04), w, my(0.96) - my(1.04), { cls: "dg-good-soft", opacity: 0.7 });
        line(svg, ox, my(1.0), ox + w, my(1.0), { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        txt(svg, ox - 6, my(1.0) + 4, "1.0", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        txt(svg, ox + w - 4, my(1.06), "±2% band", { cls: "dg-lbl-good", anchor: "end", size: 10.5 });

        axes(svg, ox, oy, ox + w + 18, oy - h - 14, { xLabel: "Time t", yLabel: "y(t)", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox - 6, yLblY: 34 });

        // Exact 2nd order step response: zeta = 0.28, wn = 1.15
        const z = 0.28, wn = 1.15;
        const wd = wn * Math.sqrt(1 - z * z);
        const phi = Math.acos(z);
        const stepFn = (t) => 1 - (Math.exp(-z * wn * t) / Math.sqrt(1 - z * z)) * Math.sin(wd * t + phi);

        plotCurve(svg, stepFn, 0, 14.8, 120, mx, my, { cls: "dg-accent", sw: 2.5 });

        // Key times
        const tp = Math.PI / wd; // ~2.84
        const yMax = stepFn(tp); // ~1.40
        const tr = (Math.PI - phi) / wd; // first crossing of 1.0 (~1.67)
        const ts = 4 / (z * wn); // ~12.42

        // Peak time & %OS
        line(svg, mx(tp), oy, mx(tp), my(yMax), { cls: "dg-warn", sw: 1.2, dash: "3 2" });
        nodeDot(svg, mx(tp), my(yMax), true, "dg-warn-fill");
        dimArrow(svg, mx(tp) + 14, my(1.0), mx(tp) + 14, my(yMax), "%OS", {
          cls: "dg-warn", lblCls: "dg-lbl-warn", ticks: true, ox: 26, oy: 4,
        });
        txt(svg, mx(tp), oy + 15, "tₚ", { cls: "dg-lbl-warn", size: 12 });

        // Rise time tr
        line(svg, mx(tr), oy, mx(tr), my(1.0), { cls: "dg-accent", sw: 1.2, dash: "3 2" });
        nodeDot(svg, mx(tr), my(1.0), true, "dg-accent-fill");
        txt(svg, mx(tr), oy + 15, "tᵣ", { cls: "dg-lbl-accent", size: 12 });

        // Settling time ts
        line(svg, mx(ts), oy, mx(ts), my(1.04), { cls: "dg-good", sw: 1.3, dash: "3 2" });
        nodeDot(svg, mx(ts), my(stepFn(ts)), true, "dg-good-fill");
        txt(svg, mx(ts), oy + 15, "tₛ ≈ 4/(ζωₙ)", { cls: "dg-lbl-good", size: 11.5 });

        txt(svg, 260, 240, "tₚ = π / ω_d   |   %OS = 100·exp(−πζ / √(1−ζ²))   |   tₛ(2%) ≈ 4 / (ζωₙ)", { cls: "dg-sub", size: 11 });
      },
    },

    "ctrl-bode-margins": {
      title: "Bode Plot Stability: Gain Margin (GM) & Phase Margin (PM)",
      caption: "Phase Margin is degrees above −180° at 0 dB gain crossover ω_gc; Gain Margin is dB below 0 dB at −180° phase crossover ω_pc.",
      aria: "Stacked dual Bode plot with shared log frequency axis: top magnitude plot crosses 0 dB at wgc and shows Gain Margin below 0 dB at wpc; bottom phase plot crosses minus 180 degrees at wpc and shows Phase Margin above minus 180 degrees at wgc.",
      w: 520, h: 260,
      draw(svg) {
        const ox = 66, w = 414;
        const mx = (u) => ox + u * w; // u in [0, 1] represents log omega

        // Top: Magnitude (dB)
        const mag0 = 76; // 0 dB line
        line(svg, ox, mag0, ox + w, mag0, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        axes(svg, ox, 118, ox + w + 14, 16, { yLabel: "|G| (dB)", yLblX: ox - 6, yLblY: 26 });
        txt(svg, ox - 6, mag0 + 4, "0 dB", { cls: "dg-lbl", anchor: "end", size: 11 });

        const magFn = (u) => 28 - 64 * u - 14 * Math.max(0, u - 0.5) ** 1.4; // crosses 0 near u ~ 0.44
        const myMag = (db) => mag0 - db * 1.15;
        plotCurve(svg, magFn, 0.04, 0.96, 70, mx, myMag, { cls: "dg-accent", sw: 2.3 });

        // Bottom: Phase (deg)
        const ph180 = 204; // -180 deg line
        line(svg, ox, ph180, ox + w, ph180, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        axes(svg, ox, 232, ox + w + 14, 134, { xLabel: "log ω", yLabel: "∠G (°)", xLblX: ox + w + 14, xLblY: 247, yLblX: ox - 6, yLblY: 142 });
        txt(svg, ox - 6, ph180 + 4, "−180°", { cls: "dg-lbl", anchor: "end", size: 11 });

        const phFn = (u) => -82 - 140 / (1 + Math.exp(-5.5 * (u - 0.62))); // crosses -180 near u ~ 0.77
        const myPh = (deg) => ph180 - (deg + 180) * 0.58;
        plotCurve(svg, phFn, 0.04, 0.96, 70, mx, myPh, { cls: "dg-accent", sw: 2.3 });

        // Find exact crossings numerically
        let uGC = 0.44, uPC = 0.77;
        for (let u = 0.05; u < 0.95; u += 0.002) {
          if (Math.abs(magFn(u)) < Math.abs(magFn(uGC))) uGC = u;
          if (Math.abs(phFn(u) + 180) < Math.abs(phFn(uPC) + 180)) uPC = u;
        }

        // Vertical alignment lines
        line(svg, mx(uGC), 34, mx(uGC), 232, { cls: "dg-good", sw: 1.2, dash: "3 3" });
        line(svg, mx(uPC), 34, mx(uPC), 232, { cls: "dg-warn", sw: 1.2, dash: "3 3" });

        // Dots
        nodeDot(svg, mx(uGC), mag0, true, "dg-good-fill");
        nodeDot(svg, mx(uGC), myPh(phFn(uGC)), true, "dg-good-fill");
        nodeDot(svg, mx(uPC), ph180, true, "dg-warn-fill");
        nodeDot(svg, mx(uPC), myMag(magFn(uPC)), true, "dg-warn-fill");

        // Margin arrows
        dimArrow(svg, mx(uPC) + 10, mag0, mx(uPC) + 10, myMag(magFn(uPC)), "GM > 0", {
          cls: "dg-warn", lblCls: "dg-lbl-warn", ticks: true, ox: 34, oy: 4,
        });
        dimArrow(svg, mx(uGC) - 10, myPh(phFn(uGC)), mx(uGC) - 10, ph180, "PM > 0", {
          cls: "dg-good", lblCls: "dg-lbl-good", ticks: true, ox: -34, oy: 4,
        });

        txt(svg, mx(uGC), 247, "ω_gc", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, mx(uPC), 247, "ω_pc", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 326, 26, "Stable when GM > 0 dB & PM > 0°", { cls: "dg-lbl-good", size: 11.5 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-01-03: CHEMISTRY & PHYSICS (4)
    // ------------------------------------------------------------------------
    "chem-galvanic-cell": {
      title: "Galvanic (Voltaic) Cell — Zn / Cu Daniell Cell",
      caption: "Electrons flow externally from Anode (oxidation, −) to Cathode (reduction, +), while the salt bridge keeps both half-cells electrically neutral.",
      aria: "Two beakers connected by an inverted-U salt bridge: left beaker holds a Zn anode in ZnSO4 undergoing oxidation (Zn to Zn2+ + 2e-); right beaker holds a Cu cathode in CuSO4 undergoing reduction (Cu2+ + 2e- to Cu); external wire with voltmeter shows electron flow from left anode to right cathode.",
      w: 520, h: 250,
      draw(svg) {
        // Left Beaker (Anode)
        rect(svg, 36, 128, 150, 74, { cls: "dg-box-warn", rx: 4, sw: 1.1, opacity: 0.45 });
        path(svg, "M36 96 V202 H186 V96", { cls: "dg-ink", sw: 2 });
        rect(svg, 74, 72, 22, 108, { cls: "dg-box-warn", rx: 2, sw: 1.7 });
        txt(svg, 85, 118, "Zn", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 111, 218, "Anode (−): Oxidation", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 111, 235, "Zn → Zn²⁺ + 2e⁻", { cls: "dg-sub", size: 11 });

        // Right Beaker (Cathode)
        rect(svg, 334, 128, 150, 74, { cls: "dg-box-accent", rx: 4, sw: 1.1, opacity: 0.45 });
        path(svg, "M334 96 V202 H484 V96", { cls: "dg-ink", sw: 2 });
        rect(svg, 424, 72, 22, 108, { cls: "dg-box-accent", rx: 2, sw: 1.7 });
        txt(svg, 435, 118, "Cu", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 409, 218, "Cathode (+): Reduction", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 409, 235, "Cu²⁺ + 2e⁻ → Cu", { cls: "dg-sub", size: 11 });

        // Salt Bridge (inverted U)
        path(svg, "M154 156 V100 Q154 84 170 84 H350 Q366 84 366 100 V156", { cls: "dg-ink", sw: 14, opacity: 0.14 });
        path(svg, "M147 156 V100 Q147 77 170 77 H350 Q373 77 373 100 V156", { cls: "dg-ink", sw: 1.5 });
        path(svg, "M161 156 V102 Q161 91 172 91 H348 Q359 91 359 102 V156", { cls: "dg-ink", sw: 1.5 });
        txt(svg, 260, 108, "Salt Bridge (KNO₃)", { cls: "dg-lbl", size: 11.5 });
        arrow(svg, 240, 122, 194, 122, { cls: "dg-warn", sw: 1.6, head: 5.5 });
        txt(svg, 217, 136, "Anions (−)", { cls: "dg-sub", size: 10.5 });
        arrow(svg, 280, 122, 326, 122, { cls: "dg-accent", sw: 1.6, head: 5.5 });
        txt(svg, 303, 136, "Cations (+)", { cls: "dg-sub", size: 10.5 });

        // External wire + Voltmeter + e- flow
        line(svg, 85, 72, 85, 34, { cls: "dg-ink", sw: 1.8 });
        line(svg, 85, 34, 242, 34, { cls: "dg-ink", sw: 1.8 });
        circle(svg, 260, 34, 18, { cls: "dg-box-good", sw: 1.8 });
        txt(svg, 260, 38, "V", { cls: "dg-lbl-good", size: 13 });
        line(svg, 278, 34, 435, 34, { cls: "dg-ink", sw: 1.8 });
        line(svg, 435, 34, 435, 72, { cls: "dg-ink", sw: 1.8 });
        arrow(svg, 120, 24, 212, 24, { cls: "dg-good", sw: 2, head: 6.5 });
        txt(svg, 166, 17, "e⁻ flow (An → Cat)", { cls: "dg-lbl-good", size: 11.5 });

        // Cell EMF formula in center gap
        txt(svg, 260, 168, "E°_cell = E°_cat − E°_an", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 260, 186, "AN OX  ·  RED CAT", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "phys-projectile-trajectory": {
      title: "Ideal Projectile Motion Trajectory",
      caption: "Horizontal velocity vₓ stays constant while gravity g decelerates vᵧ to zero at the apex H_max, forming a symmetric parabola of range R.",
      aria: "Parabolic projectile trajectory launched from origin at angle theta with velocity v0 decomposed into v0x and v0y, peaking at maximum height Hmax where vy equals 0, and landing at horizontal range R.",
      w: 520, h: 245,
      draw(svg) {
        const ox = 50, oy = 186, rSpan = 356, hPeak = 122;
        axes(svg, ox, oy, 462, 28, { xLabel: "x", yLabel: "y", xLblX: 462, xLblY: oy + 16, yLblX: ox - 6, yLblY: 34 });
        const mx = (u) => ox + u * rSpan; // u in [0, 1]
        const my = (v) => oy - v * hPeak; // v = 4 u (1 - u)
        // Parabola
        plotCurve(svg, (u) => 4 * u * (1 - u), 0, 1, 70, mx, my, { cls: "dg-accent", sw: 2.5 });

        // Launch vector v0 + components
        const vx = ox + 66, vy = oy - 86;
        arrow(svg, ox, oy, vx, vy, { cls: "dg-warn", sw: 2.3, head: 7.5 });
        arrow(svg, ox, oy, vx, oy, { cls: "dg-good", sw: 1.7, dash: "4 3", head: 6 });
        arrow(svg, vx, oy, vx, vy, { cls: "dg-bad", sw: 1.6, dash: "4 3", head: 6 });
        txt(svg, vx - 28, vy - 2, "v₀", { cls: "dg-lbl-warn", size: 12.5 });
        txt(svg, vx + 6, oy - 38, "v₀ᵧ = v₀ sin θ", { cls: "dg-lbl-bad", anchor: "start", size: 11 });
        txt(svg, ox + 34, oy + 16, "v₀ₓ", { cls: "dg-lbl-good", size: 11.5 });
        path(svg, `M${ox + 28} ${oy} A28 28 0 0 0 ${r1(ox + 17)} ${r1(oy - 22)}`, { cls: "dg-warn", sw: 1.5 });
        txt(svg, ox + 37, oy - 11, "θ", { cls: "dg-lbl-warn", size: 12 });

        // Apex point
        const ax = mx(0.5), ay = my(1);
        nodeDot(svg, ax, ay, true, "dg-accent-fill");
        arrow(svg, ax, ay, ax + 54, ay, { cls: "dg-good", sw: 2, head: 6.5 });
        txt(svg, ax + 58, ay + 4, "vₓ = v₀ cos θ (vᵧ = 0)", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        dimArrow(svg, ax, oy, ax, ay, "H_max", { cls: "dg-muted-stroke", ticks: true, ox: -28, oy: 4, lblCls: "dg-lbl" });

        // Gravity arrow
        arrow(svg, 466, 62, 466, 108, { cls: "dg-bad", sw: 2.1, head: 7 });
        txt(svg, 480, 88, "g", { cls: "dg-lbl-bad", anchor: "start", size: 13 });

        // Range arrow
        dimArrow(svg, ox, oy + 28, mx(1), oy + 28, "Range R = (v₀² sin 2θ) / g", {
          cls: "dg-accent", lblCls: "dg-lbl-accent", ticks: true, oy: 16,
        });
        txt(svg, 396, 134, ["H_max = (v₀² sin²θ)/(2g)", "Max R at θ = 45°"], { cls: "dg-sub", size: 11, dy: 15 });
      },
    },

    "phys-thin-lens-rays": {
      title: "Converging Thin Lens Principal Ray Diagram",
      caption: "Three principal rays from an object beyond 2F converge to form a real, inverted image governed by 1/f = 1/d_o + 1/d_i.",
      aria: "Principal optical axis with converging lens at center, focal points F and F prime, upright object arrow at distance do beyond 2F on left, three traced rays converging at an inverted real image arrow at distance di on right.",
      w: 520, h: 240,
      draw(svg) {
        const cx = 266, oy = 118, f = 68;
        // Optical axis
        line(svg, 20, oy, 500, oy, { cls: "dg-muted-stroke", sw: 1.3, dash: "5 3" });
        // Converging lens
        path(svg, `M${cx} ${oy - 72} Q${cx + 16} ${oy} ${cx} ${oy + 72} Q${cx - 16} ${oy} ${cx} ${oy - 72} Z`, {
          cls: "dg-box-accent", sw: 1.8, opacity: 0.65,
        });
        // Focal markers F, 2F
        [cx - 2 * f, cx - f, cx + f, cx + 2 * f].forEach((fx, idx) => {
          line(svg, fx, oy - 4, fx, oy + 4, { cls: "dg-ink", sw: 1.5 });
          txt(svg, fx, oy + 18, ["2F", "F", "F'", "2F'"][idx], { cls: "dg-sub", size: 11 });
        });

        // Object at do = 180 (left of 2F), height ho = 54
        const doDist = 178, ho = 54;
        const ox = cx - doDist, oTopY = oy - ho;
        // Thin lens formula: 1/di = 1/f - 1/do => di = (f * do)/(do - f)
        const diDist = (f * doDist) / (doDist - f); // ~110.1
        const hi = (ho * diDist) / doDist; // ~33.4
        const ix = cx + diDist, iBotY = oy + hi;

        // Object & Image arrows
        arrow(svg, ox, oy, ox, oTopY, { cls: "dg-good", sw: 2.6, head: 7.5 });
        txt(svg, ox - 8, oTopY + 14, "Object", { cls: "dg-lbl-good", anchor: "end", size: 11.5 });
        arrow(svg, ix, oy, ix, iBotY, { cls: "dg-bad", sw: 2.6, head: 7.5 });
        txt(svg, ix + 10, iBotY - 2, ["Real,", "Inverted"], { cls: "dg-lbl-bad", anchor: "start", size: 11, dy: 13 });

        // Ray 1: Parallel -> through F' to image tip
        line(svg, ox, oTopY, cx, oTopY, { cls: "dg-accent", sw: 1.7 });
        arrow(svg, cx, oTopY, ix, iBotY, { cls: "dg-accent", sw: 1.7, head: 6 });
        // Ray 2: Straight through optical center
        arrow(svg, ox, oTopY, ix, iBotY, { cls: "dg-warn", sw: 1.7, head: 6 });
        // Ray 3: Through left F -> hits lens at y = oy + hi -> exits parallel
        line(svg, ox, oTopY, cx, iBotY, { cls: "dg-gap", sw: 1.5, dash: "5 3" });
        arrow(svg, cx, iBotY, ix, iBotY, { cls: "dg-gap", sw: 1.5, dash: "5 3", head: 6 });

        // Distance dimensions
        dimArrow(svg, ox, 198, cx, 198, "d_o", { cls: "dg-muted-stroke", ticks: true, oy: -6, lblCls: "dg-lbl" });
        dimArrow(svg, cx, 198, ix, 198, "d_i", { cls: "dg-muted-stroke", ticks: true, oy: -6, lblCls: "dg-lbl" });
        txt(svg, 260, 228, "Thin Lens:  1/f = 1/d_o + 1/d_i   |   Magnification:  m = −d_i / d_o = h_i / h_o", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "phys-snell-tir": {
      title: "Snell's Law, Critical Angle & Total Internal Reflection",
      caption: "Light moving from denser (n₁) to rarer (n₂) medium bends away from the normal; beyond θ꜀ = arcsin(n₂/n₁), 100% reflects internally.",
      aria: "Two panels with horizontal interface between upper rarer medium n2 and lower denser medium n1: left shows refraction bending away from the normal (theta2 greater than theta1); right shows critical ray skimming the boundary at theta_c and a steeper ray undergoing total internal reflection.",
      w: 520, h: 245,
      draw(svg) {
        const iy = 114;
        // Left panel: Snell refraction
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        rect(svg, 13, iy, 238, 117, { cls: "dg-accent-soft", opacity: 0.45 });
        line(svg, 12, iy, 252, iy, { cls: "dg-ink", sw: 1.8 });
        txt(svg, 132, 31, "Refraction (θ₁ < θ꜀)", { cls: "dg-head", size: 12 });
        txt(svg, 24, 52, "n₂ (Air, rarer)", { cls: "dg-sub", anchor: "start", size: 11 });
        txt(svg, 24, 198, "n₁ (Glass/Water, n₁ > n₂)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });
        // Normal
        line(svg, 132, 46, 132, 186, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        // Incident ray from bottom-left to (132, iy)
        arrow(svg, 88, 184, 132, iy, { cls: "dg-warn", sw: 2.2, head: 7 });
        // Refracted ray bending away from normal (larger angle)
        arrow(svg, 132, iy, 212, 60, { cls: "dg-accent", sw: 2.2, head: 7 });
        txt(svg, 116, 162, "θ₁", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 152, 86, "θ₂ > θ₁", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        txt(svg, 132, 220, "n₁ sin θ₁ = n₂ sin θ₂", { cls: "dg-lbl", size: 12 });

        // Right panel: Critical angle & TIR
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        rect(svg, 269, iy, 238, 117, { cls: "dg-accent-soft", opacity: 0.45 });
        line(svg, 268, iy, 508, iy, { cls: "dg-ink", sw: 1.8 });
        txt(svg, 388, 31, "Critical Angle & TIR", { cls: "dg-head", size: 12 });
        line(svg, 388, 46, 388, 186, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        // Critical ray -> skims along boundary (dashed good)
        line(svg, 336, 182, 388, iy, { cls: "dg-good", sw: 1.7, dash: "5 3" });
        arrow(svg, 388, iy, 492, iy, { cls: "dg-good", sw: 1.8, dash: "5 3", head: 6.5 });
        txt(svg, 464, iy - 10, "θ₂ = 90°", { cls: "dg-lbl-good", size: 11 });
        // TIR ray (steeper angle > theta_c) reflects back into n1
        arrow(svg, 294, 174, 388, iy, { cls: "dg-bad", sw: 2.3, head: 7 });
        arrow(svg, 388, iy, 482, 174, { cls: "dg-bad", sw: 2.3, head: 7 });
        txt(svg, 322, 150, "θ₁ > θ꜀", { cls: "dg-lbl-bad", size: 11.5 });
        txt(svg, 456, 150, "100% TIR", { cls: "dg-lbl-bad", size: 11.5 });
        txt(svg, 388, 220, "sin θ꜀ = n₂ / n₁  (requires n₁ > n₂)", { cls: "dg-lbl-bad", size: 11.5 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-03-08: THERMODYNAMICS & FLUID MECHANICS (4)
    // ------------------------------------------------------------------------
    "thermo-pv-processes": {
      title: "Ideal Gas Polytropic Processes on a P–V Diagram",
      caption: "All four textbook gas processes follow P Vⁿ = C from state 1; steeper curves (higher n) drop pressure faster, and area under the curve equals boundary work.",
      aria: "Pressure versus volume diagram radiating four curves from state 1: horizontal isobaric (n=0), hyperbolic isothermal (n=1), steeper isentropic/adiabatic (n=k), and vertical isochoric (n=infinity), with shaded work area under the isothermal curve.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 56, oy = 198, w = 286, h = 158;
        axes(svg, ox, oy, ox + w + 18, oy - h - 18, { xLabel: "Volume V", yLabel: "Pressure P", xLblX: ox + w + 18, xLblY: oy + 16, yLblX: ox + 6, yLblY: 26, yAnchor: "start" });
        const mx = (v) => ox + ((v - 0.25) / 2.85) * w;
        const my = (p) => oy - (p / 1.4) * h;

        // Common state 1 at V = 1.0, P = 1.0
        const s1x = mx(1.0), s1y = my(1.0);

        // Shaded work area under isothermal (n=1) from V=1 to 2.45
        plotCurve(svg, (v) => 1.0 / v, 1.0, 2.45, 50, mx, my, {
          cls: "dg-accent", sw: 2.4, fillBaseY: oy, fillCls: "dg-accent-soft", fillOpacity: 0.45,
        });
        // Isobaric (n=0): P = 1.0 horizontal
        arrow(svg, s1x, s1y, mx(2.45), s1y, { cls: "dg-good", sw: 2.3, head: 7 });
        // Isentropic (n=k=1.4): steeper PV^1.4 = 1
        plotCurve(svg, (v) => Math.pow(1.0 / v, 1.4), 1.0, 2.45, 50, mx, my, { cls: "dg-warn", sw: 2.3, dash: "6 3" });
        // Isochoric (n=inf): V = 1.0 vertical
        arrow(svg, s1x, s1y, s1x, my(0.22), { cls: "dg-bad", sw: 2.3, head: 7 });

        // State 1 dot
        circle(svg, s1x, s1y, 5, { cls: "dg-ink-fill" });
        txt(svg, s1x - 10, s1y - 8, "State 1", { cls: "dg-head", anchor: "end", size: 11.5 });

        // Direct curve labels (all cleanly clear of curves & right box)
        txt(svg, mx(1.78), s1y - 8, "n=0 (Isobaric)", { cls: "dg-lbl-good", anchor: "middle", size: 11 });
        txt(svg, mx(2.48), my(1 / 2.45) - 4, "n=1 (Isothermal)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });
        txt(svg, mx(2.48), my(Math.pow(1 / 2.45, 1.4)) + 10, "n=k (Isentropic)", { cls: "dg-lbl-warn", anchor: "start", size: 11 });
        txt(svg, s1x - 8, my(0.48), ["n=∞", "(Isochoric)"], { cls: "dg-lbl-bad", anchor: "end", size: 10.5, dy: 13 });
        txt(svg, mx(1.85), oy - 11, "Area = ∫P dV", { cls: "dg-lbl-accent", size: 11 });

        // Right quick reference
        rect(svg, 366, 22, 142, 92, { cls: "dg-panel", rx: 8 });
        txt(svg, 437, 42, "Polytropic P Vⁿ = C", { cls: "dg-head", size: 11.5 });
        txt(svg, 437, 62, ["Isochoric: W = 0", "Isobaric: W = PΔV", "Isothermal: P₁V₁ln(V₂/V₁)"], { cls: "dg-sub", size: 10.5, dy: 15 });
        txt(svg, 260, 236, "Steeper slope as n grows:  0 (Isobaric) < 1 (Isothermal) < k (Adiabatic) < ∞", { cls: "dg-sub", size: 10.5 });
      },
    },

    "thermo-carnot-engine-hp": {
      title: "Heat Engine vs Heat Pump / Refrigerator Energy Flow",
      caption: "Heat engines convert part of high-temperature heat Q_H into work W; refrigerators and heat pumps spend work W to move heat uphill from T_L to T_H.",
      aria: "Side-by-side thermodynamic cycle block diagrams between Hot Reservoir TH and Cold Reservoir TL: left shows Heat Engine taking QH down, outputting Wnet right, rejecting QL down; right shows Heat Pump or Refrigerator taking QL up and Win left to deliver QH up.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Heat Engine
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 30, "Heat Engine (Power Cycle)", { cls: "dg-head", size: 12 });
        badge(svg, 56, 38, 120, 26, "Hot Reservoir (T_H)", { cls: "dg-box-bad", lblCls: "dg-lbl-bad", rx: 5, size: 11 });
        badge(svg, 56, 158, 120, 26, "Cold Reservoir (T_L)", { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 5, size: 11 });
        circle(svg, 116, 111, 22, { cls: "dg-box-warn", sw: 1.8 });
        txt(svg, 116, 115, "HE", { cls: "dg-lbl-warn", size: 12.5 });
        arrow(svg, 116, 64, 116, 89, { cls: "dg-bad", sw: 2.2, head: 6.5 });
        txt(svg, 102, 81, "Q_H", { cls: "dg-lbl-bad", anchor: "end", size: 11.5 });
        arrow(svg, 116, 133, 116, 158, { cls: "dg-accent", sw: 2.2, head: 6.5 });
        txt(svg, 102, 149, "Q_L", { cls: "dg-lbl-accent", anchor: "end", size: 11.5 });
        arrow(svg, 138, 111, 198, 111, { cls: "dg-good", sw: 2.3, head: 7 });
        txt(svg, 202, 107, "W_net", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        txt(svg, 202, 122, "=Q_H−Q_L", { cls: "dg-sub", anchor: "start", size: 10.5 });
        txt(svg, 132, 204, "η_Carnot = 1 − (T_L / T_H)", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 132, 221, "Always use Kelvin (K) or °R!", { cls: "dg-sub", size: 10.5 });

        // Right: Heat Pump / Refrigerator
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 30, "Refrigerator / Heat Pump", { cls: "dg-head", size: 12 });
        badge(svg, 312, 38, 120, 26, "Hot Space (T_H)", { cls: "dg-box-bad", lblCls: "dg-lbl-bad", rx: 5, size: 11 });
        badge(svg, 312, 158, 120, 26, "Cold Space (T_L)", { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 5, size: 11 });
        circle(svg, 372, 111, 22, { cls: "dg-box-good", sw: 1.8 });
        txt(svg, 372, 115, "R/HP", { cls: "dg-lbl-good", size: 11.5 });
        arrow(svg, 372, 89, 372, 64, { cls: "dg-bad", sw: 2.2, head: 6.5 });
        txt(svg, 358, 81, "Q_H", { cls: "dg-lbl-bad", anchor: "end", size: 11.5 });
        arrow(svg, 372, 158, 372, 133, { cls: "dg-accent", sw: 2.2, head: 6.5 });
        txt(svg, 358, 149, "Q_L", { cls: "dg-lbl-accent", anchor: "end", size: 11.5 });
        arrow(svg, 456, 111, 394, 111, { cls: "dg-warn", sw: 2.3, head: 7 });
        txt(svg, 458, 107, "W_in", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        txt(svg, 458, 122, "input", { cls: "dg-sub", anchor: "start", size: 10.5 });
        txt(svg, 388, 204, "COP_R = T_L / (T_H − T_L)", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 388, 221, "COP_HP = COP_R + 1", { cls: "dg-lbl-warn", size: 11.5 });
      },
    },

    "fluid-bernoulli-egl-hgl": {
      title: "Bernoulli's Equation, Energy Grade Line (EGL) & HGL",
      caption: "Where a pipe narrows, fluid speeds up so velocity head v²/(2g) grows and pressure head P/γ dips—dropping the HGL while total EGL drops only by friction loss h_L.",
      aria: "Pipe narrowing from wide Section 1 to narrow Section 2 above datum z=0, with two standpipes showing pressure head P/gamma up to the Hydraulic Grade Line (HGL) and velocity head v^2/(2g) bridging between HGL and Energy Grade Line (EGL).",
      w: 520, h: 255,
      draw(svg) {
        const datumY = 216;
        // Datum line
        line(svg, 24, datumY, 496, datumY, { cls: "dg-ink", sw: 1.6, dash: "6 3" });
        txt(svg, 494, datumY + 14, "Datum (z = 0)", { cls: "dg-sub", anchor: "end", size: 11 });

        // Pipe geometry: wide on left (center y=170, half-h=20), narrows to right (center y=156, half-h=11)
        path(svg, "M36 150 H176 C220 150, 248 145, 290 145 H468 V167 H290 C248 167, 220 190, 176 190 H36 Z", {
          cls: "dg-box-accent", sw: 1.8, opacity: 0.45,
        });
        path(svg, "M36 150 H176 C220 150, 248 145, 290 145 H468", { cls: "dg-ink", sw: 1.9 });
        path(svg, "M36 190 H176 C220 190, 248 167, 290 167 H468", { cls: "dg-ink", sw: 1.9 });
        // Flow arrows inside pipe
        arrow(svg, 56, 170, 102, 170, { cls: "dg-accent", sw: 2, head: 6.5 });
        txt(svg, 78, 162, "v₁", { cls: "dg-lbl-accent", size: 11.5 });
        arrow(svg, 398, 156, 456, 156, { cls: "dg-accent", sw: 2.2, head: 6.5 });
        txt(svg, 426, 141, "v₂ > v₁", { cls: "dg-lbl-accent", size: 11.5 });

        // EGL (ideal horizontal at y=40, real gently sloped down to y=52)
        line(svg, 40, 40, 466, 40, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        line(svg, 40, 40, 466, 54, { cls: "dg-warn", sw: 2.3 });
        txt(svg, 118, 30, "EGL = z + P/γ + v²/(2g)", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 470, 49, "h_L", { cls: "dg-lbl-warn", anchor: "start", size: 11 });

        // HGL: at x=126 (wide), v1 small so HGL near EGL (y=58); at x=346 (narrow), v2 large so HGL dips to y=104
        path(svg, "M40 58 H176 C224 58, 250 104, 294 104 H466", { cls: "dg-good", sw: 2.3 });
        txt(svg, 274, 119, "HGL = z + P/γ", { cls: "dg-lbl-good", size: 11.5 });

        // Piezometer tubes at Section 1 (x=136) and Section 2 (x=348)
        // Sec 1
        rect(svg, 130, 58, 12, 92, { cls: "dg-box-accent", sw: 1.2, opacity: 0.55 });
        line(svg, 130, 52, 130, 150, { cls: "dg-ink", sw: 1.4 });
        line(svg, 142, 52, 142, 150, { cls: "dg-ink", sw: 1.4 });
        dimArrow(svg, 116, 40, 116, 58, "v₁²/2g", { cls: "dg-warn", lblCls: "dg-lbl-warn", ox: -28, oy: 4, size: 10.5 });
        dimArrow(svg, 116, 58, 116, 170, "P₁/γ", { cls: "dg-good", lblCls: "dg-lbl-good", ox: -24, oy: 4, size: 11 });
        dimArrow(svg, 116, 170, 116, datumY, "z₁", { cls: "dg-muted-stroke", lblCls: "dg-sub", ox: -16, oy: 4, size: 11 });

        // Sec 2
        rect(svg, 342, 104, 12, 41, { cls: "dg-box-accent", sw: 1.2, opacity: 0.55 });
        line(svg, 342, 96, 342, 145, { cls: "dg-ink", sw: 1.4 });
        line(svg, 354, 96, 354, 145, { cls: "dg-ink", sw: 1.4 });
        dimArrow(svg, 368, 50, 368, 104, "v₂²/2g", { cls: "dg-warn", lblCls: "dg-lbl-warn", ox: 28, oy: 4, size: 11 });
        dimArrow(svg, 368, 104, 368, 156, "P₂/γ", { cls: "dg-good", lblCls: "dg-lbl-good", ox: 24, oy: 4, size: 11 });
        dimArrow(svg, 368, 156, 368, datumY, "z₂", { cls: "dg-muted-stroke", lblCls: "dg-sub", ox: 16, oy: 4, size: 11 });

        txt(svg, 260, 243, "Energy Balance:  z₁ + P₁/γ + v₁²/(2g) = z₂ + P₂/γ + v₂²/(2g) + h_L", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "fluid-u-tube-manometer": {
      title: "U-Tube Manometer Equal-Pressure Datum Rule",
      caption: "Step down by +γh and up by −γh; points 1 and 2 at the same elevation inside one continuous heavy gauge fluid share equal pressure.",
      aria: "Pipe A connected to a U-tube manometer filled with pipe fluid gamma1 on the left down to level 1 and heavier gauge fluid gamma_m rising by height h2 in the right leg open to atmospheric pressure Patm, with dashed datum line P1 = P2.",
      w: 520, h: 252,
      draw(svg) {
        // Pipe A circle
        circle(svg, 78, 70, 23, { cls: "dg-box-accent", sw: 2 });
        txt(svg, 78, 74, "P_A", { cls: "dg-lbl-accent", size: 13 });

        // U-tube geometry: left tube x=[132..150], right tube x=[206..224] => cx=178, inner r=28, outer r=46, bend y=166 (bottom=212)
        path(svg, "M101 63 H150 V148 H132 V77 H101 Z", { cls: "dg-accent-soft", opacity: 0.7 });
        rect(svg, 132, 148, 18, 18, { cls: "dg-warn-soft", opacity: 0.9 });
        rect(svg, 206, 56, 18, 110, { cls: "dg-warn-soft", opacity: 0.9 });
        path(svg, "M132 166 A46 46 0 0 0 224 166 L206 166 A28 28 0 0 1 150 166 Z", { cls: "dg-warn-soft", opacity: 0.9 });

        // Tube glass outline
        path(svg, "M101 62 H150 V166 A28 28 0 0 0 206 166 V36", { cls: "dg-ink", sw: 2 });
        path(svg, "M101 78 H132 V166 A46 46 0 0 0 224 166 V36", { cls: "dg-ink", sw: 2 });
        // Meniscus levels
        line(svg, 132, 148, 150, 148, { cls: "dg-warn", sw: 2 });
        line(svg, 206, 56, 224, 56, { cls: "dg-warn", sw: 2 });
        txt(svg, 215, 26, "Open (P_atm)", { cls: "dg-sub", size: 11 });

        // Equal pressure datum line at y = 148
        line(svg, 114, 148, 268, 148, { cls: "dg-bad", sw: 1.5, dash: "4 3" });
        nodeDot(svg, 141, 148, true, "dg-bad-fill");
        nodeDot(svg, 215, 148, true, "dg-bad-fill");
        txt(svg, 122, 163, "1", { cls: "dg-lbl-bad", size: 11.5 });
        txt(svg, 234, 163, "2 (P₁=P₂)", { cls: "dg-lbl-bad", anchor: "start", size: 11 });

        // Height dimensions h1 and h2
        line(svg, 78, 70, 118, 70, { cls: "dg-muted-stroke", sw: 1.1, dash: "3 2" });
        dimArrow(svg, 102, 70, 102, 148, "h₁", { cls: "dg-accent", lblCls: "dg-lbl-accent", ticks: true, ox: -15, oy: 4 });
        dimArrow(svg, 248, 56, 248, 148, "h₂", { cls: "dg-warn", lblCls: "dg-lbl-warn", ticks: true, ox: 15, oy: 4 });
        txt(svg, 178, 106, "γ₁", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, 178, 235, "Gauge fluid γ_m", { cls: "dg-lbl-warn", size: 11.5 });

        // Right equation card
        rect(svg, 304, 28, 204, 194, { cls: "dg-panel", rx: 8 });
        txt(svg, 406, 52, "Manometer Rule", { cls: "dg-head", size: 12 });
        txt(svg, 406, 78, ["Going DOWN:  + γh", "Going UP:  − γh"], { cls: "dg-lbl", size: 11.5, dy: 16 });
        txt(svg, 406, 122, "P_A + γ₁h₁ − γ_m h₂ = P_atm", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 406, 148, "P_A(gage) = γ_m h₂ − γ₁h₁", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 406, 182, ["Note: Points 1 & 2 must be", "in the SAME continuous fluid!"], { cls: "dg-sub", size: 10.5, dy: 14 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-04-05: MECHANICS & STRENGTH OF MATERIALS (5)
    // ------------------------------------------------------------------------
    "mech-parallelogram-moment": {
      title: "Force Resultant (Parallelogram Law) & Moment Arm",
      caption: "Two concurrent forces add along the parallelogram diagonal R; torque about pivot O equals force F times perpendicular lever arm d⊥.",
      aria: "Left shows two concurrent forces F1 and F2 separated by angle theta forming a parallelogram whose diagonal is resultant R. Right shows pivot O, angled force F along its dashed line of action, perpendicular distance d perpendicular with right-angle mark, and rotation moment Mo = F d.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Parallelogram Law
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Parallelogram / Cosine Law", { cls: "dg-head", size: 12 });
        const ox = 44, oy = 166;
        const f1 = [172, 166], f2 = [94, 88], rTip = [222, 88];
        poly(svg, [[ox, oy], f1, rTip, f2], { cls: "dg-accent-soft", opacity: 0.35 });
        line(svg, f1[0], f1[1], rTip[0], rTip[1], { cls: "dg-muted-stroke", sw: 1.4, dash: "4 3" });
        line(svg, f2[0], f2[1], rTip[0], rTip[1], { cls: "dg-muted-stroke", sw: 1.4, dash: "4 3" });
        arrow(svg, ox, oy, f1[0], f1[1], { cls: "dg-ink", sw: 2.2, head: 7 });
        arrow(svg, ox, oy, f2[0], f2[1], { cls: "dg-warn", sw: 2.2, head: 7 });
        arrow(svg, ox, oy, rTip[0], rTip[1], { cls: "dg-accent", sw: 2.6, head: 8 });
        path(svg, `M${ox + 34} ${oy} A34 34 0 0 0 ${r1(ox + 18)} ${r1(oy - 28)}`, { cls: "dg-warn", sw: 1.4 });
        txt(svg, ox + 40, oy - 14, "θ", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 114, oy + 16, "F₁", { cls: "dg-lbl", size: 12 });
        txt(svg, 56, 118, "F₂", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, 152, 118, "R", { cls: "dg-lbl-accent", size: 13 });
        txt(svg, 132, 204, "R² = F₁² + F₂² + 2F₁F₂ cos θ", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 221, "(+ sign uses angle θ between tails!)", { cls: "dg-sub", size: 10.5 });

        // Right: Moment M = F * d_perp
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Moment About Pivot O", { cls: "dg-head", size: 12 });
        const px = 312, py = 162;
        // Line of action (slope -0.5 -> from (332, 62) to (480, 136))
        line(svg, 336, 62, 484, 136, { cls: "dg-muted-stroke", sw: 1.4, dash: "4 3" });
        arrow(svg, 378, 83, 456, 122, { cls: "dg-warn", sw: 2.5, head: 8 });
        txt(svg, 444, 96, "F", { cls: "dg-lbl-warn", size: 13 });
        txt(svg, 450, 72, "Line of action", { cls: "dg-sub", size: 10.5 });

        // Perpendicular foot from (312,162) onto line passing (336,62) dir (2, 1):
        // dir u = (2,1)/sqrt5; vector p - a = (-24, 100); proj = (-48+100)/5 = 10.4 -> foot = (336+20.8, 62+10.4) = (356.8, 72.4)
        const fx = 356.8, fy = 72.4;
        dimArrow(svg, px, py, fx, fy, "d⊥", { cls: "dg-accent", lblCls: "dg-lbl-accent", ox: -16, oy: 4 });
        // Right angle box at foot
        path(svg, `M${r1(fx - 4.5)} ${r1(fy + 9)} L${r1(fx + 4.5)} ${r1(fy + 13.5)} L${r1(fx + 9)} ${r1(fy + 4.5)}`, { cls: "dg-accent", sw: 1.3 });

        // Pivot O + curved moment arrow
        circle(svg, px, py, 5, { cls: "dg-ink-fill" });
        txt(svg, px - 12, py + 4, "O", { cls: "dg-head", size: 12.5 });
        curvedArrow(svg, `M${px + 22} ${py + 12} A24 24 0 1 1 ${px + 18} ${py - 16}`, px + 18, py - 16, 40, { cls: "dg-good", sw: 1.8, head: 6 });
        txt(svg, 388, 204, "M_O = F · d⊥ = r F sin φ", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 388, 221, "CCW (+)  |  CW (−) right-hand rule", { cls: "dg-sub", size: 10.5 });
      },
    },

    "str-beam-shear-moment": {
      title: "Simply Supported Beam: Free-Body, Shear (V) & Moment (M)",
      caption: "Point load P at midspan creates a step jump of P in Shear V and a triangular Bending Moment peaking at M_max = PL/4 where V crosses zero.",
      aria: "Three vertically aligned diagrams for a simply supported beam of length L with central point load P: top Free-Body Diagram showing reactions P/2 at pin A and roller B; middle Shear Force Diagram stepping from +P/2 to -P/2; bottom triangular Bending Moment Diagram peaking at PL/4 at midspan.",
      w: 520, h: 260,
      draw(svg) {
        const xA = 78, xB = 342, xMid = (xA + xB) / 2;
        // Guide vertical lines
        [xA, xMid, xB].forEach((x) => line(svg, x, 46, x, 240, { cls: "dg-grid", sw: 1, dash: "3 3" }));

        // 1. Beam FBD (y = 54)
        txt(svg, 16, 56, "FBD", { cls: "dg-head", anchor: "start", size: 12 });
        rect(svg, xA, 48, xB - xA, 10, { cls: "dg-box", sw: 1.7 });
        pinSupport(svg, xA, 58);
        rollerSupport(svg, xB, 58);
        arrow(svg, xMid, 14, xMid, 47, { cls: "dg-bad", sw: 2.4, head: 7 });
        txt(svg, xMid + 10, 28, "P (at L/2)", { cls: "dg-lbl-bad", anchor: "start", size: 12 });
        txt(svg, xA - 14, 72, "P/2", { cls: "dg-lbl-good", anchor: "end", size: 11 });
        txt(svg, xB + 16, 72, "P/2", { cls: "dg-lbl-good", anchor: "start", size: 11 });

        // 2. Shear V diagram (baseline y = 128)
        const vBase = 128, vH = 26;
        txt(svg, 16, vBase + 4, "Shear V", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        line(svg, xA - 12, vBase, xB + 16, vBase, { cls: "dg-ink", sw: 1.3 });
        rect(svg, xA, vBase - vH, xMid - xA, vH, { cls: "dg-accent-soft", opacity: 0.7 });
        rect(svg, xMid, vBase, xB - xMid, vH, { cls: "dg-warn-soft", opacity: 0.7 });
        path(svg, `M${xA} ${vBase} V${vBase - vH} H${xMid} V${vBase + vH} H${xB} V${vBase}`, { cls: "dg-accent", sw: 2.2 });
        txt(svg, (xA + xMid) / 2, vBase - 9, "+P/2", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, (xMid + xB) / 2, vBase + 18, "−P/2", { cls: "dg-lbl-warn", size: 11.5 });

        // 3. Moment M diagram (baseline y = 232)
        const mBase = 232, mH = 44;
        txt(svg, 16, mBase - 14, "Moment M", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        line(svg, xA - 12, mBase, xB + 16, mBase, { cls: "dg-ink", sw: 1.3 });
        poly(svg, [[xA, mBase], [xMid, mBase - mH], [xB, mBase]], { cls: "dg-good-soft", opacity: 0.7 });
        path(svg, `M${xA} ${mBase} L${xMid} ${mBase - mH} L${xB} ${mBase}`, { cls: "dg-good", sw: 2.4 });
        nodeDot(svg, xMid, mBase - mH, true, "dg-good-fill");
        txt(svg, xMid, mBase - mH - 8, "M_max = PL / 4", { cls: "dg-lbl-good", size: 12 });
        txt(svg, xA, mBase + 15, "0", { cls: "dg-sub", size: 11 });
        txt(svg, xMid, mBase + 15, "L/2", { cls: "dg-sub", size: 11 });
        txt(svg, xB, mBase + 15, "L", { cls: "dg-sub", size: 11 });

        // Right rules box
        rect(svg, 372, 28, 136, 206, { cls: "dg-panel", rx: 8 });
        txt(svg, 440, 52, "V–M Calculus", { cls: "dg-head", size: 12 });
        txt(svg, 440, 80, ["dV / dx = −w(x)", "dM / dx = V(x)"], { cls: "dg-lbl-accent", size: 11.5, dy: 16 });
        txt(svg, 440, 124, ["ΔM = Area under", "Shear V curve"], { cls: "dg-lbl-good", size: 11.5, dy: 15 });
        txt(svg, 440, 168, ["Peak M occurs", "where V = 0!"], { cls: "dg-lbl-warn", size: 11.5, dy: 15 });
        txt(svg, 440, 214, "UDL: M_max = wL²/8", { cls: "dg-sub", size: 10.5 });
      },
    },

    "str-pressure-vessel": {
      title: "Thin-Walled Pressure Vessel: Hoop vs Longitudinal Stress",
      caption: "In a thin cylinder (r/t ≥ 10), circumferential hoop stress σ_h = pr/t is exactly twice the longitudinal stress σ_L = pr/(2t).",
      aria: "Cutaway cylindrical thin-walled pressure vessel showing internal pressure p arrows, wall thickness t, radius r, circumferential hoop stress arrows around the wall, and longitudinal axial stress arrows along the cylinder length, with formulas comparing cylinder and sphere on the right.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Cylinder cutaway
        rect(svg, 12, 12, 294, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 159, 31, "Thin Cylinder Cutaway (r / t ≥ 10)", { cls: "dg-head", size: 12 });

        // Cylinder body
        path(svg, "M78 72 H222 A24 54 0 0 1 222 180 H78", { cls: "dg-box-accent", sw: 1.8, opacity: 0.4 });
        line(svg, 78, 72, 222, 72, { cls: "dg-ink", sw: 2 });
        line(svg, 78, 180, 222, 180, { cls: "dg-ink", sw: 2 });
        path(svg, "M222 72 A24 54 0 0 1 222 180", { cls: "dg-ink", sw: 2 });
        // Front elliptical cut (outer & inner showing wall thickness t)
        ellipse(svg, 78, 126, 24, 54, { cls: "dg-box", sw: 2 });
        ellipse(svg, 78, 126, 17, 45, { cls: "dg-box-accent", sw: 1.5 });
        // Center radius arrow
        arrow(svg, 78, 126, 78, 82, { cls: "dg-ink", sw: 1.5, head: 5.5 });
        txt(svg, 86, 108, "r", { cls: "dg-lbl", size: 12 });
        // Internal pressure p arrows inside
        arrow(svg, 150, 126, 150, 82, { cls: "dg-accent", sw: 1.7, head: 5.5 });
        arrow(svg, 150, 126, 150, 170, { cls: "dg-accent", sw: 1.7, head: 5.5 });
        txt(svg, 162, 130, "p (internal)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });

        // Hoop stress arrows (circumferential up/down on top/bottom wall)
        curvedArrow(svg, "M128 70 Q152 46 178 70", 178, 70, 38, { cls: "dg-bad", sw: 2.2, head: 6.5 });
        txt(svg, 153, 50, "Hoop σ_h", { cls: "dg-lbl-bad", size: 11.5 });
        // Longitudinal stress arrows (axial right)
        arrow(svg, 238, 108, 286, 108, { cls: "dg-warn", sw: 2.2, head: 6.5 });
        arrow(svg, 238, 144, 286, 144, { cls: "dg-warn", sw: 2.2, head: 6.5 });
        txt(svg, 268, 130, "σ_L", { cls: "dg-lbl-warn", size: 12 });
        // Wall thickness t indicator
        txt(svg, 46, 194, "Wall t", { cls: "dg-sub", size: 11 });
        line(svg, 56, 184, 72, 176, { cls: "dg-muted-stroke", sw: 1.2 });
        txt(svg, 159, 218, "Longitudinal seam fails first because σ_h = 2σ_L!", { cls: "dg-lbl-bad", size: 11 });

        // Right comparison box
        rect(svg, 318, 12, 190, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 413, 34, "Stress Formulas", { cls: "dg-head", size: 12 });
        rect(svg, 330, 48, 166, 80, { cls: "dg-box-bad", rx: 6, sw: 1.2 });
        txt(svg, 413, 66, "Cylinder (r/t ≥ 10)", { cls: "dg-head", size: 11.5 });
        txt(svg, 413, 88, "Hoop:  σ_h = p r / t", { cls: "dg-lbl-bad", size: 12 });
        txt(svg, 413, 110, "Axial:  σ_L = p r / (2t)", { cls: "dg-lbl-warn", size: 12 });

        rect(svg, 330, 140, 166, 78, { cls: "dg-box-good", rx: 6, sw: 1.2 });
        txt(svg, 413, 158, "Thin Sphere", { cls: "dg-head", size: 11.5 });
        txt(svg, 413, 182, "All dirs:  σ = p r / (2t)", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 413, 203, "(Half cylinder hoop stress)", { cls: "dg-sub", size: 10.5 });
      },
    },

    "str-mohrs-circle": {
      title: "Mohr's Circle for 2D Plane Stress",
      caption: "Every stress state lies on a circle centered at σ_avg with radius R = τ_max; crossing the σ-axis gives principal stresses σ₁ and σ₂ (where τ = 0).",
      aria: "Mohr's circle plotted on horizontal normal stress sigma and vertical shear stress tau axes, centered at C = (sigma_avg, 0) with radius R = tau_max, showing principal stresses sigma1 and sigma2 on the horizontal axis, diameter connecting (sigma_x, tau_xy) and (sigma_y, -tau_xy), and double rotation angle 2 theta_p.",
      w: 520, h: 255,
      draw(svg) {
        const axX = 76, ay = 132;
        const cx = 198, r = 74;
        // Axes
        axes(svg, axX, ay, 326, 20, { xStart: 36, yStart: 236, xLabel: "σ", yLabel: "τ", xLblX: 326, xLblY: ay + 16, yLblX: axX - 8, yLblY: 28 });
        // Circle
        circle(svg, cx, ay, r, { cls: "dg-box-accent", sw: 2.3 });
        // Center C
        nodeDot(svg, cx, ay, true, "dg-ink-fill");
        txt(svg, cx + 6, ay + 16, "C(σ_avg)", { cls: "dg-lbl", anchor: "start", size: 11 });

        // Diameter at angle 2*theta_p = 38 deg
        const ang = (38 * Math.PI) / 180;
        const x1 = cx + r * Math.cos(ang), y1 = ay - r * Math.sin(ang);
        const x2 = cx - r * Math.cos(ang), y2 = ay + r * Math.sin(ang);
        line(svg, x2, y2, x1, y1, { cls: "dg-warn", sw: 2 });
        nodeDot(svg, x1, y1, true, "dg-warn-fill");
        nodeDot(svg, x2, y2, true, "dg-warn-fill");
        txt(svg, x1 + 8, y1 - 4, "(σₓ, τₓᵧ)", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });
        txt(svg, x2 - 8, y2 + 14, "(σᵧ, −τₓᵧ)", { cls: "dg-lbl-warn", anchor: "end", size: 11 });

        // 2*theta_p arc
        path(svg, `M${cx + 28} ${ay} A28 28 0 0 0 ${r1(cx + 28 * Math.cos(ang))} ${r1(ay - 28 * Math.sin(ang))}`, { cls: "dg-warn", sw: 1.5 });
        txt(svg, cx + 40, ay - 8, "2θₚ", { cls: "dg-lbl-warn", size: 11.5 });

        // Principal stresses sigma1, sigma2
        nodeDot(svg, cx + r, ay, true, "dg-good-fill");
        nodeDot(svg, cx - r, ay, true, "dg-good-fill");
        txt(svg, cx + r + 8, ay - 7, "σ₁", { cls: "dg-lbl-good", anchor: "start", size: 12.5 });
        txt(svg, cx - r - 8, ay - 7, "σ₂", { cls: "dg-lbl-good", anchor: "end", size: 12.5 });

        // Max shear at top of circle
        line(svg, cx, ay, cx, ay - r, { cls: "dg-bad", sw: 1.4, dash: "4 3" });
        nodeDot(svg, cx, ay - r, true, "dg-bad-fill");
        txt(svg, cx, ay - r - 9, "τ_max = R", { cls: "dg-lbl-bad", size: 11.5 });

        // Right equations box
        rect(svg, 342, 22, 166, 208, { cls: "dg-panel", rx: 8 });
        txt(svg, 425, 44, "Mohr's Equations", { cls: "dg-head", size: 12 });
        txt(svg, 425, 70, "σ_avg = (σₓ + σᵧ) / 2", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 425, 96, ["Radius R = τ_max:", "√[((σₓ−σᵧ)/2)² + τₓᵧ²]"], { cls: "dg-lbl-bad", size: 11, dy: 15 });
        txt(svg, 425, 140, "σ₁,₂ = σ_avg ± R", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 425, 168, "tan(2θₚ) = 2τₓᵧ / (σₓ−σᵧ)", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, 425, 200, ["Physical angle θ is HALF", "the circle angle 2θ!"], { cls: "dg-sub", size: 10.5, dy: 14 });
      },
    },

    "str-euler-buckling": {
      title: "Euler Column Buckling — Effective Length Factor K",
      caption: "End restraints set effective length L_e = KL; stiffer supports cut K in half and quadruple critical buckling load P_cr = π²EI / (KL)².",
      aria: "Four vertical columns side by side showing buckled curves and effective length factors: Pinned-Pinned K=1.0, Fixed-Free K=2.0, Fixed-Pinned K=0.7, and Fixed-Fixed K=0.5, with Euler critical load formula Pcr = pi^2 EI / (KL)^2 underneath.",
      w: 520, h: 250,
      draw(svg) {
        const topY = 46, botY = 176, L = botY - topY;
        // Draw each column cleanly with explicit points for vertical buckling curves
        const drawBuckle = (cx, title, kTxt, loadTxt, xOffFn, topKind, botKind) => {
          // Reference vertical dashed centerline
          line(svg, cx, topY, cx, botY, { cls: "dg-grid", sw: 1.2, dash: "4 3" });
          // Downward load P arrow
          arrow(svg, cx, 16, cx, topY - 4, { cls: "dg-bad", sw: 2, head: 6 });
          // Buckled curve
          const pts = [];
          for (let i = 0; i <= 40; i++) {
            const u = i / 40; // 0 at bottom -> 1 at top
            pts.push([cx + xOffFn(u), botY - u * L]);
          }
          path(svg, pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-accent", sw: 2.5 });

          // Supports
          if (botKind === "fixed") {
            line(svg, cx - 22, botY, cx + 22, botY, { cls: "dg-ink", sw: 2.2 });
            hatchRect(svg, cx - 20, botY, 40, 9, 6);
          } else {
            pinSupport(svg, cx, botY);
          }
          if (topKind === "fixed") {
            line(svg, cx - 18, topY, cx + 18, topY, { cls: "dg-ink", sw: 2.2 });
          } else if (topKind === "pin") {
            circle(svg, cx, topY, 4, { cls: "dg-node-open" });
          }
          txt(svg, cx, 206, title, { cls: "dg-lbl", size: 11.5 });
          txt(svg, cx, 222, `${kTxt} (${loadTxt})`, { cls: "dg-lbl-accent", size: 11 });
        };

        drawBuckle(72, "Pin–Pin", "K = 1.0", "1× P₀", (u) => 20 * Math.sin(Math.PI * u), "pin", "pin");
        drawBuckle(196, "Fixed–Free", "K = 2.0", "0.25× P₀", (u) => 24 * (1 - Math.cos((Math.PI * u) / 2)), "free", "fixed");
        drawBuckle(322, "Fixed–Pin", "K = 0.7", "2× P₀", (u) => 20 * (Math.sin(Math.PI * u) * u * 1.15), "pin", "fixed");
        drawBuckle(448, "Fixed–Fixed", "K = 0.5", "4× P₀", (u) => 11 * (1 - Math.cos(2 * Math.PI * u)), "fixed", "fixed");

        txt(svg, 260, 243, "Euler Buckling:  P_cr = π² E I / (K L)²  (smaller K → stronger column)", { cls: "dg-lbl-warn", size: 11.5 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-06-07: ENGINEERING ECONOMY (3)
    // ------------------------------------------------------------------------
    "econ-cash-flow": {
      title: "Standard Engineering Economy Cash-Flow Diagram",
      caption: "Downward arrows show cash outflows (costs like initial investment P), while upward arrows show inflows (annual revenue A and salvage value F).",
      aria: "Horizontal timeline from year 0 to year n showing a downward initial investment arrow P at t=0, equal upward uniform annual series arrows A at t=1 through t=n, and a taller combined upward salvage value arrow F at t=n.",
      w: 520, h: 240,
      draw(svg) {
        const y0 = 132, xStart = 64, xEnd = 458;
        // Legend top
        txt(svg, 260, 22, "Up = Cash Inflow (+)  |  Down = Cash Outflow (−)  |  End-of-Period", { cls: "dg-sub", size: 11 });

        // Timeline horizontal bar
        line(svg, xStart - 16, y0, xEnd + 16, y0, { cls: "dg-ink", sw: 2 });
        const xs = [64, 134, 204, 274, 344, 434];
        const lbls = ["0", "1", "2", "3", "···", "n"];
        xs.forEach((x, idx) => {
          if (lbls[idx] === "···") {
            txt(svg, x, y0 + 18, "···", { cls: "dg-head", size: 14 });
            return;
          }
          line(svg, x, y0 - 4, x, y0 + 4, { cls: "dg-ink", sw: 1.5 });
          txt(svg, x, y0 + 18, `t = ${lbls[idx]}`, { cls: "dg-lbl", size: 11 });
        });

        // Initial cost P downward at t = 0
        arrow(svg, xs[0], y0, xs[0], y0 + 78, { cls: "dg-bad", sw: 2.6, head: 8 });
        txt(svg, xs[0] + 10, y0 + 68, ["Initial Cost P", "(Outflow)"], { cls: "dg-lbl-bad", anchor: "start", size: 11.5, dy: 14 });

        // Uniform annual inflows A at t = 1, 2, 3, n
        [xs[1], xs[2], xs[3], xs[5]].forEach((x) => {
          arrow(svg, x, y0, x, y0 - 54, { cls: "dg-good", sw: 2.2, head: 7 });
        });
        line(svg, xs[1], y0 - 54, xs[5], y0 - 54, { cls: "dg-good", sw: 1.2, dash: "4 3" });
        txt(svg, 250, y0 - 64, "Uniform Annual Series A (Inflows)", { cls: "dg-lbl-good", size: 12 });

        // Extra salvage / future value F at t = n
        arrow(svg, xs[5], y0 - 54, xs[5], y0 - 94, { cls: "dg-accent", sw: 2.5, head: 7.5 });
        txt(svg, xs[5] + 10, y0 - 78, ["+ Salvage", "Value F"], { cls: "dg-lbl-accent", anchor: "start", size: 11.5, dy: 14 });

        // Bottom equivalence formula
        txt(svg, 260, 228, "Time Value of Money:  F = P(1 + i)ⁿ   |   P = A · [1 − (1 + i)⁻ⁿ] / i", { cls: "dg-lbl", size: 11.5 });
      },
    },

    "econ-break-even": {
      title: "Break-Even Analysis: Cost vs Revenue",
      caption: "Total Revenue crosses Total Cost at break-even volume Q_BE = FC / (p − v); producing above Q_BE generates profit while below incurs loss.",
      aria: "Graph of Cost and Revenue versus Production Volume Q showing horizontal Fixed Cost line FC, upward sloping Total Cost TC = FC + vQ, steeper Total Revenue TR = pQ from origin intersecting TC at Q_BE, with shaded Loss region on left and Profit region on right.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 64, oy = 198, w = 310, h = 158;
        const mx = (u) => ox + u * w;
        const my = (v) => oy - v * h;
        // FC = 0.34, TC(u) = 0.34 + 0.44 u, TR(u) = 1.02 u => intersect at u = 0.34 / 0.58 = 0.586, v = 0.598
        const uBE = 0.34 / 0.58;
        const vBE = 1.02 * uBE;

        // Shaded Loss & Profit triangles
        poly(svg, [[mx(0), my(0)], [mx(0), my(0.34)], [mx(uBE), my(vBE)]], { cls: "dg-bad-soft", opacity: 0.6 });
        poly(svg, [[mx(uBE), my(vBE)], [mx(0.95), my(0.34 + 0.44 * 0.95)], [mx(0.95), my(1.02 * 0.95)]], { cls: "dg-good-soft", opacity: 0.6 });

        axes(svg, ox, oy, ox + w + 18, oy - h - 18, { xLabel: "Volume Q (units)", yLabel: "₱ / $", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox - 6, yLblY: 30 });

        // Fixed Cost line
        line(svg, ox, my(0.34), mx(0.95), my(0.34), { cls: "dg-muted-stroke", sw: 1.5, dash: "5 3" });
        txt(svg, ox - 6, my(0.34) + 4, "FC", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        txt(svg, mx(0.84), my(0.34) + 14, "Fixed Cost", { cls: "dg-sub", size: 10.5 });

        // Total Cost TC & Total Revenue TR
        line(svg, mx(0), my(0.34), mx(0.95), my(0.34 + 0.44 * 0.95), { cls: "dg-warn", sw: 2.3 });
        line(svg, mx(0), my(0), mx(0.95), my(1.02 * 0.95), { cls: "dg-accent", sw: 2.5 });
        txt(svg, mx(0.96), my(1.02 * 0.95) + 4, "TR = pQ", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        txt(svg, mx(0.96), my(0.34 + 0.44 * 0.95) + 4, "TC = FC+vQ", { cls: "dg-lbl-warn", anchor: "start", size: 11 });

        // Break-even dot
        line(svg, mx(uBE), oy, mx(uBE), my(vBE), { cls: "dg-ink", sw: 1.3, dash: "3 2" });
        circle(svg, mx(uBE), my(vBE), 5, { cls: "dg-ink-fill" });
        txt(svg, mx(uBE), oy + 16, "Q_BE", { cls: "dg-head", size: 12 });
        txt(svg, mx(uBE) - 10, my(vBE) - 14, "Break-Even", { cls: "dg-head", anchor: "end", size: 11.5 });

        // Region labels
        txt(svg, mx(0.22), my(0.30), "LOSS", { cls: "dg-lbl-bad", size: 11.5 });
        txt(svg, mx(0.80), my(0.75), "PROFIT", { cls: "dg-lbl-good", size: 11.5 });

        // Bottom formula
        txt(svg, 260, 236, "Break-Even:  Q_BE = FC / (p − v)   where (p − v) = contribution margin / unit", { cls: "dg-lbl", size: 11 });
      },
    },

    "econ-depreciation-curves": {
      title: "Depreciation Methods: Book Value Over Asset Life",
      caption: "Accelerated methods (DDB and SYD) write off more value in early years than Straight-Line (SL), while all methods end at Salvage Value (SV).",
      aria: "Plot of Book Value versus Year from 0 to N comparing Straight-Line (straight diagonal line), Sum-of-Years'-Digits (moderate concave-up curve), and Double-Declining Balance (steepest early drop), all starting at First Cost FC and ending at Salvage Value SV.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 54, oy = 198, w = 274, h = 154;
        const mx = (t) => ox + (t / 5) * w; // N = 5 years
        const my = (v) => oy - v * h; // FC = 1.0, SV = 0.2
        axes(svg, ox, oy, ox + w + 20, oy - h - 18, { xLabel: "Year t", yLabel: "Book Value", xLblX: ox + w + 18, xLblY: oy - 7, yLblX: ox + 6, yLblY: 28, yAnchor: "start" });

        // Salvage value floor
        line(svg, ox, my(0.2), mx(5), my(0.2), { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        txt(svg, ox - 6, my(1.0) + 4, "FC", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        txt(svg, ox - 6, my(0.2) + 4, "SV", { cls: "dg-lbl", anchor: "end", size: 11.5 });
        txt(svg, mx(5), oy + 16, "N", { cls: "dg-lbl", size: 11.5 });
        for (let t = 1; t <= 4; t++) {
          line(svg, mx(t), oy - 3, mx(t), oy + 3, { cls: "dg-ink", sw: 1.2 });
          txt(svg, mx(t), oy + 15, String(t), { cls: "dg-sub", size: 10.5 });
        }

        // SL: linear 1.0 -> 0.2
        line(svg, mx(0), my(1.0), mx(5), my(0.2), { cls: "dg-accent", sw: 2.3 });
        // SYD (N=5, sum=15): cumulative fraction = t(11-t)/30
        plotCurve(svg, (t) => 1.0 - 0.8 * ((t * (11 - t)) / 30), 0, 5, 40, mx, my, { cls: "dg-good", sw: 2.2, dash: "6 3" });
        // DDB (rate = 2/5 = 0.4): BV(t) = max(0.2, (0.6)^t)
        plotCurve(svg, (t) => Math.max(0.2, Math.pow(0.6, t)), 0, 5, 50, mx, my, { cls: "dg-warn", sw: 2.4, dash: "2 3" });

        nodeDot(svg, mx(0), my(1.0), true);
        nodeDot(svg, mx(5), my(0.2), true);

        // Direct curve callouts
        txt(svg, mx(2.7), my(0.66), "SL (Linear)", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
        txt(svg, mx(1.9), my(0.50), "SYD", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        txt(svg, mx(1.15), my(0.37), "DDB (Fastest)", { cls: "dg-lbl-warn", anchor: "start", size: 11.5 });

        // Right legend card (wider with generous padding, clear of x-axis!)
        rect(svg, 366, 30, 144, 170, { cls: "dg-panel", rx: 8 });
        txt(svg, 438, 52, "Annual Write-Off", { cls: "dg-head", size: 11.5 });
        txt(svg, 438, 76, ["SL (solid):", "Constant (FC−SV)/N"], { cls: "dg-lbl-accent", size: 10.5, dy: 14 });
        txt(svg, 438, 118, ["SYD (dashed):", "Declines linearly"], { cls: "dg-lbl-good", size: 10.5, dy: 14 });
        txt(svg, 438, 160, ["DDB (dotted):", "(2/N)·BV; floor SV"], { cls: "dg-lbl-warn", size: 10.5, dy: 14 });
        txt(svg, 260, 236, "Book Value:  BV_m = FC − Total Accumulated Depreciation through year m", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-09: COMPUTERS & DIGITAL LOGIC (4)
    // ------------------------------------------------------------------------
    "comp-logic-gates": {
      title: "Standard IEEE Digital Logic Gates & Boolean Expressions",
      caption: "The six core logic gates map binary inputs A and B to output Y; bubbles at the output denote logical inversion (NOT, NAND, NOR).",
      aria: "Two-by-three grid displaying IEEE logic gate symbols and Boolean equations: AND (Y = A dot B), OR (Y = A + B), NOT (Y = A bar), NAND (Y = overline A dot B), NOR (Y = overline A + B), and XOR (Y = A circled-plus B).",
      w: 520, h: 245,
      draw(svg) {
        const gates = [
          { kind: "AND", eq: "Y = A · B", col: 0, row: 0 },
          { kind: "OR", eq: "Y = A + B", col: 1, row: 0 },
          { kind: "NOT", eq: "Y = A'", col: 2, row: 0, single: true },
          { kind: "NAND", eq: "Y = (A · B)'", col: 0, row: 1 },
          { kind: "NOR", eq: "Y = (A + B)'", col: 1, row: 1 },
          { kind: "XOR", eq: "Y = A ⊕ B", col: 2, row: 1 },
        ];
        const cellW = 160, cellH = 104, gapX = 10, gapY = 12, startX = 12, startY = 14;
        gates.forEach((g) => {
          const x = startX + g.col * (cellW + gapX);
          const y = startY + g.row * (cellH + gapY);
          rect(svg, x, y, cellW, cellH, { cls: "dg-panel", rx: 8 });
          txt(svg, x + cellW / 2, y + 18, g.kind, { cls: "dg-head", size: 12 });
          const gx = x + 54, gy = y + 32, gw = 48, gh = 34;
          const cy = gy + gh / 2;
          // Input leads
          if (g.single) {
            line(svg, gx - 24, cy, gx, cy, { cls: "dg-ink", sw: 1.7 });
            txt(svg, gx - 29, cy + 4, "A", { cls: "dg-sub", anchor: "end", size: 11.5 });
          } else {
            line(svg, gx - 24, gy + 9, gx + (g.kind === "OR" || g.kind === "NOR" ? 4 : g.kind === "XOR" ? 3 : 0), gy + 9, { cls: "dg-ink", sw: 1.7 });
            line(svg, gx - 24, gy + gh - 9, gx + (g.kind === "OR" || g.kind === "NOR" ? 4 : g.kind === "XOR" ? 3 : 0), gy + gh - 9, { cls: "dg-ink", sw: 1.7 });
            txt(svg, gx - 29, gy + 13, "A", { cls: "dg-sub", anchor: "end", size: 11 });
            txt(svg, gx - 29, gy + gh - 5, "B", { cls: "dg-sub", anchor: "end", size: 11 });
          }
          // Output lead
          line(svg, gx + gw, cy, gx + gw + 24, cy, { cls: "dg-accent", sw: 1.8 });
          txt(svg, gx + gw + 29, cy + 4, "Y", { cls: "dg-lbl-accent", anchor: "start", size: 11.5 });
          gateSymbol(svg, g.kind, gx, gy, gw, gh);
          txt(svg, x + cellW / 2, y + 89, g.eq, { cls: "dg-lbl-accent", size: 12 });
        });
      },
    },

    "comp-full-adder": {
      title: "1-Bit Full Adder Built from Two Half Adders",
      caption: "Two XOR gates compute Sum = A ⊕ B ⊕ C_in, while two AND gates into one OR gate generate Carry-out C_out = AB + C_in(A ⊕ B).",
      aria: "Gate-level schematic of a 1-bit full adder with inputs A, B, and Cin feeding two XOR gates to output Sum S, and two AND gates feeding an OR gate to output Carry Cout.",
      w: 520, h: 245,
      draw(svg) {
        // Dashed Half Adder 1 & 2 groups
        rect(svg, 98, 22, 134, 174, { cls: "dg-panel", rx: 8, dash: "4 3" });
        txt(svg, 165, 38, "Half Adder 1", { cls: "dg-sub", size: 11 });
        rect(svg, 246, 22, 126, 174, { cls: "dg-panel", rx: 8, dash: "4 3" });
        txt(svg, 309, 38, "Half Adder 2", { cls: "dg-sub", size: 11 });

        // Inputs A (y=64), B (y=86), Cin (y=154)
        const yA = 64, yB = 86, yCin = 154;
        txt(svg, 28, yA + 4, "A", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 28, yB + 4, "B", { cls: "dg-lbl-accent", size: 12.5 });
        txt(svg, 28, yCin + 4, "C_in", { cls: "dg-lbl-warn", size: 12 });

        // Gate 1: XOR1 at (136, 56, 48, 36) -> mid y=74
        line(svg, 46, yA, 140, yA, { cls: "dg-ink", sw: 1.6 });
        line(svg, 46, yB, 140, yB, { cls: "dg-ink", sw: 1.6 });
        gateSymbol(svg, "XOR", 136, 56, 48, 36);

        // Tap A and B down to AND1 at (136, 134, 46, 36) -> mid y=152
        line(svg, 76, yA, 76, 143, { cls: "dg-ink", sw: 1.5 });
        line(svg, 76, 143, 136, 143, { cls: "dg-ink", sw: 1.5 });
        nodeDot(svg, 76, yA, true);
        line(svg, 90, yB, 90, 161, { cls: "dg-ink", sw: 1.5 });
        line(svg, 90, 161, 136, 161, { cls: "dg-ink", sw: 1.5 });
        nodeDot(svg, 90, yB, true);
        gateSymbol(svg, "AND", 136, 134, 46, 36);

        // XOR1 output P = A xor B at (184, 74) -> XOR2 top input (y=74) & AND2 top input (y=124)
        line(svg, 184, 74, 290, 74, { cls: "dg-accent", sw: 1.8 });
        txt(svg, 218, 65, "A⊕B", { cls: "dg-lbl-accent", size: 11 });
        nodeDot(svg, 258, 74, true, "dg-accent-fill");
        line(svg, 258, 74, 258, 124, { cls: "dg-accent", sw: 1.6 });
        line(svg, 258, 124, 288, 124, { cls: "dg-accent", sw: 1.6 });

        // Cin line -> routed below AND1 to y=184, then up into XOR2 bottom (y=92) & AND2 bottom (y=142)
        line(svg, 46, yCin, 64, yCin, { cls: "dg-warn", sw: 1.6 });
        line(svg, 64, yCin, 64, 184, { cls: "dg-warn", sw: 1.6 });
        line(svg, 64, 184, 270, 184, { cls: "dg-warn", sw: 1.6 });
        line(svg, 270, 184, 270, 92, { cls: "dg-warn", sw: 1.6 });
        line(svg, 270, 92, 290, 92, { cls: "dg-warn", sw: 1.6 });
        nodeDot(svg, 270, 142, true, "dg-warn-fill");
        line(svg, 270, 142, 288, 142, { cls: "dg-warn", sw: 1.6 });

        // Gate 2: XOR2 at (286, 65, 48, 36) -> Sum S at y=83
        gateSymbol(svg, "XOR", 286, 65, 48, 36);
        arrow(svg, 334, 83, 462, 83, { cls: "dg-good", sw: 2.1, head: 6.5 });
        txt(svg, 482, 87, "Sum S", { cls: "dg-lbl-good", size: 12 });

        // Gate 3: AND2 at (288, 115, 46, 36) -> mid y=133
        gateSymbol(svg, "AND", 288, 115, 46, 36);

        // Gate 4: OR at (398, 126, 48, 38) -> Cout at y=145
        line(svg, 334, 133, 404, 133, { cls: "dg-ink", sw: 1.6 });
        line(svg, 182, 152, 240, 152, { cls: "dg-ink", sw: 1.6 });
        line(svg, 240, 152, 240, 168, { cls: "dg-ink", sw: 1.6 });
        line(svg, 240, 168, 386, 168, { cls: "dg-ink", sw: 1.6 });
        line(svg, 386, 168, 386, 156, { cls: "dg-ink", sw: 1.6 });
        line(svg, 386, 156, 404, 156, { cls: "dg-ink", sw: 1.6 });
        gateSymbol(svg, "OR", 398, 126, 48, 38);
        arrow(svg, 446, 145, 474, 145, { cls: "dg-accent", sw: 2.1, head: 6.5 });
        txt(svg, 494, 149, "C_out", { cls: "dg-lbl-accent", size: 12 });

        txt(svg, 260, 224, "S = A ⊕ B ⊕ C_in   |   C_out = AB + C_in(A ⊕ B)", { cls: "dg-lbl", size: 12 });
      },
    },

    "comp-kmap-grid": {
      title: "4-Variable Karnaugh Map (Gray Code & Prime Loops)",
      caption: "Rows and columns use Gray code (00, 01, 11, 10) so adjacent cells differ by one bit; power-of-two loops—including edge wrap-around—drop changing variables.",
      aria: "Four-by-four Karnaugh map with Gray-code labels AB and CD in order 00, 01, 11, 10 showing a central 2-by-2 quad loop for B D and a wrap-around edge pair loop for A prime B prime D prime, with simplification rules on the right.",
      w: 520, h: 245,
      draw(svg) {
        const gx = 74, gy = 54, cw = 46, ch = 38;
        const codes = ["00", "01", "11", "10"];
        // Diagonal header AB \ CD
        line(svg, gx - 34, gy - 26, gx, gy, { cls: "dg-ink", sw: 1.4 });
        txt(svg, gx - 26, gy - 6, "AB", { cls: "dg-lbl", size: 11.5 });
        txt(svg, gx - 4, gy - 17, "CD", { cls: "dg-lbl", size: 11.5 });

        // Highlight Gray code 11 -> 10 swap
        codes.forEach((c, i) => {
          txt(svg, gx + i * cw + cw / 2, gy - 10, c, { cls: i === 2 ? "dg-lbl-warn" : "dg-lbl", size: 11.5 });
          txt(svg, gx - 18, gy + i * ch + ch / 2 + 4, c, { cls: i === 2 ? "dg-lbl-warn" : "dg-lbl", size: 11.5 });
        });

        // Grid cells & sample minterms:
        // Quad at rows 1,2 (AB=01,11 -> B=1) & cols 1,2 (CD=01,11 -> D=1) => term B*D
        // Wrap-around pair at row 0 (AB=00) & cols 0,3 (CD=00,10 -> D'=1) => term A'B'D'
        const vals = [
          [1, 0, 0, 1],
          [0, 1, 1, 0],
          [0, 1, 1, 0],
          [0, 0, 0, 0],
        ];
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 4; c++) {
            const x = gx + c * cw, y = gy + r * ch;
            rect(svg, x, y, cw, ch, { cls: "dg-box", sw: 1.2 });
            txt(svg, x + cw / 2, y + ch / 2 + 5, String(vals[r][c]), {
              cls: vals[r][c] ? "dg-head" : "dg-sub", size: 13,
            });
          }
        }

        // Loop 1: 2x2 Quad (B·D)
        rect(svg, gx + cw + 4, gy + ch + 4, cw * 2 - 8, ch * 2 - 8, {
          cls: "dg-box-accent", rx: 10, sw: 2.3, opacity: 0.45,
        });
        rect(svg, gx + cw + 4, gy + ch + 4, cw * 2 - 8, ch * 2 - 8, {
          cls: "dg-accent", rx: 10, sw: 2.3,
        });

        // Loop 2: Wrap-around pair on row 0 (left open bracket on col 0, right open bracket on col 3)
        path(svg, `M${gx} ${gy + 5} H${gx + cw - 5} Q${gx + cw - 2} ${gy + 5} ${gx + cw - 2} ${gy + 12} V${gy + ch - 12} Q${gx + cw - 2} ${gy + ch - 5} ${gx + cw - 5} ${gy + ch - 5} H${gx}`, {
          cls: "dg-warn", sw: 2.3, dash: "5 2",
        });
        const c3x = gx + 3 * cw;
        path(svg, `M${c3x + cw} ${gy + 5} H${c3x + 5} Q${c3x + 2} ${gy + 5} ${c3x + 2} ${gy + 12} V${gy + ch - 12} Q${c3x + 2} ${gy + ch - 5} ${c3x + 5} ${gy + ch - 5} H${c3x + cw}`, {
          cls: "dg-warn", sw: 2.3, dash: "5 2",
        });

        txt(svg, gx + 2 * cw, 224, "Gray Code: 11 comes before 10!", { cls: "dg-lbl-warn", size: 11.5 });

        // Right explanation box
        rect(svg, 282, 22, 226, 200, { cls: "dg-panel", rx: 8 });
        txt(svg, 395, 44, "K-Map Grouping Rules", { cls: "dg-head", size: 12 });
        txt(svg, 395, 70, ["Solid Quad (4 cells):", "B=1 & D=1 stay fixed → BD"], { cls: "dg-lbl-accent", size: 11.5, dy: 15 });
        txt(svg, 395, 114, ["Dashed Wrap Pair (2 cells):", "Cols 00 & 10 wrap → A'B'D'"], { cls: "dg-lbl-warn", size: 11.5, dy: 15 });
        txt(svg, 395, 158, "Simplified:  F = BD + A'B'D'", { cls: "dg-lbl-good", size: 12 });
        txt(svg, 395, 186, ["Group size 2ᵏ drops k vars:", "1→0, 2→1, 4→2, 8→3 vars"], { cls: "dg-sub", size: 11, dy: 15 });
      },
    },

    "comp-moore-mealy": {
      title: "Finite State Machines: Moore vs Mealy Architecture",
      caption: "Moore outputs depend only on the current state (changing cleanly on clock edges), while Mealy outputs react immediately to both state and input.",
      aria: "Two block diagrams side by side: left shows Moore machine where Inputs feed Next-State Logic into Flip-Flops into Output Logic producing Outputs depending solely on state; right shows Mealy machine with an additional direct feed-forward arrow from Inputs into Output Logic.",
      w: 520, h: 254,
      draw(svg) {
        // Left: Moore
        rect(svg, 12, 12, 240, 230, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 30, "Moore Machine", { cls: "dg-head", size: 12 });
        txt(svg, 132, 45, "Output = f(State only)", { cls: "dg-lbl-accent", size: 11 });
        badge(svg, 26, 90, 58, 42, ["Next", "State"], { cls: "dg-box", rx: 5, size: 11, dy: 13 });
        badge(svg, 102, 90, 56, 42, ["State", "FFs"], { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 5, size: 11, dy: 13 });
        badge(svg, 176, 90, 60, 42, ["Output", "Logic"], { cls: "dg-box-good", lblCls: "dg-lbl-good", rx: 5, size: 11, dy: 13 });
        arrow(svg, 84, 111, 102, 111, { cls: "dg-ink", sw: 1.6, head: 5.5 });
        arrow(svg, 158, 111, 176, 111, { cls: "dg-accent", sw: 1.8, head: 5.5 });
        // Input X into Next State
        arrow(svg, 55, 68, 55, 90, { cls: "dg-warn", sw: 1.7, head: 5.5 });
        txt(svg, 36, 80, "In X", { cls: "dg-lbl-warn", size: 10.5 });
        // Feedback loop from State FFs to Next State
        line(svg, 166, 111, 166, 150, { cls: "dg-muted-stroke", sw: 1.4 });
        line(svg, 166, 150, 55, 150, { cls: "dg-muted-stroke", sw: 1.4 });
        arrow(svg, 55, 150, 55, 132, { cls: "dg-muted-stroke", sw: 1.4, head: 5.5 });
        // Bubble convention
        circle(svg, 96, 196, 22, { cls: "dg-box-accent", sw: 1.6 });
        txt(svg, 96, 193, "S₁", { cls: "dg-lbl-accent", size: 11 });
        line(svg, 78, 197, 114, 197, { cls: "dg-accent", sw: 1 });
        txt(svg, 96, 210, "Out=1", { cls: "dg-lbl-good", size: 10.5 });
        txt(svg, 176, 190, ["Output lives", "INSIDE state", "(synchronous)"], { cls: "dg-sub", size: 10.5, dy: 13 });

        // Right: Mealy
        rect(svg, 268, 12, 240, 230, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 30, "Mealy Machine", { cls: "dg-head", size: 12 });
        txt(svg, 388, 45, "Output = f(State, Input)", { cls: "dg-lbl-warn", size: 11 });
        badge(svg, 282, 90, 58, 42, ["Next", "State"], { cls: "dg-box", rx: 5, size: 11, dy: 13 });
        badge(svg, 358, 90, 56, 42, ["State", "FFs"], { cls: "dg-box-accent", lblCls: "dg-lbl-accent", rx: 5, size: 11, dy: 13 });
        badge(svg, 432, 90, 60, 42, ["Output", "Logic"], { cls: "dg-box-warn", lblCls: "dg-lbl-warn", rx: 5, size: 11, dy: 13 });
        arrow(svg, 340, 111, 358, 111, { cls: "dg-ink", sw: 1.6, head: 5.5 });
        arrow(svg, 414, 111, 432, 111, { cls: "dg-accent", sw: 1.8, head: 5.5 });
        // Input X feeds BOTH Next State AND Output Logic cleanly below subtitle
        line(svg, 311, 73, 462, 73, { cls: "dg-warn", sw: 1.8 });
        arrow(svg, 311, 73, 311, 90, { cls: "dg-warn", sw: 1.8, head: 5.5 });
        arrow(svg, 462, 73, 462, 90, { cls: "dg-warn", sw: 1.8, head: 5.5 });
        txt(svg, 386, 67, "Direct input X path", { cls: "dg-lbl-warn", size: 10.5 });
        // Feedback loop
        line(svg, 422, 111, 422, 150, { cls: "dg-muted-stroke", sw: 1.4 });
        line(svg, 422, 150, 311, 150, { cls: "dg-muted-stroke", sw: 1.4 });
        arrow(svg, 311, 150, 311, 132, { cls: "dg-muted-stroke", sw: 1.4, head: 5.5 });
        // Transition arrow convention
        circle(svg, 304, 196, 16, { cls: "dg-box", sw: 1.5 });
        txt(svg, 304, 200, "S₀", { cls: "dg-lbl", size: 11 });
        circle(svg, 404, 196, 16, { cls: "dg-box", sw: 1.5 });
        txt(svg, 404, 200, "S₁", { cls: "dg-lbl", size: 11 });
        arrow(svg, 320, 196, 388, 196, { cls: "dg-warn", sw: 1.8, head: 6 });
        txt(svg, 354, 187, "X=1 / Y=1", { cls: "dg-lbl-warn", size: 10.5 });
        txt(svg, 458, 190, ["Output ON", "arrow (fewer", "states)"], { cls: "dg-sub", size: 10.5, dy: 13 });
      },
    },

    // ------------------------------------------------------------------------
    // ESAS-09-10: MATERIALS, LAWS & SAFETY (4)
    // ------------------------------------------------------------------------
    "mat-stress-strain-curve": {
      title: "Engineering Stress–Strain Curve (Ductile vs Brittle)",
      caption: "Elastic slope equals Young's modulus E; area under the elastic triangle is Resilience, while total area to fracture is Toughness.",
      aria: "Engineering stress sigma versus strain epsilon plot showing a ductile steel curve with linear elastic slope E, shaded resilience triangle, yield strength sigma_y, strain hardening to Ultimate Tensile Strength (UTS), necking to fracture, and a steeper dashed brittle curve snapping early.",
      w: 520, h: 255,
      draw(svg) {
        const ox = 60, oy = 202, w = 426, h = 160;
        axes(svg, ox, oy, ox + w + 18, oy - h - 18, { xLabel: "Strain ε", yLabel: "Stress σ", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 28, yAnchor: "start" });

        // Coordinates for ductile curve
        const p0 = [ox, oy];
        const pY = [ox + 48, oy - 90]; // Yield point
        const pPlat = [ox + 92, oy - 90]; // Yield plateau
        const pUTS = [ox + 262, oy - 146]; // UTS
        const pFrac = [ox + 382, oy - 114]; // Fracture

        // Shaded Resilience triangle (elastic region)
        poly(svg, [p0, [pY[0], oy], pY], { cls: "dg-good-soft", opacity: 0.85 });
        // Shaded Plastic toughness region
        const ductileD = `M${p0[0]} ${p0[1]} L${pY[0]} ${pY[1]} L${pPlat[0]} ${pPlat[1]} C${ox + 148} ${oy - 102}, ${ox + 206} ${oy - 146}, ${pUTS[0]} ${pUTS[1]} C${ox + 318} ${oy - 146}, ${ox + 356} ${oy - 128}, ${pFrac[0]} ${pFrac[1]}`;
        path(svg, `${ductileD} L${pFrac[0]} ${oy} L${pY[0]} ${oy} Z`, { cls: "dg-accent-soft", opacity: 0.35 });

        // Brittle curve (steep, snaps at high stress & tiny strain)
        line(svg, ox, oy, ox + 78, oy - 152, { cls: "dg-bad", sw: 2, dash: "5 3" });
        txt(svg, ox + 84, oy - 152, "× Brittle (cast iron)", { cls: "dg-lbl-bad", anchor: "start", size: 11 });

        // Ductile curve stroke
        path(svg, ductileD, { cls: "dg-accent", sw: 2.6 });
        line(svg, pY[0], oy, pY[0], pY[1], { cls: "dg-good", sw: 1.2, dash: "3 2" });

        // Key points
        nodeDot(svg, pY[0], pY[1], true, "dg-good-fill");
        nodeDot(svg, pUTS[0], pUTS[1], true, "dg-accent-fill");
        txt(svg, pFrac[0], pFrac[1] + 5, "×", { cls: "dg-lbl-bad", size: 15 });

        txt(svg, pY[0] + 6, pY[1] - 8, "Yield σᵧ", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        txt(svg, pUTS[0], pUTS[1] - 10, "UTS (Ultimate)", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, pFrac[0] + 8, pFrac[1] + 4, "Fracture", { cls: "dg-lbl-bad", anchor: "start", size: 11.5 });

        // Region & slope annotations
        txt(svg, ox + 16, oy - 36, "E", { cls: "dg-lbl-good", size: 12 });
        txt(svg, ox + 150, oy - 54, "Strain Hardening", { cls: "dg-sub", size: 11 });
        txt(svg, ox + 324, oy - 96, "Necking", { cls: "dg-sub", size: 11 });
        dimArrow(svg, p0[0], oy + 18, pFrac[0], oy + 18, "Total Area = Toughness (Energy to Fracture)", {
          cls: "dg-accent", lblCls: "dg-lbl-accent", ticks: true, oy: 16,
        });
        txt(svg, ox + 104, oy - 18, "← Resilience (elastic area)", { cls: "dg-lbl-good", anchor: "start", size: 11 });
      },
    },

    "mat-crystal-lattices": {
      title: "Metallic Crystal Unit Cells: SC, BCC & FCC",
      caption: "Packing efficiency rises from Simple Cubic (52%) to Body-Centered Cubic (68%) to Face-Centered Cubic (74% close-packed).",
      aria: "Three 3D wire-frame unit cubes side by side: Simple Cubic with 8 corner atoms (1 atom/cell, CN=6, APF=52%), Body-Centered Cubic adding 1 center atom (2 atoms/cell, CN=8, APF=68%), and Face-Centered Cubic adding 6 face-center atoms (4 atoms/cell, CN=12, APF=74%).",
      w: 520, h: 240,
      draw(svg) {
        const drawCube = (ox, oy, s, dx, dy, title, stats, mode) => {
          rect(svg, ox - 28, 12, 156, 216, { cls: "dg-panel", rx: 8 });
          txt(svg, ox + 50, 31, title, { cls: "dg-head", size: 12 });

          // 8 corners: front face (ox, oy..oy+s), back face shifted (+dx, -dy)
          const f = [[ox, oy], [ox + s, oy], [ox + s, oy + s], [ox, oy + s]];
          const b = f.map(([x, y]) => [x + dx, y - dy]);

          // Back hidden edges
          line(svg, b[0][0], b[0][1], b[3][0], b[3][1], { cls: "dg-muted-stroke", sw: 1.1, dash: "3 3" });
          line(svg, b[3][0], b[3][1], b[2][0], b[2][1], { cls: "dg-muted-stroke", sw: 1.1, dash: "3 3" });
          line(svg, f[3][0], f[3][1], b[3][0], b[3][1], { cls: "dg-muted-stroke", sw: 1.1, dash: "3 3" });

          // Visible back-top, back-right, connecting edges
          line(svg, b[0][0], b[0][1], b[1][0], b[1][1], { cls: "dg-ink", sw: 1.4 });
          line(svg, b[1][0], b[1][1], b[2][0], b[2][1], { cls: "dg-ink", sw: 1.4 });
          line(svg, f[0][0], f[0][1], b[0][0], b[0][1], { cls: "dg-ink", sw: 1.4 });
          line(svg, f[1][0], f[1][1], b[1][0], b[1][1], { cls: "dg-ink", sw: 1.4 });
          line(svg, f[2][0], f[2][1], b[2][0], b[2][1], { cls: "dg-ink", sw: 1.4 });

          // Back corner atoms
          b.forEach(([x, y]) => circle(svg, x, y, 5.5, { cls: "dg-box-accent", sw: 1.4 }));

          // Interior / Face atoms
          if (mode === "BCC") {
            const cx = ox + s / 2 + dx / 2, cy = oy + s / 2 - dy / 2;
            line(svg, f[3][0], f[3][1], b[1][0], b[1][1], { cls: "dg-warn", sw: 1.2, dash: "3 2" });
            circle(svg, cx, cy, 8, { cls: "dg-warn-fill" });
          } else if (mode === "FCC") {
            const faces = [
              [ox + s / 2 + dx, oy + s / 2 - dy], // back
              [ox + s / 2 + dx / 2, oy - dy / 2], // top
              [ox + s / 2 + dx / 2, oy + s - dy / 2], // bottom
              [ox + dx / 2, oy + s / 2 - dy / 2], // left
              [ox + s + dx / 2, oy + s / 2 - dy / 2], // right
              [ox + s / 2, oy + s / 2], // front
            ];
            faces.forEach(([x, y], idx) => {
              circle(svg, x, y, idx === 5 ? 6.5 : 5.5, { cls: idx === 0 ? "dg-box-good" : "dg-good-fill", sw: 1.3 });
            });
          }

          // Front face edges + corner atoms
          rect(svg, ox, oy, s, s, { cls: "dg-ink", sw: 1.6 });
          f.forEach(([x, y]) => circle(svg, x, y, 6, { cls: "dg-accent-fill" }));

          // Stats below
          txt(svg, ox + 50, 174, stats[0], { cls: "dg-lbl-accent", size: 11.5 });
          txt(svg, ox + 50, 192, stats[1], { cls: "dg-lbl", size: 11.5 });
          txt(svg, ox + 50, 210, stats[2], { cls: "dg-sub", size: 11 });
        };

        drawCube(42, 74, 68, 28, 22, "Simple Cubic (SC)", ["1 atom / cell", "CN = 6  |  APF = 52%", "a = 2R"], "SC");
        drawCube(210, 74, 68, 28, 22, "Body-Centered (BCC)", ["2 atoms / cell", "CN = 8  |  APF = 68%", "a = 4R/√3  (α-Fe)"], "BCC");
        drawCube(378, 74, 68, 28, 22, "Face-Centered (FCC)", ["4 atoms / cell", "CN = 12 | APF = 74%", "a = 2√2·R  (Cu, Al)"], "FCC");
      },
    },

    "law-ra7920-ladder": {
      title: "R.A. 7920 Licensure Progression: RME → REE → PEE",
      caption: "R.A. 7920 defines three electrical practice tiers; only a Professional Electrical Engineer (PEE) has legal authority to sign and seal electrical plans.",
      aria: "Three stepped ascending tiers for Republic Act 7920 licensure: bottom-left RME limited to 500 kVA and 600 V installation and maintenance; middle REE supervising any voltage or kVA without signing plans; top-right PEE requiring 4 years practice plus technical report and oral exam with sole authority to sign and seal electrical designs.",
      w: 520, h: 245,
      draw(svg) {
        // Tier 1: RME
        rect(svg, 16, 140, 152, 92, { cls: "dg-box", rx: 8, sw: 1.7 });
        txt(svg, 92, 160, "1. RME", { cls: "dg-head", size: 13 });
        txt(svg, 92, 177, ["≤ 500 kVA / 600 V", "Install, wire, operate,", "maintain (no plans)"], { cls: "dg-sub", size: 10.5, dy: 14 });

        // Tier 2: REE
        rect(svg, 184, 78, 152, 96, { cls: "dg-box-accent", rx: 8, sw: 1.8 });
        txt(svg, 260, 98, "2. REE", { cls: "dg-lbl-accent", size: 13 });
        txt(svg, 260, 116, ["BSEE + Board Exam", "Supervise ANY kVA/V", "operation & sales", "(Cannot sign plans)"], { cls: "dg-lbl", size: 10.5, dy: 14 });

        // Tier 3: PEE
        rect(svg, 352, 16, 154, 102, { cls: "dg-box-good", rx: 8, sw: 2 });
        txt(svg, 429, 36, "3. PEE", { cls: "dg-lbl-good", size: 13 });
        txt(svg, 429, 54, ["REE + 4 yrs practice", "+ Tech Report + Oral", "SIGN & SEAL PLANS", "(Full design authority)"], { cls: "dg-lbl-good", size: 10.5, dy: 14 });

        // Step arrows
        curvedArrow(svg, "M168 158 Q178 134 184 126", 184, 126, -45, { cls: "dg-accent", sw: 2, head: 6.5 });
        curvedArrow(svg, "M336 100 Q346 76 352 68", 352, 68, -45, { cls: "dg-good", sw: 2, head: 6.5 });

        // Info badge bottom right
        rect(svg, 190, 188, 316, 44, { cls: "dg-panel", rx: 8 });
        txt(svg, 348, 206, "R.A. 7920 (New Electrical Engineering Law, 1995)", { cls: "dg-head", size: 11.5 });
        txt(svg, 348, 223, "Board Exam Passing: 70% weighted avg, no subject < 50%", { cls: "dg-lbl-warn", size: 11 });
      },
    },

    "safety-bosh-pyramid": {
      title: "OSH / BOSH Hierarchy of Hazard Controls",
      caption: "Always control hazards from the top down: eliminate or isolate the hazard physically before relying on administrative rules or personal protective equipment (PPE).",
      aria: "Five-tier inverted pyramid showing the NIOSH and BOSH Hierarchy of Controls from widest and most effective at top to narrowest and least effective at bottom: 1 Elimination, 2 Substitution, 3 Engineering Controls, 4 Administrative Controls, and 5 PPE.",
      w: 520, h: 250,
      draw(svg) {
        const cx = 190;
        const tiers = [
          { name: "1. Elimination", desc: "Remove hazard completely", cls: "dg-box-good", lCls: "dg-lbl-good", wTop: 236, wBot: 202 },
          { name: "2. Substitution", desc: "Replace with safer option", cls: "dg-box-accent", lCls: "dg-lbl-accent", wTop: 200, wBot: 166 },
          { name: "3. Engineering", desc: "Guards, interlocks, LOTO", cls: "dg-box-gap", lCls: "dg-lbl-gap", wTop: 164, wBot: 130 },
          { name: "4. Administrative", desc: "Training, SOPs, permits", cls: "dg-box-warn", lCls: "dg-lbl-warn", wTop: 128, wBot: 94 },
          { name: "5. PPE", desc: "Gloves, arc-flash suit (last)", cls: "dg-box-bad", lCls: "dg-lbl-bad", wTop: 92, wBot: 58 },
        ];
        const topY = 18, th = 42, gap = 2;
        tiers.forEach((t, i) => {
          const y1 = topY + i * (th + gap);
          const y2 = y1 + th;
          poly(svg, [
            [cx - t.wTop / 2, y1], [cx + t.wTop / 2, y1],
            [cx + t.wBot / 2, y2], [cx - t.wBot / 2, y2],
          ], { cls: t.cls, sw: 1.6 });
          txt(svg, cx, y1 + 25, t.name, { cls: t.lCls, size: 11.5 });
          // Right side plain-English note
          line(svg, cx + (t.wTop + t.wBot) / 4 + 4, (y1 + y2) / 2, 326, (y1 + y2) / 2, { cls: "dg-grid", sw: 1.1, dash: "3 2" });
          txt(svg, 332, (y1 + y2) / 2 + 4, t.desc, { cls: "dg-sub", anchor: "start", size: 11 });
        });

        // Left vertical effectiveness arrow
        arrow(svg, 44, 226, 44, 24, { cls: "dg-good", sw: 2.6, head: 8 });
        txt(svg, 24, 126, "MORE EFFECTIVE", { cls: "dg-lbl-good", rotate: -90, size: 11.5 });
      },
    },

    // ------------------------------------------------------------------------
    // MATH-01-05: ALGEBRA, TRIGONOMETRY & GEOMETRY (3)
    // ------------------------------------------------------------------------
    "math-unit-circle-astc": {
      title: "Unit Circle & ASTC Quadrant Sign Rule",
      caption: "Any angle θ on the unit circle lands at (cos θ, sin θ); 'All Students Take Calculus' (ASTC) remembers which trig ratios are positive in Quadrants I–IV.",
      aria: "Unit circle centered at origin with radius 1, angle theta triangle showing legs cos theta and sin theta to point (cos theta, sin theta), and ASTC quadrant badges labeling All positive in Q1, Sin positive in Q2, Tan positive in Q3, and Cos positive in Q4.",
      w: 520, h: 250,
      draw(svg) {
        const cx = 152, cy = 126, r = 82;
        axes(svg, cx, cy, cx + r + 32, cy - r - 24, {
          xStart: cx - r - 30, yStart: cy + r + 24,
          xLabel: "x (cos)", yLabel: "y (sin)",
          xLblX: cx + r + 30, xLblY: cy + 16, yLblX: cx + 6, yLblY: 24, yAnchor: "start",
        });
        circle(svg, cx, cy, r, { cls: "dg-ink", sw: 1.8 });

        // Sample angle 40 deg in Q1
        const ang = (42 * Math.PI) / 180;
        const px = cx + r * Math.cos(ang), py = cy - r * Math.sin(ang);
        poly(svg, [[cx, cy], [px, cy], [px, py]], { cls: "dg-accent-soft", opacity: 0.65 });
        line(svg, cx, cy, px, py, { cls: "dg-accent", sw: 2.3 });
        line(svg, px, cy, px, py, { cls: "dg-warn", sw: 2 });
        line(svg, cx, cy, px, cy, { cls: "dg-good", sw: 2 });
        nodeDot(svg, px, py, true, "dg-accent-fill");
        path(svg, `M${cx + 22} ${cy} A22 22 0 0 0 ${r1(cx + 22 * Math.cos(ang))} ${r1(cy - 22 * Math.sin(ang))}`, { cls: "dg-accent", sw: 1.4 });
        txt(svg, cx + 30, cy - 7, "θ", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, (cx + px) / 2, cy + 14, "cos θ", { cls: "dg-lbl-good", size: 11 });
        txt(svg, px + 6, (cy + py) / 2 + 4, "sin θ", { cls: "dg-lbl-warn", anchor: "start", size: 11 });
        txt(svg, px + 8, py - 8, "(cos θ, sin θ)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });

        // ASTC quadrant labels cleanly inside circle
        txt(svg, cx + 32, cy - 58, "I: All+", { cls: "dg-lbl-good", size: 11 });
        txt(svg, cx - 38, cy - 34, "II: Sin+", { cls: "dg-lbl-accent", size: 11 });
        txt(svg, cx - 38, cy + 38, "III: Tan+", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, cx + 38, cy + 38, "IV: Cos+", { cls: "dg-lbl-gap", size: 11 });

        // Right reference card
        rect(svg, 314, 22, 194, 206, { cls: "dg-panel", rx: 8 });
        txt(svg, 411, 44, "Special Angles & Signs", { cls: "dg-head", size: 12 });
        txt(svg, 411, 68, "sin²θ + cos²θ = 1", { cls: "dg-lbl-accent", size: 12 });
        const rows = [
          "30° (π/6): sin=1/2, cos=√3/2",
          "45° (π/4): sin=√2/2, cos=√2/2",
          "60° (π/3): sin=√3/2, cos=1/2",
        ];
        rows.forEach((s, i) => txt(svg, 411, 96 + i * 20, s, { cls: "dg-sub", size: 10.5 }));
        txt(svg, 411, 166, "Reference angle θ_ref:", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 411, 184, ["QII: 180°−θ  |  QIII: θ−180°", "QIV: 360°−θ  (always acute)"], { cls: "dg-sub", size: 10.5, dy: 15 });
      },
    },

    "math-conic-sections": {
      title: "Conic Sections Classified by Eccentricity (e)",
      caption: "Eccentricity e = c/a distinguishes all four conics: Circle (e=0), Ellipse (0<e<1), Parabola (e=1), and Hyperbola (e>1).",
      aria: "Four panels comparing conic sections: Circle with e=0 and radius r; Ellipse with 0<e<1, semi-axes a and b, and two foci; Parabola with e=1, focus F, vertex V, and directrix; Hyperbola with e>1, two open branches, foci, and dashed asymptotes.",
      w: 520, h: 240,
      draw(svg) {
        const w = 118, h = 212, y0 = 14, gap = 8;
        const xs = [12, 138, 264, 390];

        // 1. Circle (e = 0)
        rect(svg, xs[0], y0, w, h, { cls: "dg-panel", rx: 8 });
        txt(svg, xs[0] + w / 2, 34, "Circle", { cls: "dg-head", size: 12 });
        txt(svg, xs[0] + w / 2, 50, "e = 0", { cls: "dg-lbl-accent", size: 11.5 });
        const c1x = xs[0] + w / 2, c1y = 114;
        circle(svg, c1x, c1y, 34, { cls: "dg-box-accent", sw: 2 });
        arrow(svg, c1x, c1y, c1x + 34, c1y, { cls: "dg-ink", sw: 1.5, head: 5.5 });
        nodeDot(svg, c1x, c1y, true);
        txt(svg, c1x + 14, c1y - 6, "r", { cls: "dg-lbl", size: 11.5 });
        txt(svg, c1x, 184, "x² + y² = r²", { cls: "dg-lbl", size: 11 });
        txt(svg, c1x, 204, "A = C (same sign)", { cls: "dg-sub", size: 10.5 });

        // 2. Ellipse (0 < e < 1)
        rect(svg, xs[1], y0, w, h, { cls: "dg-panel", rx: 8 });
        txt(svg, xs[1] + w / 2, 34, "Ellipse", { cls: "dg-head", size: 12 });
        txt(svg, xs[1] + w / 2, 50, "0 < e < 1", { cls: "dg-lbl-good", size: 11.5 });
        const c2x = xs[1] + w / 2, c2y = 114;
        ellipse(svg, c2x, c2y, 44, 26, { cls: "dg-box-good", sw: 2 });
        line(svg, c2x - 44, c2y, c2x + 44, c2y, { cls: "dg-grid", sw: 1 });
        line(svg, c2x, c2y - 26, c2x, c2y + 26, { cls: "dg-grid", sw: 1 });
        nodeDot(svg, c2x - 30, c2y, true, "dg-good-fill");
        nodeDot(svg, c2x + 30, c2y, true, "dg-good-fill");
        txt(svg, c2x - 30, c2y - 8, "F₁", { cls: "dg-lbl-good", size: 10.5 });
        txt(svg, c2x + 30, c2y - 8, "F₂", { cls: "dg-lbl-good", size: 10.5 });
        txt(svg, c2x + 18, c2y + 15, "a", { cls: "dg-sub", size: 10.5 });
        txt(svg, c2x, 184, "x²/a² + y²/b² = 1", { cls: "dg-lbl", size: 10.5 });
        txt(svg, c2x, 204, "c² = a² − b²", { cls: "dg-sub", size: 10.5 });

        // 3. Parabola (e = 1)
        rect(svg, xs[2], y0, w, h, { cls: "dg-panel", rx: 8 });
        txt(svg, xs[2] + w / 2, 34, "Parabola", { cls: "dg-head", size: 12 });
        txt(svg, xs[2] + w / 2, 50, "e = 1", { cls: "dg-lbl-warn", size: 11.5 });
        const c3x = xs[2] + w / 2, vy = 136;
        // Directrix
        line(svg, c3x - 44, vy + 16, c3x + 44, vy + 16, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });
        txt(svg, c3x, vy + 28, "Directrix", { cls: "dg-sub", size: 10 });
        plotCurve(svg, (u) => u * u, -1, 1, 30, (u) => c3x + u * 40, (y) => vy - y * 60, { cls: "dg-warn", sw: 2.2 });
        nodeDot(svg, c3x, vy, true);
        nodeDot(svg, c3x, vy - 16, true, "dg-warn-fill");
        txt(svg, c3x + 12, vy - 14, "F", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, c3x, 188, "x² = 4 p y", { cls: "dg-lbl", size: 11 });
        txt(svg, c3x, 204, "Latus rectum = 4p", { cls: "dg-sub", size: 10.5 });

        // 4. Hyperbola (e > 1)
        rect(svg, xs[3], y0, w, h, { cls: "dg-panel", rx: 8 });
        txt(svg, xs[3] + w / 2, 34, "Hyperbola", { cls: "dg-head", size: 12 });
        txt(svg, xs[3] + w / 2, 50, "e > 1", { cls: "dg-lbl-bad", size: 11.5 });
        const c4x = xs[3] + w / 2, c4y = 114;
        // Asymptotes
        line(svg, c4x - 42, c4y - 34, c4x + 42, c4y + 34, { cls: "dg-muted-stroke", sw: 1.1, dash: "3 3" });
        line(svg, c4x - 42, c4y + 34, c4x + 42, c4y - 34, { cls: "dg-muted-stroke", sw: 1.1, dash: "3 3" });
        // Right & Left branches x = +/- a cosh(t), y = b sinh(t)
        const rPts = [], lPts = [];
        for (let i = -14; i <= 14; i++) {
          const t = i * 0.1;
          const dx = 16 * Math.cosh(t), dy = 14 * Math.sinh(t);
          rPts.push([c4x + dx, c4y - dy]);
          lPts.push([c4x - dx, c4y - dy]);
        }
        path(svg, rPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-bad", sw: 2.2 });
        path(svg, lPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-bad", sw: 2.2 });
        nodeDot(svg, c4x - 28, c4y, true, "dg-bad-fill");
        nodeDot(svg, c4x + 28, c4y, true, "dg-bad-fill");
        txt(svg, c4x, 184, "x²/a² − y²/b² = 1", { cls: "dg-lbl", size: 10.5 });
        txt(svg, c4x, 204, "c² = a² + b²", { cls: "dg-sub", size: 10.5 });
      },
    },

    "math-solid-geometry": {
      title: "Key 3D Solids: Cylinder, Cone & Sphere Volumes",
      caption: "With equal base radius r and height h = 2r, the volume ratio of Cone : Sphere : Cylinder is exactly 1 : 2 : 3.",
      aria: "Three 3D solids side by side with labeled radius r, height h, and slant height l: Right Circular Cylinder (V = pi r^2 h), Right Circular Cone (V = 1/3 pi r^2 h), and Sphere (V = 4/3 pi r^3, A = 4 pi r^2).",
      w: 520, h: 245,
      draw(svg) {
        // 1. Cylinder
        rect(svg, 12, 12, 158, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 91, 31, "Cylinder", { cls: "dg-head", size: 12 });
        const cx1 = 91, top1 = 62, bot1 = 148, rx1 = 38, ry1 = 12;
        path(svg, `M${cx1 - rx1} ${top1} V${bot1} A${rx1} ${ry1} 0 0 0 ${cx1 + rx1} ${bot1} V${top1}`, { cls: "dg-box-accent", sw: 1.7, opacity: 0.45 });
        line(svg, cx1 - rx1, top1, cx1 - rx1, bot1, { cls: "dg-ink", sw: 1.8 });
        line(svg, cx1 + rx1, top1, cx1 + rx1, bot1, { cls: "dg-ink", sw: 1.8 });
        path(svg, `M${cx1 - rx1} ${bot1} A${rx1} ${ry1} 0 0 0 ${cx1 + rx1} ${bot1}`, { cls: "dg-ink", sw: 1.8 });
        path(svg, `M${cx1 - rx1} ${bot1} A${rx1} ${ry1} 0 0 1 ${cx1 + rx1} ${bot1}`, { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });
        ellipse(svg, cx1, top1, rx1, ry1, { cls: "dg-box-accent", sw: 1.8 });
        arrow(svg, cx1, top1, cx1 + rx1, top1, { cls: "dg-accent", sw: 1.6, head: 5 });
        txt(svg, cx1 + 16, top1 - 4, "r", { cls: "dg-lbl-accent", size: 11.5 });
        dimArrow(svg, cx1 + rx1 + 14, top1, cx1 + rx1 + 14, bot1, "h", { cls: "dg-muted-stroke", ox: 10, oy: 4, lblCls: "dg-lbl" });
        txt(svg, cx1, 186, "V = π r² h", { cls: "dg-lbl-accent", size: 12 });
        txt(svg, cx1, 206, "A_L = 2π r h", { cls: "dg-sub", size: 11.5 });

        // 2. Cone
        rect(svg, 181, 12, 158, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 260, 31, "Right Cone", { cls: "dg-head", size: 12 });
        const cx2 = 260, apexY = 54, bot2 = 148, rx2 = 40, ry2 = 12;
        path(svg, `M${cx2} ${apexY} L${cx2 - rx2} ${bot2} A${rx2} ${ry2} 0 0 0 ${cx2 + rx2} ${bot2} Z`, { cls: "dg-box-warn", sw: 1.6, opacity: 0.45 });
        line(svg, cx2, apexY, cx2 - rx2, bot2, { cls: "dg-ink", sw: 1.8 });
        line(svg, cx2, apexY, cx2 + rx2, bot2, { cls: "dg-ink", sw: 1.8 });
        path(svg, `M${cx2 - rx2} ${bot2} A${rx2} ${ry2} 0 0 0 ${cx2 + rx2} ${bot2}`, { cls: "dg-ink", sw: 1.8 });
        path(svg, `M${cx2 - rx2} ${bot2} A${rx2} ${ry2} 0 0 1 ${cx2 + rx2} ${bot2}`, { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });
        line(svg, cx2, apexY, cx2, bot2, { cls: "dg-warn", sw: 1.5, dash: "3 2" });
        line(svg, cx2, bot2, cx2 + rx2, bot2, { cls: "dg-warn", sw: 1.5 });
        txt(svg, cx2 - 9, 108, "h", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, cx2 + 19, bot2 - 4, "r", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, cx2 + 28, 100, "l", { cls: "dg-lbl", size: 11.5 });
        txt(svg, cx2, 186, "V = (1/3) π r² h", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, cx2, 206, "A_L = π r l  (l=√(r²+h²))", { cls: "dg-sub", size: 11 });

        // 3. Sphere
        rect(svg, 350, 12, 158, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 429, 31, "Sphere", { cls: "dg-head", size: 12 });
        const cx3 = 429, cy3 = 104, r3 = 46;
        circle(svg, cx3, cy3, r3, { cls: "dg-box-good", sw: 1.9 });
        path(svg, `M${cx3 - r3} ${cy3} A${r3} 14 0 0 0 ${cx3 + r3} ${cy3}`, { cls: "dg-good", sw: 1.5 });
        path(svg, `M${cx3 - r3} ${cy3} A${r3} 14 0 0 1 ${cx3 + r3} ${cy3}`, { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });
        arrow(svg, cx3, cy3, cx3 + 32, cy3 - 33, { cls: "dg-good", sw: 1.8, head: 5.5 });
        nodeDot(svg, cx3, cy3, true);
        txt(svg, cx3 + 12, cy3 - 22, "r", { cls: "dg-lbl-good", size: 12 });
        txt(svg, cx3, 186, "V = (4/3) π r³", { cls: "dg-lbl-good", size: 12 });
        txt(svg, cx3, 206, "Surface Area = 4 π r²", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // MATH-06-07: CALCULUS (2)
    // ------------------------------------------------------------------------
    "calc-tangent-concavity": {
      title: "First & Second Derivative Test: Extrema & Concavity",
      caption: "Zero slope (f'=0) locates peaks and valleys; the second derivative f'' tells concavity (down vs up) and equals zero at the inflection point.",
      aria: "Cubic curve f(x) plotted on x-y axes showing a horizontal tangent at Local Maximum (f'=0, f''<0), a tilted tangent at the Inflection Point (f''=0) separating Concave Down on the left from Concave Up on the right, and a horizontal tangent at Local Minimum (f'=0, f''>0).",
      w: 520, h: 250,
      draw(svg) {
        const ox = 46, oy = 188, w = 432, h = 148;
        // f(x) = x^3 - 3x over x in [-2.15, 2.15], y in [-2.5, 2.5]
        const mx = (x) => ox + ((x + 2.2) / 4.4) * w;
        const my = (y) => 112 - y * 28;

        // Shaded concavity halves split at x = 0 (inflection)
        rect(svg, ox, 26, mx(0) - ox, 162, { cls: "dg-warn-soft", opacity: 0.35 });
        rect(svg, mx(0), 26, ox + w - mx(0), 162, { cls: "dg-good-soft", opacity: 0.35 });
        line(svg, mx(0), 26, mx(0), 192, { cls: "dg-muted-stroke", sw: 1.3, dash: "4 3" });

        axes(svg, ox, oy, ox + w + 18, 22, { xLabel: "x", yLabel: "f(x)", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 32, yAnchor: "start" });
        plotCurve(svg, (x) => x * x * x - 3 * x, -2.05, 2.05, 90, mx, my, { cls: "dg-accent", sw: 2.6 });

        // Local max at (-1, +2)
        const maxX = mx(-1), maxY = my(2);
        line(svg, maxX - 36, maxY, maxX + 36, maxY, { cls: "dg-warn", sw: 2 });
        circle(svg, maxX, maxY, 4.5, { cls: "dg-warn-fill" });
        txt(svg, maxX, maxY - 11, "Local Max (f'=0, f''<0)", { cls: "dg-lbl-warn", size: 11.5 });

        // Inflection point at (0, 0), slope = -3
        const infX = mx(0), infY = my(0);
        // Tangent through (0,0) with slope dy/dx = -3 -> in screen px: dx=+0.45 => x=+0.45, y=-1.35
        line(svg, mx(-0.45), my(1.35), mx(0.45), my(-1.35), { cls: "dg-gap", sw: 1.8, dash: "5 3" });
        circle(svg, infX, infY, 4.5, { cls: "dg-gap-fill" });
        txt(svg, infX + 12, infY - 12, ["Inflection Pt", "(f'' = 0)"], { cls: "dg-lbl-gap", anchor: "start", size: 11, dy: 13 });

        // Local min at (+1, -2)
        const minX = mx(1), minY = my(-2);
        line(svg, minX - 36, minY, minX + 36, minY, { cls: "dg-good", sw: 2 });
        circle(svg, minX, minY, 4.5, { cls: "dg-good-fill" });
        txt(svg, minX, minY + 18, "Local Min (f'=0, f''>0)", { cls: "dg-lbl-good", size: 11.5 });

        // Bottom concavity region banners
        txt(svg, (ox + mx(0)) / 2, 214, "Concave Down (f'' < 0)", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, (mx(0) + ox + w) / 2, 214, "Concave Up (f'' > 0)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 260, 236, "f'(x) = slope of tangent   |   f''(x) = rate of change of slope (curvature)", { cls: "dg-sub", size: 11 });
      },
    },

    "calc-riemann-revolution": {
      title: "Definite Integral (Riemann Sum) & Disk Solid of Revolution",
      caption: "Integrating sums thin rectangles f(x) dx for area (left), or thin circular disks π[f(x)]² dx when revolved around the x-axis (right).",
      aria: "Two panels: left shows a smooth curve y=f(x) over [a,b] approximated by five shaded vertical Riemann rectangles of width delta x; right shows the revolved 3D solid around the x-axis with a highlighted circular disk slice of radius R=f(x) and thickness dx.",
      w: 520, h: 245,
      draw(svg) {
        const fn = (u) => 0.35 + 0.55 * Math.sin(u * 2.5 + 0.4) + 0.15 * u;

        // Left: Riemann sum
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Area via Riemann Sum", { cls: "dg-head", size: 12 });
        const ox1 = 38, oy1 = 176, w1 = 190, h1 = 112;
        axes(svg, ox1, oy1, ox1 + w1 + 12, oy1 - h1 - 12, { xLabel: "x", yLabel: "y", xLblX: ox1 + w1 + 12, xLblY: oy1 + 14, yLblX: ox1 - 6, yLblY: 56 });
        const mx1 = (u) => ox1 + 16 + u * 154;
        const my1 = (v) => oy1 - v * h1;
        // 5 midpoint rectangles
        const n = 5;
        for (let i = 0; i < n; i++) {
          const u0 = i / n, u1 = (i + 1) / n, um = (u0 + u1) / 2;
          const xL = mx1(u0), xR = mx1(u1), yTop = my1(fn(um));
          rect(svg, xL, yTop, xR - xL, oy1 - yTop, { cls: "dg-box-accent", sw: 1.2, opacity: 0.65 });
        }
        plotCurve(svg, fn, 0, 1, 50, mx1, my1, { cls: "dg-accent", sw: 2.3 });
        txt(svg, mx1(0), oy1 + 14, "a", { cls: "dg-lbl", size: 11.5 });
        txt(svg, mx1(1), oy1 + 14, "b", { cls: "dg-lbl", size: 11.5 });
        txt(svg, mx1(0.5), oy1 + 14, "Δx", { cls: "dg-lbl-accent", size: 11 });
        txt(svg, 132, 214, "Area = ∫ₐᵇ f(x) dx", { cls: "dg-lbl-accent", size: 12 });

        // Right: Solid of revolution (Disk method)
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Disk Method (Revolve x-axis)", { cls: "dg-head", size: 12 });
        const ox2 = 294, cy2 = 116;
        // Center x-axis
        arrow(svg, 282, cy2, 496, cy2, { cls: "dg-ink", sw: 1.5, head: 6 });
        const mx2 = (u) => ox2 + 16 + u * 144;
        const rad = (u) => 22 + 30 * Math.sin(u * 2.2 + 0.35);
        // Top & bottom revolved profile
        plotCurve(svg, rad, 0, 1, 40, mx2, (r) => cy2 - r, { cls: "dg-accent", sw: 2 });
        plotCurve(svg, rad, 0, 1, 40, mx2, (r) => cy2 + r, { cls: "dg-accent", sw: 1.8 });
        // End ellipses
        ellipse(svg, mx2(0), cy2, 9, rad(0), { cls: "dg-muted-stroke", sw: 1.3 });
        ellipse(svg, mx2(1), cy2, 11, rad(1), { cls: "dg-accent", sw: 1.6 });
        // Highlighted thin disk slice at u = 0.52
        const uS = 0.52, rS = rad(uS), xs = mx2(uS);
        ellipse(svg, xs + 10, cy2, 10, rS, { cls: "dg-box-warn", sw: 1.8, opacity: 0.7 });
        ellipse(svg, xs, cy2, 10, rS, { cls: "dg-box-warn", sw: 1.8, opacity: 0.85 });
        line(svg, xs, cy2 - rS, xs + 10, cy2 - rS, { cls: "dg-warn", sw: 1.8 });
        line(svg, xs, cy2 + rS, xs + 10, cy2 + rS, { cls: "dg-warn", sw: 1.8 });
        // Radius R = f(x) arrow inside disk
        arrow(svg, xs, cy2, xs, cy2 - rS, { cls: "dg-bad", sw: 1.8, head: 5.5 });
        txt(svg, xs - 10, cy2 - rS / 2 + 4, "R", { cls: "dg-lbl-bad", anchor: "end", size: 12 });
        txt(svg, xs + 5, cy2 - rS - 7, "dx", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, 388, 198, "Disk:  V = π ∫ₐᵇ [f(x)]² dx", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 388, 217, "Shell (around y):  2π ∫ x f(x) dx", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // MATH-08-10: DE, ADVANCED & DISCRETE MATH (3)
    // ------------------------------------------------------------------------
    "de-argand-complex": {
      title: "Complex Plane (Argand Diagram) & Polar/Euler Forms",
      caption: "A complex number z = a + jb is a 2D vector of length r = √(a² + b²) at angle θ; its conjugate z̄ mirrors cleanly across the real axis.",
      aria: "Complex Argand plane with horizontal Real axis and vertical Imaginary axis showing vector z = a + jb = r angle theta in Quadrant 1 with legs a = r cos theta and b = r sin theta, and dashed mirror vector conjugate z bar = a - jb in Quadrant 4.",
      w: 520, h: 245,
      draw(svg) {
        const ox = 112, oy = 124;
        axes(svg, ox, oy, 306, 20, { xStart: 42, yStart: 226, xLabel: "Re (x)", yLabel: "Im (jy)", xLblX: 306, xLblY: oy + 16, yLblX: ox - 8, yLblY: 28 });

        // z = a + jb in Q1
        const zx = ox + 136, zy = oy - 78;
        const czY = oy + 78; // conjugate in Q4
        poly(svg, [[ox, oy], [zx, oy], [zx, zy]], { cls: "dg-accent-soft", opacity: 0.45 });
        line(svg, zx, oy, zx, zy, { cls: "dg-warn", sw: 1.7, dash: "4 3" });
        line(svg, zx, oy, zx, czY, { cls: "dg-muted-stroke", sw: 1.3, dash: "3 3" });

        // Vector z & conjugate z_bar
        arrow(svg, ox, oy, zx, zy, { cls: "dg-accent", sw: 2.6, head: 8 });
        arrow(svg, ox, oy, zx, czY, { cls: "dg-gap", sw: 2, dash: "5 3", head: 7 });

        // Angle arcs +theta and -theta
        const ang = Math.atan2(78, 136);
        path(svg, `M${ox + 34} ${oy} A34 34 0 0 0 ${r1(ox + 34 * Math.cos(ang))} ${r1(oy - 34 * Math.sin(ang))}`, { cls: "dg-accent", sw: 1.5 });
        txt(svg, ox + 45, oy - 9, "+θ", { cls: "dg-lbl-accent", size: 11.5 });
        path(svg, `M${ox + 30} ${oy} A30 30 0 0 1 ${r1(ox + 30 * Math.cos(ang))} ${r1(oy + 30 * Math.sin(ang))}`, { cls: "dg-gap", sw: 1.4 });
        txt(svg, ox + 42, oy + 16, "−θ", { cls: "dg-lbl-gap", size: 11.5 });

        txt(svg, (ox + zx) / 2 - 10, (oy + zy) / 2 - 10, "r = |z|", { cls: "dg-lbl-accent", anchor: "end", size: 12 });
        txt(svg, zx + 8, zy - 4, "z = a + jb", { cls: "dg-lbl-accent", anchor: "start", size: 12 });
        txt(svg, zx + 8, czY + 6, "z̄ = a − jb", { cls: "dg-lbl-gap", anchor: "start", size: 11.5 });
        txt(svg, ox + 102, oy + 15, "a = r cos θ", { cls: "dg-lbl", size: 11 });
        txt(svg, zx + 6, (oy + zy) / 2 + 4, "b = r sin θ", { cls: "dg-lbl-warn", anchor: "start", size: 11 });

        // Right conversion card
        rect(svg, 326, 22, 182, 200, { cls: "dg-panel", rx: 8 });
        txt(svg, 417, 44, "Three Equivalent Forms", { cls: "dg-head", size: 11.5 });
        txt(svg, 417, 72, "Rect:  z = a + jb", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 417, 94, "Polar:  z = r ∠θ", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 417, 116, "Euler:  z = r e^(jθ)", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 417, 146, "r = √(a² + b²)", { cls: "dg-sub", size: 11.5 });
        txt(svg, 417, 166, "θ = atan2(b, a)", { cls: "dg-sub", size: 11.5 });
        txt(svg, 417, 194, ["Multiply/Power: use Polar!", "Add/Subtract: use Rect!"], { cls: "dg-lbl-good", size: 10.5, dy: 14 });
      },
    },

    "de-damping-curves": {
      title: "2nd-Order ODE Damping Regimes (Free Response)",
      caption: "Underdamped systems oscillate as they decay (ζ<1), critically damped returns fastest without overshoot (ζ=1), and overdamped creeps sluggishly (ζ>1).",
      aria: "Plot of y(t) versus time t from initial displacement y(0)=1 comparing three second-order damping regimes: oscillating underdamped curve (zeta < 1) inside a faint decay envelope, fast non-oscillating critically damped curve (zeta = 1), and slow dashed overdamped curve (zeta > 1).",
      w: 520, h: 266,
      draw(svg) {
        const ox = 56, oy = 156, w = 428, h = 104;
        axes(svg, ox, oy, ox + w + 18, 18, { yStart: 222, xLabel: "Time t", yLabel: "y(t)", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 26, yAnchor: "start" });
        const mx = (t) => ox + (t / 10) * w;
        const my = (y) => oy - y * h;
        txt(svg, ox - 8, my(1) + 4, "y₀", { cls: "dg-lbl", anchor: "end", size: 11.5 });

        // Underdamped (zeta = 0.22, wn = 1.9)
        const z1 = 0.22, wn = 1.9, wd = wn * Math.sqrt(1 - z1 * z1);
        const under = (t) => Math.exp(-z1 * wn * t) * (Math.cos(wd * t) + (z1 / Math.sqrt(1 - z1 * z1)) * Math.sin(wd * t));
        // Critically damped (zeta = 1)
        const crit = (t) => (1 + wn * t) * Math.exp(-wn * t);
        // Overdamped (zeta = 2.0)
        const z3 = 2.0, s3 = Math.sqrt(z3 * z3 - 1);
        const r1v = -wn * (z3 - s3), r2v = -wn * (z3 + s3);
        const over = (t) => (r2v * Math.exp(r1v * t) - r1v * Math.exp(r2v * t)) / (r2v - r1v);

        // Faint decay envelope for underdamped
        plotCurve(svg, (t) => Math.exp(-z1 * wn * t), 0, 10, 60, mx, my, { cls: "dg-grid", sw: 1.1, dash: "3 3" });
        plotCurve(svg, (t) => -Math.exp(-z1 * wn * t), 0, 10, 60, mx, my, { cls: "dg-grid", sw: 1.1, dash: "3 3" });

        // Plot the 3 regimes
        plotCurve(svg, over, 0, 10, 80, mx, my, { cls: "dg-warn", sw: 2.2, dash: "6 3" });
        plotCurve(svg, crit, 0, 10, 80, mx, my, { cls: "dg-good", sw: 2.5 });
        plotCurve(svg, under, 0, 10, 110, mx, my, { cls: "dg-accent", sw: 2.3 });

        // Clean top-right key box in wide-open sky (zero curve crossing)
        rect(svg, 248, 16, 250, 74, { cls: "dg-panel", rx: 7 });
        line(svg, 260, 34, 286, 34, { cls: "dg-warn", sw: 2.3, dash: "6 3" });
        txt(svg, 294, 38, "Overdamped (ζ > 1, 2 real roots)", { cls: "dg-lbl-warn", anchor: "start", size: 11 });
        line(svg, 260, 54, 286, 54, { cls: "dg-good", sw: 2.5 });
        txt(svg, 294, 58, "Critically Damped (ζ = 1, fastest)", { cls: "dg-lbl-good", anchor: "start", size: 11 });
        line(svg, 260, 74, 286, 74, { cls: "dg-accent", sw: 2.3 });
        txt(svg, 294, 78, "Underdamped (ζ < 1, oscillates)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });

        // Short non-overlapping direct tags right next to each curve
        txt(svg, mx(4.5), my(over(4.5)) - 9, "ζ > 1", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, mx(1.72), my(under(1.72)) + 16, "ζ < 1 (oscillating decay)", { cls: "dg-lbl-accent", anchor: "start", size: 11 });

        txt(svg, 260, 254, "Characteristic Eq:  r² + 2ζωₙr + ωₙ² = 0   |   Discriminant Δ = c² − 4mk", { cls: "dg-sub", size: 11 });
      },
    },

    "disc-venn-graph": {
      title: "Set Inclusion–Exclusion & Graph Handshaking Lemma",
      caption: "Counting A ∪ B subtracts the double-counted overlap A ∩ B once; in any undirected graph, the sum of all vertex degrees equals twice the number of edges.",
      aria: "Two panels: left shows Venn diagram of sets A and B with shaded overlap A intersect B inside universe U and inclusion-exclusion formula; right shows a 5-vertex, 6-edge undirected graph with labeled degrees summing to 12 = 2 times 6 edges.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Venn Set Inclusion-Exclusion
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Sets & Inclusion–Exclusion", { cls: "dg-head", size: 12 });
        rect(svg, 28, 44, 208, 128, { cls: "dg-box", rx: 6, sw: 1.3 });
        txt(svg, 40, 60, "U", { cls: "dg-sub", size: 11.5 });
        circle(svg, 102, 108, 46, { cls: "dg-box-accent", sw: 1.8, opacity: 0.55 });
        circle(svg, 162, 108, 46, { cls: "dg-box-warn", sw: 1.8, opacity: 0.55 });
        circle(svg, 102, 108, 46, { cls: "dg-accent", sw: 1.8 });
        circle(svg, 162, 108, 46, { cls: "dg-warn", sw: 1.8 });
        txt(svg, 78, 112, "A\\B", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 112, "A∩B", { cls: "dg-head", size: 11.5 });
        txt(svg, 186, 112, "B\\A", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 132, 196, "|A ∪ B| = |A| + |B| − |A ∩ B|", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 215, "De Morgan: (A∪B)' = A'∩B'", { cls: "dg-sub", size: 11 });

        // Right: Undirected Graph (5 vertices, 6 edges)
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Graph Handshaking Lemma", { cls: "dg-head", size: 12 });
        const V = [
          { x: 318, y: 74, lbl: "v₁", d: 3 },
          { x: 454, y: 74, lbl: "v₂", d: 2 },
          { x: 462, y: 148, lbl: "v₃", d: 3 },
          { x: 316, y: 152, lbl: "v₄", d: 2 },
          { x: 388, y: 114, lbl: "v₅", d: 2 },
        ];
        const E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 2]]; // 6 edges: degrees = 3,2,3,2,2 -> sum = 12
        E.forEach(([i, j]) => line(svg, V[i].x, V[i].y, V[j].x, V[j].y, { cls: "dg-ink", sw: 1.9 }));
        V.forEach((v, idx) => {
          circle(svg, v.x, v.y, 13, { cls: v.d % 2 === 1 ? "dg-box-warn" : "dg-box-good", sw: 1.8 });
          txt(svg, v.x, v.y + 4, String(v.d), { cls: v.d % 2 === 1 ? "dg-lbl-warn" : "dg-lbl-good", size: 12 });
          const ox = idx === 0 || idx === 3 ? -22 : idx === 4 ? 0 : 22;
          const oy = idx === 4 ? -19 : 4;
          txt(svg, v.x + ox, v.y + oy, v.lbl, { cls: "dg-sub", size: 10.5 });
        });
        txt(svg, 388, 196, "Σ deg(v) = 3+2+3+2+2 = 12 = 2|E|", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 388, 215, "Always an EVEN number of odd vertices", { cls: "dg-sub", size: 10.5 });
      },
    },

    // ------------------------------------------------------------------------
    // MATH-EDA: PROBABILITY & STATISTICS (5)
    // ------------------------------------------------------------------------
    "eda-venn-rules": {
      title: "Probability Addition Rule: Overlapping vs Mutually Exclusive",
      caption: "Subtract P(A ∩ B) when events can happen together; mutually exclusive events cannot overlap (P(A ∩ B) = 0), which makes them strongly dependent!",
      aria: "Two sample spaces side by side: left shows overlapping events A and B with P(A union B) = P(A) + P(B) - P(A intersect B) and conditional probability P(A|B); right shows disjoint non-touching events A and B with P(A intersect B) = 0 and a warning that disjoint does not mean independent.",
      w: 520, h: 245,
      draw(svg) {
        // Left: Overlapping
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Overlapping Events", { cls: "dg-head", size: 12 });
        rect(svg, 26, 44, 212, 114, { cls: "dg-box", rx: 6, sw: 1.3 });
        txt(svg, 38, 60, "S", { cls: "dg-sub", size: 11.5 });
        circle(svg, 102, 102, 42, { cls: "dg-box-accent", sw: 1.7, opacity: 0.5 });
        circle(svg, 160, 102, 42, { cls: "dg-box-warn", sw: 1.7, opacity: 0.5 });
        circle(svg, 102, 102, 42, { cls: "dg-accent", sw: 1.7 });
        circle(svg, 160, 102, 42, { cls: "dg-warn", sw: 1.7 });
        txt(svg, 80, 106, "A", { cls: "dg-lbl-accent", size: 13 });
        txt(svg, 131, 106, "A∩B", { cls: "dg-head", size: 11.5 });
        txt(svg, 182, 106, "B", { cls: "dg-lbl-warn", size: 13 });
        txt(svg, 132, 182, "P(A∪B) = P(A) + P(B) − P(A∩B)", { cls: "dg-lbl-accent", size: 11 });
        txt(svg, 132, 202, "Conditional:  P(A|B) = P(A∩B) / P(B)", { cls: "dg-lbl", size: 11 });
        txt(svg, 132, 220, "Independent iff P(A∩B) = P(A)P(B)", { cls: "dg-sub", size: 10.5 });

        // Right: Mutually Exclusive (Disjoint)
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Mutually Exclusive (Disjoint)", { cls: "dg-head", size: 12 });
        rect(svg, 282, 44, 212, 114, { cls: "dg-box", rx: 6, sw: 1.3 });
        txt(svg, 294, 60, "S", { cls: "dg-sub", size: 11.5 });
        circle(svg, 340, 102, 36, { cls: "dg-box-good", sw: 1.8 });
        circle(svg, 438, 102, 36, { cls: "dg-box-bad", sw: 1.8 });
        txt(svg, 340, 106, "A", { cls: "dg-lbl-good", size: 13 });
        txt(svg, 438, 106, "B", { cls: "dg-lbl-bad", size: 13 });
        txt(svg, 388, 182, "P(A ∩ B) = 0   (No overlap)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 388, 202, "P(A ∪ B) = P(A) + P(B)", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 388, 220, "Trap: Disjoint ≠ Independent!", { cls: "dg-lbl-bad", size: 11 });
      },
    },

    "eda-normal-empirical": {
      title: "Standard Normal Distribution — 68–95–99.7% Empirical Rule",
      caption: "About 68.3% of values fall within ±1σ of the mean μ, 95.4% within ±2σ, and 99.7% within ±3σ.",
      aria: "Standard normal bell curve from minus 3 sigma to plus 3 sigma with layered shaded bands and slice percentages (34.1%, 13.6%, 2.1%), plus three horizontal brackets marking 68.3% within 1 sigma, 95.4% within 2 sigma, and 99.7% within 3 sigma.",
      w: 520, h: 270,
      draw(svg) {
        const ox = 260, oy = 166, spanX = 434, peakH = 122;
        const mx = (z) => ox + (z / 3.4) * (spanX / 2);
        const norm = (z) => Math.exp(-0.5 * z * z);
        const my = (p) => oy - p * peakH;

        // Shaded bands: +/-3, +/-2, +/-1
        plotCurve(svg, norm, -3, 3, 60, mx, my, { cls: "dg-accent", sw: 0.1, fillBaseY: oy, fillCls: "dg-accent-soft", fillOpacity: 0.35 });
        plotCurve(svg, norm, -2, 2, 50, mx, my, { cls: "dg-accent", sw: 0.1, fillBaseY: oy, fillCls: "dg-accent-soft", fillOpacity: 0.55 });
        plotCurve(svg, norm, -1, 1, 40, mx, my, { cls: "dg-accent", sw: 0.1, fillBaseY: oy, fillCls: "dg-good-soft", fillOpacity: 0.72 });

        // Vertical sigma dividers
        [-3, -2, -1, 0, 1, 2, 3].forEach((z) => {
          line(svg, mx(z), oy, mx(z), my(norm(z)), {
            cls: z === 0 ? "dg-ink" : "dg-muted-stroke", sw: z === 0 ? 1.5 : 1.1, dash: z === 0 ? null : "3 2",
          });
          const lbl = z === 0 ? "μ (0)" : z > 0 ? `+${z}σ` : `${z}σ`;
          txt(svg, mx(z), oy + 15, lbl, { cls: z === 0 ? "dg-head" : "dg-sub", size: 11 });
        });

        // Bell curve outline & baseline
        line(svg, 30, oy, 490, oy, { cls: "dg-ink", sw: 1.7 });
        plotCurve(svg, norm, -3.4, 3.4, 100, mx, my, { cls: "dg-accent", sw: 2.5 });

        // Slice percentage annotations
        txt(svg, mx(-0.5), oy - 46, "34.1%", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, mx(0.5), oy - 46, "34.1%", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, mx(-1.45), oy - 21, "13.6%", { cls: "dg-lbl-accent", size: 10.5 });
        txt(svg, mx(1.45), oy - 21, "13.6%", { cls: "dg-lbl-accent", size: 10.5 });
        txt(svg, mx(-2.4), oy - 9, "2.1%", { cls: "dg-sub", size: 10 });
        txt(svg, mx(2.4), oy - 9, "2.1%", { cls: "dg-sub", size: 10 });

        // 3 horizontal span brackets cleanly spaced below μ (0)
        dimArrow(svg, mx(-1), 209, mx(1), 209, "68.3% (±1σ)", { cls: "dg-good", lblCls: "dg-lbl-good", ticks: true, oy: -5, size: 11 });
        dimArrow(svg, mx(-2), 234, mx(2), 234, "95.4% (±2σ)", { cls: "dg-accent", lblCls: "dg-lbl-accent", ticks: true, oy: -5, size: 11 });
        dimArrow(svg, mx(-3), 259, mx(3), 259, "99.7% (±3σ)", { cls: "dg-warn", lblCls: "dg-lbl-warn", ticks: true, oy: -5, size: 11 });
        txt(svg, ox, 28, "Z = (X − μ) / σ", { cls: "dg-head", size: 12.5 });
      },
    },

    "eda-hypothesis-tails": {
      title: "Hypothesis Testing: Two-Tailed vs One-Tailed Rejection Regions",
      caption: "A two-tailed test splits significance α into α/2 on each end (wider cutoff ±z_α/2); a one-tailed test puts the entire α in one tail.",
      aria: "Two normal curves side by side: left shows a two-tailed test with shaded rejection regions alpha/2 in both tails beyond minus z_alpha/2 and plus z_alpha/2; right shows a right-tailed test with the full area alpha shaded only in the upper tail beyond +z_alpha.",
      w: 520, h: 250,
      draw(svg) {
        const norm = (z) => Math.exp(-0.5 * z * z);

        // Left: Two-tailed
        rect(svg, 12, 12, 240, 224, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Two-Tailed (H₁: μ ≠ μ₀)", { cls: "dg-head", size: 12 });
        const cx1 = 132, oy = 164, h = 104, hw = 104;
        const mx1 = (z) => cx1 + (z / 3.3) * hw;
        const my = (p) => oy - p * h;
        // Shaded tails |z| > 1.96
        plotCurve(svg, norm, -3.3, -1.96, 25, mx1, my, { cls: "dg-bad", sw: 0.1, fillBaseY: oy, fillCls: "dg-bad-soft", fillOpacity: 0.9 });
        plotCurve(svg, norm, 1.96, 3.3, 25, mx1, my, { cls: "dg-bad", sw: 0.1, fillBaseY: oy, fillCls: "dg-bad-soft", fillOpacity: 0.9 });
        line(svg, 24, oy, 240, oy, { cls: "dg-ink", sw: 1.6 });
        plotCurve(svg, norm, -3.3, 3.3, 70, mx1, my, { cls: "dg-accent", sw: 2.2 });
        line(svg, mx1(-1.96), oy, mx1(-1.96), my(norm(1.96)) - 14, { cls: "dg-bad", sw: 1.4, dash: "3 2" });
        line(svg, mx1(1.96), oy, mx1(1.96), my(norm(1.96)) - 14, { cls: "dg-bad", sw: 1.4, dash: "3 2" });
        txt(svg, cx1, oy - 38, ["Fail to reject H₀", "(1 − α)"], { cls: "dg-lbl-accent", size: 11, dy: 14 });
        txt(svg, mx1(-2.65), oy - 24, "α/2", { cls: "dg-lbl-bad", size: 11 });
        txt(svg, mx1(2.65), oy - 24, "α/2", { cls: "dg-lbl-bad", size: 11 });
        txt(svg, mx1(-1.96), oy + 15, "−z_α/2", { cls: "dg-lbl-bad", size: 11 });
        txt(svg, mx1(1.96), oy + 15, "+z_α/2", { cls: "dg-lbl-bad", size: 11 });
        txt(svg, cx1, 202, "At α = 0.05:  z_crit = ±1.96", { cls: "dg-lbl", size: 11.5 });
        txt(svg, cx1, 221, "Reject H₀ if |z| > 1.96 (or p < α)", { cls: "dg-sub", size: 10.5 });

        // Right: Right-tailed
        rect(svg, 268, 12, 240, 224, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Right-Tailed (H₁: μ > μ₀)", { cls: "dg-head", size: 12 });
        const cx2 = 388;
        const mx2 = (z) => cx2 + (z / 3.3) * hw;
        plotCurve(svg, norm, 1.645, 3.3, 30, mx2, my, { cls: "dg-warn", sw: 0.1, fillBaseY: oy, fillCls: "dg-warn-soft", fillOpacity: 0.95 });
        line(svg, 280, oy, 496, oy, { cls: "dg-ink", sw: 1.6 });
        plotCurve(svg, norm, -3.3, 3.3, 70, mx2, my, { cls: "dg-accent", sw: 2.2 });
        line(svg, mx2(1.645), oy, mx2(1.645), my(norm(1.645)) - 14, { cls: "dg-warn", sw: 1.5, dash: "3 2" });
        txt(svg, cx2 - 14, oy - 38, ["Fail to reject H₀", "(1 − α)"], { cls: "dg-lbl-accent", size: 11, dy: 14 });
        txt(svg, mx2(2.4), oy - 28, "Area α", { cls: "dg-lbl-warn", size: 11 });
        txt(svg, mx2(1.645), oy + 15, "+z_α", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, cx2, 202, "At α = 0.05:  z_crit = +1.645", { cls: "dg-lbl", size: 11.5 });
        txt(svg, cx2, 221, "Reject H₀ if z > +1.645 (or p < α)", { cls: "dg-sub", size: 10.5 });
      },
    },

    "eda-regression-r-cases": {
      title: "Linear Correlation (r) & Least-Squares Regression",
      caption: "Correlation r measures both direction and tightness of a straight-line trend from −1 to +1, while R² = r² tells the fraction of variance explained.",
      aria: "Three side-by-side scatter plots: left shows tight upward points with r around +0.95; center shows unorganized cloud with flat line and r around 0; right shows tight downward points with r around -0.95.",
      w: 520, h: 235,
      draw(svg) {
        const panels = [
          {
            title: "Strong Positive", sub: "r ≈ +0.95 (R² ≈ 0.90)", cls: "dg-good", lCls: "dg-lbl-good",
            pts: [[.1,.15],[.18,.28],[.25,.24],[.34,.42],[.43,.40],[.52,.56],[.61,.58],[.70,.72],[.79,.76],[.88,.89]],
            linePts: [[.05,.12],[.94,.92]],
          },
          {
            title: "No Linear Trend", sub: "r ≈ 0.00 (R² ≈ 0)", cls: "dg-muted-stroke", lCls: "dg-sub",
            pts: [[.12,.75],[.20,.22],[.28,.62],[.36,.35],[.45,.82],[.54,.18],[.62,.58],[.71,.30],[.80,.76],[.88,.42]],
            linePts: [[.05,.50],[.94,.50]], dash: "4 3",
          },
          {
            title: "Strong Negative", sub: "r ≈ −0.95 (R² ≈ 0.90)", cls: "dg-bad", lCls: "dg-lbl-bad",
            pts: [[.10,.88],[.19,.78],[.28,.74],[.36,.61],[.46,.56],[.55,.44],[.64,.40],[.73,.28],[.81,.22],[.89,.12]],
            linePts: [[.05,.90],[.94,.09]],
          },
        ];
        panels.forEach((p, idx) => {
          const px = 12 + idx * 170;
          rect(svg, px, 12, 158, 188, { cls: "dg-panel", rx: 8 });
          txt(svg, px + 79, 31, p.title, { cls: "dg-head", size: 12 });
          const ox = px + 22, oy = 158, pw = 122, ph = 104;
          axes(svg, ox, oy, ox + pw + 6, oy - ph - 8);
          const mx = (u) => ox + u * pw;
          const my = (v) => oy - v * ph;
          line(svg, mx(p.linePts[0][0]), my(p.linePts[0][1]), mx(p.linePts[1][0]), my(p.linePts[1][1]), {
            cls: p.cls, sw: 2.1, dash: p.dash,
          });
          p.pts.forEach(([u, v]) => circle(svg, mx(u), my(v), 3.2, { cls: fillForStroke(p.cls) }));
          txt(svg, px + 79, 184, p.sub, { cls: p.lCls, size: 11 });
        });
        txt(svg, 260, 222, "Regression: ŷ = b₀ + b₁x  |  r measures LINEAR fit only (inspect scatter plot!)", { cls: "dg-lbl", size: 11 });
      },
    },

    "eda-weibull-bathtub": {
      title: "Reliability Bathtub Curve & Weibull Shape Parameter (β)",
      caption: "Component hazard rate h(t) drops during early burn-in (β<1), stays constant through useful life (β=1), and rises steeply in wear-out (β>1).",
      aria: "Bathtub hazard rate curve h(t) versus time t divided into three regions: Infant Mortality on the left with decreasing hazard (beta < 1), flat Useful Life in the middle with constant random failure rate (beta = 1), and rising Wear-Out phase on the right (beta > 1).",
      w: 520, h: 255,
      draw(svg) {
        const ox = 58, oy = 186, w = 424, h = 136;
        const x1 = ox + w * 0.27, x2 = ox + w * 0.72;
        // Three shaded life-stage zones
        rect(svg, ox, oy - h, x1 - ox, h, { cls: "dg-warn-soft", opacity: 0.45 });
        rect(svg, x1, oy - h, x2 - x1, h, { cls: "dg-good-soft", opacity: 0.45 });
        rect(svg, x2, oy - h, ox + w - x2, h, { cls: "dg-bad-soft", opacity: 0.45 });
        line(svg, x1, oy - h, x1, oy, { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });
        line(svg, x2, oy - h, x2, oy, { cls: "dg-muted-stroke", sw: 1.2, dash: "4 3" });

        axes(svg, ox, oy, ox + w + 18, oy - h - 18, { xLabel: "Time t", yLabel: "Hazard h(t)", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 32, yAnchor: "start" });

        const mx = (u) => ox + u * w;
        const my = (v) => oy - v * h;
        // Smooth bathtub function: early decay + constant baseline + late power rise
        const bath = (u) => 0.28 + 0.68 * Math.exp(-12 * u) + 0.68 * Math.pow(Math.max(0, (u - 0.68) / 0.32), 2.3);
        plotCurve(svg, bath, 0.02, 0.98, 90, mx, my, { cls: "dg-accent", sw: 2.8 });

        // Region titles & Weibull beta (placed cleanly above the curve)
        txt(svg, ox + w * 0.16, 68, ["Infant", "Mortality"], { cls: "dg-lbl-warn", size: 11.5, dy: 14 });
        txt(svg, ox + w * 0.16, 102, "β < 1", { cls: "dg-lbl-warn", size: 12 });
        txt(svg, ox + w * 0.16, 118, "Burn-in", { cls: "dg-sub", size: 10.5 });

        txt(svg, (x1 + x2) / 2, 72, "Useful Life (Random)", { cls: "dg-lbl-good", size: 12 });
        txt(svg, (x1 + x2) / 2, 92, "β = 1  (Constant h(t) = λ)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, (x1 + x2) / 2, 112, "Exponential: R(t) = e^(−λt)", { cls: "dg-sub", size: 11 });

        txt(svg, (x2 + ox + w) / 2, 72, "Wear-Out", { cls: "dg-lbl-bad", size: 12 });
        txt(svg, (x2 + ox + w) / 2, 92, "β > 1", { cls: "dg-lbl-bad", size: 12.5 });
        txt(svg, (x2 + ox + w) / 2, 110, "Aging & fatigue", { cls: "dg-sub", size: 10.5 });

        txt(svg, 260, 218, "Weibull Reliability:  R(t) = exp[−(t/η)^β]   |   h(t) = (β/η)(t/η)^(β−1)", { cls: "dg-lbl", size: 11.5 });
        txt(svg, 260, 238, "At β = 1:  MTTF = 1/λ  (Memoryless exponential life)", { cls: "dg-sub", size: 11 });
      },
    },

    // ------------------------------------------------------------------------
    // MATH-NUMERICAL: NUMERICAL METHODS (4)
    // ------------------------------------------------------------------------
    "num-bisection-vs-newton": {
      title: "Root Finding: Bisection Bracketing vs Newton–Raphson Tangent",
      caption: "Bisection safely halves a sign-changing bracket [a, b] every step; Newton–Raphson rides tangent slopes straight to the root with quadratic speed.",
      aria: "Two root-finding panels for the same curve crossing the x-axis at root r: left shows Bisection halving bracket [a,b] at midpoint m=(a+b)/2 where f(a)<0 and f(b)>0; right shows Newton-Raphson dropping tangents from x0 to x1 and x2 rapidly converging to r.",
      w: 520, h: 250,
      draw(svg) {
        // Curve f(u) = (u + 0.15)^2 - 0.36 over u in [0, 1], root at u = 0.45
        const fn = (u) => (u + 0.15) ** 2 - 0.36;
        const dfn = (u) => 2 * (u + 0.15);
        const root = 0.45;

        // Left: Bisection
        rect(svg, 12, 12, 240, 224, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Bisection Method (Bracketing)", { cls: "dg-head", size: 12 });
        const ox1 = 32, oy = 148, w = 200, sY = 92;
        const mx1 = (u) => ox1 + u * w;
        const my = (v) => oy - v * sY;
        axes(svg, ox1, oy, ox1 + w + 10, 44, { yStart: 196 });
        plotCurve(svg, fn, 0.02, 0.96, 50, mx1, my, { cls: "dg-accent", sw: 2.3 });

        const a = 0.10, b = 0.90, m = 0.50;
        // Vertical signs at a, b, m
        line(svg, mx1(a), oy, mx1(a), my(fn(a)), { cls: "dg-bad", sw: 1.5, dash: "3 2" });
        line(svg, mx1(b), oy, mx1(b), my(fn(b)), { cls: "dg-good", sw: 1.5, dash: "3 2" });
        line(svg, mx1(m), oy, mx1(m), my(fn(m)), { cls: "dg-warn", sw: 1.8 });
        nodeDot(svg, mx1(a), my(fn(a)), true, "dg-bad-fill");
        nodeDot(svg, mx1(b), my(fn(b)), true, "dg-good-fill");
        nodeDot(svg, mx1(root), oy, true, "dg-accent-fill");
        txt(svg, mx1(a), oy - 8, "a (−)", { cls: "dg-lbl-bad", size: 11 });
        txt(svg, mx1(b), oy + 15, "b (+)", { cls: "dg-lbl-good", size: 11 });
        txt(svg, mx1(m) + 12, oy + 15, "m", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, mx1(root) - 6, oy + 15, "r", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 206, "m = (a + b) / 2   (keeps f(a)f(b) < 0)", { cls: "dg-lbl", size: 11 });
        txt(svg, 132, 223, "Guaranteed · Slow (linear) convergence", { cls: "dg-sub", size: 10.5 });

        // Right: Newton-Raphson
        rect(svg, 268, 12, 240, 224, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Newton–Raphson (Tangent)", { cls: "dg-head", size: 12 });
        const ox2 = 288;
        const mx2 = (u) => ox2 + u * w;
        axes(svg, ox2, oy, ox2 + w + 10, 44, { yStart: 196 });
        plotCurve(svg, fn, 0.02, 0.96, 50, mx2, my, { cls: "dg-accent", sw: 2.3 });

        const x0 = 0.88;
        const x1 = x0 - fn(x0) / dfn(x0); // ~0.54
        const x2 = x1 - fn(x1) / dfn(x1); // ~0.456
        // Step 0 -> 1 tangent
        line(svg, mx2(x0), oy, mx2(x0), my(fn(x0)), { cls: "dg-muted-stroke", sw: 1.2, dash: "3 2" });
        arrow(svg, mx2(x0), my(fn(x0)), mx2(x1), oy, { cls: "dg-warn", sw: 2, head: 6.5 });
        nodeDot(svg, mx2(x0), my(fn(x0)), true, "dg-warn-fill");
        // Step 1 -> 2 tangent
        line(svg, mx2(x1), oy, mx2(x1), my(fn(x1)), { cls: "dg-muted-stroke", sw: 1.2, dash: "3 2" });
        arrow(svg, mx2(x1), my(fn(x1)), mx2(x2), oy, { cls: "dg-good", sw: 2, head: 6 });
        nodeDot(svg, mx2(x1), my(fn(x1)), true, "dg-good-fill");
        nodeDot(svg, mx2(root), oy, true, "dg-accent-fill");

        txt(svg, mx2(x0), oy + 15, "x₀", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, mx2(x1) + 6, oy + 15, "x₁", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, mx2(root) - 6, oy + 15, "r", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 388, 206, "x_{n+1} = x_n − f(x_n) / f'(x_n)", { cls: "dg-lbl-warn", size: 11.5 });
        txt(svg, 388, 223, "Fast (quadratic) · Fails if f'(x) = 0", { cls: "dg-sub", size: 10.5 });
      },
    },

    "num-error-u-curve": {
      title: "Numerical Differentiation Trade-Off: Truncation vs Round-Off Error",
      caption: "Shrinking step size h reduces truncation error but amplifies floating-point round-off error (÷ h), creating a U-shaped total error curve with an optimal h_opt.",
      aria: "Log-log plot of Total Error versus Step Size h showing dashed decreasing Round-off Error on the left, dashed increasing Truncation Error on the right, and a bold U-shaped Total Error sum reaching its minimum at optimal step size h_opt.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 64, oy = 196, w = 414, h = 152;
        axes(svg, ox, oy, ox + w + 18, oy - h - 18, {
          xLabel: "Step Size h (log scale)", yLabel: "Error |E| (log)",
          xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox + 6, yLblY: 30, yAnchor: "start",
        });
        const mx = (u) => ox + u * w; // u in [0.05, 0.95]
        const my = (v) => oy - v * h; // log error mapped to [0.1, 0.95]

        // In log-log space: round-off ~ 1/h (slope -1), truncation ~ h^2 (slope +1.4)
        // Plot in smooth log-sum-exp so it forms a crisp authentic U-curve!
        const rErr = (u) => 1.0 - 1.35 * u;
        const tErr = (u) => -0.35 + 1.35 * u;
        const tot = (u) => Math.log(Math.exp(6.5 * rErr(u)) + Math.exp(6.5 * tErr(u))) / 6.5;

        // Dashed asymptotes
        plotCurve(svg, rErr, 0.08, 0.64, 30, mx, my, { cls: "dg-bad", sw: 1.7, dash: "5 3" });
        plotCurve(svg, tErr, 0.34, 0.92, 30, mx, my, { cls: "dg-warn", sw: 1.7, dash: "5 3" });
        // Bold total U-curve
        plotCurve(svg, tot, 0.08, 0.92, 80, mx, my, { cls: "dg-accent", sw: 2.7 });

        // Minimum at u = 0.50
        const uOpt = 0.50, yOpt = tot(uOpt);
        line(svg, mx(uOpt), oy, mx(uOpt), my(yOpt), { cls: "dg-good", sw: 1.4, dash: "3 2" });
        circle(svg, mx(uOpt), my(yOpt), 5.5, { cls: "dg-good-fill" });
        txt(svg, mx(uOpt), oy + 16, "h_opt (Sweet Spot)", { cls: "dg-lbl-good", size: 12 });
        txt(svg, mx(uOpt), my(yOpt) - 12, "Minimum Total Error", { cls: "dg-lbl-good", size: 11.5 });

        // Side labels cleanly inside open U-valley (zero curve crossing)
        txt(svg, mx(0.24), my(0.84), ["Round-Off Error", "(∝ ε_mach / h)"], { cls: "dg-lbl-bad", anchor: "start", size: 11.5, dy: 14 });
        txt(svg, mx(0.76), my(0.84), ["Truncation Error", "(∝ h or h²)"], { cls: "dg-lbl-warn", anchor: "end", size: 11.5, dy: 14 });
        txt(svg, 260, 236, "Too small h → round-off blow-up  |  Too large h → truncation error grows", { cls: "dg-sub", size: 11 });
      },
    },

    "num-trap-vs-simpson": {
      title: "Numerical Integration: Trapezoidal vs Simpson's 1/3 Rule",
      caption: "Trapezoidal connects sample points with straight chords (O(h²) error); Simpson's 1/3 fits a quadratic parabola across 3 points (weights 1–4–1, O(h⁴) error).",
      aria: "Two panels integrating the same curved arch over x0, x1, x2: left shows Trapezoidal Rule drawing two straight chords with visible shaded error gaps beneath the curve; right shows Simpson's 1/3 Rule fitting a smooth parabola through all three points matching the curve with weights 1, 4, 1.",
      w: 520, h: 245,
      draw(svg) {
        const fn = (u) => 0.30 + 0.62 * Math.sin(u * Math.PI * 0.85 + 0.25);

        // Left: Trapezoidal Rule
        rect(svg, 12, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 132, 31, "Trapezoidal Rule (Linear)", { cls: "dg-head", size: 12 });
        const ox1 = 36, oy = 172, w = 192, h = 112;
        const mx1 = (u) => ox1 + 14 + u * 164;
        const my = (v) => oy - v * h;
        // True curve soft highlight showing error gap
        plotCurve(svg, fn, 0, 1, 50, mx1, my, { cls: "dg-muted-stroke", sw: 1.5, dash: "4 3", fillBaseY: oy, fillCls: "dg-bad-soft", fillOpacity: 0.65 });
        // Two trapezoids
        const f0 = fn(0), f1 = fn(0.5), f2 = fn(1);
        poly(svg, [[mx1(0), oy], [mx1(0), my(f0)], [mx1(0.5), my(f1)], [mx1(0.5), oy]], { cls: "dg-accent-soft", opacity: 0.85 });
        poly(svg, [[mx1(0.5), oy], [mx1(0.5), my(f1)], [mx1(1), my(f2)], [mx1(1), oy]], { cls: "dg-accent-soft", opacity: 0.85 });
        axes(svg, ox1, oy, ox1 + w + 8, 46);
        // Straight chords
        path(svg, `M${r1(mx1(0))} ${r1(oy)} V${r1(my(f0))} L${r1(mx1(0.5))} ${r1(my(f1))} L${r1(mx1(1))} ${r1(my(f2))} V${r1(oy)}`, { cls: "dg-accent", sw: 2.2 });
        line(svg, mx1(0.5), oy, mx1(0.5), my(f1), { cls: "dg-accent", sw: 1.3 });
        [0, 0.5, 1].forEach((u, i) => {
          nodeDot(svg, mx1(u), my(fn(u)), true, "dg-accent-fill");
          txt(svg, mx1(u), oy + 15, `x${i}`, { cls: "dg-sub", size: 11 });
        });
        txt(svg, mx1(0.25), my(0.76), "Gap", { cls: "dg-lbl-bad", size: 10.5 });
        txt(svg, 132, 206, "I ≈ (h/2)(f₀ + 2f₁ + f₂)", { cls: "dg-lbl-accent", size: 11.5 });
        txt(svg, 132, 222, "Weights 1–2–1  |  Error O(h²)", { cls: "dg-sub", size: 10.5 });

        // Right: Simpson's 1/3 Rule
        rect(svg, 268, 12, 240, 220, { cls: "dg-panel", rx: 8 });
        txt(svg, 388, 31, "Simpson's 1/3 (Quadratic)", { cls: "dg-head", size: 12 });
        const ox2 = 292;
        const mx2 = (u) => ox2 + 14 + u * 164;
        // Exact quadratic Lagrange interpolant through (0,f0), (0.5,f1), (1,f2)
        const quad = (u) => f0 * (2 * (u - 0.5) * (u - 1)) + f1 * (-4 * u * (u - 1)) + f2 * (2 * u * (u - 0.5));
        plotCurve(svg, quad, 0, 1, 50, mx2, my, { cls: "dg-good", sw: 2.4, fillBaseY: oy, fillCls: "dg-good-soft", fillOpacity: 0.72 });
        plotCurve(svg, fn, 0, 1, 50, mx2, my, { cls: "dg-ink", sw: 1.3, dash: "4 3" });
        axes(svg, ox2, oy, ox2 + w + 8, 46);
        line(svg, mx2(0), oy, mx2(0), my(f0), { cls: "dg-good", sw: 1.6 });
        line(svg, mx2(0.5), oy, mx2(0.5), my(f1), { cls: "dg-good", sw: 1.3, dash: "3 2" });
        line(svg, mx2(1), oy, mx2(1), my(f2), { cls: "dg-good", sw: 1.6 });
        [0, 0.5, 1].forEach((u, i) => {
          nodeDot(svg, mx2(u), my(fn(u)), true, "dg-good-fill");
          txt(svg, mx2(u), oy + 15, `x${i}`, { cls: "dg-sub", size: 11 });
        });
        txt(svg, mx2(0.5), my(0.45), "Hugs curve!", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 388, 206, "I ≈ (h/3)(f₀ + 4f₁ + f₂)", { cls: "dg-lbl-good", size: 11.5 });
        txt(svg, 388, 222, "Weights 1–4–1 (even n) | Error O(h⁴)", { cls: "dg-sub", size: 10.5 });
      },
    },

    "num-euler-stability": {
      title: "Forward Euler ODE Stability Condition (0 < λh < 2)",
      caption: "For decay y' = −λy, Forward Euler stays stable and decays smoothly when λh < 2, but oscillates and blows up exponentially whenever λh > 2.",
      aria: "Plot of y(t) versus time for ODE y prime = minus lambda y comparing exact exponential decay curve, stable Forward Euler steps with lambda h = 0.5 decaying to zero, and unstable Forward Euler steps with lambda h = 2.3 oscillating with growing amplitude.",
      w: 520, h: 250,
      draw(svg) {
        const ox = 56, oy = 128, w = 424, sY = 42; // y in [-2.2, +2.0]
        axes(svg, ox, oy, ox + w + 18, 20, { yStart: 218, xLabel: "λ t", yLabel: "y(t)", xLblX: ox + w + 16, xLblY: oy + 16, yLblX: ox - 6, yLblY: 28 });
        const mx = (lt) => ox + (lt / 7.2) * w;
        const my = (y) => oy - y * sY;
        txt(svg, ox - 6, my(1) + 4, "1.0", { cls: "dg-lbl", anchor: "end", size: 11 });
        txt(svg, ox - 6, my(-1) + 4, "−1.0", { cls: "dg-sub", anchor: "end", size: 10.5 });

        // Exact solution y = e^(-lt)
        plotCurve(svg, (lt) => Math.exp(-lt), 0, 7.0, 80, mx, my, { cls: "dg-ink", sw: 2.2 });

        // Stable Euler: lambda*h = 0.5 -> y_n = (1 - 0.5)^n = 0.5^n
        const stPts = [];
        for (let n = 0; n <= 12; n++) {
          const lt = n * 0.5;
          if (lt <= 7) stPts.push([mx(lt), my(Math.pow(0.5, n))]);
        }
        path(svg, stPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-good", sw: 2 });
        stPts.forEach(([x, y]) => circle(svg, x, y, 3, { cls: "dg-good-fill" }));

        // Unstable Euler: lambda*h = 2.25 -> y_n = (1 - 2.25)^n = (-1.25)^n
        const unPts = [];
        for (let n = 0; n <= 3; n++) {
          const lt = n * 2.25;
          unPts.push([mx(lt), my(Math.pow(-1.25, n))]);
        }
        path(svg, unPts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`).join(" "), { cls: "dg-bad", sw: 2.2, dash: "5 3" });
        unPts.forEach(([x, y]) => circle(svg, x, y, 3.8, { cls: "dg-bad-fill" }));

        // Labels (cleanly separated from curves and x-axis)
        txt(svg, mx(1.15), my(0.62), "Exact e^(−λt)", { cls: "dg-lbl", anchor: "start", size: 11.5 });
        txt(svg, mx(3.35), oy + 24, "Stable Euler (λh = 0.5 < 2)", { cls: "dg-lbl-good", anchor: "start", size: 11.5 });
        txt(svg, mx(4.55), my(1.66), "Unstable Blow-up (λh = 2.25 > 2)", { cls: "dg-lbl-bad", anchor: "middle", size: 11.5 });
        txt(svg, mx(2.25), my(-1.35) + 16, "Alternates & grows!", { cls: "dg-lbl-bad", size: 11 });

        txt(svg, 260, 238, "Forward Euler: y_{n+1} = (1 − λh) y_n  →  Stable iff |1 − λh| < 1  ⇔  0 < λh < 2", { cls: "dg-lbl-accent", size: 11.5 });
      },
    },
  };

  // ==========================================================================
  // PUBLIC API: window.REEGuideDiagrams = { render(spec, opts), has(id), listIds() }
  // ==========================================================================
  function normalizeSpec(spec) {
    if (!spec) return null;
    if (typeof spec === "string") return { id: spec.trim() };
    if (typeof spec === "object" && spec.id) {
      return {
        id: String(spec.id).trim(),
        caption: spec.caption ? String(spec.caption).trim() : "",
        title: spec.title ? String(spec.title).trim() : "",
        alt: spec.alt ? String(spec.alt).trim() : "",
      };
    }
    return null;
  }

  function has(id) {
    return typeof id === "string" && Object.prototype.hasOwnProperty.call(REGISTRY, id.trim());
  }

  function listIds() {
    return Object.keys(REGISTRY);
  }

  function render(spec, opts = {}) {
    const norm = normalizeSpec(spec);
    if (!norm || !has(norm.id)) return null;
    const def = REGISTRY[norm.id];

    const fig = document.createElement("figure");
    fig.className = "gp-diagram";
    fig.dataset.diagramId = norm.id;

    // Optional visible title inside figure (unless caller already rendered an h3 heading)
    const displayTitle = norm.title || (opts.showDefaultTitle ? def.title : "");
    if (displayTitle && !opts.hideTitle) {
      const titleEl = document.createElement("div");
      titleEl.className = "gp-diagram-title";
      if (typeof opts.renderInline === "function") {
        opts.renderInline(titleEl, displayTitle);
      } else {
        titleEl.textContent = displayTitle;
      }
      fig.appendChild(titleEl);
    }

    const W = def.w || 520;
    const H = def.h || 240;
    const svg = el("svg", {
      class: "gp-diagram-svg",
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": norm.alt || def.aria || `${def.title}. ${norm.caption || def.caption}`,
      focusable: "false",
    });

    def.draw(svg, W, H);
    fig.appendChild(svg);

    const captionText = norm.caption || def.caption;
    if (captionText) {
      const cap = document.createElement("figcaption");
      cap.className = "gp-diagram-cap";
      if (typeof opts.renderInline === "function") {
        opts.renderInline(cap, captionText);
      } else {
        cap.textContent = captionText;
      }
      fig.appendChild(cap);
    }

    return fig;
  }

  window.REEGuideDiagrams = { render, has, listIds };
})();
