import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type StructureModelKey =
  | 'furnace_1'
  | 'furnace_2'
  | 'furnace_3'
  | 'forge_1'
  | 'forge_2'
  | 'forge_3'
  | 'tower_0'
  | 'tower_1'
  | 'tower_2'
  | 'tower_3'
  | 'lodge_0'
  | 'lodge_1'
  | 'lodge_2'
  | 'outpost_1'
  | 'outpost_2'
  | 'outpost_3'
  | 'stall_meat_1'
  | 'stall_meat_2'
  | 'stall_wood'
  | 'stockpile_wood'
  | 'stockpile_meat'
  | 'palisade_wood'
  | 'palisade_iron'
  | 'palisade_frost'
  | 'crate_ost'
  | 'tree_1'
  | 'tree_2'
  | 'tree_stump';

export interface Anchor2D {
  /** Normalized horizontal position within sprite [0..1] */
  nx: number;
  /** Normalized vertical position within sprite [0..1] */
  ny: number;
}

export interface StructureSprite3D {
  canvas: HTMLCanvasElement;
  size: number;
  /** Normalized Y coordinate of 3D world origin (0,0,0) on the ground */
  groundAnchorY: number;
  /** Optional projected 3D landmark points (e.g., chimney, orb mount, flag tip) */
  anchors: Record<string, Anchor2D>;
}

export type StructureSpriteBank3D = Record<StructureModelKey, StructureSprite3D>;

const LARGE_CELL = 256;
const PROP_CELL = 160;

let cachedBank: StructureSpriteBank3D | null = null;
let initFailed = false;

function isSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface StructureBuildResult {
  root: THREE.Group;
  anchors: Record<string, THREE.Vector3>;
  isProp?: boolean;
  cameraY?: number;
  cameraZ?: number;
  lookY?: number;
  fov?: number;
}

function makeMat(
  color: number,
  roughness: number,
  metalness: number,
  emissive = 0x000000,
  emissiveIntensity = 0
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive,
    emissiveIntensity,
  });
}

function createBevelRoofGeo(halfW: number, height: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-halfW, 0);
  shape.lineTo(0, height);
  shape.lineTo(halfW, 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function buildFurnace(tier: 1 | 2 | 3): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const matStone = makeMat(tier === 3 ? 0x334155 : tier === 2 ? 0x475569 : 0x64748b, 0.88, 0.05);
  const matDarkStone = makeMat(0x1e293b, 0.85, 0.08);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matIron = makeMat(tier === 1 ? 0x3f3f46 : 0x334155, 0.42, 0.72);
  const matSteel = makeMat(0x94a3b8, 0.28, 0.85);
  const matBrass = makeMat(tier === 3 ? 0xfbbf24 : 0xd97706, 0.24, 0.92);
  const matGlowCore = makeMat(
    tier === 3 ? 0xfde047 : 0xf97316,
    0.2,
    0.0,
    tier === 3 ? 0xf59e0b : 0xea580c,
    2.2
  );
  const matFlame = makeMat(0xfef08a, 0.15, 0.0, 0xfde047, 2.6);
  const matCryo = makeMat(0x38bdf8, 0.16, 0.25, 0x0284c7, 1.4);

  // 1. Stone Hearth Plinth + Cobblestone Ring
  const plinthRadius = tier === 3 ? 1.42 : tier === 2 ? 1.28 : 1.15;
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(plinthRadius * 0.94, plinthRadius, 0.22, 10),
    matStone
  );
  plinth.position.y = 0.11;
  root.add(plinth);

  const rimCount = 10;
  for (let i = 0; i < rimCount; i++) {
    const a = (i / rimCount) * Math.PI * 2;
    const cobble = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), matDarkStone);
    cobble.scale.set(1.2, 0.55, 1.0);
    cobble.position.set(
      Math.cos(a) * (plinthRadius - 0.1),
      0.16,
      Math.sin(a) * (plinthRadius - 0.1)
    );
    cobble.rotation.y = a;
    root.add(cobble);
  }

  // Snow patches around rear outer stones
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.65 + i * 0.52;
    const snowPatch = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), matSnow);
    snowPatch.scale.set(1.3, 0.28, 1.0);
    snowPatch.position.set(
      Math.cos(a) * (plinthRadius - 0.08),
      0.22,
      Math.sin(a) * (plinthRadius - 0.08)
    );
    root.add(snowPatch);
  }

  // 2. Main Furnace Body (Lathed Boiler Profile)
  const bodyScale = tier === 3 ? 1.14 : tier === 2 ? 1.04 : 0.92;
  const lathePts = [
    new THREE.Vector2(0.0, 0.2),
    new THREE.Vector2(0.76 * bodyScale, 0.2),
    new THREE.Vector2(0.8 * bodyScale, 0.55),
    new THREE.Vector2(0.78 * bodyScale, 1.22),
    new THREE.Vector2(0.64 * bodyScale, 1.52),
    new THREE.Vector2(0.42 * bodyScale, 1.72),
    new THREE.Vector2(0.0, 1.78),
  ];
  const boilerBody = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 18), matIron);
  root.add(boilerBody);

  // Riveted Metal Belt Rings
  for (const bandY of [0.58, 1.2]) {
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.79 * bodyScale, 0.055, 8, 22),
      tier === 3 ? matBrass : matSteel
    );
    band.rotation.x = Math.PI / 2;
    band.position.y = bandY;
    root.add(band);

    for (let r = 0; r < 10; r++) {
      const ra = (r / 10) * Math.PI * 2;
      const rivet = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 6, 6),
        tier === 3 ? matSteel : matDarkStone
      );
      rivet.position.set(
        Math.cos(ra) * 0.83 * bodyScale,
        bandY,
        Math.sin(ra) * 0.83 * bodyScale
      );
      root.add(rivet);
    }
  }

  // 3. Arched Firebox Hood + Glowing Ember Chamber + Iron Grate Bars
  const hood = new THREE.Mesh(
    new THREE.BoxGeometry(0.82 * bodyScale, 0.72, 0.42),
    tier === 3 ? matBrass : matDarkStone
  );
  hood.position.set(0, 0.56, 0.62 * bodyScale);
  root.add(hood);

  const hoodArch = new THREE.Mesh(
    new THREE.CylinderGeometry(0.41 * bodyScale, 0.41 * bodyScale, 0.42, 16),
    tier === 3 ? matBrass : matDarkStone
  );
  hoodArch.rotation.x = Math.PI / 2;
  hoodArch.position.set(0, 0.92, 0.62 * bodyScale);
  root.add(hoodArch);

  const fireboxCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.62 * bodyScale, 0.58, 0.18),
    matGlowCore
  );
  fireboxCore.position.set(0, 0.54, 0.77 * bodyScale);
  root.add(fireboxCore);

  const flameTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 8), matFlame);
  flameTip.position.set(0, 0.56, 0.82 * bodyScale);
  root.add(flameTip);

  for (const gx of [-0.18, 0, 0.18]) {
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.62, 6),
      matDarkStone
    );
    bar.position.set(gx * bodyScale, 0.54, 0.86 * bodyScale);
    root.add(bar);
  }

  // 4. Chimney Stack + Cap + Landmarks
  const stackH = tier === 3 ? 1.15 : tier === 2 ? 0.96 : 0.78;
  const stackR = tier === 3 ? 0.28 : 0.22;
  const stackBaseY = 1.65;
  const stack = new THREE.Mesh(
    new THREE.CylinderGeometry(stackR * 0.92, stackR * 1.1, stackH, 14),
    tier === 3 ? matBrass : matDarkStone
  );
  stack.position.y = stackBaseY + stackH / 2;
  root.add(stack);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(stackR * 1.25, stackR * 1.15, 0.16, 14),
    tier >= 2 ? matBrass : matSteel
  );
  collar.position.y = stackBaseY + stackH - 0.04;
  root.add(collar);

  const rainCap = new THREE.Mesh(
    new THREE.ConeGeometry(stackR * 1.35, 0.22, 14),
    tier === 3 ? matBrass : matIron
  );
  rainCap.position.y = stackBaseY + stackH + 0.26;
  root.add(rainCap);

  for (const sx of [-stackR * 0.9, stackR * 0.9]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 6), matDarkStone);
    strut.position.set(sx, stackBaseY + stackH + 0.1, 0);
    root.add(strut);
  }

  anchors.smoke = new THREE.Vector3(0, stackBaseY + stackH + 0.36, 0);
  anchors.fire = new THREE.Vector3(0, 0.56, 0.86 * bodyScale);

  // 5. Tier-specific Details
  if (tier === 1) {
    // Coal scuttle bucket beside furnace
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.34, 10), matDarkStone);
    bucket.position.set(0.95, 0.35, 0.35);
    root.add(bucket);
    for (const cx of [-0.06, 0.06, 0]) {
      const coal = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), matDarkStone);
      coal.position.set(0.95 + cx, 0.53, 0.35 + (cx === 0 ? 0.06 : -0.04));
      root.add(coal);
    }
  } else {
    // Brass Pressure Gauge + Copper Manifold Pipe
    const dialBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 14), matBrass);
    dialBezel.rotation.x = Math.PI / 2;
    dialBezel.position.set(0.55 * bodyScale, 1.24, 0.64 * bodyScale);
    dialBezel.rotation.z = -0.35;
    root.add(dialBezel);

    const dialFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.09, 14),
      makeMat(0xf8fafc, 0.3, 0.0)
    );
    dialFace.rotation.x = Math.PI / 2;
    dialFace.position.set(0.55 * bodyScale, 1.24, 0.65 * bodyScale);
    root.add(dialFace);

    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.1, 0.02),
      makeMat(0xef4444, 0.4, 0.0)
    );
    needle.position.set(0.55 * bodyScale, 1.26, 0.71 * bodyScale);
    needle.rotation.z = -0.45;
    root.add(needle);
  }

  if (tier === 3) {
    // Twin Side Exhaust Pipes + Cryo Condenser Coils
    for (const side of [-1, 1]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.45, 10), matBrass);
      pipe.position.set(side * 1.05, 1.02, -0.08);
      root.add(pipe);

      const pipeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.14, 10), matSteel);
      pipeCap.position.set(side * 1.05, 1.78, -0.08);
      root.add(pipeCap);

      const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.42, 8), matBrass);
      elbow.rotation.z = Math.PI / 2;
      elbow.position.set(side * 0.85, 0.85, -0.08);
      root.add(elbow);

      // Glowing cryo energy crystal coil on side
      const coil = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), matCryo);
      coil.position.set(side * 1.05, 1.42, 0.14);
      root.add(coil);
    }
  }

  return { root, anchors, cameraY: 5.2, cameraZ: 6.4, lookY: 1.35, fov: 28 };
}

function buildAxeForge(tier: 1 | 2 | 3): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const matStone = makeMat(tier === 3 ? 0x334155 : 0x57534e, 0.88, 0.06);
  const matCobble = makeMat(0x475569, 0.85, 0.06);
  const matWood = makeMat(tier === 3 ? 0x64748b : 0x78350f, 0.72, tier === 3 ? 0.3 : 0.05);
  const matRoof = makeMat(tier === 3 ? 0x1e3a8a : 0x7c2d12, 0.74, 0.08);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matDark = makeMat(0x0f172a, 0.5, 0.4);
  const matSteel = makeMat(tier === 3 ? 0xe0f2fe : 0xcbd5e1, 0.22, 0.9);
  const matBrass = makeMat(0xfbbf24, 0.24, 0.92);
  const matForgeFire = makeMat(0xf97316, 0.2, 0.0, 0xea580c, 2.3);
  const matWater = makeMat(0x38bdf8, 0.12, 0.1, 0x0ea5e9, 0.5);

  const scale = tier === 3 ? 1.12 : tier === 2 ? 1.03 : 0.96;
  root.scale.setScalar(scale);

  // 1. Stone Apron Foundation
  const apron = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.65, 0.18, 12), matCobble);
  apron.position.y = 0.09;
  root.add(apron);

  // 2. Main Smithy Walls + Timber Corner Pillars
  const walls = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.05, 1.38), matStone);
  walls.position.set(0, 0.68, -0.08);
  root.add(walls);

  for (const px of [-0.94, 0.94]) {
    for (const pz of [-0.74, 0.58]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.12, 0.18), matWood);
      pillar.position.set(px, 0.7, pz);
      root.add(pillar);
    }
  }

  // 3. Glowing Arched Hearth Mouth (Front-Left)
  const hearthFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.68, 0.24), matDark);
  hearthFrame.position.set(-0.34, 0.54, 0.6);
  root.add(hearthFrame);

  const hearthGlow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.5, 0.26), matForgeFire);
  hearthGlow.position.set(-0.34, 0.5, 0.62);
  root.add(hearthGlow);

  // 4. Peaked Gabled Roof + Sculpted Snow Drift
  const roof = new THREE.Mesh(createBevelRoofGeo(1.16, 0.95, 1.56), matRoof);
  roof.position.set(0, 1.18, -0.08);
  root.add(roof);

  const snowCap = new THREE.Mesh(createBevelRoofGeo(1.06, 0.86, 1.46), matSnow);
  snowCap.position.set(0, 1.28, -0.08);
  root.add(snowCap);

  // 5. Stone Chimney (Tier 2 & 3)
  if (tier >= 2) {
    const chimH = tier === 3 ? 1.15 : 0.95;
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.38, chimH, 0.38), matCobble);
    chim.position.set(0.62, 1.55 + chimH * 0.35, -0.2);
    root.add(chim);

    const chimRim = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.48), matDark);
    chimRim.position.set(0.62, 1.55 + chimH * 0.85, -0.2);
    root.add(chimRim);

    anchors.smoke = new THREE.Vector3(0.62 * scale, (1.65 + chimH * 0.88) * scale, -0.2 * scale);
  }

  // 6. Blacksmith Anvil on Oak Stump (Front-Right)
  const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.34, 10), matWood);
  stump.position.set(0.58, 0.32, 0.84);
  root.add(stump);

  const anvilBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.22), matSteel);
  anvilBase.position.set(0.58, 0.56, 0.84);
  root.add(anvilBase);

  const anvilTop = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.24), matSteel);
  anvilTop.position.set(0.58, 0.7, 0.84);
  root.add(anvilTop);

  const anvilHorn = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.28, 8), matSteel);
  anvilHorn.rotation.z = -Math.PI / 2;
  anvilHorn.position.set(0.94, 0.7, 0.84);
  root.add(anvilHorn);

  // 7. Quench Water Trough (Front-Left)
  const trough = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.28, 0.3), matWood);
  trough.position.set(-0.92, 0.3, 0.84);
  root.add(trough);

  const water = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.22), matWater);
  water.position.set(-0.92, 0.43, 0.84);
  root.add(water);

  // 8. Mounted Display Battle-Axe(s) on Gable Crest
  const addDisplayAxe = (ax: number, rotZ: number) => {
    const axeGrp = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 8), matWood);
    axeGrp.add(handle);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.06), matSteel);
    blade.position.set(-0.14, 0.22, 0);
    axeGrp.add(blade);
    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.1, 0.09),
      tier >= 3 ? matBrass : matDark
    );
    collar.position.set(0, 0.22, 0);
    axeGrp.add(collar);
    axeGrp.position.set(ax, 1.52, 0.74);
    axeGrp.rotation.z = rotZ;
    root.add(axeGrp);
  };

  addDisplayAxe(tier === 3 ? -0.14 : 0, -0.45);
  if (tier >= 2) {
    addDisplayAxe(0.14, 0.45);
  }

  return { root, anchors, cameraY: 5.2, cameraZ: 6.4, lookY: 1.2, fov: 28 };
}

function buildWatchtower(tier: 0 | 1 | 2 | 3): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const matWood = makeMat(0x784821, 0.78, 0.04);
  const matDarkWood = makeMat(0x451a03, 0.82, 0.04);
  const matStone = makeMat(tier === 3 ? 0x334155 : 0x64748b, 0.86, 0.06);
  const matParapet = makeMat(tier >= 2 ? 0x475569 : 0x92400e, 0.75, 0.08);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matIron = makeMat(0x1e293b, 0.4, 0.7);
  const matBrass = makeMat(0xfbbf24, 0.22, 0.92);
  const matRune = makeMat(0x38bdf8, 0.2, 0.3, 0x0284c7, 1.5);
  const matAmberGlow = makeMat(0xfde047, 0.2, 0.0, 0xf59e0b, 1.6);

  if (tier === 0) {
    // Construction Plot: Corner Stakes + Stacked Pine Logs + Blueprint Crate
    const plot = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 1.4), makeMat(0x64748b, 0.9, 0.02));
    plot.position.y = 0.04;
    root.add(plot);

    for (const sx of [-0.78, 0.78]) {
      for (const sz of [-0.62, 0.62]) {
        const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.68, 8), matWood);
        stake.position.set(sx, 0.34, sz);
        root.add(stake);
      }
    }

    // Stacked timber logs
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.15, 10), matWood);
      log.rotation.z = Math.PI / 2;
      log.position.set(-0.08, 0.16 + (i === 2 ? 0.18 : 0), i === 0 ? -0.14 : i === 1 ? 0.14 : 0);
      root.add(log);
    }

    // Blueprint crate
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.4), matDarkWood);
    crate.position.set(0.35, 0.22, 0.25);
    root.add(crate);

    const blueprint = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.04, 0.32),
      makeMat(0xe0f2fe, 0.7, 0.0)
    );
    blueprint.position.set(0.35, 0.41, 0.25);
    root.add(blueprint);

    return { root, anchors, cameraY: 4.4, cameraZ: 5.4, lookY: 0.55, fov: 28 };
  }

  const towerH = tier === 3 ? 2.28 : tier === 2 ? 1.92 : 1.56;
  const baseW = tier === 3 ? 1.05 : tier === 2 ? 0.96 : 0.88;

  // 1. Stone Plinth Base
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(baseW * 1.12, baseW * 1.24, 0.26, 8),
    matStone
  );
  plinth.position.y = 0.13;
  root.add(plinth);

  // 2. Main Tower Shaft
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(baseW * 0.74, baseW * 0.96, towerH, 8),
    tier >= 2 ? matStone : matWood
  );
  shaft.position.y = 0.24 + towerH / 2;
  root.add(shaft);

  // Ladder / Window Slit Detail
  if (tier === 1) {
    const doorway = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.65, 0.12), matDarkWood);
    doorway.position.set(0, 0.58, baseW * 0.88);
    root.add(doorway);
    for (let r = 0; r < 4; r++) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.14), matBrass);
      rung.position.set(0, 0.42 + r * 0.24, baseW * 0.88);
      root.add(rung);
    }
  } else {
    const slit = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.18), matIron);
    slit.position.set(0, 0.35 + towerH * 0.55, baseW * 0.8);
    root.add(slit);

    const slitLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.36, 0.2),
      tier === 3 ? matRune : matAmberGlow
    );
    slitLight.position.set(0, 0.35 + towerH * 0.55, baseW * 0.81);
    root.add(slitLight);
  }

  // 3. Mid-Shaft Iron / Arcane Rune Collar
  const belt = new THREE.Mesh(
    new THREE.CylinderGeometry(baseW * 0.88, baseW * 0.9, 0.18, 8),
    tier === 3 ? matRune : matIron
  );
  belt.position.y = 0.24 + towerH * 0.46;
  root.add(belt);

  // 4. Overhanging Battlement Parapet Deck + 8 Snow-Capped Merlons
  const deckY = 0.24 + towerH;
  const deckR = baseW * 1.12;
  const parapet = new THREE.Mesh(
    new THREE.CylinderGeometry(deckR, deckR * 0.88, 0.34, 8),
    matParapet
  );
  parapet.position.y = deckY + 0.12;
  root.add(parapet);

  for (let m = 0; m < 8; m++) {
    const ma = (m / 8) * Math.PI * 2 + Math.PI / 8;
    const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.22), matParapet);
    merlon.position.set(Math.cos(ma) * (deckR - 0.14), deckY + 0.38, Math.sin(ma) * (deckR - 0.14));
    merlon.rotation.y = -ma;
    root.add(merlon);

    const mSnow = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.2), matSnow);
    mSnow.position.set(Math.cos(ma) * (deckR - 0.14), deckY + 0.52, Math.sin(ma) * (deckR - 0.14));
    mSnow.rotation.y = -ma;
    root.add(mSnow);
  }

  // 5. Tier-3 Brass Focusing Prongs for Floating Crystal Orb
  if (tier === 3) {
    for (let p = 0; p < 4; p++) {
      const pa = (p / 4) * Math.PI * 2 + Math.PI / 4;
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 6), matBrass);
      prong.position.set(Math.cos(pa) * 0.42, deckY + 0.56, Math.sin(pa) * 0.42);
      prong.rotation.z = Math.cos(pa) * 0.38;
      prong.rotation.x = -Math.sin(pa) * 0.38;
      root.add(prong);
    }
  }

  anchors.orb = new THREE.Vector3(0, deckY + 0.72, 0);

  return { root, anchors, cameraY: 5.8, cameraZ: 7.2, lookY: 1.45, fov: 28 };
}

function buildAllyLodge(tier: 0 | 1 | 2): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const matTeal = makeMat(0x0f766e, 0.76, 0.05);
  const matWood = makeMat(0x78350f, 0.78, 0.04);
  const matDarkWood = makeMat(0x451a03, 0.82, 0.04);
  const matStone = makeMat(0x64748b, 0.88, 0.05);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matFur = makeMat(0xe2e8f0, 0.92, 0.0);
  const matLantern = makeMat(0xfde047, 0.2, 0.0, 0xf59e0b, 1.8);
  const matBrass = makeMat(0xfacc15, 0.24, 0.9);
  const matAntler = makeMat(0xfef3c7, 0.65, 0.05);

  if (tier === 0) {
    // Rolled Ranger Bedroll Pack + Trail Stake + Quiver
    const pack = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.95, 12), matTeal);
    pack.rotation.z = Math.PI / 2;
    pack.position.set(-0.08, 0.24, 0.08);
    root.add(pack);

    for (const sx of [-0.28, 0.14]) {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.035, 8, 16), matDarkWood);
      strap.rotation.y = Math.PI / 2;
      strap.position.set(sx, 0.24, 0.08);
      root.add(strap);
    }

    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.95, 8), matWood);
    stake.position.set(0.45, 0.47, -0.12);
    root.add(stake);

    const pennant = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.04), matBrass);
    pennant.position.set(0.64, 0.78, -0.12);
    root.add(pennant);

    return { root, anchors, cameraY: 4.0, cameraZ: 5.0, lookY: 0.45, fov: 28 };
  }

  if (tier === 1) {
    // Fur-Lined Arctic Ranger A-Frame Tent + Crossed Ridge Poles + Lantern
    const tentGeo = createBevelRoofGeo(1.05, 1.32, 1.38);
    const tent = new THREE.Mesh(tentGeo, matTeal);
    tent.position.set(0, 0.05, 0);
    root.add(tent);

    const snowDrift = new THREE.Mesh(createBevelRoofGeo(0.92, 1.15, 1.24), matSnow);
    snowDrift.position.set(0, 0.25, 0);
    root.add(snowDrift);

    // Doorway & fur trim
    const door = new THREE.Mesh(createBevelRoofGeo(0.38, 0.72, 0.18), matDarkWood);
    door.position.set(0, 0.05, 0.68);
    root.add(door);

    const furTrim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.07, 8, 14, Math.PI), matFur);
    furTrim.position.set(0, 0.14, 0.73);
    root.add(furTrim);

    // Crossed wooden ridge poles
    for (const side of [-1, 1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 8), matWood);
      pole.position.set(side * 0.1, 1.45, 0.65);
      pole.rotation.z = side * 0.45;
      root.add(pole);
    }

    // Glowing lantern beside entrance
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.24, 8), matLantern);
    lantern.position.set(0.62, 0.16, 0.66);
    root.add(lantern);

    return { root, anchors, cameraY: 4.5, cameraZ: 5.6, lookY: 0.75, fov: 28 };
  }

  // Tier 2: Full Timber Ranger Cabin + Stone Chimney + Antlers + Archery Target
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.16, 1.58), matStone);
  plinth.position.y = 0.08;
  root.add(plinth);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.96, 1.28), matWood);
  cabin.position.set(-0.08, 0.62, 0);
  root.add(cabin);

  // Horizontal log ribs on front facade
  for (let ly = 0.24; ly <= 0.96; ly += 0.24) {
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.92, 8), matDarkWood);
    rib.rotation.z = Math.PI / 2;
    rib.position.set(-0.08, ly, 0.64);
    root.add(rib);
  }

  // Roof + Snow cap
  const roof = new THREE.Mesh(createBevelRoofGeo(1.16, 0.88, 1.48), matTeal);
  roof.position.set(-0.08, 1.08, 0);
  root.add(roof);

  const snow = new THREE.Mesh(createBevelRoofGeo(1.04, 0.78, 1.38), matSnow);
  snow.position.set(-0.08, 1.2, 0);
  root.add(snow);

  // Stone Chimney
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.28, 0.34), matStone);
  chimney.position.set(0.56, 1.48, -0.22);
  root.add(chimney);
  anchors.smoke = new THREE.Vector3(0.56, 2.15, -0.22);

  // Warm Lit Window + Plank Door
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.4, 0.1), matLantern);
  win.position.set(-0.5, 0.65, 0.64);
  root.add(win);

  const door = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.1), matDarkWood);
  door.position.set(0.22, 0.5, 0.64);
  root.add(door);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), matBrass);
  knob.position.set(0.36, 0.5, 0.7);
  root.add(knob);

  // Mounted Stag Antlers on Front Gable
  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.38, 6), matAntler);
    horn.position.set(-0.08 + side * 0.2, 1.45, 0.76);
    horn.rotation.z = -side * 0.68;
    root.add(horn);
  }

  // Archery Bullseye Target on Right
  const targetStand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.66, 6), matDarkWood);
  targetStand.position.set(1.16, 0.33, 0.36);
  root.add(targetStand);

  const targetOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.1, 16),
    makeMat(0xffffff, 0.8, 0.0)
  );
  targetOuter.rotation.x = Math.PI / 2;
  targetOuter.rotation.z = -0.2;
  targetOuter.position.set(1.16, 0.56, 0.42);
  root.add(targetOuter);

  const targetRed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.12, 16),
    makeMat(0xef4444, 0.75, 0.0)
  );
  targetRed.rotation.x = Math.PI / 2;
  targetRed.position.set(1.16, 0.56, 0.43);
  root.add(targetRed);

  const targetGold = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12), matBrass);
  targetGold.rotation.x = Math.PI / 2;
  targetGold.position.set(1.16, 0.56, 0.44);
  root.add(targetGold);

  return { root, anchors, cameraY: 5.2, cameraZ: 6.4, lookY: 1.05, fov: 28 };
}

function buildOutpost(tier: 1 | 2 | 3): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const matWood = makeMat(0x78350f, 0.76, 0.05);
  const matDarkWood = makeMat(0x451a03, 0.82, 0.05);
  const matStone = makeMat(tier === 3 ? 0x334155 : 0x64748b, 0.85, 0.08);
  const matSteel = makeMat(0xe2e8f0, 0.24, 0.88);
  const matGold = makeMat(0xfacc15, 0.22, 0.92);
  const matScroll = makeMat(0xfef3c7, 0.85, 0.0);
  const matRune = makeMat(0x38bdf8, 0.2, 0.3, 0x0284c7, 1.5);
  const matFire = makeMat(0xf97316, 0.2, 0.0, 0xea580c, 2.2);

  // 1. Stone Obelisk Base (Tier 2+)
  if (tier >= 2) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.34, 1.05), matStone);
    base.position.y = 0.17;
    root.add(base);

    if (tier === 3) {
      const runeBar = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.09, 1.09), matRune);
      runeBar.position.y = 0.2;
      root.add(runeBar);
    }
  }

  const deckY = tier >= 2 ? 0.34 : 0.0;

  // 2. Cartographer Map Table + Scroll + Brass Compass
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.14, 0.72), matWood);
  tableTop.position.set(0.08, deckY + 0.44, 0.15);
  root.add(tableTop);

  for (const lx of [-0.38, 0.54]) {
    for (const lz of [-0.1, 0.4]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.1), matDarkWood);
      leg.position.set(lx, deckY + 0.22, lz);
      root.add(leg);
    }
  }

  const scroll = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.44), matScroll);
  scroll.position.set(0.05, deckY + 0.53, 0.16);
  root.add(scroll);

  const compass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 12), matGold);
  compass.position.set(0.28, deckY + 0.56, 0.2);
  root.add(compass);

  // 3. Tall Expedition Flagpole (Right of table)
  const poleH = tier === 3 ? 2.15 : tier === 2 ? 1.85 : 1.58;
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, poleH, 10),
    tier === 3 ? matSteel : matWood
  );
  pole.position.set(-0.36, deckY + poleH / 2, -0.2);
  root.add(pole);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), matGold);
  finial.position.set(-0.36, deckY + poleH + 0.06, -0.2);
  root.add(finial);

  anchors.flag = new THREE.Vector3(-0.36, deckY + poleH - 0.02, -0.2);

  // 4. Warm Fire Brazier (Tier 3)
  if (tier === 3) {
    const brazierStand = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.62, 8), matStone);
    brazierStand.position.set(-0.78, deckY + 0.31, 0.25);
    root.add(brazierStand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.16, 10), matDarkWood);
    bowl.position.set(-0.78, deckY + 0.66, 0.25);
    root.add(bowl);

    const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), matFire);
    flame.position.set(-0.78, deckY + 0.82, 0.25);
    root.add(flame);
  }

  return { root, anchors, cameraY: 5.0, cameraZ: 6.2, lookY: 1.1, fov: 28 };
}

function buildMarketStall(variant: 'meat_1' | 'meat_2' | 'wood'): StructureBuildResult {
  const root = new THREE.Group();
  const anchors: Record<string, THREE.Vector3> = {};

  const isMeat = variant !== 'wood';
  const isGuild = variant === 'meat_2';

  const matWood = makeMat(0x78350f, 0.75, 0.05);
  const matCounter = makeMat(0x92400e, 0.68, 0.06);
  const matStone = makeMat(0x475569, 0.88, 0.06);
  const matStripeA = makeMat(isMeat ? 0xdc2626 : 0x059669, 0.78, 0.04);
  const matStripeB = makeMat(0xfef2f2, 0.85, 0.0);
  const matGold = makeMat(0xfacc15, 0.22, 0.92);
  const matMeat = makeMat(0xef4444, 0.55, 0.05);
  const matBone = makeMat(0xf8fafc, 0.85, 0.0);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matLantern = makeMat(0xfde047, 0.2, 0.0, 0xf59e0b, 1.8);

  if (isGuild) root.scale.setScalar(1.08);

  // 1. Stone Plaza Slab
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.38), matStone);
  base.position.y = 0.07;
  root.add(base);

  // 2. Corner Timber / Brass Posts
  for (const px of [-0.82, 0.82]) {
    for (const pz of [-0.48, 0.42]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.075, 1.32, 8),
        isGuild ? matGold : matWood
      );
      post.position.set(px, 0.78, pz);
      root.add(post);
    }
  }

  // 3. Heavy Oak Counter + Plank Front
  const counterBase = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.52, 0.64), matWood);
  counterBase.position.set(0, 0.38, 0.18);
  root.add(counterBase);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(1.84, 0.12, 0.74), matCounter);
  counterTop.position.set(0, 0.68, 0.2);
  root.add(counterTop);

  // 4. Striped 3D Scalloped Awning Canopy
  const stripeCount = 5;
  const stripeW = 1.94 / stripeCount;
  for (let s = 0; s < stripeCount; s++) {
    const sx = -0.97 + stripeW * (s + 0.5);
    const matS = s % 2 === 0 ? matStripeA : matStripeB;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(stripeW + 0.01, 0.1, 1.18), matS);
    panel.position.set(sx, 1.48, 0.04);
    panel.rotation.x = 0.22;
    root.add(panel);

    const valance = new THREE.Mesh(new THREE.CylinderGeometry(stripeW * 0.48, stripeW * 0.48, 0.1, 12), matS);
    valance.rotation.x = Math.PI / 2;
    valance.position.set(sx, 1.32, 0.62);
    root.add(valance);
  }

  // Snow dusting along roof ridge
  const roofSnow = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.07, 0.42), matSnow);
  roofSnow.position.set(0, 1.62, -0.25);
  roofSnow.rotation.x = 0.22;
  root.add(roofSnow);

  // 5. Golden Peaked Guild Canopy for Meat Market Lv.5+
  if (isGuild) {
    const guildRoof = new THREE.Mesh(createBevelRoofGeo(1.06, 0.52, 1.12), matGold);
    guildRoof.position.set(0, 1.56, 0);
    root.add(guildRoof);
  }

  // 6. Hanging Warm Lanterns
  for (const lx of isGuild ? [-0.82, 0.82] : [0.82]) {
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), matLantern);
    lantern.position.set(lx, 1.15, 0.56);
    root.add(lantern);
  }

  // 7. Counter Merchandise
  if (isMeat) {
    // 3D Meat Ham + Bone + Gold Coins
    const ham = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), matMeat);
    ham.scale.set(1.3, 0.8, 0.9);
    ham.position.set(-0.36, 0.88, 0.22);
    root.add(ham);

    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.35, 8), matBone);
    bone.rotation.z = Math.PI / 2;
    bone.position.set(-0.62, 0.86, 0.22);
    root.add(bone);

    for (let c = 0; c < 3; c++) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 12), matGold);
      coin.position.set(0.36, 0.77 + c * 0.055, 0.22);
      root.add(coin);
    }
  } else {
    // Gold Coins + Stacked Cut Timber Logs
    for (let c = 0; c < 3; c++) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 12), matGold);
      coin.position.set(-0.4, 0.77 + c * 0.055, 0.22);
      root.add(coin);
    }
    for (let l = 0; l < 3; l++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.56, 10), matWood);
      log.rotation.z = Math.PI / 2;
      log.position.set(0.35, 0.82 + (l === 2 ? 0.16 : 0), l === 0 ? 0.14 : l === 1 ? 0.34 : 0.24);
      root.add(log);
    }
  }

  return { root, anchors, cameraY: 4.8, cameraZ: 5.9, lookY: 0.95, fov: 28 };
}

function buildStockpile(kind: 'wood' | 'meat'): StructureBuildResult {
  const root = new THREE.Group();
  const matWood = makeMat(0x78350f, 0.78, 0.04);
  const matDarkWood = makeMat(0x451a03, 0.84, 0.04);
  const matCutFace = makeMat(0xf59e0b, 0.7, 0.02);
  const matMeat = makeMat(0xef4444, 0.55, 0.05);
  const matSnow = makeMat(0xf8fafc, 0.92, 0.0);

  if (kind === 'wood') {
    // Timber Rack Frame + 6 Stacked Cut Logs
    for (const rx of [-0.55, 0.55]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.75), matDarkWood);
      post.position.set(rx, 0.28, 0);
      root.add(post);
    }
    const coords: [number, number][] = [
      [0.18, -0.22],
      [0.18, 0],
      [0.18, 0.22],
      [0.36, -0.11],
      [0.36, 0.11],
      [0.54, 0],
    ];
    for (const [ly, lz] of coords) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.05, 10), matWood);
      log.rotation.z = Math.PI / 2;
      log.position.set(0, ly, lz);
      root.add(log);

      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.06, 10), matCutFace);
      face.rotation.z = Math.PI / 2;
      face.position.set(0, ly, lz);
      root.add(face);
    }
  } else {
    // Reinforced Wooden Crate + Ice & Meat Steaks
    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.58, 0.76), matWood);
    crate.position.y = 0.29;
    root.add(crate);

    const iceBed = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.12, 0.62), matSnow);
    iceBed.position.y = 0.56;
    root.add(iceBed);

    for (const [mx, mz] of [
      [-0.22, 0.06],
      [0.2, -0.04],
    ]) {
      const steak = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), matMeat);
      steak.scale.set(1.25, 0.65, 0.9);
      steak.position.set(mx, 0.66, mz);
      root.add(steak);
    }
  }

  return { root, anchors: {}, isProp: true, cameraY: 3.4, cameraZ: 4.4, lookY: 0.35, fov: 26 };
}

function buildPalisadePost(tier: 'wood' | 'iron' | 'frost'): StructureBuildResult {
  const root = new THREE.Group();
  const matLog = makeMat(tier === 'frost' ? 0x334155 : 0x784821, 0.8, 0.08);
  const matTip = makeMat(
    tier === 'frost' ? 0x64748b : tier === 'iron' ? 0xb45309 : 0xa16207,
    0.7,
    0.1
  );
  const matStrap = makeMat(
    tier === 'frost' ? 0x38bdf8 : 0x94a3b8,
    0.25,
    tier === 'frost' ? 0.4 : 0.85,
    tier === 'frost' ? 0x0284c7 : 0x000000,
    tier === 'frost' ? 1.1 : 0
  );
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.32, 10), matLog);
  post.position.y = 0.66;
  root.add(post);

  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.33, 0.52, 10), matTip);
  tip.position.y = 1.58;
  root.add(tip);

  if (tier !== 'wood') {
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.16, 10), matStrap);
    strap.position.y = 0.82;
    root.add(strap);
  }

  const snowCap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), matSnow);
  snowCap.scale.set(1.1, 0.6, 1.1);
  snowCap.position.y = 1.76;
  root.add(snowCap);

  return { root, anchors: {}, isProp: true, cameraY: 3.8, cameraZ: 4.8, lookY: 0.88, fov: 26 };
}

function buildOstCrate(): StructureBuildResult {
  const root = new THREE.Group();
  const matSteel = makeMat(0x0369a1, 0.42, 0.45);
  const matBrass = makeMat(0xfacc15, 0.22, 0.92);
  const matSnow = makeMat(0xf8fafc, 0.94, 0.0);
  const matCore = makeMat(0x38bdf8, 0.15, 0.2, 0x0ea5e9, 1.8);

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.92, 0.95), matSteel);
  body.position.y = 0.46;
  root.add(body);

  // Brass straps
  const belt = new THREE.Mesh(new THREE.BoxGeometry(1.21, 0.14, 1.01), matBrass);
  belt.position.y = 0.56;
  root.add(belt);

  for (const sx of [-0.42, 0.42]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.96, 1.01), matBrass);
    strap.position.set(sx, 0.46, 0);
    root.add(strap);
  }

  // Snow cap on lid
  const lidSnow = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.14, 0.86), matSnow);
  lidSnow.position.y = 0.96;
  root.add(lidSnow);

  // Glowing OST emblem diamond on front
  const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), matCore);
  emblem.position.set(0, 0.5, 0.52);
  root.add(emblem);

  return { root, anchors: {}, isProp: true, cameraY: 3.4, cameraZ: 4.4, lookY: 0.48, fov: 26 };
}

function buildArcticTree(variant: '1' | '2' | 'stump'): StructureBuildResult {
  const root = new THREE.Group();
  const matBark = makeMat(0x6d411c, 0.88, 0.02);
  const matCut = makeMat(0xfbbf24, 0.72, 0.02);
  const matSnow = makeMat(0xf0f9ff, 0.92, 0.0);

  if (variant === 'stump') {
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.42, 10), matBark);
    stump.position.y = 0.21;
    root.add(stump);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 10), matCut);
    top.position.y = 0.42;
    root.add(top);
    return { root, anchors: {}, isProp: true, cameraY: 3.0, cameraZ: 4.0, lookY: 0.22, fov: 26 };
  }

  const matFoliage = makeMat(variant === '1' ? 0x3b7a9e : 0x4b8fb4, 0.85, 0.03);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.56, 8), matBark);
  trunk.position.y = 0.28;
  root.add(trunk);

  const tiers = [
    { y: 0.88, r: 0.96, h: 1.05 },
    { y: 1.48, r: 0.76, h: 0.92 },
    { y: 2.0, r: 0.52, h: 0.8 },
  ];
  for (const t of tiers) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 11), matFoliage);
    cone.position.y = t.y;
    root.add(cone);

    const snowCap = new THREE.Mesh(new THREE.ConeGeometry(t.r * 0.68, t.h * 0.55, 11), matSnow);
    snowCap.position.y = t.y + t.h * 0.26;
    root.add(snowCap);
  }

  return { root, anchors: {}, isProp: true, cameraY: 5.0, cameraZ: 6.4, lookY: 1.15, fov: 27 };
}

function createStructureByKey(key: StructureModelKey): StructureBuildResult {
  switch (key) {
    case 'furnace_1':
      return buildFurnace(1);
    case 'furnace_2':
      return buildFurnace(2);
    case 'furnace_3':
      return buildFurnace(3);
    case 'forge_1':
      return buildAxeForge(1);
    case 'forge_2':
      return buildAxeForge(2);
    case 'forge_3':
      return buildAxeForge(3);
    case 'tower_0':
      return buildWatchtower(0);
    case 'tower_1':
      return buildWatchtower(1);
    case 'tower_2':
      return buildWatchtower(2);
    case 'tower_3':
      return buildWatchtower(3);
    case 'lodge_0':
      return buildAllyLodge(0);
    case 'lodge_1':
      return buildAllyLodge(1);
    case 'lodge_2':
      return buildAllyLodge(2);
    case 'outpost_1':
      return buildOutpost(1);
    case 'outpost_2':
      return buildOutpost(2);
    case 'outpost_3':
      return buildOutpost(3);
    case 'stall_meat_1':
      return buildMarketStall('meat_1');
    case 'stall_meat_2':
      return buildMarketStall('meat_2');
    case 'stall_wood':
      return buildMarketStall('wood');
    case 'stockpile_wood':
      return buildStockpile('wood');
    case 'stockpile_meat':
      return buildStockpile('meat');
    case 'palisade_wood':
      return buildPalisadePost('wood');
    case 'palisade_iron':
      return buildPalisadePost('iron');
    case 'palisade_frost':
      return buildPalisadePost('frost');
    case 'crate_ost':
      return buildOstCrate();
    case 'tree_1':
      return buildArcticTree('1');
    case 'tree_2':
      return buildArcticTree('2');
    case 'tree_stump':
      return buildArcticTree('stump');
  }
}

function disposeGroup(group: THREE.Group): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) geometries.add(mesh.geometry);
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((m) => materials.add(m));
      } else {
        materials.add(mesh.material);
      }
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
}

function projectToSprite(
  pt: THREE.Vector3,
  camera: THREE.PerspectiveCamera
): { nx: number; ny: number } {
  const ndc = pt.clone().project(camera);
  return {
    nx: (ndc.x + 1) * 0.5,
    ny: (1 - ndc.y) * 0.5,
  };
}

export function getStructureSpriteBank3D(): StructureSpriteBank3D | null {
  if (cachedBank) return cachedBank;
  if (initFailed || typeof document === 'undefined') return null;

  try {
    const softGl = isSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !softGl,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 1.08);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.95);
    keyLight.position.set(4.5, 7.5, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfdba74, 0.85);
    rimLight.position.set(-4.5, 2.5, -3.5);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(28, 1, 0.5, 40);

    const keys: StructureModelKey[] = [
      'furnace_1',
      'furnace_2',
      'furnace_3',
      'forge_1',
      'forge_2',
      'forge_3',
      'tower_0',
      'tower_1',
      'tower_2',
      'tower_3',
      'lodge_0',
      'lodge_1',
      'lodge_2',
      'outpost_1',
      'outpost_2',
      'outpost_3',
      'stall_meat_1',
      'stall_meat_2',
      'stall_wood',
      'stockpile_wood',
      'stockpile_meat',
      'palisade_wood',
      'palisade_iron',
      'palisade_frost',
      'crate_ost',
      'tree_1',
      'tree_2',
      'tree_stump',
    ];

    const bank = {} as StructureSpriteBank3D;
    const originVec = new THREE.Vector3(0, 0, 0);

    for (const key of keys) {
      const built = createStructureByKey(key);
      const cellSize = built.isProp ? PROP_CELL : LARGE_CELL;
      renderer.setSize(cellSize, cellSize, false);

      camera.fov = built.fov ?? 28;
      camera.position.set(0, built.cameraY ?? 5.0, built.cameraZ ?? 6.2);
      camera.lookAt(0, built.lookY ?? 1.0, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);

      scene.add(built.root);
      renderer.render(scene, camera);

      const spriteCanvas = document.createElement('canvas');
      spriteCanvas.width = cellSize;
      spriteCanvas.height = cellSize;
      const sCtx = spriteCanvas.getContext('2d');
      if (!sCtx) throw new Error('2D structure sprite canvas unavailable');
      sCtx.drawImage(renderer.domElement, 0, 0, cellSize, cellSize);

      const groundProj = projectToSprite(originVec, camera);
      const projectedAnchors: Record<string, Anchor2D> = {};
      for (const [ak, av] of Object.entries(built.anchors)) {
        projectedAnchors[ak] = projectToSprite(av, camera);
      }

      scene.remove(built.root);
      disposeGroup(built.root);

      bank[key] = {
        canvas: spriteCanvas,
        size: cellSize,
        groundAnchorY: groundProj.ny,
        anchors: projectedAnchors,
      };
    }

    envTex.dispose();
    const gl = renderer.getContext();
    renderer.dispose();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();

    cachedBank = bank;
    return cachedBank;
  } catch (err) {
    console.warn('3D structure sprite bake unavailable, falling back to 2D structures:', err);
    initFailed = true;
    return null;
  }
}

export function drawStructure3D(
  ctx: CanvasRenderingContext2D,
  sprite: StructureSprite3D,
  x: number,
  y: number,
  drawSize: number
): Record<string, { x: number; y: number }> {
  const left = x - drawSize * 0.5;
  const top = y - drawSize * sprite.groundAnchorY;
  ctx.drawImage(sprite.canvas, left, top, drawSize, drawSize);

  const worldAnchors: Record<string, { x: number; y: number }> = {};
  for (const [key, a] of Object.entries(sprite.anchors)) {
    worldAnchors[key] = {
      x: left + a.nx * drawSize,
      y: top + a.ny * drawSize,
    };
  }
  return worldAnchors;
}
