import * as THREE from 'three';

/**
 * Generates an authentic concave East Asian curved roof shell with upturned eaves.
 */
export function createCurvedRoofGeometry(
  width: number,
  depth: number,
  height: number,
  eaveFlare = 0.45,
  segX = 24,
  segZ = 16
): THREE.BufferGeometry {
  const geom = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geom.rotateX(-Math.PI / 2);

  const pos = geom.attributes.position;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    const nx = Math.min(1, Math.max(0, Math.abs(x) / halfW)); // 0 center -> 1 side eave
    const nz = Math.min(1, Math.max(0, Math.abs(z) / halfD)); // 0 ridge -> 1 front/back eave

    // Concave roof profile from ridge down to eaves
    const slope = Math.pow(Math.max(0, 1 - nz), 1.55) * height;
    // Slight hipped drop near outer ends of the ridge
    const hipDrop = Math.pow(nx, 2.4) * (1 - nz * 0.65) * (height * 0.42);
    // Upturned corners (fei yan)
    const cornerFlare = Math.pow(nx * nz, 1.9) * eaveFlare;
    const edgeCurl = Math.pow(nz, 3.0) * (eaveFlare * 0.28);

    const y = Math.max(0, slope - hipDrop) + cornerFlare + edgeCurl;
    pos.setY(i, Number.isFinite(y) ? y : 0);
  }

  pos.needsUpdate = true;
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates a traditional whitewashed garden wall with a circular moon gate portal.
 */
export function createMoonGateWallGeometry(
  wallWidth = 6.2,
  wallHeight = 3.7,
  gateRadius = 1.28,
  thickness = 0.42
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const hw = wallWidth * 0.5;

  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, wallHeight);
  shape.lineTo(-hw, wallHeight);
  shape.closePath();

  const hole = new THREE.Path();
  const centerY = gateRadius + 0.16;
  hole.absarc(0, centerY, gateRadius, 0, Math.PI * 2, false);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 36,
  });

  geom.translate(0, 0, -thickness * 0.5);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates a LatheGeometry profile for traditional silk palace lanterns.
 */
export function createLanternBodyGeometry(
  radius = 0.24,
  height = 0.52
): THREE.BufferGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t - 0.5) * height;
    const r = Math.sin(t * Math.PI) * radius * 0.85 + radius * 0.22;
    points.push(new THREE.Vector2(r, y));
  }
  const geom = new THREE.LatheGeometry(points, 20);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates a softly sculpted organic limestone scholar rock (Taihu style).
 */
export function createScholarRockGeometry(
  radius = 1,
  seed = 1
): THREE.BufferGeometry {
  const geom = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const n =
      Math.sin(x * 2.3 + seed) * 0.18 +
      Math.cos(y * 2.7 - seed * 1.4) * 0.16 +
      Math.sin(z * 2.1 + seed * 0.7) * 0.18;

    const stretchY = y > 0 ? 1.25 : 0.72;
    pos.setXYZ(i, x * (1 + n), y * stretchY * (1 + n * 0.7), z * (1 + n));
  }

  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates an arched stone/timber garden bridge deck.
 */
export function createBridgeDeckGeometry(
  span = 4.4,
  width = 1.7,
  archHeight = 0.55
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const halfSpan = span * 0.5;
  const thickness = 0.22;

  shape.moveTo(-halfSpan, 0);
  const segments = 20;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const x = -halfSpan + t * span;
    const y = Math.sin(t * Math.PI) * archHeight + thickness;
    shape.lineTo(x, y);
  }
  for (let i = segments; i >= 0; i--) {
    const t = i / segments;
    const x = -halfSpan + t * span;
    const y = Math.sin(t * Math.PI) * archHeight;
    shape.lineTo(x, y);
  }
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
  });

  geom.translate(0, 0, -width * 0.5);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates a continuous curved water stream ribbon along a CatmullRomCurve3 spline.
 */
export function createStreamRibbonGeometry(
  points: THREE.Vector3[],
  widths: number[],
  segments = 72
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const up = new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    curve.getTangentAt(t, tangent).normalize();
    side.crossVectors(tangent, up).normalize();

    const wIdx = t * (widths.length - 1);
    const i0 = Math.floor(wIdx);
    const i1 = Math.min(widths.length - 1, i0 + 1);
    const w = THREE.MathUtils.lerp(widths[i0], widths[i1], wIdx - i0) * 0.5;

    positions.push(p.x - side.x * w, p.y, p.z - side.z * w);
    positions.push(p.x + side.x * w, p.y, p.z + side.z * w);

    uvs.push(0, t * 6);
    uvs.push(1, t * 6);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1);
      indices.push(base + 1, base + 2, base + 3);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Generates an organically lobed Jiangnan reflecting pond shape around the central island.
 */
export function createOrganicPondGeometry(segments = 72): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const rx = 9.0 + Math.sin(a * 2) * 0.8 + Math.cos(a * 3) * 0.45;
    const rz = 7.6 + Math.cos(a * 2) * 0.65 - Math.sin(a * 3) * 0.35;
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * rz;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geom = new THREE.ShapeGeometry(shape, 48);
  geom.rotateX(-Math.PI / 2);
  geom.computeVertexNormals();
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

/**
 * Computes minimum squared distance from point (x, z) to a line segment (ax, az)-(bx, bz).
 */
function distToSegment(x: number, z: number, ax: number, az: number, bx: number, bz: number): number {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  if (lenSq === 0) return Math.hypot(x - ax, z - az);
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / lenSq));
  return Math.hypot(x - (ax + t * dx), z - (az + t * dz));
}

/**
 * Evaluates natural garden terrain elevation (carving out central pond basin & continuous stream channels, keeping architectural pads level, and rising softly toward outer perimeter hills).
 */
export function gardenTerrainHeightAt(x: number, z: number): number {
  // 1. Central Moonlight Pool depression
  const pondR = Math.hypot(x / 9.2, z / 7.8);
  let carve = 0;
  if (pondR < 1.08) {
    const t = Math.max(0, Math.min(1, (1.08 - pondR) / 0.22));
    carve = Math.min(carve, -0.52 * t);
  }

  // 2. Winding West & East/North stream channel carving
  const streamDist = Math.min(
    distToSegment(x, z, -9.2, -11.6, -11.4, -7.2),
    distToSegment(x, z, -11.4, -7.2, -11.4, 3.2),
    distToSegment(x, z, -11.4, 3.2, -6.4, 5.2),
    distToSegment(x, z, 6.6, 5.0, 10.6, 3.6),
    distToSegment(x, z, 10.6, 3.6, 10.4, -6.2),
    distToSegment(x, z, 10.4, -6.2, 7.2, -10.2),
    distToSegment(x, z, 7.2, -10.2, -7.2, -10.4)
  );
  if (streamDist < 1.55) {
    const st = Math.max(0, Math.min(1, (1.55 - streamDist) / 0.7));
    carve = Math.min(carve, -0.4 * st);
  }

  if (carve < -0.02) {
    return carve;
  }

  // 3. Keep core courtyard & zone terrace footprints level
  const inDiscoverPad = Math.hypot(x + 16.2, z + 1) < 5.2;
  const inDialoguePad = Math.hypot(x - 15.8, z + 1) < 5.4;
  const inCreatePad = Math.abs(x) < 10.2 && z < -11.0 && z > -21.6;
  const inEntrancePad = Math.abs(x) < 12.6 && z > 15.5 && z < 23.8;
  if (inDiscoverPad || inDialoguePad || inCreatePad || inEntrancePad) {
    return -0.04;
  }

  // 4. Gentle organic garden hillocks beyond the courtyard core
  const outer = Math.max(0, Math.hypot(x * 0.85, z * 0.92) - 18.5);
  const hill =
    Math.min(3.8, outer * 0.14) +
    Math.sin(x * 0.14) * Math.cos(z * 0.14) * 0.28 * Math.min(1, outer * 0.12);
  return Math.max(-0.04, hill - 0.04);
}


