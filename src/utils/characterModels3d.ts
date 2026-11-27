import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type CharacterModelKind =
  | 'survivor'
  | 'ally'
  | 'wolf'
  | 'bear'
  | 'armored'
  | 'alpha';

export interface CharacterSpriteSheet3D {
  canvas: HTMLCanvasElement;
  cellSize: number;
  dirs: number;
  frames: number;
}

export type CharacterSpriteBank3D = Record<CharacterModelKind, CharacterSpriteSheet3D>;

const DIRS = 16;
const FRAMES = 6;
const CELL_SIZE = 144;

let cachedBank: CharacterSpriteBank3D | null = null;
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

interface RiggedModel {
  root: THREE.Group;
  animate: (phase: number) => void;
}

function buildHumanoidSurvivor(): RiggedModel {
  const root = new THREE.Group();

  const matBlueParka = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.72,
    metalness: 0.06,
  });
  const matDeepBlue = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    roughness: 0.78,
    metalness: 0.05,
  });
  const matFur = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.92,
    metalness: 0.0,
  });
  const matFurShadow = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.9,
    metalness: 0.0,
  });
  const matLeather = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.62,
    metalness: 0.08,
  });
  const matBoot = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.58,
    metalness: 0.12,
  });
  const matSteel = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.22,
    metalness: 0.88,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.22,
    metalness: 0.92,
  });
  const matSkin = new THREE.MeshStandardMaterial({
    color: 0xfed7aa,
    roughness: 0.58,
    metalness: 0.02,
  });
  const matCheek = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    roughness: 0.65,
    metalness: 0.0,
  });
  const matEye = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.1,
  });

  // Legs + Boots
  const legGeo = new THREE.CylinderGeometry(0.11, 0.12, 0.42, 12);
  const bootGeo = new THREE.BoxGeometry(0.22, 0.18, 0.32);
  const cuffGeo = new THREE.TorusGeometry(0.13, 0.045, 8, 14);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.18, 0.5, 0);
  const leftLeg = new THREE.Mesh(legGeo, matDeepBlue);
  leftLeg.position.y = -0.2;
  const leftBoot = new THREE.Mesh(bootGeo, matBoot);
  leftBoot.position.set(0, -0.4, 0.04);
  const leftCuff = new THREE.Mesh(cuffGeo, matFur);
  leftCuff.rotation.x = Math.PI / 2;
  leftCuff.position.y = -0.28;
  leftLegPivot.add(leftLeg, leftBoot, leftCuff);
  root.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.18, 0.5, 0);
  const rightLeg = new THREE.Mesh(legGeo, matDeepBlue);
  rightLeg.position.y = -0.2;
  const rightBoot = new THREE.Mesh(bootGeo, matBoot);
  rightBoot.position.set(0, -0.4, 0.04);
  const rightCuff = new THREE.Mesh(cuffGeo, matFur);
  rightCuff.rotation.x = Math.PI / 2;
  rightCuff.position.y = -0.28;
  rightLegPivot.add(rightLeg, rightBoot, rightCuff);
  root.add(rightLegPivot);

  // Upper Body Group (bobs with walk)
  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.52;
  root.add(bodyGroup);

  // Sculpted Lathe Parka Coat (flared skirt -> shoulders)
  const coatPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.42, 0.02),
    new THREE.Vector2(0.4, 0.22),
    new THREE.Vector2(0.36, 0.46),
    new THREE.Vector2(0.38, 0.68),
    new THREE.Vector2(0.24, 0.82),
    new THREE.Vector2(0.0, 0.84),
  ];
  const coatMesh = new THREE.Mesh(new THREE.LatheGeometry(coatPoints, 20), matBlueParka);
  coatMesh.scale.set(1.05, 1, 0.88);
  bodyGroup.add(coatMesh);

  // Fur bottom hem
  const hemTorus = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.065, 10, 22), matFur);
  hemTorus.rotation.x = Math.PI / 2;
  hemTorus.scale.set(1.05, 0.88, 1);
  hemTorus.position.y = 0.05;
  bodyGroup.add(hemTorus);

  // Leather belt + brass buckle
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.385, 0.395, 0.11, 20), matLeather);
  belt.scale.set(1.05, 1, 0.88);
  belt.position.y = 0.34;
  bodyGroup.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.06), matBrass);
  buckle.position.set(0, 0.34, 0.35);
  bodyGroup.add(buckle);

  // Expedition wooden backpack
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.52, 0.24), matLeather);
  pack.position.set(0, 0.46, -0.34);
  bodyGroup.add(pack);
  const bedroll = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.54, 12), matFurShadow);
  bedroll.rotation.z = Math.PI / 2;
  bedroll.position.set(0, 0.74, -0.33);
  bodyGroup.add(bedroll);

  // Left Arm + Wooden/Steel Buckler Shield
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.42, 0.68, 0.02);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.26, 6, 12), matBlueParka);
  leftSleeve.position.set(-0.04, -0.16, 0.08);
  leftSleeve.rotation.set(0.35, 0, 0.25);
  const leftMitten = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), matFurShadow);
  leftMitten.position.set(-0.08, -0.3, 0.18);

  const shieldGroup = new THREE.Group();
  shieldGroup.position.set(-0.18, -0.22, 0.18);
  shieldGroup.rotation.y = -Math.PI / 2.4;
  const shieldWood = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 18), matLeather);
  shieldWood.rotation.x = Math.PI / 2;
  const shieldRim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.032, 8, 20), matSteel);
  const shieldBoss = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), matSteel);
  shieldBoss.position.z = 0.03;
  shieldGroup.add(shieldWood, shieldRim, shieldBoss);

  leftArmPivot.add(leftSleeve, leftMitten, shieldGroup);
  bodyGroup.add(leftArmPivot);

  // Right Arm + 3D Forged Hand Axe
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.42, 0.68, 0.02);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.26, 6, 12), matBlueParka);
  rightSleeve.position.set(0.04, -0.16, 0.08);
  rightSleeve.rotation.set(0.45, 0, -0.22);
  const rightMitten = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), matFurShadow);
  rightMitten.position.set(0.08, -0.3, 0.2);

  // Extruded crescent axe blade
  const axeGroup = new THREE.Group();
  axeGroup.position.set(0.1, -0.3, 0.24);
  axeGroup.rotation.set(0.4, 0, -0.15);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.62, 10), matLeather);
  handle.position.y = 0.18;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 10), matBrass);
  collar.position.y = 0.42;

  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0.34);
  bladeShape.quadraticCurveTo(0.28, 0.44, 0.32, 0.56);
  bladeShape.quadraticCurveTo(0.24, 0.24, 0, 0.24);
  bladeShape.closePath();
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  bladeGeo.translate(0, 0, -0.017);
  const blade = new THREE.Mesh(bladeGeo, matSteel);
  axeGroup.add(handle, collar, blade);

  rightArmPivot.add(rightSleeve, rightMitten, axeGroup);
  bodyGroup.add(rightArmPivot);

  // Head + Fur Collar Ruff + Parka Hood + Pom-Pom
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.88, 0.02);
  bodyGroup.add(headGroup);

  // Fluffy 3D fur collar ring (10 spheres around neck/hood edge)
  const tuftGeo = new THREE.SphereGeometry(0.125, 10, 10);
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI * 2 * i) / 10;
    const tuft = new THREE.Mesh(tuftGeo, i % 2 === 0 ? matFur : matFurShadow);
    tuft.position.set(Math.cos(a) * 0.27, -0.04, Math.sin(a) * 0.25);
    headGroup.add(tuft);
  }

  // Hood dome
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), matBlueParka);
  hood.position.set(0, 0.14, -0.04);
  hood.scale.set(1.02, 1.05, 1.08);
  headGroup.add(hood);

  // Front face fur rim
  const faceFurRing = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.065, 10, 18), matFur);
  faceFurRing.position.set(0, 0.13, 0.21);
  headGroup.add(faceFurRing);

  // Pom-pom on hood crown
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), matFur);
  pom.position.set(0, 0.48, -0.14);
  headGroup.add(pom);

  // Sculpted face
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 14), matSkin);
  face.position.set(0, 0.12, 0.18);
  headGroup.add(face);

  const eyeGeo = new THREE.SphereGeometry(0.036, 8, 8);
  const leftEye = new THREE.Mesh(eyeGeo, matEye);
  leftEye.position.set(-0.075, 0.15, 0.35);
  const rightEye = new THREE.Mesh(eyeGeo, matEye);
  rightEye.position.set(0.075, 0.15, 0.35);
  headGroup.add(leftEye, rightEye);

  const cheekGeo = new THREE.SphereGeometry(0.038, 8, 8);
  const leftCheek = new THREE.Mesh(cheekGeo, matCheek);
  leftCheek.scale.set(1, 0.65, 0.5);
  leftCheek.position.set(-0.11, 0.09, 0.33);
  const rightCheek = new THREE.Mesh(cheekGeo, matCheek);
  rightCheek.scale.set(1, 0.65, 0.5);
  rightCheek.position.set(0.11, 0.09, 0.33);
  headGroup.add(leftCheek, rightCheek);

  return {
    root,
    animate: (phase: number) => {
      const s = Math.sin(phase);
      leftLegPivot.rotation.x = s * 0.55;
      rightLegPivot.rotation.x = -s * 0.55;
      leftArmPivot.rotation.x = -s * 0.4;
      rightArmPivot.rotation.x = s * 0.5;
      bodyGroup.position.y = 0.52 + Math.abs(s) * 0.06;
      headGroup.rotation.z = s * 0.05;
    },
  };
}

function buildAllyRanger(): RiggedModel {
  const root = new THREE.Group();

  const matTeal = new THREE.MeshStandardMaterial({
    color: 0x0f766e,
    roughness: 0.72,
    metalness: 0.05,
  });
  const matLightTeal = new THREE.MeshStandardMaterial({
    color: 0x14b8a6,
    roughness: 0.68,
    metalness: 0.05,
  });
  const matFur = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.92,
    metalness: 0.0,
  });
  const matLeather = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    roughness: 0.6,
    metalness: 0.08,
  });
  const matBoot = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.58,
    metalness: 0.1,
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.24,
    metalness: 0.88,
  });
  const matSkin = new THREE.MeshStandardMaterial({
    color: 0xfed7aa,
    roughness: 0.58,
    metalness: 0.02,
  });
  const matEye = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.1,
  });

  // Boots + Legs
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.15, 0.48, 0);
  const legGeo = new THREE.CylinderGeometry(0.09, 0.1, 0.4, 10);
  const bootGeo = new THREE.BoxGeometry(0.18, 0.16, 0.28);
  const lLeg = new THREE.Mesh(legGeo, matBoot);
  lLeg.position.y = -0.18;
  const lBoot = new THREE.Mesh(bootGeo, matLeather);
  lBoot.position.set(0, -0.38, 0.04);
  leftLegPivot.add(lLeg, lBoot);
  root.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.15, 0.48, 0);
  const rLeg = new THREE.Mesh(legGeo, matBoot);
  rLeg.position.y = -0.18;
  const rBoot = new THREE.Mesh(bootGeo, matLeather);
  rBoot.position.set(0, -0.38, 0.04);
  rightLegPivot.add(rLeg, rBoot);
  root.add(rightLegPivot);

  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.5;
  root.add(bodyGroup);

  // Ranger Cloak & Tunic
  const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.82, 18), matTeal);
  cloak.position.y = 0.42;
  bodyGroup.add(cloak);

  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.34, 0.55, 16), matLightTeal);
  chest.position.y = 0.48;
  bodyGroup.add(chest);

  // Quiver + Gold-Fletched Arrows on Back
  const quiver = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.48, 10), matLeather);
  quiver.position.set(-0.14, 0.58, -0.26);
  quiver.rotation.z = 0.28;
  bodyGroup.add(quiver);

  for (let i = -1; i <= 1; i++) {
    const fletch = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.11, 6), matGold);
    fletch.position.set(-0.22 + i * 0.035, 0.86, -0.26 + i * 0.02);
    fletch.rotation.z = 0.28;
    bodyGroup.add(fletch);
  }

  // Arms + Recurve Crossbow
  const armsGroup = new THREE.Group();
  armsGroup.position.set(0, 0.58, 0.14);
  const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 6, 10), matLightTeal);
  lArm.position.set(-0.26, -0.06, 0.14);
  lArm.rotation.set(Math.PI / 2.2, 0, -0.38);
  const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.24, 6, 10), matLightTeal);
  rArm.position.set(0.26, -0.06, 0.14);
  rArm.rotation.set(Math.PI / 2.2, 0, 0.38);

  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.52), matLeather);
  stock.position.set(0, -0.06, 0.28);
  const bowArc = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.028, 8, 16, Math.PI),
    matLeather
  );
  bowArc.rotation.x = Math.PI / 2;
  bowArc.rotation.z = Math.PI;
  bowArc.position.set(0, -0.05, 0.24);
  const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 6), matGold);
  bolt.rotation.x = Math.PI / 2;
  bolt.position.set(0, -0.01, 0.34);
  armsGroup.add(lArm, rArm, stock, bowArc, bolt);
  bodyGroup.add(armsGroup);

  // Fur collar & Pointed Ranger Hood
  const furRuff = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.075, 10, 18), matFur);
  furRuff.rotation.x = Math.PI / 2;
  furRuff.position.y = 0.78;
  bodyGroup.add(furRuff);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14), matSkin);
  head.position.set(0, 0.94, 0.06);
  bodyGroup.add(head);

  const eyeGeo = new THREE.SphereGeometry(0.032, 8, 8);
  const le = new THREE.Mesh(eyeGeo, matEye);
  le.position.set(-0.07, 0.96, 0.23);
  const re = new THREE.Mesh(eyeGeo, matEye);
  re.position.set(0.07, 0.96, 0.23);
  bodyGroup.add(le, re);

  const hoodSphere = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 14), matTeal);
  hoodSphere.position.set(0, 0.98, -0.02);
  const hoodTip = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 12), matTeal);
  hoodTip.position.set(0, 1.12, -0.18);
  hoodTip.rotation.x = -0.85;
  bodyGroup.add(hoodSphere, hoodTip);

  return {
    root,
    animate: (phase: number) => {
      const s = Math.sin(phase);
      leftLegPivot.rotation.x = s * 0.5;
      rightLegPivot.rotation.x = -s * 0.5;
      bodyGroup.position.y = 0.5 + Math.abs(s) * 0.05;
      armsGroup.rotation.y = Math.sin(phase * 0.5) * 0.08;
    },
  };
}

function buildQuadrupedBeast(kind: 'wolf' | 'bear' | 'armored' | 'alpha'): RiggedModel {
  const root = new THREE.Group();
  const isWolf = kind === 'wolf';
  const isAlpha = kind === 'alpha';
  const isArmored = kind === 'armored';

  const furColor = isWolf
    ? 0x94a3b8
    : isAlpha
    ? 0xe0f2fe
    : isArmored
    ? 0xe2e8f0
    : 0xf8fafc;
  const furDarkColor = isWolf
    ? 0x475569
    : isAlpha
    ? 0x7dd3fc
    : isArmored
    ? 0x94a3b8
    : 0xcbd5e1;

  const matFur = new THREE.MeshStandardMaterial({
    color: furColor,
    roughness: 0.88,
    metalness: 0.02,
  });
  const matFurDark = new THREE.MeshStandardMaterial({
    color: furDarkColor,
    roughness: 0.9,
    metalness: 0.02,
  });
  const matSnout = new THREE.MeshStandardMaterial({
    color: isWolf ? 0xe2e8f0 : 0xffffff,
    roughness: 0.82,
    metalness: 0.0,
  });
  const matNose = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.15,
    metalness: 0.25,
  });
  const matEye = new THREE.MeshStandardMaterial({
    color: isAlpha || isWolf ? 0xfbbf24 : 0x0f172a,
    emissive: isAlpha ? 0xf59e0b : isWolf ? 0xd97706 : 0x000000,
    emissiveIntensity: isAlpha ? 0.65 : isWolf ? 0.4 : 0,
    roughness: 0.12,
    metalness: 0.1,
  });
  const matArmor = new THREE.MeshStandardMaterial({
    color: isAlpha ? 0x38bdf8 : 0x475569,
    emissive: isAlpha ? 0x0284c7 : 0x000000,
    emissiveIntensity: isAlpha ? 0.35 : 0,
    roughness: isAlpha ? 0.2 : 0.3,
    metalness: isAlpha ? 0.45 : 0.85,
  });
  const matCrystal = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    roughness: 0.14,
    metalness: 0.3,
  });
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.22,
    metalness: 0.92,
  });

  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = isWolf ? 0.48 : 0.62;
  root.add(bodyGroup);

  // Sculpted Torso
  const torsoLen = isWolf ? 0.56 : 0.64;
  const torsoRad = isWolf ? 0.24 : 0.38;
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(torsoRad, torsoLen, 8, 16),
    matFur
  );
  torso.rotation.x = Math.PI / 2;
  torso.scale.set(1.02, 1.0, isWolf ? 0.92 : 0.95);
  bodyGroup.add(torso);

  // Muscular Shoulders + Fur Ruff
  const shoulder = new THREE.Mesh(
    new THREE.SphereGeometry(isWolf ? 0.27 : 0.42, 16, 14),
    isWolf ? matFurDark : matFur
  );
  shoulder.position.set(0, 0.04, isWolf ? 0.22 : 0.24);
  shoulder.scale.set(1.06, 0.98, 0.92);
  bodyGroup.add(shoulder);

  // Armor Plates & Alpha Crystal Spikes
  if (isArmored || isAlpha) {
    const chestPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.43, 0.34, 16),
      matArmor
    );
    chestPlate.rotation.x = Math.PI / 2;
    chestPlate.position.set(0, 0.06, 0.18);
    chestPlate.scale.set(1.05, 1, 0.92);
    bodyGroup.add(chestPlate);

    for (const sx of [-0.36, 0.36]) {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), matArmor);
      pauldron.position.set(sx, 0.12, 0.24);
      pauldron.scale.set(0.7, 0.85, 1.15);
      bodyGroup.add(pauldron);
    }

    if (isAlpha) {
      for (let i = 0; i < 4; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.36, 6), matCrystal);
        spike.position.set(0, 0.42 - i * 0.03, 0.14 - i * 0.18);
        spike.rotation.x = -0.35;
        bodyGroup.add(spike);
      }
    }
  }

  // Tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.06, isWolf ? -0.48 : -0.52);
  if (isWolf) {
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.48, 10), matFurDark);
    tail.rotation.x = -Math.PI / 2.6;
    tail.position.set(0, 0.08, -0.18);
    tailPivot.add(tail);
  } else {
    const stubTail = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), matFur);
    stubTail.position.set(0, 0.04, -0.06);
    tailPivot.add(stubTail);
  }
  bodyGroup.add(tailPivot);

  // 4 Articulated Legs + Paws + Claws
  const legDefs = [
    { x: isWolf ? -0.18 : -0.27, z: isWolf ? 0.28 : 0.3, front: true, left: true },
    { x: isWolf ? 0.18 : 0.27, z: isWolf ? 0.28 : 0.3, front: true, left: false },
    { x: isWolf ? -0.17 : -0.26, z: isWolf ? -0.28 : -0.32, front: false, left: true },
    { x: isWolf ? 0.17 : 0.26, z: isWolf ? -0.28 : -0.32, front: false, left: false },
  ];
  const legPivots: { pivot: THREE.Group; phaseOffset: number }[] = [];
  const legH = isWolf ? 0.38 : 0.44;
  const legRad = isWolf ? 0.075 : 0.13;

  for (const ld of legDefs) {
    const pivot = new THREE.Group();
    pivot.position.set(ld.x, -0.08, ld.z);
    const legMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(legRad, legRad * 0.85, legH, 10),
      isWolf ? matFurDark : matFur
    );
    legMesh.position.y = -legH * 0.5;
    const paw = new THREE.Mesh(
      new THREE.SphereGeometry(legRad * 1.15, 10, 8),
      isWolf ? matFurDark : matFurDark
    );
    paw.scale.set(1, 0.6, 1.35);
    paw.position.set(0, -legH, 0.04);
    pivot.add(legMesh, paw);

    for (const cx of [-0.04, 0, 0.04]) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.07, 5), matNose);
      claw.rotation.x = Math.PI / 2;
      claw.position.set(cx, -legH - 0.01, legRad * 1.45);
      pivot.add(claw);
    }

    bodyGroup.add(pivot);
    const phaseOffset = ld.front === ld.left ? 0 : Math.PI;
    legPivots.push({ pivot, phaseOffset });
  }

  // Head + Snout + Ears + Eyes + Alpha Crown
  const headGroup = new THREE.Group();
  headGroup.position.set(0, isWolf ? 0.2 : 0.22, isWolf ? 0.48 : 0.52);
  bodyGroup.add(headGroup);

  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(isWolf ? 0.22 : 0.31, 16, 14),
    matFur
  );
  cranium.scale.set(isWolf ? 0.92 : 1.08, 0.95, 1.06);
  headGroup.add(cranium);

  // Snout bridge
  const snout = new THREE.Mesh(
    new THREE.CylinderGeometry(isWolf ? 0.085 : 0.14, isWolf ? 0.13 : 0.2, isWolf ? 0.28 : 0.24, 12),
    matSnout
  );
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.04, isWolf ? 0.22 : 0.24);
  headGroup.add(snout);

  // Glossy Nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(isWolf ? 0.055 : 0.085, 10, 10), matNose);
  nose.position.set(0, -0.01, isWolf ? 0.36 : 0.37);
  headGroup.add(nose);

  // Ears
  if (isWolf) {
    const earGeo = new THREE.ConeGeometry(0.085, 0.22, 8);
    const lEar = new THREE.Mesh(earGeo, matFurDark);
    lEar.position.set(-0.13, 0.22, -0.03);
    lEar.rotation.z = 0.22;
    const rEar = new THREE.Mesh(earGeo, matFurDark);
    rEar.position.set(0.13, 0.22, -0.03);
    rEar.rotation.z = -0.22;
    headGroup.add(lEar, rEar);
  } else {
    const earGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const lEar = new THREE.Mesh(earGeo, matFur);
    lEar.position.set(-0.22, 0.24, -0.02);
    lEar.scale.set(1, 1, 0.6);
    const rEar = new THREE.Mesh(earGeo, matFur);
    rEar.position.set(0.22, 0.24, -0.02);
    rEar.scale.set(1, 1, 0.6);
    headGroup.add(lEar, rEar);
  }

  // Eyes
  const eyeGeo = new THREE.SphereGeometry(isAlpha ? 0.055 : 0.045, 8, 8);
  const lEye = new THREE.Mesh(eyeGeo, matEye);
  lEye.position.set(isWolf ? -0.1 : -0.14, 0.07, isWolf ? 0.18 : 0.25);
  const rEye = new THREE.Mesh(eyeGeo, matEye);
  rEye.position.set(isWolf ? 0.1 : 0.14, 0.07, isWolf ? 0.18 : 0.25);
  headGroup.add(lEye, rEye);

  // Alpha Frost Crown
  if (isAlpha) {
    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 0.31, 0.04);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.032, 8, 16), matGold);
    ring.rotation.x = Math.PI / 2;
    crownGroup.add(ring);
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5;
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.16, 6), matGold);
      prong.position.set(Math.cos(a) * 0.14, 0.09, Math.sin(a) * 0.14);
      crownGroup.add(prong);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), matCrystal);
    gem.position.set(0, 0.08, 0.16);
    crownGroup.add(gem);
    headGroup.add(crownGroup);
  }

  return {
    root,
    animate: (phase: number) => {
      for (const { pivot, phaseOffset } of legPivots) {
        pivot.rotation.x = Math.sin(phase + phaseOffset) * (isWolf ? 0.55 : 0.42);
      }
      tailPivot.rotation.y = Math.sin(phase * 1.5) * (isWolf ? 0.42 : 0.18);
      bodyGroup.position.y = (isWolf ? 0.48 : 0.62) + Math.abs(Math.sin(phase)) * 0.04;
      headGroup.rotation.x = Math.sin(phase * 2) * 0.04;
    },
  };
}

function createModelForKind(kind: CharacterModelKind): RiggedModel {
  switch (kind) {
    case 'survivor':
      return buildHumanoidSurvivor();
    case 'ally':
      return buildAllyRanger();
    default:
      return buildQuadrupedBeast(kind);
  }
}

function disposeGroup(group: THREE.Object3D) {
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

export function getCharacterSpriteBank3D(): CharacterSpriteBank3D | null {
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
    renderer.setSize(CELL_SIZE, CELL_SIZE, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    // Studio IBL reflections for steel blades, brass buckles & armor
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Arctic sunlight + warm campfire bounce light + sky/snow hemisphere
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x334155, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfdba74, 0.85);
    rimLight.position.set(-4.5, 2.5, -3.5);
    scene.add(rimLight);

    // 3/4 isometric perspective camera matching the 2.5D game world angle
    const camera = new THREE.PerspectiveCamera(29, 1, 0.5, 30);
    camera.position.set(0, 4.35, 5.15);
    camera.lookAt(0, 0.72, 0);

    const kinds: CharacterModelKind[] = [
      'survivor',
      'ally',
      'wolf',
      'bear',
      'armored',
      'alpha',
    ];

    const bank = {} as CharacterSpriteBank3D;

    for (const kind of kinds) {
      const sheetCanvas = document.createElement('canvas');
      sheetCanvas.width = DIRS * CELL_SIZE;
      sheetCanvas.height = FRAMES * CELL_SIZE;
      const sCtx = sheetCanvas.getContext('2d');
      if (!sCtx) throw new Error('2D sheet canvas unavailable');

      const model = createModelForKind(kind);
      // Slight scale adjustments so bears/wolves fill frame cleanly
      if (kind === 'wolf') model.root.scale.setScalar(1.08);
      else if (kind === 'bear') model.root.scale.setScalar(0.96);
      else if (kind === 'armored') model.root.scale.setScalar(0.95);
      else if (kind === 'alpha') model.root.scale.setScalar(0.92);

      scene.add(model.root);

      for (let d = 0; d < DIRS; d++) {
        const theta = (d / DIRS) * Math.PI * 2;
        model.root.rotation.y = Math.PI / 2 - theta;
        for (let f = 0; f < FRAMES; f++) {
          const phase = (f / FRAMES) * Math.PI * 2;
          model.animate(phase);
          renderer.render(scene, camera);
          sCtx.drawImage(
            renderer.domElement,
            0,
            0,
            CELL_SIZE,
            CELL_SIZE,
            d * CELL_SIZE,
            f * CELL_SIZE,
            CELL_SIZE,
            CELL_SIZE
          );
        }
      }

      scene.remove(model.root);
      disposeGroup(model.root);

      bank[kind] = {
        canvas: sheetCanvas,
        cellSize: CELL_SIZE,
        dirs: DIRS,
        frames: FRAMES,
      };
    }

    envTex.dispose();
    const gl = renderer.getContext();
    renderer.dispose();
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    cachedBank = bank;
    return cachedBank;
  } catch (err) {
    console.warn('3D character sprite bake unavailable, falling back to 2D models:', err);
    initFailed = true;
    return null;
  }
}

export function drawCharacter3D(
  ctx: CanvasRenderingContext2D,
  sheet: CharacterSpriteSheet3D,
  angle: number,
  walkPhase: number,
  x: number,
  y: number,
  drawSize: number,
  flashWhite = false
): void {
  const norm = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const dirIdx = Math.round((norm / (Math.PI * 2)) * sheet.dirs) % sheet.dirs;
  const phaseNorm = ((walkPhase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const frameIdx = Math.floor((phaseNorm / (Math.PI * 2)) * sheet.frames) % sheet.frames;

  const sx = dirIdx * sheet.cellSize;
  const sy = frameIdx * sheet.cellSize;

  if (!flashWhite) {
    ctx.drawImage(
      sheet.canvas,
      sx,
      sy,
      sheet.cellSize,
      sheet.cellSize,
      x - drawSize / 2,
      y - drawSize * 0.62,
      drawSize,
      drawSize
    );
    return;
  }

  // Crisp white hit-flash silhouette using a reusable scratch canvas
  const scratch = getFlashScratch(sheet.cellSize);
  const fCtx = scratch.getContext('2d');
  if (!fCtx) return;
  fCtx.clearRect(0, 0, sheet.cellSize, sheet.cellSize);
  fCtx.globalCompositeOperation = 'source-over';
  fCtx.drawImage(
    sheet.canvas,
    sx,
    sy,
    sheet.cellSize,
    sheet.cellSize,
    0,
    0,
    sheet.cellSize,
    sheet.cellSize
  );
  fCtx.globalCompositeOperation = 'source-atop';
  fCtx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  fCtx.fillRect(0, 0, sheet.cellSize, sheet.cellSize);
  fCtx.globalCompositeOperation = 'source-over';

  ctx.drawImage(
    scratch,
    0,
    0,
    sheet.cellSize,
    sheet.cellSize,
    x - drawSize / 2,
    y - drawSize * 0.62,
    drawSize,
    drawSize
  );
}

let flashScratchCanvas: HTMLCanvasElement | null = null;
function getFlashScratch(size: number): HTMLCanvasElement {
  if (!flashScratchCanvas) {
    flashScratchCanvas = document.createElement('canvas');
    flashScratchCanvas.width = size;
    flashScratchCanvas.height = size;
  }
  return flashScratchCanvas;
}
