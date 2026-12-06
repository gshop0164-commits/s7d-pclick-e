// The Star Cartographer — the painter. Every frame is drawn on one
// 2D canvas with layered gradients, translucent brush strokes and
// speckled texture, so the night sky reads as painted, never flat.
import { CONSTELLATION, HOTSPOTS, ITEMS, SCENE, VIEW, WIN_SUB, WIN_TITLE } from './config.js';

const GOLD = '#e8b64c';
const CREAM = '#f4e8c8';
const INK = '#0b1026';

function brush(ctx, x, y, rx, ry, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintSky(ctx, state, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, SCENE.floorY);
  sky.addColorStop(0, '#070b24');
  sky.addColorStop(0.45, '#101a45');
  sky.addColorStop(0.8, '#1d2c5e');
  sky.addColorStop(1, '#2c3a6e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW.width, SCENE.floorY);

  // Nebula washes: broad, soft, uneven colour laid over the gradient.
  brush(ctx, 320, 150, 260, 110, '#5b4a9e', 0.16);
  brush(ctx, 980, 90, 300, 120, '#2f6f7e', 0.14);
  brush(ctx, 620, 300, 340, 90, '#7a4a8c', 0.10);
  brush(ctx, 150, 420, 220, 80, '#3a5a9e', 0.12);

  // The Milky Way: a drifting band of faint speckles.
  ctx.save();
  ctx.translate(640, 220);
  ctx.rotate(-0.42);
  for (let i = 0; i < 260; i += 1) {
    const px = -560 + ((i * 137.5) % 1120);
    const py = ((i * 71.3) % 130) - 65;
    ctx.globalAlpha = 0.05 + ((i * 37) % 10) / 110;
    ctx.fillStyle = '#cfd8ff';
    ctx.fillRect(px, py, 2.2, 2.2);
  }
  ctx.restore();

  // Twinkling stars, each with its own phase so the sky shimmers.
  for (const s of state.stars) {
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * s.speed + s.phase));
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#eef2ff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // A slow comet streaking past, the night's deadline made visible.
  const cx = 1120 - ((t * 14) % 1400);
  const cy = 60 + ((t * 14) % 1400) * 0.12;
  const tail = ctx.createLinearGradient(cx, cy, cx - 130, cy - 26);
  tail.addColorStop(0, 'rgba(220,235,255,0.85)');
  tail.addColorStop(1, 'rgba(220,235,255,0)');
  ctx.strokeStyle = tail;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx - 130, cy - 26);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, 3.4, 0, Math.PI * 2);
  ctx.fill();

  paintConstellation(ctx, state, t);
}

function paintConstellation(ctx, state, t) {
  const pts = CONSTELLATION;
  if (!state.lensUsed) {
    // Before the lens: the lost stars are only a faint, blurred smudge.
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#9fb4ff';
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }
  // After the lens: sharp stars joined by bright gold lines.
  ctx.save();
  ctx.strokeStyle = 'rgba(232,182,76,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
  for (const p of pts) {
    const pulse = 0.75 + 0.25 * Math.sin(t * 2.4 + p.x);
    ctx.globalAlpha = pulse;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = pulse * 0.35;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  // A small label so the discovery reads even at thumbnail size.
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.strokeStyle = 'rgba(7,11,36,0.9)';
  ctx.lineWidth = 4;
  ctx.strokeText('The Fox of the North', 812, 176);
  ctx.fillText('The Fox of the North', 812, 176);
  ctx.restore();
}

function paintMountains(ctx) {
  ctx.fillStyle = '#0d1330';
  ctx.beginPath();
  ctx.moveTo(0, SCENE.floorY);
  ctx.lineTo(0, 600);
  ctx.lineTo(120, 548);
  ctx.lineTo(260, 596);
  ctx.lineTo(380, 540);
  ctx.lineTo(520, 592);
  ctx.lineTo(660, 552);
  ctx.lineTo(800, 600);
  ctx.lineTo(940, 546);
  ctx.lineTo(1080, 594);
  ctx.lineTo(1200, 556);
  ctx.lineTo(1280, 592);
  ctx.lineTo(1280, SCENE.floorY);
  ctx.closePath();
  ctx.fill();
  // Snow caps catching starlight.
  ctx.fillStyle = 'rgba(214,226,255,0.55)';
  ctx.beginPath();
  ctx.moveTo(104, 556);
  ctx.lineTo(120, 548);
  ctx.lineTo(138, 558);
  ctx.lineTo(128, 566);
  ctx.lineTo(116, 560);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(366, 548);
  ctx.lineTo(380, 540);
  ctx.lineTo(396, 550);
  ctx.lineTo(386, 560);
  ctx.lineTo(374, 554);
  ctx.closePath();
  ctx.fill();
}

function paintFloor(ctx) {
  const floor = ctx.createLinearGradient(0, SCENE.floorY, 0, VIEW.height);
  floor.addColorStop(0, '#3a2c1e');
  floor.addColorStop(1, '#241a12');
  ctx.fillStyle = floor;
  ctx.fillRect(0, SCENE.floorY, VIEW.width, VIEW.height - SCENE.floorY);
  // Wooden planks with visible grain strokes.
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let x = 0; x < VIEW.width; x += 86) {
    ctx.beginPath();
    ctx.moveTo(x, SCENE.floorY);
    ctx.lineTo(x - 14, VIEW.height);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,182,76,0.10)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 197) % 1280;
    const y = SCENE.floorY + 8 + ((i * 53) % 90);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 42, y + 3);
    ctx.stroke();
  }
}

function paintDome(ctx) {
  // The copper observatory dome, left of centre, with panel seams and rivets.
  const dome = ctx.createLinearGradient(80, 380, 80, SCENE.floorY);
  dome.addColorStop(0, '#b0703f');
  dome.addColorStop(0.5, '#8a4f2c');
  dome.addColorStop(1, '#5e3018');
  ctx.fillStyle = dome;
  ctx.beginPath();
  ctx.moveTo(60, SCENE.floorY);
  ctx.lineTo(60, 520);
  ctx.arc(330, 520, 270, Math.PI, 0);
  ctx.lineTo(600, SCENE.floorY);
  ctx.closePath();
  ctx.fill();
  // Verdigris brush patches so the copper reads as painted metal.
  brush(ctx, 180, 420, 90, 46, '#4f8a7a', 0.20);
  brush(ctx, 430, 380, 110, 52, '#4f8a7a', 0.16);
  brush(ctx, 300, 480, 120, 40, '#c98a4e', 0.22);
  // Panel seams radiating from the dome's crown.
  ctx.strokeStyle = 'rgba(30,14,4,0.55)';
  ctx.lineWidth = 3;
  for (const angle of [-1.15, -0.6, 0, 0.6, 1.15]) {
    ctx.beginPath();
    ctx.moveTo(330, 258);
    ctx.lineTo(330 + Math.sin(angle) * 268, 520 - Math.cos(angle) * 268 + 4);
    ctx.stroke();
  }
  // The open slit: a wedge of night sky cut through the dome.
  ctx.fillStyle = '#0a1030';
  ctx.beginPath();
  ctx.moveTo(300, 262);
  ctx.lineTo(360, 262);
  ctx.lineTo(392, 520);
  ctx.lineTo(268, 520);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Warm lamplight spilling from the dome door.
  const glow = ctx.createRadialGradient(330, 640, 8, 330, 640, 120);
  glow.addColorStop(0, 'rgba(255,196,96,0.85)');
  glow.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(200, 520, 260, 168);
  ctx.fillStyle = '#2a1608';
  ctx.fillRect(306, 600, 48, 88);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(312, 606, 36, 82);
  ctx.fillStyle = '#2a1608';
  ctx.fillRect(326, 606, 4, 82);
}

function paintTelescope(ctx, state, t) {
  // The great brass telescope, rising from the dome and aimed at the Fox.
  const sway = Math.sin(t * 0.5) * 0.008;
  ctx.save();
  ctx.translate(330, 560);
  ctx.rotate(-0.62 + sway);
  const brass = ctx.createLinearGradient(0, -26, 0, 26);
  brass.addColorStop(0, '#e8c06a');
  brass.addColorStop(0.5, '#a87c2e');
  brass.addColorStop(1, '#6e4c14');
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.roundRect(-40, -26, 330, 52, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,4,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Brass rings along the tube.
  ctx.strokeStyle = '#5e3f10';
  ctx.lineWidth = 5;
  for (const x of [30, 110, 190, 250]) {
    ctx.beginPath();
    ctx.moveTo(x, -26);
    ctx.lineTo(x, 26);
    ctx.stroke();
  }
  // The great objective lens, glowing faintly with starlight.
  ctx.fillStyle = state.lensUsed ? '#cfe4ff' : '#7d94b8';
  ctx.beginPath();
  ctx.ellipse(292, 0, 14, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Eyepiece at the back.
  ctx.fillStyle = '#3a2a10';
  ctx.fillRect(-62, -12, 26, 24);
  ctx.restore();
  // Tripod legs.
  ctx.strokeStyle = '#4a3010';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[300, 560, 240, 688], [330, 560, 330, 688], [360, 560, 420, 688]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
}

function paintOrrery(ctx, state, t) {
  // A brass orrery on its pedestal at the right: tiny planets on arms.
  ctx.fillStyle = '#2e2012';
  ctx.fillRect(1108, 470, 84, 14);
  ctx.fillStyle = '#4a3010';
  ctx.fillRect(1136, 484, 28, 120);
  ctx.fillStyle = '#6e4c14';
  ctx.beginPath();
  ctx.ellipse(1150, 470, 60, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  const spin = state.won ? t * 0.9 : state.orreryAngle;
  ctx.save();
  ctx.translate(1150, 452);
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 3; i += 1) {
    const a = spin * (0.6 + i * 0.35) + (i * Math.PI * 2) / 3;
    const r = 24 + i * 13;
    ctx.strokeStyle = 'rgba(232,182,76,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = ['#c96a4a', '#7fb2d9', '#9ed69a'][i];
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r, Math.sin(a) * r * 0.42, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // A soft glow once the orrery wakes.
  if (state.won) {
    const glow = ctx.createRadialGradient(1150, 452, 6, 1150, 452, 110);
    glow.addColorStop(0, 'rgba(255,220,130,0.5)');
    glow.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(1150, 452, 110, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintChartTable(ctx, state) {
  // The star chart spread on its oak table, bottom right.
  ctx.fillStyle = '#4a3010';
  ctx.beginPath();
  ctx.roundRect(880, 600, 260, 88, 10);
  ctx.fill();
  ctx.fillStyle = '#5e3f16';
  ctx.fillRect(900, 688, 14, 8);
  ctx.fillStyle = '#e8d9ac';
  ctx.save();
  ctx.translate(1010, 640);
  ctx.rotate(-0.03);
  ctx.beginPath();
  ctx.roundRect(-92, -34, 184, 68, 4);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 2;
  ctx.stroke();
  if (state.chartMapped) {
    // The mapped Fox, inked in gold across the parchment.
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const pts = CONSTELLATION.map((p) => ({ x: (p.x - 880) * 0.2 - 20, y: (p.y - 60) * 0.24 - 6 }));
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.stroke();
    ctx.fillStyle = '#8a5a00';
    for (const p of pts) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Faint, half-finished ink: the chart waits for its lines.
    ctx.strokeStyle = 'rgba(120,90,40,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-70, -12);
    ctx.lineTo(-30, 8);
    ctx.lineTo(10, -8);
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,90,40,0.6)';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('…the Fox is lost…', -62, 24);
  }
  ctx.restore();
  // Inkwell and quill beside the chart.
  ctx.fillStyle = '#1c2438';
  ctx.beginPath();
  ctx.arc(1096, 624, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8e8e8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1122, 606);
  ctx.quadraticCurveTo(1140, 620, 1128, 640);
  ctx.stroke();
}

function paintSelene(ctx, state, t) {
  // Selene, the astronomer: indigo robe, silver hair in a bun, one arm
  // raised to the sky. She reads by silhouette — robe, hair, pointing arm.
  const x = 712;
  const baseY = SCENE.floorY;
  const sway = Math.sin(t * 1.1) * 3;
  const breathe = Math.sin(t * 1.4) * 1.5;

  // Robe, flaring and rippling as it catches the night wind.
  const robe = ctx.createLinearGradient(x - 40, baseY - 170, x + 40, baseY);
  robe.addColorStop(0, '#2c3a7a');
  robe.addColorStop(0.6, '#1d2560');
  robe.addColorStop(1, '#141a44');
  ctx.fillStyle = robe;
  ctx.beginPath();
  ctx.moveTo(x - 16, baseY - 168);
  ctx.quadraticCurveTo(x - 34 + sway, baseY - 90, x - 44 + sway * 1.6, baseY);
  ctx.lineTo(x + 44 + sway * 1.6, baseY);
  ctx.quadraticCurveTo(x + 34 + sway, baseY - 90, x + 16, baseY - 168);
  ctx.closePath();
  ctx.fill();
  // Star speckles stitched into the robe.
  ctx.fillStyle = 'rgba(255,233,168,0.85)';
  for (const [dx, dy] of [[-22, -120], [8, -96], [-6, -60], [20, -140], [-28, -40]]) {
    ctx.beginPath();
    ctx.arc(x + dx + sway * 0.4, baseY + dy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Gold hem and belt.
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 43 + sway * 1.6, baseY - 4);
  ctx.lineTo(x + 43 + sway * 1.6, baseY - 4);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.fillRect(x - 16, baseY - 118, 32, 5);

  // Head and silver hair.
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(x, baseY - 186 + breathe * 0.4, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#dfe6f2';
  ctx.beginPath();
  ctx.arc(x, baseY - 192, 18, Math.PI, 0);
  ctx.quadraticCurveTo(x + 20, baseY - 178, x + 12, baseY - 170);
  ctx.lineTo(x - 12, baseY - 170);
  ctx.quadraticCurveTo(x - 20, baseY - 178, x - 18, baseY - 192);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 2, baseY - 208, 8, 0, Math.PI * 2);
  ctx.fill();
  // A small brass circlet.
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, baseY - 194, 18, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  // Two small dark eyes, so her face reads at a glance.
  ctx.fillStyle = '#1c2438';
  ctx.beginPath();
  ctx.arc(x - 6, baseY - 184, 1.8, 0, Math.PI * 2);
  ctx.arc(x + 6, baseY - 184, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Pointing arm, raised toward the constellation.
  const armWave = Math.sin(t * 1.1) * 0.03;
  ctx.strokeStyle = '#2c3a7a';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 10, baseY - 158);
  ctx.quadraticCurveTo(x + 42, baseY - 178, x + 62, baseY - 206 + Math.sin(t * 1.1) * 2);
  ctx.stroke();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(x + 64, baseY - 208 + Math.sin(t * 1.1) * 2, 6, 0, Math.PI * 2);
  ctx.fill();
  // Her other hand holds the chart-room lantern.
  ctx.strokeStyle = '#2c3a7a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 10, baseY - 158);
  ctx.quadraticCurveTo(x - 30, baseY - 130, x - 34, baseY - 108);
  ctx.stroke();
  ctx.fillStyle = '#3a2a10';
  ctx.fillRect(x - 46, baseY - 108, 20, 26);
  const lampGlow = ctx.createRadialGradient(x - 36, baseY - 95, 2, x - 36, baseY - 95, 46);
  lampGlow.addColorStop(0, 'rgba(255,205,110,0.55)');
  lampGlow.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(x - 36, baseY - 95, 46, 0, Math.PI * 2);
  ctx.fill();
  void armWave;
}

function paintHotspotMarkers(ctx, state, t) {
  HOTSPOTS.forEach((h, i) => {
    const pulse = 0.6 + 0.4 * Math.sin(t * 2.2 + i * 1.4);
    const focused = state.focusedHotspot === i;
    const hovered = state.hoverHotspot === i;
    // A pulsing gold ring that says "I can be used".
    ctx.save();
    ctx.globalAlpha = 0.45 + 0.45 * pulse;
    ctx.strokeStyle = focused || hovered ? '#ffe9a8' : GOLD;
    ctx.lineWidth = focused || hovered ? 4 : 3;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * (0.82 + 0.05 * pulse), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Four small ticks around the ring, like a surveyor's mark.
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    for (const a of [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]) {
      const x1 = h.x + Math.cos(a) * (h.r * 0.82 - 8);
      const y1 = h.y + Math.sin(a) * (h.r * 0.82 - 8);
      const x2 = h.x + Math.cos(a) * (h.r * 0.82 + 8);
      const y2 = h.y + Math.sin(a) * (h.r * 0.82 + 8);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    // Label pill with the hotspot's name and its keyboard key.
    const label = `${h.key} · ${h.label}`;
    ctx.font = 'bold 16px Georgia, serif';
    const w = ctx.measureText(label).width + 26;
    const lx = h.x - w / 2;
    const ly = h.y - h.r - 34;
    ctx.fillStyle = 'rgba(7,11,36,0.88)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, w, 28, 14);
    ctx.fill();
    ctx.strokeStyle = focused || hovered ? '#ffe9a8' : GOLD;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(label, lx + 13, ly + 20);
  });
}

function paintDialogue(ctx, state) {
  const y = SCENE.dialogueY;
  const h = SCENE.dialogueH;
  ctx.fillStyle = 'rgba(7,11,36,0.92)';
  ctx.fillRect(0, y, VIEW.width, h);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, y, VIEW.width, 2);
  // Speaker name in gold, then the line itself, wrapped to two lines.
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillStyle = GOLD;
  ctx.fillText(`${state.speaker}:`, 24, y + 24);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = CREAM;
  const nameW = ctx.measureText(`${state.speaker}: `).width;
  const maxW = VIEW.width - 48 - nameW;
  const words = state.dialogue.split(' ');
  const lines = [''];
  for (const word of words) {
    const test = lines[lines.length - 1] ? `${lines[lines.length - 1]} ${word}` : word;
    if (ctx.measureText(test).width > maxW && lines[lines.length - 1]) lines.push(word);
    else lines[lines.length - 1] = test;
  }
  ctx.fillText(lines[0] ?? '', 24 + nameW, y + 24);
  if (lines[1]) ctx.fillText(lines[1], 24 + nameW, y + 46);
  // A small hint of the controls, right-aligned.
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(244,232,200,0.6)';
  ctx.fillText('Click a hotspot · 1/2/3 select · Enter use', VIEW.width - 300, y + 46);
}

function drawItemIcon(ctx, icon, cx, cy) {
  if (icon === 'lens') {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(180,210,255,0.75)';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - 3, cy - 3, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 10, cy + 10);
    ctx.lineTo(cx + 16, cy + 16);
    ctx.stroke();
  } else {
    // Brass compass: a ring, a needle, and the four cardinal ticks.
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#1d2560';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e84c4c';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 9);
    ctx.lineTo(cx + 3, cy);
    ctx.lineTo(cx, cy + 9);
    ctx.lineTo(cx - 3, cy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintInventory(ctx, state) {
  const y = SCENE.inventoryY;
  ctx.fillStyle = 'rgba(12,16,40,0.95)';
  ctx.fillRect(0, y, VIEW.width, SCENE.inventoryH);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, y, VIEW.width, 2);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = 'rgba(244,232,200,0.75)';
  ctx.fillText('INVENTORY', 24, y + 26);
  ITEMS.forEach((item, i) => {
    const slotX = 130 + i * 210;
    const selected = state.selectedItem === item.id;
    ctx.fillStyle = selected ? 'rgba(232,182,76,0.22)' : 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.roundRect(slotX, y + 6, 196, 30, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : 'rgba(232,182,76,0.55)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, item.icon, slotX + 20, y + 21);
    ctx.font = `${selected ? 'bold ' : ''}15px Georgia, serif`;
    ctx.fillStyle = selected ? '#ffe9a8' : CREAM;
    ctx.fillText(item.label, slotX + 40, y + 26);
    if (selected) {
      ctx.font = '11px Georgia, serif';
      ctx.fillStyle = GOLD;
      ctx.fillText('selected', slotX + 148, y + 26);
    }
  });
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(244,232,200,0.6)';
  ctx.fillText('Click an object to carry it · Tab cycles hotspots', 620, y + 26);
}

function paintWinOverlay(ctx, state, t) {
  ctx.fillStyle = 'rgba(5,8,24,0.72)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const bw = 720;
  const bh = 260;
  const bx = (VIEW.width - bw) / 2;
  const by = 220;
  ctx.fillStyle = 'rgba(12,16,40,0.97)';
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 16);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  // A small constellation flourish above the title.
  ctx.fillStyle = '#ffe9a8';
  const starY = by + 52;
  for (let i = 0; i < 7; i += 1) {
    const sx = bx + 250 + i * 36;
    const sy = starY + Math.sin(i * 1.3) * 12;
    const tw = 0.6 + 0.4 * Math.sin(t * 2 + i);
    ctx.globalAlpha = tw;
    ctx.beginPath();
    ctx.arc(sx, sy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.fillText(WIN_TITLE, VIEW.width / 2, by + 118);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = CREAM;
  ctx.fillText(WIN_SUB, VIEW.width / 2, by + 152);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = 'rgba(244,232,200,0.75)';
  ctx.fillText('Selene mapped the Fox of the North before the comet passed.', VIEW.width / 2, by + 178);
  // The play-again button.
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.roundRect(VIEW.width / 2 - 110, by + 200, 220, 44, 10);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('Play again', VIEW.width / 2, by + 229);
  ctx.textAlign = 'left';
  state.winButton = { x: VIEW.width / 2 - 110, y: by + 200, w: 220, h: 44 };
}

/** Draw one whole frame of the game at time `t` (seconds). */
export function renderGame(ctx, state, t) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  paintSky(ctx, state, t);
  paintMountains(ctx);
  paintFloor(ctx);
  paintDome(ctx);
  paintTelescope(ctx, state, t);
  paintOrrery(ctx, state, t);
  paintChartTable(ctx, state);
  paintSelene(ctx, state, t);
  if (!state.won) paintHotspotMarkers(ctx, state, t);
  paintDialogue(ctx, state);
  paintInventory(ctx, state);
  if (state.won) paintWinOverlay(ctx, state, t);
}
