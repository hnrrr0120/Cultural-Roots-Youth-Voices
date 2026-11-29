import * as THREE from 'three';

export interface ProceduralTextureSet {
  roofTileColor: THREE.CanvasTexture;
  roofTileBump: THREE.CanvasTexture;
  stoneColor: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  woodColor: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  barkColor: THREE.CanvasTexture;
  barkBump: THREE.CanvasTexture;
  latticePattern: THREE.CanvasTexture;
  foliageLeaf: THREE.CanvasTexture;
  sakuraBlossom: THREE.CanvasTexture;
  bambooLeaf: THREE.CanvasTexture;
  willowFrond: THREE.CanvasTexture;
  mossGroundColor: THREE.CanvasTexture;
  streamFlowMap: THREE.CanvasTexture;
  moonBeam: THREE.CanvasTexture;
  moonSurface: THREE.CanvasTexture;
  marbleFloor: THREE.CanvasTexture;
  galleryMural: THREE.CanvasTexture;
  galleryScroll: THREE.CanvasTexture;
  waterNormal: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  skyGradient: THREE.CanvasTexture;
  plaqueTitle: THREE.CanvasTexture;
  chinaScroll: THREE.CanvasTexture;
  japanScroll: THREE.CanvasTexture;
  koreaScroll: THREE.CanvasTexture;
  createMuralLeft: THREE.CanvasTexture;
  createMuralCenter: THREE.CanvasTexture;
  createMuralRight: THREE.CanvasTexture;
}

function configureTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
  anisotropy = 4
): THREE.CanvasTexture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createRoofTileTextures(anisotropy: number) {
  const w = 512;
  const h = 512;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  cCtx.fillStyle = '#1e2733';
  cCtx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#404040';
  bCtx.fillRect(0, 0, w, h);

  const cols = 20;
  const rows = 18;
  const colW = w / cols;
  const rowH = h / rows;

  // Classic Chinese semi-cylindrical barrel tiles (Tongwa) & flat pan tiles (Banwa)
  for (let c = 0; c < cols; c++) {
    const x = c * colW;
    const grad = cCtx.createLinearGradient(x, 0, x + colW, 0);
    grad.addColorStop(0, '#141c26');
    grad.addColorStop(0.22, '#24303e');
    grad.addColorStop(0.45, '#3b495b');
    grad.addColorStop(0.68, '#283444');
    grad.addColorStop(1, '#121922');
    cCtx.fillStyle = grad;
    cCtx.fillRect(x, 0, colW, h);

    const bGrad = bCtx.createLinearGradient(x, 0, x + colW, 0);
    bGrad.addColorStop(0, '#181818');
    bGrad.addColorStop(0.45, '#ededed');
    bGrad.addColorStop(0.55, '#ededed');
    bGrad.addColorStop(1, '#181818');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x, 0, colW, h);
  }

  // Horizontal overlapping tile courses
  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    cCtx.fillStyle = 'rgba(8, 12, 18, 0.68)';
    cCtx.fillRect(0, y, w, 3.5);
    cCtx.fillStyle = 'rgba(155, 178, 204, 0.22)';
    cCtx.fillRect(0, y + 3.5, w, 2);

    bCtx.fillStyle = '#141414';
    bCtx.fillRect(0, y, w, 4.5);
    bCtx.fillStyle = '#ffffff';
    bCtx.fillRect(0, y + 4.5, w, 2);
  }

  return {
    roofTileColor: configureTexture(new THREE.CanvasTexture(colorCanvas), true, 5, 4, anisotropy),
    roofTileBump: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, 5, 4, anisotropy),
  };
}

function createStoneTextures(anisotropy: number) {
  const size = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  cCtx.fillStyle = '#292f33';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#555555';
  bCtx.fillRect(0, 0, size, size);

  const rows = 4;
  const cols = 4;
  const cw = size / cols;
  const ch = size / rows;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cw + offset;
      const y = r * ch;
      const shade = 52 + ((r * 17 + c * 31) & 15);
      const grad = cCtx.createLinearGradient(x, y, x + cw, y + ch);
      grad.addColorStop(0, `rgb(${shade + 6}, ${shade + 9}, ${shade + 11})`);
      grad.addColorStop(1, `rgb(${shade - 4}, ${shade}, ${shade + 2})`);
      cCtx.fillStyle = grad;
      cCtx.fillRect(x + 3, y + 3, cw - 6, ch - 6);

      // Subtle bevel edge
      cCtx.strokeStyle = 'rgba(180, 195, 208, 0.14)';
      cCtx.lineWidth = 1.5;
      cCtx.strokeRect(x + 4, y + 4, cw - 8, ch - 8);

      bCtx.fillStyle = '#d4d4d4';
      bCtx.fillRect(x + 3, y + 3, cw - 6, ch - 6);
    }
  }

  for (let i = 0; i < 2400; i++) {
    const sx = (i * 73) % size;
    const sy = (i * 139) % size;
    cCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.07)';
    cCtx.fillRect(sx, sy, 2, 2);
  }

  return {
    stoneColor: configureTexture(new THREE.CanvasTexture(cCanvas), true, 12, 12, anisotropy),
    stoneBump: configureTexture(new THREE.CanvasTexture(bCanvas), false, 12, 12, anisotropy),
  };
}

function createWoodTextures(anisotropy: number) {
  const w = 256;
  const h = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = w;
  cCanvas.height = h;
  const cCtx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext('2d')!;

  cCtx.fillStyle = '#4c2b1e';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 110; i++) {
    const x = (i / 110) * w;
    cCtx.strokeStyle =
      i % 3 === 0 ? 'rgba(26, 13, 8, 0.42)' : 'rgba(122, 74, 48, 0.25)';
    cCtx.lineWidth = 1 + (i % 3);
    cCtx.beginPath();
    cCtx.moveTo(x, 0);
    cCtx.bezierCurveTo(x + 5, h * 0.33, x - 5, h * 0.66, x, h);
    cCtx.stroke();

    bCtx.strokeStyle = i % 2 === 0 ? 'rgba(40,40,40,0.4)' : 'rgba(215,215,215,0.3)';
    bCtx.lineWidth = 1 + (i % 2);
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(x + 5, h * 0.33, x - 5, h * 0.66, x, h);
    bCtx.stroke();
  }

  return {
    woodColor: configureTexture(new THREE.CanvasTexture(cCanvas), true, 1, 2, anisotropy),
    woodBump: configureTexture(new THREE.CanvasTexture(bCanvas), false, 1, 2, anisotropy),
  };
}

function createBarkTextures(anisotropy: number) {
  const w = 256;
  const h = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = w;
  cCanvas.height = h;
  const cCtx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = w;
  bCanvas.height = h;
  const bCtx = bCanvas.getContext('2d')!;

  cCtx.fillStyle = '#36271f';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#606060';
  bCtx.fillRect(0, 0, w, h);

  for (let i = 0; i < 140; i++) {
    const x = ((i * 19) % w);
    const y = ((i * 47) % h);
    const len = 60 + (i % 7) * 28;
    cCtx.strokeStyle = i % 2 === 0 ? '#211712' : '#4f3a2e';
    cCtx.lineWidth = 2 + (i % 4);
    cCtx.beginPath();
    cCtx.moveTo(x, y);
    cCtx.quadraticCurveTo(x + ((i % 3) - 1) * 8, y + len * 0.5, x + 2, y + len);
    cCtx.stroke();

    bCtx.strokeStyle = i % 2 === 0 ? '#181818' : '#d8d8d8';
    bCtx.lineWidth = 2 + (i % 4);
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.quadraticCurveTo(x + ((i % 3) - 1) * 8, y + len * 0.5, x + 2, y + len);
    bCtx.stroke();
  }

  return {
    barkColor: configureTexture(new THREE.CanvasTexture(cCanvas), true, 2, 4, anisotropy),
    barkBump: configureTexture(new THREE.CanvasTexture(bCanvas), false, 2, 4, anisotropy),
  };
}

function createLatticeTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Warm rice paper interior glow
  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size * 0.72);
  grad.addColorStop(0, '#ffe3a8');
  grad.addColorStop(0.7, '#f2b866');
  grad.addColorStop(1, '#d18b3b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Traditional Chinese wood lattice mullions (Binglie / Square fretwork)
  ctx.strokeStyle = '#2d1c15';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, size - 10, size - 10);

  ctx.lineWidth = 6;
  const step = size / 4;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(size, i * step);
    ctx.stroke();
  }

  ctx.lineWidth = 4;
  ctx.strokeRect(step * 0.5, step * 0.5, size - step, size - step);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Alpha-cutout botanical foliage cluster sprite for realistic tree canopies.
 */
function createFoliageLeafTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);

  // Draw dense cluster of overlapping organic leaves around center
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2 * 3.1;
    const dist = Math.sqrt(i / 72) * (size * 0.34);
    const lx = size * 0.5 + Math.cos(a) * dist;
    const ly = size * 0.5 + Math.sin(a) * dist;
    const rx = 14 + (i % 5) * 4;
    const ry = 8 + (i % 3) * 3;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(a + (i % 4) * 0.5);

    // Subtle botanical color variation (deep sage, olive-gold, sunlit leaf)
    const hue = 94 + ((i * 7) % 34);
    const sat = 36 + (i % 4) * 6;
    const lit = 30 + (i % 5) * 6;
    ctx.fillStyle = `hsl(${hue}, ${sat}%, ${lit}%)`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBambooLeafTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 28; i++) {
    const a = -Math.PI * 0.8 + (i / 28) * Math.PI * 1.6;
    const len = 52 + (i % 4) * 16;
    const cx = size * 0.5 + Math.cos(a) * 26;
    const cy = size * 0.55 + Math.sin(a) * 20;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? '#4d7a4c' : '#3a623c';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.45, -10, len, 0);
    ctx.quadraticCurveTo(len * 0.45, 10, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWaterNormalTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const dx =
        Math.cos(u * 4 + v * 2) * 0.25 +
        Math.cos(u * 7 - v * 5) * 0.14 +
        Math.cos(u * 11 + v * 3) * 0.08;
      const dy =
        Math.sin(v * 4 - u * 2) * 0.25 +
        Math.sin(v * 8 + u * 4) * 0.14 +
        Math.sin(v * 10 - u * 3) * 0.08;
      const idx = (y * size + x) * 4;
      data[idx] = Math.floor((dx * 0.5 + 0.5) * 255);
      data[idx + 1] = Math.floor((dy * 0.5 + 0.5) * 255);
      data[idx + 2] = 248;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureTexture(new THREE.CanvasTexture(canvas), false, 8, 8, anisotropy);
}

function createSkyGradientTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, '#070b0f'); // Quiet deep ink night zenith
  grad.addColorStop(0.42, '#0e171c'); // Muted slate charcoal
  grad.addColorStop(0.7, '#16272c'); // Soft jade-slate horizon
  grad.addColorStop(1.0, '#101d21');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Delicate subtle night stars in upper sky dome
  for (let i = 0; i < 140; i++) {
    const sx = (i * 197 + 43) % w;
    const sy = (i * 89 + 17) % (h * 0.48);
    const alpha = 0.14 + (i % 5) * 0.08;
    ctx.fillStyle = `rgba(242, 238, 224, ${alpha})`;
    ctx.fillRect(sx, sy, i % 8 === 0 ? 1.8 : 1.1, i % 8 === 0 ? 1.8 : 1.1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMoonSurfaceTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, size, size);
  const cx = size * 0.5;
  const cy = size * 0.5;
  const r = size * 0.46;

  // Soft outer rim glow & pale ivory lunar body
  const baseGrad = ctx.createRadialGradient(cx - 12, cy - 12, r * 0.1, cx, cy, r);
  baseGrad.addColorStop(0, '#fffbef');
  baseGrad.addColorStop(0.7, '#f2e8cf');
  baseGrad.addColorStop(0.95, '#dfd2b3');
  baseGrad.addColorStop(1, 'rgba(223, 210, 179, 0)');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle lunar maria patches clipped inside the moon disc
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
  ctx.clip();

  const maria = [
    { x: cx - 22, y: cy - 18, rx: 32, ry: 24, a: 0.14 },
    { x: cx + 26, y: cy - 8, rx: 24, ry: 30, a: 0.12 },
    { x: cx - 8, y: cy + 26, rx: 28, ry: 18, a: 0.1 },
    { x: cx + 14, y: cy + 16, rx: 16, ry: 16, a: 0.11 },
    { x: cx - 34, y: cy + 10, rx: 14, ry: 18, a: 0.09 },
  ];
  maria.forEach((m) => {
    const mg = ctx.createRadialGradient(m.x, m.y, 2, m.x, m.y, Math.max(m.rx, m.ry));
    mg.addColorStop(0, `rgba(176, 162, 134, ${m.a})`);
    mg.addColorStop(1, 'rgba(176, 162, 134, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, m.rx, m.ry, 0.3, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSakuraBlossomTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 68; i++) {
    const a = (i / 68) * Math.PI * 2 * 3.3;
    const dist = Math.sqrt(i / 68) * (size * 0.35);
    const lx = size * 0.5 + Math.cos(a) * dist;
    const ly = size * 0.5 + Math.sin(a) * dist;
    const rx = 10 + (i % 4) * 3.5;
    const ry = 7 + (i % 3) * 2.5;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(a + (i % 5) * 0.4);
    const tone =
      i % 4 === 0
        ? '#f6d5d9'
        : i % 4 === 1
          ? '#ebb3bc'
          : i % 4 === 2
            ? '#de94a0'
            : '#f3e1e3';
    ctx.fillStyle = tone;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWillowFrondTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Draw 3 delicate drooping willow vines with slender leaves
  [-26, 0, 26].forEach((offsetX, vIdx) => {
    const startX = w * 0.5 + offsetX * 0.5;
    ctx.strokeStyle = '#4e6c45';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX, 4);
    ctx.quadraticCurveTo(startX + offsetX * 0.4, h * 0.5, startX + offsetX * 0.15, h - 10);
    ctx.stroke();

    for (let i = 0; i < 16; i++) {
      const t = i / 15;
      const y = 14 + t * (h - 28);
      const x = startX + Math.sin(t * Math.PI) * offsetX * 0.35;
      const side = i % 2 === 0 ? 1 : -1;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(side * 0.45 + 0.1);
      ctx.fillStyle = (i + vIdx) % 3 === 0 ? '#5c8452' : '#43693e';
      ctx.beginPath();
      ctx.ellipse(side * 8, 6, 4, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMossGroundTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#203126';
  ctx.fillRect(0, 0, size, size);

  // Soft mossy patches & soil variation
  for (let i = 0; i < 240; i++) {
    const x = (i * 97) % size;
    const y = (i * 151) % size;
    const r = 16 + (i % 5) * 14;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = i % 3 === 0 ? '42, 68, 49' : i % 3 === 1 ? '31, 49, 36' : '50, 62, 46';
    grad.addColorStop(0, `rgba(${tone}, 0.55)`);
    grad.addColorStop(1, `rgba(${tone}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine organic texture grain
  for (let i = 0; i < 3200; i++) {
    const sx = (i * 73) % size;
    const sy = (i * 139) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 165, 120, 0.05)' : 'rgba(8, 14, 10, 0.08)';
    ctx.fillRect(sx, sy, 2, 2);
  }

  return configureTexture(new THREE.CanvasTexture(canvas), true, 14, 14, anisotropy);
}

function createStreamFlowTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#153447';
  ctx.fillRect(0, 0, w, h);

  // Flowing longitudinal water current & foam streaks
  for (let i = 0; i < 55; i++) {
    const x = ((i * 23) % (w - 20)) + 10;
    const y = (i * 67) % h;
    const len = 45 + (i % 5) * 24;
    const grad = ctx.createLinearGradient(0, y, 0, y + len);
    grad.addColorStop(0, 'rgba(170, 215, 240, 0)');
    grad.addColorStop(0.5, i % 4 === 0 ? 'rgba(215, 238, 252, 0.35)' : 'rgba(130, 185, 215, 0.22)');
    grad.addColorStop(1, 'rgba(170, 215, 240, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 4, y + len * 0.35, x - 4, y + len * 0.7, x, y + len);
    ctx.stroke();
  }

  return configureTexture(new THREE.CanvasTexture(canvas), true, 1, 5, anisotropy);
}

function createMoonBeamTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(205, 228, 255, 0.28)');
  grad.addColorStop(0.6, 'rgba(180, 210, 248, 0.09)');
  grad.addColorStop(1, 'rgba(180, 210, 248, 0)');

  const hMask = ctx.createLinearGradient(0, 0, w, 0);
  hMask.addColorStop(0, 'rgba(0,0,0,0)');
  hMask.addColorStop(0.5, 'rgba(255,255,255,1)');
  hMask.addColorStop(1, 'rgba(0,0,0,0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = hMask;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRadialTexture(inner: string, mid: string, outer: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.42, mid);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMarbleFloorTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#383632';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 60; i++) {
    const x = (i * 89) % size;
    const y = (i * 137) % size;
    const r = 40 + (i % 4) * 28;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, i % 2 === 0 ? 'rgba(84, 80, 74, 0.25)' : 'rgba(34, 33, 30, 0.3)');
    grad.addColorStop(1, 'rgba(56, 54, 50, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  for (let v = 0; v < 26; v++) {
    const startX = (v * 41) % size;
    const startY = (v * 73) % size;
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(196, 189, 174, 0.16)' : 'rgba(130, 124, 114, 0.13)';
    ctx.lineWidth = 1 + (v % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(
      startX + 70,
      startY - 35 + (v % 5) * 18,
      startX + 140,
      startY + 40 - (v % 4) * 20,
      startX + 220,
      startY + 12
    );
    ctx.stroke();
  }

  return configureTexture(new THREE.CanvasTexture(canvas), true, 4, 4, anisotropy);
}

function createGalleryMuralTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#e8dcc7');
  bg.addColorStop(0.5, '#dfd0b7');
  bg.addColorStop(1, '#cfc0a5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 96, 68, 0.04)' : 'rgba(255, 250, 238, 0.05)';
    ctx.fillRect((i * 83) % w, (i * 149) % h, 2, 2);
  }

  const layers = [
    { baseY: 300, amp: 95, color: 'rgba(98, 86, 70, 0.28)' },
    { baseY: 360, amp: 120, color: 'rgba(72, 62, 50, 0.45)' },
    { baseY: 430, amp: 85, color: 'rgba(48, 41, 34, 0.65)' },
  ];
  layers.forEach((l, idx) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, l.baseY);
    for (let x = 0; x <= w; x += 18) {
      const peak =
        Math.sin((x / w) * Math.PI * (2.2 + idx * 0.7) + idx * 1.4) * l.amp +
        Math.cos((x / w) * Math.PI * 5.5 + idx) * (l.amp * 0.3);
      ctx.lineTo(x, l.baseY - Math.abs(peak) * 0.75);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = l.color;
    ctx.fill();
  });

  ctx.strokeStyle = 'rgba(38, 30, 24, 0.72)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(180, 560);
  ctx.quadraticCurveTo(220, 440, 270, 360);
  ctx.stroke();

  ctx.fillStyle = 'rgba(42, 34, 28, 0.62)';
  for (let col = 0; col < 6; col++) {
    const cx = w - 110 - col * 34;
    for (let row = 0; row < 10; row++) {
      const cy = 90 + row * 24;
      ctx.fillRect(cx - 4, cy, 8 + ((col + row) % 3) * 3, 12);
    }
  }

  ctx.fillStyle = '#a8382c';
  ctx.fillRect(w - 140, 460, 44, 44);
  ctx.strokeStyle = '#efe4cf';
  ctx.lineWidth = 2;
  ctx.strokeRect(w - 134, 466, 32, 32);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createGalleryScrollTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#eee2cb');
  bg.addColorStop(0.5, '#e2d2b5');
  bg.addColorStop(1, '#d3c09f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#8b7352';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.fillStyle = 'rgba(40, 33, 27, 0.72)';
  for (let col = 0; col < 4; col++) {
    const cx = 56 + col * 42;
    for (let row = 0; row < 12; row++) {
      const cy = 54 + row * 30;
      const bw = 12 + ((col * 3 + row) % 6) * 2;
      const bh = 14 + ((col + row * 2) % 4) * 3;
      ctx.fillRect(cx - bw * 0.5, cy, bw, bh);
    }
  }

  ctx.fillStyle = '#a4372b';
  ctx.fillRect(42, h - 78, 24, 24);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createGatePlaqueTexture(anisotropy: number): THREE.CanvasTexture {
  const w = 1024;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1b1411';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#d4af6e';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3dcab';
  ctx.font = '600 50px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('CULTURAL ROOTS, YOUTH VOICES', w / 2, 146);

  ctx.fillStyle = '#d4c8b2';
  ctx.font = '400 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('A Trilateral Youth Cultural Story Lab', w / 2, 208);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createExhibitionScrollTexture(
  country: string,
  motif: string,
  accentHex: string,
  bgHex: string,
  anisotropy: number
): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 5;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  ctx.save();
  ctx.translate(w / 2, 310);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 122, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 0.24;
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(-72, 28);
  ctx.quadraticCurveTo(0, -88, 72, 28);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-48, 52);
  ctx.quadraticCurveTo(0, -10, 48, 52);
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6efe2';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(country, w / 2, 542);

  ctx.fillStyle = accentHex;
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(motif, w / 2, 596);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createDigitalMuralTexture(
  title: string,
  subtitle: string,
  palette: [string, string, string],
  anisotropy: number
): THREE.CanvasTexture {
  const w = 768;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, palette[0]);
  grad.addColorStop(0.55, palette[1]);
  grad.addColorStop(1, '#121b26');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let layer = 0; layer < 4; layer++) {
    ctx.beginPath();
    const baseY = 260 + layer * 48;
    ctx.moveTo(0, h);
    ctx.lineTo(0, baseY);
    for (let x = 0; x <= w; x += 24) {
      const y =
        baseY -
        Math.sin((x / w) * Math.PI * (2 + layer * 0.5) + layer) * (28 + layer * 6);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle =
      layer === 3 ? 'rgba(20, 28, 38, 0.72)' : 'rgba(232, 188, 114, 0.14)';
    ctx.fill();
  }

  ctx.fillStyle = palette[2];
  ctx.globalAlpha = 0.82;
  ctx.beginPath();
  ctx.arc(w * 0.5, 165, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#faf3e6';
  ctx.font = '600 40px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(title, w / 2, 365);

  ctx.fillStyle = '#e5bf79';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(subtitle, w / 2, 410);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

let cachedTextures: ProceduralTextureSet | null = null;

export function getProceduralTextures(anisotropy = 4): ProceduralTextureSet {
  if (cachedTextures) return cachedTextures;

  const { roofTileColor, roofTileBump } = createRoofTileTextures(anisotropy);
  const { stoneColor, stoneBump } = createStoneTextures(anisotropy);
  const { woodColor, woodBump } = createWoodTextures(anisotropy);
  const { barkColor, barkBump } = createBarkTextures(anisotropy);

  cachedTextures = {
    roofTileColor,
    roofTileBump,
    stoneColor,
    stoneBump,
    woodColor,
    woodBump,
    barkColor,
    barkBump,
    latticePattern: createLatticeTexture(anisotropy),
    foliageLeaf: createFoliageLeafTexture(),
    sakuraBlossom: createSakuraBlossomTexture(),
    bambooLeaf: createBambooLeafTexture(),
    willowFrond: createWillowFrondTexture(),
    mossGroundColor: createMossGroundTexture(anisotropy),
    streamFlowMap: createStreamFlowTexture(anisotropy),
    moonBeam: createMoonBeamTexture(),
    moonSurface: createMoonSurfaceTexture(),
    marbleFloor: createMarbleFloorTexture(anisotropy),
    galleryMural: createGalleryMuralTexture(anisotropy),
    galleryScroll: createGalleryScrollTexture(anisotropy),
    waterNormal: createWaterNormalTexture(anisotropy),
    glowSprite: createRadialTexture(
      'rgba(255, 232, 178, 0.95)',
      'rgba(218, 170, 96, 0.36)',
      'rgba(218, 170, 96, 0)'
    ),
    skyGradient: createSkyGradientTexture(),
    plaqueTitle: createGatePlaqueTexture(anisotropy),
    chinaScroll: createExhibitionScrollTexture(
      'CHINA',
      'Shared Craft & Ink Heritage',
      '#d97b56',
      '#2a1b18',
      anisotropy
    ),
    japanScroll: createExhibitionScrollTexture(
      'JAPAN',
      'Timber Harmony & Stillness',
      '#dfc07d',
      '#22241e',
      anisotropy
    ),
    koreaScroll: createExhibitionScrollTexture(
      'SOUTH KOREA',
      'Celadon Light & Lattice',
      '#86bfa9',
      '#182725',
      anisotropy
    ),
    createMuralLeft: createDigitalMuralTexture(
      'SHARED ORIGINS',
      'Beijing · Kyoto · Seoul',
      ['#32261c', '#533827', '#eab968'],
      anisotropy
    ),
    createMuralCenter: createDigitalMuralTexture(
      'ONE FUTURE',
      'Trilateral Youth Story Lab',
      ['#1b313a', '#284a54', '#f6d898'],
      anisotropy
    ),
    createMuralRight: createDigitalMuralTexture(
      'NEW VOICES',
      'Living Heritage Reimagined',
      ['#272731', '#403b48', '#e3a16e'],
      anisotropy
    ),
  };

  return cachedTextures;
}
