import React, { useEffect, useRef } from 'react';
import { sound } from '../utils/sound';
import {
  CharacterSpriteBank3D,
  drawCharacter3D,
  getCharacterSpriteBank3D,
} from '../utils/characterModels3d';
import {
  drawStructure3D,
  getStructureSpriteBank3D,
  StructureSpriteBank3D,
} from '../utils/structureModels3d';
import {
  CAMP_UPGRADE_CONFIGS,
  CampUpgradeConfig,
  CampUpgrades,
  getRequiredOstQuestions,
  getUpgradeCost,
} from '../data/campUpgrades';

export type { CampUpgrades };

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  warmth: number;
  meat: number;
  wood: number;
  gold: number;
  score: number;
  axesCount: number;
  killsInWave: number;
  waveGoal: number;
  wave: number;
  upgrades: CampUpgrades;
  padQuestionsDone: Record<keyof CampUpgrades, number>;
  activeCratePresent: boolean;
}

export interface UpgradeRequest {
  padKey: keyof CampUpgrades;
  label: string;
  currentLevel: number;
  nextLevel: number;
  meatCost: number;
  woodCost: number;
  solvedCount: number;
  requiredCount: number;
}

export interface PendingRewardEffect {
  id: number;
  type: 'CORRECT_BOOST' | 'WRONG_PENALTY' | 'TIMER_BOOST' | 'UPGRADE_STEP' | 'UPGRADE_COMPLETE';
  bonusAxes?: number;
  bonusMeat?: number;
  bonusWood?: number;
  bonusScore?: number;
  padKey?: keyof CampUpgrades;
  padLabel?: string;
  meatCost?: number;
  woodCost?: number;
  solvedCount?: number;
}

interface GameCanvasProps {
  paused: boolean;
  wave: number;
  pendingReward: PendingRewardEffect | null;
  onConsumeReward: () => void;
  onTriggerQuestion: (reason: 'crate' | 'wave_boss') => void;
  onRequestUpgrade: (req: UpgradeRequest) => void;
  onHudUpdate: (hud: HudSnapshot) => void;
  onGameOver: (stats: {
    kills: number;
    wave: number;
    meatCollected: number;
    woodCollected: number;
    score: number;
  }) => void;
  forceSpawnCrateSignal: number;
}

interface Enemy {
  id: number;
  kind: 'wolf' | 'bear' | 'armored' | 'alpha';
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  speed: number;
  radius: number;
  damage: number;
  hitFlash: number;
  hitCooldown: number;
  stridePhase: number;
}

interface HarvestTree {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  scale: number;
  tint: number;
  shakeTimer: number;
  hitCooldown: number;
  cutDown: boolean;
  regrowTimer: number;
  ringTier: number;
}

interface ResourceDrop {
  id: number;
  kind: 'meat' | 'wood';
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  bobPhase: number;
  age: number;
}

interface SupplyCrate {
  id: number;
  x: number;
  y: number;
  bobPhase: number;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  life: number;
  fromAlly?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface UpgradePad {
  cfg: CampUpgradeConfig;
  key: keyof CampUpgrades;
  label: string;
  x: number;
  y: number;
  maxLevel: number;
}

const WORLD_W = 3500;
const WORLD_H = 2760;
const CAMP_X = 1750;
const CAMP_Y = 1380;

function getTerritoryRadius(territoryLevel: number): number {
  return 590 + (territoryLevel - 1) * 130;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  paused,
  wave,
  pendingReward,
  onConsumeReward,
  onTriggerQuestion,
  onRequestUpgrade,
  onHudUpdate,
  onGameOver,
  forceSpawnCrateSignal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const waveRef = useRef(wave);
  waveRef.current = wave;

  const callbacksRef = useRef({
    onTriggerQuestion,
    onRequestUpgrade,
    onHudUpdate,
    onGameOver,
    onConsumeReward,
  });
  callbacksRef.current = {
    onTriggerQuestion,
    onRequestUpgrade,
    onHudUpdate,
    onGameOver,
    onConsumeReward,
  };

  const simRef = useRef({
    player: {
      x: CAMP_X + 90,
      y: CAMP_Y + 70,
      vx: 0,
      vy: 0,
      hp: 100,
      maxHp: 100,
      warmth: 100,
      meat: 14,
      wood: 10,
      gold: 0,
      score: 0,
      facing: 0,
      walkPhase: 0,
      swingTimer: 0,
      handAxeCooldown: 0,
      invulnTimer: 0,
      axeAngle: 0,
      bonusAxes: 0,
    },
    upgrades: {
      axeLevel: 1,
      furnaceLevel: 1,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 1,
      marketLevel: 1,
    } as CampUpgrades,
    ally: {
      x: CAMP_X - 128,
      y: CAMP_Y,
      angle: Math.PI,
      facing: 0,
      walkPhase: 0,
      cooldown: 0,
    },
    towerCooldown: 0,
    towerOrbY: CAMP_Y - 242,
    sellCooldown: 0,
    sellTextCooldown: 0,
    buyWoodCooldown: 0,
    footprintTimer: 0,
    enemies: [] as Enemy[],
    trees: [] as HarvestTree[],
    drops: [] as ResourceDrop[],
    crates: [] as SupplyCrate[],
    projectiles: [] as Projectile[],
    particles: [] as Particle[],
    texts: [] as FloatingText[],
    snowflakes: Array.from({ length: 130 }, () => ({
      x: Math.random() * WORLD_W,
      y: Math.random() * WORLD_H,
      r: 1.4 + Math.random() * 2.5,
      vx: -20 - Math.random() * 24,
      vy: 28 + Math.random() * 34,
      alpha: 0.3 + Math.random() * 0.5,
    })),
    nextId: 1,
    spawnTimer: 0.9,
    crateTimer: 12,
    killsInWave: 0,
    totalKills: 0,
    totalMeat: 0,
    totalWood: 0,
    bossSpawnedForWave: 0,
    lastSeenWave: 1,
    waveGoal: 10,
    padProgress: {
      axeLevel: 0,
      furnaceLevel: 0,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 0,
      marketLevel: 0,
    } as Record<keyof CampUpgrades, number>,
    padQuestionsDone: {
      axeLevel: 0,
      furnaceLevel: 0,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 0,
      marketLevel: 0,
    } as Record<keyof CampUpgrades, number>,
    padNeedsExit: {
      axeLevel: false,
      furnaceLevel: false,
      towerLevel: false,
      allyLevel: false,
      territoryLevel: false,
      marketLevel: false,
    } as Record<keyof CampUpgrades, boolean>,
    padCooldown: {
      axeLevel: 0,
      furnaceLevel: 0,
      towerLevel: 0,
      allyLevel: 0,
      territoryLevel: 0,
      marketLevel: 0,
    } as Record<keyof CampUpgrades, number>,
    hudSyncTimer: 0,
    gameOverTriggered: false,
    keys: new Set<string>(),
    joystick: {
      active: false,
      originX: 0,
      originY: 0,
      currX: 0,
      currY: 0,
    },
  });

  // Populate multi-ring choppable snow-pine forest around camp
  useEffect(() => {
    const sim = simRef.current;
    if (sim.trees.length > 0) return;
    const trees: HarvestTree[] = [];

    // Ring 1..6 concentric forest groves strictly outside the Lv.1 palisade courtyard
    const rings = [
      { tier: 1, rMin: 565, rMax: 635, count: 32 },
      { tier: 2, rMin: 660, rMax: 795, count: 38 },
      { tier: 3, rMin: 820, rMax: 965, count: 44 },
      { tier: 4, rMin: 990, rMax: 1150, count: 50 },
      { tier: 5, rMin: 1175, rMax: 1350, count: 56 },
      { tier: 6, rMin: 1375, rMax: 1545, count: 60 },
    ];

    for (const ring of rings) {
      for (let i = 0; i < ring.count; i++) {
        const ang = (Math.PI * 2 * i) / ring.count + (Math.random() * 0.16 - 0.08);
        const rad = ring.rMin + Math.random() * (ring.rMax - ring.rMin);
        const x = Math.max(70, Math.min(WORLD_W - 70, CAMP_X + Math.cos(ang) * rad));
        const y = Math.max(70, Math.min(WORLD_H - 70, CAMP_Y + Math.sin(ang) * rad * 0.78));
        // Keep the entire Lv.1 palisade footprint + buffer clear of trees
        if (Math.hypot(x - CAMP_X, (y - CAMP_Y) / 0.78) < 560) continue;
        if (Math.abs(x - CAMP_X) < 405 && y > CAMP_Y - 325 && y < CAMP_Y + 355) continue;
        trees.push({
          id: sim.nextId++,
          x,
          y,
          hp: 45 + ring.tier * 12,
          maxHp: 45 + ring.tier * 12,
          scale: 0.92 + Math.random() * 0.34,
          tint: Math.random(),
          shakeTimer: 0,
          hitCooldown: 0,
          cutDown: false,
          regrowTimer: 0,
          ringTier: ring.tier,
        });
      }
    }

    trees.sort((a, b) => a.y - b.y);
    sim.trees = trees;
  }, []);

  // Manual OST crate drop
  useEffect(() => {
    if (forceSpawnCrateSignal === 0) return;
    const sim = simRef.current;
    if (sim.crates.length === 0) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 140;
      const cx = Math.max(120, Math.min(WORLD_W - 120, sim.player.x + Math.cos(ang) * dist));
      const cy = Math.max(120, Math.min(WORLD_H - 120, sim.player.y + Math.sin(ang) * dist));
      sim.crates.push({
        id: sim.nextId++,
        x: cx,
        y: cy,
        bobPhase: 0,
      });
      sim.texts.push({
        x: sim.player.x,
        y: sim.player.y - 48,
        text: 'OST Supply Crate Dropped!',
        color: '#38bdf8',
        life: 1.4,
      });
    }
  }, [forceSpawnCrateSignal]);

  // Apply OST Question reward/penalty
  useEffect(() => {
    if (!pendingReward) return;
    const sim = simRef.current;
    const p = sim.player;

    if (pendingReward.type === 'CORRECT_BOOST') {
      const addAxes = pendingReward.bonusAxes ?? 1;
      const addMeat = pendingReward.bonusMeat ?? 16;
      const addWood = pendingReward.bonusWood ?? 12;
      const addScore = pendingReward.bonusScore ?? 250;

      p.bonusAxes = Math.min(10, p.bonusAxes + addAxes);
      p.meat += addMeat;
      p.wood += addWood;
      p.score += addScore;
      p.warmth = 100;
      p.hp = Math.min(p.maxHp, p.hp + 40);
      sim.totalMeat += addMeat;
      sim.totalWood += addWood;

      // Blizzard clear shockwave
      sim.enemies.forEach((e) => {
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 420) {
          e.hp -= 65;
          e.hitFlash = 0.25;
          e.x += (dx / dist) * 70;
          e.y += (dy / dist) * 70;
        }
      });

      for (let i = 0; i < 32; i++) {
        const ang = (Math.PI * 2 * i) / 32;
        sim.particles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(ang) * (150 + Math.random() * 130),
          vy: Math.sin(ang) * (150 + Math.random() * 130),
          life: 0.7,
          maxLife: 0.7,
          color: i % 2 === 0 ? '#38bdf8' : '#fbbf24',
          size: 4.5,
        });
      }
      sim.texts.push({
        x: p.x,
        y: p.y - 54,
        text: `+${addAxes} Axe · +${addMeat} Meat · +${addWood} Wood · +${addScore} pts`,
        color: '#fde047',
        life: 2.2,
      });
    } else if (pendingReward.type === 'TIMER_BOOST') {
      const addMeat = pendingReward.bonusMeat ?? 10;
      const addWood = pendingReward.bonusWood ?? 8;
      const addScore = pendingReward.bonusScore ?? 200;
      p.meat += addMeat;
      p.wood += addWood;
      p.score += addScore;
      p.warmth = Math.min(100, p.warmth + 25);
      sim.totalMeat += addMeat;
      sim.totalWood += addWood;
      sim.texts.push({
        x: p.x,
        y: p.y - 46,
        text: `Blizzard Check! +${addMeat}M · +${addWood}W · +${addScore} pts`,
        color: '#38bdf8',
        life: 1.8,
      });
    } else if (pendingReward.type === 'UPGRADE_STEP' && pendingReward.padKey) {
      sim.padQuestionsDone[pendingReward.padKey] = pendingReward.solvedCount ?? 1;
      sim.padNeedsExit[pendingReward.padKey] = true;
      sim.padCooldown[pendingReward.padKey] = 1.25;
      sim.texts.push({
        x: p.x,
        y: p.y - 44,
        text: `${pendingReward.padLabel || 'Upgrade'} Progress Saved!`,
        color: '#38bdf8',
        life: 1.3,
      });
    } else if (pendingReward.type === 'UPGRADE_COMPLETE' && pendingReward.padKey) {
      const key = pendingReward.padKey;
      const meatCost = pendingReward.meatCost ?? 0;
      const woodCost = pendingReward.woodCost ?? 0;
      p.meat = Math.max(0, p.meat - meatCost);
      p.wood = Math.max(0, p.wood - woodCost);
      p.score += pendingReward.bonusScore ?? 150;
      sim.padQuestionsDone[key] = 0;
      sim.padNeedsExit[key] = true;
      sim.padCooldown[key] = 1.25;
      const nextLvl = sim.upgrades[key] + 1;
      sim.upgrades[key] = nextLvl;

      if (key === 'furnaceLevel') {
        p.maxHp += 30;
        p.hp = Math.min(p.maxHp, p.hp + 45);
      }
      if (key === 'territoryLevel') {
        sound.playExpand();
        sim.texts.push({
          x: p.x,
          y: p.y - 48,
          text: `Territory Expanded! Zone ${nextLvl}`,
          color: '#38bdf8',
          life: 2.0,
        });
        if (sim.crates.length === 0) {
          const newR = getTerritoryRadius(nextLvl) - 110;
          const ang = Math.random() * Math.PI * 2;
          sim.crates.push({
            id: sim.nextId++,
            x: CAMP_X + Math.cos(ang) * newR,
            y: CAMP_Y + Math.sin(ang) * newR * 0.78,
            bobPhase: 0,
          });
        }
      } else {
        sound.playUpgrade();
        sim.texts.push({
          x: p.x,
          y: p.y - 44,
          text: `${pendingReward.padLabel || 'Structure'} Lv.${nextLvl}!`,
          color: '#fde047',
          life: 1.7,
        });
      }

      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18;
        sim.particles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(ang) * 115,
          vy: Math.sin(ang) * 115,
          life: 0.5,
          maxLife: 0.5,
          color: key === 'territoryLevel' ? '#38bdf8' : '#fbbf24',
          size: 4,
        });
      }
    } else if (pendingReward.type === 'WRONG_PENALTY') {
      p.warmth = Math.max(18, p.warmth - 16);
      p.hp = Math.max(12, p.hp - 10);
      sim.texts.push({
        x: p.x,
        y: p.y - 45,
        text: 'Frostbite! -16% Warmth',
        color: '#fb7185',
        life: 1.5,
      });
    }

    callbacksRef.current.onConsumeReward();
  }, [pendingReward]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sim = simRef.current;
    const bank3d: CharacterSpriteBank3D | null = getCharacterSpriteBank3D();
    const structBank3d: StructureSpriteBank3D | null = getStructureSpriteBank3D();

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        sim.keys.add(k);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      sim.keys.delete(e.key.toLowerCase());
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      sim.joystick.active = true;
      sim.joystick.originX = e.clientX - rect.left;
      sim.joystick.originY = e.clientY - rect.top;
      sim.joystick.currX = sim.joystick.originX;
      sim.joystick.currY = sim.joystick.originY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!sim.joystick.active) return;
      const rect = canvas.getBoundingClientRect();
      sim.joystick.currX = e.clientX - rect.left;
      sim.joystick.currY = e.clientY - rect.top;
    };
    const onPointerUp = () => {
      sim.joystick.active = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const pads: UpgradePad[] = CAMP_UPGRADE_CONFIGS.map((cfg) => ({
      cfg,
      key: cfg.key,
      label: cfg.label,
      x: CAMP_X + cfg.xOffset,
      y: CAMP_Y + cfg.yOffset,
      maxLevel: cfg.maxLevel,
    }));

    const getPadCost = (pad: UpgradePad) => getUpgradeCost(pad.cfg, sim.upgrades[pad.key]);

    const getRequiredQuestions = (currentLvl: number) => getRequiredOstQuestions(currentLvl);

    const spawnEnemy = (forceAlpha = false) => {
      const w = waveRef.current;
      const territoryR = getTerritoryRadius(sim.upgrades.territoryLevel);
      const spawnDist = territoryR + 75;
      const ang = Math.random() * Math.PI * 2;
      const x = Math.max(65, Math.min(WORLD_W - 65, CAMP_X + Math.cos(ang) * spawnDist));
      const y = Math.max(65, Math.min(WORLD_H - 65, CAMP_Y + Math.sin(ang) * spawnDist * 0.78));

      const roll = Math.random();
      const kind: Enemy['kind'] = forceAlpha
        ? 'alpha'
        : w >= 3 && roll < 0.22
        ? 'armored'
        : roll < 0.48
        ? 'wolf'
        : 'bear';

      const hpScale = 1 + (w - 1) * 0.22;
      const baseHp = kind === 'alpha' ? 210 : kind === 'armored' ? 105 : kind === 'bear' ? 60 : 30;
      const maxHp = Math.round(baseHp * hpScale);

      sim.enemies.push({
        id: sim.nextId++,
        kind,
        x,
        y,
        vx: 0,
        vy: 0,
        hp: maxHp,
        maxHp,
        speed: kind === 'wolf' ? 114 : kind === 'alpha' ? 74 : kind === 'armored' ? 74 : 82,
        radius: kind === 'alpha' ? 32 : kind === 'armored' ? 25 : kind === 'bear' ? 21 : 15,
        damage: kind === 'alpha' ? 16 : kind === 'armored' ? 13 : kind === 'bear' ? 10 : 6,
        hitFlash: 0,
        hitCooldown: 0,
        stridePhase: Math.random() * Math.PI * 2,
      });
    };

    let lastTime = performance.now();
    let rafId = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
    };

    const update = (dt: number) => {
      const p = sim.player;
      const w = waveRef.current;
      sim.waveGoal = 8 + w * 2;

      for (const s of sim.snowflakes) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 0) s.x = WORLD_W;
        if (s.y > WORLD_H) {
          s.y = 0;
          s.x = Math.random() * WORLD_W;
        }
      }

      if (pausedRef.current || sim.gameOverTriggered) return;

      // Player movement
      let mx = 0;
      let my = 0;
      if (sim.keys.has('w') || sim.keys.has('arrowup')) my -= 1;
      if (sim.keys.has('s') || sim.keys.has('arrowdown')) my += 1;
      if (sim.keys.has('a') || sim.keys.has('arrowleft')) mx -= 1;
      if (sim.keys.has('d') || sim.keys.has('arrowright')) mx += 1;

      if (sim.joystick.active) {
        const jdx = sim.joystick.currX - sim.joystick.originX;
        const jdy = sim.joystick.currY - sim.joystick.originY;
        const jlen = Math.hypot(jdx, jdy);
        if (jlen > 6) {
          mx = jdx / Math.max(jlen, 42);
          my = jdy / Math.max(jlen, 42);
        }
      }

      const mLen = Math.hypot(mx, my);
      const moveSpeed = 245;
      if (mLen > 0.05) {
        const nx = mx / Math.max(1, mLen);
        const ny = my / Math.max(1, mLen);
        p.vx = nx * moveSpeed;
        p.vy = ny * moveSpeed;
        p.facing = Math.atan2(ny, nx);
        p.walkPhase += dt * 11;
        sim.footprintTimer -= dt;
        if (sim.footprintTimer <= 0) {
          sim.footprintTimer = 0.14;
          sim.particles.push({
            x: p.x + (Math.random() * 10 - 5),
            y: p.y + 13,
            vx: -nx * 14,
            vy: -ny * 14,
            life: 0.35,
            maxLife: 0.35,
            color: 'rgba(226, 240, 250, 0.85)',
            size: 3.2,
          });
        }
      } else {
        p.vx *= 0.78;
        p.vy *= 0.78;
        if (Math.hypot(p.vx, p.vy) < 12) {
          p.walkPhase = 0;
        }
      }

      // Clamp player within current expanded Territory Radius!
      const territoryR = getTerritoryRadius(sim.upgrades.territoryLevel);
      let nextX = p.x + p.vx * dt;
      let nextY = p.y + p.vy * dt;
      const dxCamp = nextX - CAMP_X;
      const dyCamp = (nextY - CAMP_Y) / 0.78;
      const distCamp = Math.hypot(dxCamp, dyCamp);
      if (distCamp > territoryR - 22) {
        const scale = (territoryR - 22) / distCamp;
        nextX = CAMP_X + dxCamp * scale;
        nextY = CAMP_Y + dyCamp * scale * 0.78;
      }
      p.x = Math.max(60, Math.min(WORLD_W - 60, nextX));
      p.y = Math.max(60, Math.min(WORLD_H - 60, nextY));

      if (p.invulnTimer > 0) p.invulnTimer -= dt;
      if (p.swingTimer > 0) p.swingTimer -= dt;
      if (p.handAxeCooldown > 0) p.handAxeCooldown -= dt;

      // Campfire warmth & healing
      const warmthRadius = 220 + (sim.upgrades.furnaceLevel - 1) * 52;
      const distToFire = Math.hypot(p.x - CAMP_X, p.y - CAMP_Y);
      if (distToFire <= warmthRadius) {
        p.warmth = Math.min(100, p.warmth + dt * (24 + sim.upgrades.furnaceLevel * 6));
        p.hp = Math.min(p.maxHp, p.hp + dt * (8 + sim.upgrades.furnaceLevel * 3));
      } else {
        p.warmth = Math.max(0, p.warmth - dt * 1.45);
        if (p.warmth <= 0) {
          p.hp -= dt * 3.2;
        }
      }

      // Orbiting axe parameters
      const totalAxes = Math.min(16, 4 + (sim.upgrades.axeLevel - 1) + p.bonusAxes);
      const axeOrbitRadius = 78 + Math.min(36, (sim.upgrades.axeLevel - 1) * 5.5);
      const spinSpeed = 3.35 + (sim.upgrades.axeLevel - 1) * 0.28;
      const axeDamage = 26 + (sim.upgrades.axeLevel - 1) * 11;
      p.axeAngle += dt * spinSpeed;

      // Tree chopping & regrow
      for (const tree of sim.trees) {
        if (tree.shakeTimer > 0) tree.shakeTimer -= dt;
        if (tree.hitCooldown > 0) tree.hitCooldown -= dt;

        if (tree.cutDown) {
          tree.regrowTimer -= dt;
          if (tree.regrowTimer <= 0) {
            tree.cutDown = false;
            tree.hp = tree.maxHp;
          }
          continue;
        }

        // Only trees inside or right along the current expanded territory edge can be chopped
        const treeDist = Math.hypot(tree.x - CAMP_X, (tree.y - CAMP_Y) / 0.78);
        if (treeDist > territoryR + 38) continue;

        if (tree.hitCooldown <= 0) {
          let chopped = false;
          // Check orbiting axes hitting the tree OR survivor standing close with hand axe
          const dPlayerTree = Math.hypot(p.x - tree.x, p.y - tree.y);
          if (dPlayerTree < 52) {
            chopped = true;
            p.swingTimer = 0.28;
          } else {
            for (let a = 0; a < totalAxes; a++) {
              const theta = p.axeAngle + (Math.PI * 2 * a) / totalAxes;
              const ax = p.x + Math.cos(theta) * axeOrbitRadius;
              const ay = p.y + Math.sin(theta) * axeOrbitRadius;
              if (Math.hypot(tree.x - ax, tree.y - ay) < 28) {
                chopped = true;
                break;
              }
            }
          }

          if (chopped) {
            const chopDmg = 18 + (sim.upgrades.axeLevel - 1) * 6;
            tree.hp -= chopDmg;
            tree.hitCooldown = 0.34;
            tree.shakeTimer = 0.18;
            sound.playChop();

            for (let k = 0; k < 4; k++) {
              sim.particles.push({
                x: tree.x + (Math.random() * 14 - 7),
                y: tree.y - 12,
                vx: (Math.random() - 0.5) * 110,
                vy: -40 - Math.random() * 80,
                life: 0.35,
                maxLife: 0.35,
                color: k % 2 === 0 ? '#a16207' : '#e0f2fe',
                size: 3,
              });
            }

            if (tree.hp <= 0) {
              tree.cutDown = true;
              tree.regrowTimer = 18; // Sapling regrows after 18s
              const forgeBonusLogs = sim.upgrades.axeLevel >= 6 ? 2 : sim.upgrades.axeLevel >= 3 ? 1 : 0;
              const logs = 2 + Math.floor(tree.ringTier * 0.6) + forgeBonusLogs;
              for (let d = 0; d < logs; d++) {
                sim.drops.push({
                  id: sim.nextId++,
                  kind: 'wood',
                  x: tree.x + (Math.random() * 26 - 13),
                  y: tree.y + (Math.random() * 20 - 10),
                  vx: (Math.random() - 0.5) * 90,
                  vy: (Math.random() - 0.5) * 90,
                  value: 2,
                  bobPhase: Math.random() * Math.PI * 2,
                  age: 0,
                });
              }
              sim.texts.push({
                x: tree.x,
                y: tree.y - 36,
                text: `+${logs * 2} Wood`,
                color: '#fde68a',
                life: 0.9,
              });
            }
          }
        }
      }

      // Camp upgrade pads interaction (Materials + Required OST Questions, with exit lock)
      for (const pad of pads) {
        if (sim.padCooldown[pad.key] > 0) {
          sim.padCooldown[pad.key] = Math.max(0, sim.padCooldown[pad.key] - dt);
        }
        const lvl = sim.upgrades[pad.key];
        const cost = getPadCost(pad);
        const reqQs = getRequiredQuestions(lvl);
        const doneQs = sim.padQuestionsDone[pad.key] || 0;
        const d = Math.hypot(p.x - pad.x, p.y - pad.y);

        // Must step outside the bubble (d > 62) before the pad can arm again
        if (d > 62) {
          sim.padNeedsExit[pad.key] = false;
        }

        const readyToArm = !sim.padNeedsExit[pad.key] && sim.padCooldown[pad.key] <= 0;
        if (d < 44 && readyToArm && lvl < pad.maxLevel && p.meat >= cost.meat && p.wood >= cost.wood) {
          sim.padProgress[pad.key] += dt * 2.2;
          if (sim.padProgress[pad.key] >= 1) {
            sim.padProgress[pad.key] = 0;
            sim.padNeedsExit[pad.key] = true;
            sim.padCooldown[pad.key] = 1.25;
            sound.playUpgrade();
            callbacksRef.current.onRequestUpgrade({
              padKey: pad.key,
              label: pad.label,
              currentLevel: lvl,
              nextLevel: lvl + 1,
              meatCost: cost.meat,
              woodCost: cost.wood,
              solvedCount: doneQs,
              requiredCount: reqQs,
            });
          }
        } else {
          sim.padProgress[pad.key] = Math.max(0, sim.padProgress[pad.key] - dt * 2.5);
        }
      }

      // Meat Market Stall (Sell Meat -> Gold + Score, scales with marketLevel) & Timber Trader (Gold -> Wood)
      const marketLvl = sim.upgrades.marketLevel;
      const goldPerMeat = 5 + (marketLvl - 1) * 3;
      const scorePerMeat = 30 + (marketLvl - 1) * 18;
      const maxSellBatch = 1 + Math.floor(marketLvl / 2);
      const woodPerTenGold = 8 + (marketLvl - 1) * 2;

      const marketX = CAMP_X - 82;
      const marketY = CAMP_Y + 148;
      if (sim.sellCooldown > 0) sim.sellCooldown -= dt;
      if (sim.sellTextCooldown > 0) sim.sellTextCooldown -= dt;
      if (Math.hypot(p.x - marketX, p.y - marketY) < 48 && p.meat > 0 && sim.sellCooldown <= 0) {
        const sellAmt = Math.min(p.meat, p.meat >= 10 ? maxSellBatch : 1);
        const goldGain = sellAmt * goldPerMeat;
        const scoreGain = sellAmt * scorePerMeat;
        p.meat -= sellAmt;
        p.gold += goldGain;
        p.score += scoreGain;
        if (marketLvl >= 3) {
          p.hp = Math.min(p.maxHp, p.hp + Math.floor((marketLvl - 1) / 2));
          p.warmth = Math.min(100, p.warmth + Math.min(4, marketLvl - 1));
        }
        sim.sellCooldown = Math.max(0.11, 0.17 - (marketLvl - 1) * 0.01);
        sound.playPickup();
        for (let k = 0; k < 3; k++) {
          sim.particles.push({
            x: p.x + (marketX - p.x) * 0.45 + (Math.random() * 10 - 5),
            y: p.y + (marketY - p.y) * 0.45 - 8,
            vx: (marketX - p.x) * 2.2 + (Math.random() - 0.5) * 35,
            vy: -35 - Math.random() * 35,
            life: 0.35,
            maxLife: 0.35,
            color: k === 0 ? '#facc15' : '#ef4444',
            size: 3.5,
          });
        }
        if (sim.sellTextCooldown <= 0) {
          sim.sellTextCooldown = 0.28;
          sim.texts.push({
            x: marketX,
            y: marketY - 46,
            text: `+${goldGain} Gold · +${scoreGain} pts`,
            color: '#fde047',
            life: 0.85,
          });
        }
      }

      const traderX = CAMP_X + 82;
      const traderY = CAMP_Y + 148;
      if (sim.buyWoodCooldown > 0) sim.buyWoodCooldown -= dt;
      if (Math.hypot(p.x - traderX, p.y - traderY) < 48 && p.gold >= 10 && sim.buyWoodCooldown <= 0) {
        p.gold -= 10;
        p.wood += woodPerTenGold;
        sim.totalWood += woodPerTenGold;
        sim.buyWoodCooldown = 0.26;
        sound.playChop();
        sim.texts.push({
          x: traderX,
          y: traderY - 46,
          text: `+${woodPerTenGold} Wood (-10G)`,
          color: '#fde68a',
          life: 0.85,
        });
      }

      // Automated Watchtower bolts
      if (sim.upgrades.towerLevel > 0 && sim.enemies.length > 0) {
        sim.towerCooldown -= dt;
        if (sim.towerCooldown <= 0) {
          let nearest: Enemy | null = null;
          let bestDist = 480 + sim.upgrades.towerLevel * 55;
          for (const e of sim.enemies) {
            const d = Math.hypot(e.x - CAMP_X, e.y - CAMP_Y);
            if (d < bestDist) {
              bestDist = d;
              nearest = e;
            }
          }
          if (nearest) {
            const tx = CAMP_X + 205;
            const ty = structBank3d
              ? sim.towerOrbY
              : CAMP_Y - 182 + 4 - (44 + sim.upgrades.towerLevel * 7) - 12;
            const ang = Math.atan2(nearest.y - ty, nearest.x - tx);
            sim.projectiles.push({
              x: tx,
              y: ty,
              vx: Math.cos(ang) * 460,
              vy: Math.sin(ang) * 460,
              damage: 20 + sim.upgrades.towerLevel * 10,
              life: 1.35,
            });
            sim.towerCooldown = Math.max(0.32, 1.0 - sim.upgrades.towerLevel * 0.13);
          }
        }
      }

      // Camp Ally Hunter patrol & throws (clean courtyard orbit avoiding center structures)
      if (sim.upgrades.allyLevel > 0) {
        sim.ally.angle += dt * 1.1;
        sim.ally.walkPhase += dt * 9;
        const patrolRx = 128 + (sim.upgrades.allyLevel - 1) * 6;
        const patrolRy = 102 + (sim.upgrades.allyLevel - 1) * 4;
        const targetX = CAMP_X + Math.cos(sim.ally.angle) * patrolRx;
        const targetY = CAMP_Y + Math.sin(sim.ally.angle) * patrolRy;
        const moveDx = targetX - sim.ally.x;
        const moveDy = targetY - sim.ally.y;
        sim.ally.x += moveDx * dt * 4;
        sim.ally.y += moveDy * dt * 4;
        sim.ally.facing = Math.atan2(moveDy, moveDx);
        sim.ally.cooldown -= dt;
        if (sim.enemies.length > 0) {
          let nearest: Enemy | null = null;
          let bestDist = 400;
          for (const e of sim.enemies) {
            const d = Math.hypot(e.x - sim.ally.x, e.y - sim.ally.y);
            if (d < bestDist) {
              bestDist = d;
              nearest = e;
            }
          }
          if (nearest) {
            const ang = Math.atan2(nearest.y - sim.ally.y, nearest.x - sim.ally.x);
            sim.ally.facing = ang;
            if (sim.ally.cooldown <= 0) {
              sim.projectiles.push({
                x: sim.ally.x,
                y: sim.ally.y,
                vx: Math.cos(ang) * 390,
                vy: Math.sin(ang) * 390,
                damage: 20 + sim.upgrades.allyLevel * 12,
                life: 1.1,
                fromAlly: true,
              });
              sim.ally.cooldown = Math.max(0.38, 1.0 - sim.upgrades.allyLevel * 0.14);
            }
          }
        }
      }

      // Spawn enemies around clearing perimeter (smoother Wave 1 curve)
      sim.spawnTimer -= dt;
      const maxConcurrent = Math.min(26, 7 + w * 2);
      if (sim.spawnTimer <= 0 && sim.enemies.length < maxConcurrent) {
        spawnEnemy(false);
        sim.spawnTimer = Math.max(0.48, 1.9 - (w - 1) * 0.13);
      }

      // Periodic OST Supply Crate drop inside current territory
      sim.crateTimer -= dt;
      if (sim.crateTimer <= 0 && sim.crates.length === 0) {
        sim.crateTimer = 17;
        const ang = Math.random() * Math.PI * 2;
        const r = 190 + Math.random() * Math.max(90, territoryR - 260);
        const cx = CAMP_X + Math.cos(ang) * r;
        const cy = CAMP_Y + Math.sin(ang) * r * 0.78;
        sim.crates.push({ id: sim.nextId++, x: cx, y: cy, bobPhase: 0 });
        sim.texts.push({ x: cx, y: cy - 35, text: 'OST Crate Dropped!', color: '#38bdf8', life: 1.6 });
      }

      // Projectiles
      for (let i = sim.projectiles.length - 1; i >= 0; i--) {
        const pr = sim.projectiles[i];
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.life -= dt;
        let hit = false;
        for (const e of sim.enemies) {
          if (Math.hypot(e.x - pr.x, e.y - pr.y) < e.radius + 7) {
            e.hp -= pr.damage;
            e.hitFlash = 0.14;
            sound.playHit();
            sim.texts.push({ x: e.x, y: e.y - 24, text: `-${pr.damage}`, color: '#e0f2fe', life: 0.65 });
            hit = true;
            break;
          }
        }
        if (hit || pr.life <= 0) {
          sim.projectiles.splice(i, 1);
        }
      }

      // Enemy AI & Orbiting Axe Combat
      for (let i = sim.enemies.length - 1; i >= 0; i--) {
        const e = sim.enemies[i];
        if (e.hitFlash > 0) e.hitFlash -= dt;
        if (e.hitCooldown > 0) e.hitCooldown -= dt;
        e.stridePhase += dt * (e.kind === 'wolf' ? 11 : 7.5);

        const dx = p.x - e.x;
        const dy = p.y - e.y;
        const dist = Math.hypot(dx, dy) || 1;
        e.vx = (dx / dist) * e.speed;
        e.vy = (dy / dist) * e.speed;
        e.x += e.vx * dt;
        e.y += e.vy * dt;

        if (e.hitCooldown <= 0) {
          let hitByAxe = false;
          for (let a = 0; a < totalAxes; a++) {
            const theta = p.axeAngle + (Math.PI * 2 * a) / totalAxes;
            const ax = p.x + Math.cos(theta) * axeOrbitRadius;
            const ay = p.y + Math.sin(theta) * axeOrbitRadius;
            if (Math.hypot(e.x - ax, e.y - ay) < e.radius + 18) {
              e.hp -= axeDamage;
              e.hitFlash = 0.16;
              e.hitCooldown = 0.2;
              e.x -= (dx / dist) * 20;
              e.y -= (dy / dist) * 20;
              p.swingTimer = 0.22;
              sound.playHit();
              sim.texts.push({
                x: e.x + (Math.random() * 14 - 7),
                y: e.y - 28,
                text: `${axeDamage}`,
                color: '#ffffff',
                life: 0.55,
              });
              for (let k = 0; k < 4; k++) {
                sim.particles.push({
                  x: ax,
                  y: ay,
                  vx: (Math.random() - 0.5) * 140,
                  vy: (Math.random() - 0.5) * 140,
                  life: 0.28,
                  maxLife: 0.28,
                  color: '#f8fafc',
                  size: 3,
                });
              }
              hitByAxe = true;
              break;
            }
          }

          // Close-range hand-axe slash if an enemy slips inside the orbiting ring
          if (!hitByAxe && dist < e.radius + 30 && p.handAxeCooldown <= 0) {
            const slashDmg = 18 + sim.upgrades.axeLevel * 5;
            e.hp -= slashDmg;
            e.hitFlash = 0.16;
            e.hitCooldown = 0.28;
            e.x -= (dx / dist) * 26;
            e.y -= (dy / dist) * 26;
            p.swingTimer = 0.3;
            p.handAxeCooldown = 0.45;
            sound.playHit();
            sim.texts.push({
              x: e.x,
              y: e.y - 28,
              text: `${slashDmg}!`,
              color: '#bae6fd',
              life: 0.55,
            });
          }
        }

        if (e.hp <= 0) {
          sound.playKill();
          sim.killsInWave += 1;
          sim.totalKills += 1;
          p.score += e.kind === 'alpha' ? 200 : e.kind === 'armored' ? 50 : 25;

          const drops = e.kind === 'alpha' ? 6 : e.kind === 'armored' ? 3 : e.kind === 'bear' ? 2 : 1;
          for (let d = 0; d < drops; d++) {
            sim.drops.push({
              id: sim.nextId++,
              kind: 'meat',
              x: e.x + (Math.random() * 26 - 13),
              y: e.y + (Math.random() * 26 - 13),
              vx: (Math.random() - 0.5) * 85,
              vy: (Math.random() - 0.5) * 85,
              value: e.kind === 'alpha' ? 4 : 2,
              bobPhase: Math.random() * Math.PI * 2,
              age: 0,
            });
          }
          if (e.kind === 'alpha') {
            for (let wd = 0; wd < 2; wd++) {
              sim.drops.push({
                id: sim.nextId++,
                kind: 'wood',
                x: e.x + (Math.random() * 26 - 13),
                y: e.y + (Math.random() * 26 - 13),
                vx: (Math.random() - 0.5) * 85,
                vy: (Math.random() - 0.5) * 85,
                value: 3,
                bobPhase: Math.random() * Math.PI * 2,
                age: 0,
              });
            }
          }
          for (let k = 0; k < 10; k++) {
            sim.particles.push({
              x: e.x,
              y: e.y,
              vx: (Math.random() - 0.5) * 160,
              vy: (Math.random() - 0.5) * 160,
              life: 0.45,
              maxLife: 0.45,
              color: k % 2 === 0 ? '#ef4444' : '#f1f5f9',
              size: 4,
            });
          }

          const wasAlpha = e.kind === 'alpha';
          sim.enemies.splice(i, 1);

          if (wasAlpha) {
            callbacksRef.current.onTriggerQuestion('wave_boss');
          } else if (sim.killsInWave >= sim.waveGoal && sim.bossSpawnedForWave !== w) {
            sim.bossSpawnedForWave = w;
            spawnEnemy(true);
            sim.texts.push({
              x: p.x,
              y: p.y - 60,
              text: `Wave ${w} Alpha Frost Bear!`,
              color: '#f97316',
              life: 2.0,
            });
          }
          continue;
        }

        if (dist < e.radius + 17 && p.invulnTimer <= 0) {
          p.hp -= e.damage;
          p.invulnTimer = 0.75;
          // Push beast slightly back so packs don't pin-lock the player
          e.x -= (dx / dist) * 24;
          e.y -= (dy / dist) * 24;
          sound.playHurt();
          sim.texts.push({ x: p.x, y: p.y - 34, text: `-${e.damage} HP`, color: '#fb7185', life: 0.8 });
          if (p.hp <= 0) {
            p.hp = 0;
            sim.gameOverTriggered = true;
            callbacksRef.current.onGameOver({
              kills: sim.totalKills,
              wave: w,
              meatCollected: sim.totalMeat,
              woodCollected: sim.totalWood,
              score: p.score,
            });
            return;
          }
        }
      }

      if (sim.lastSeenWave !== w) {
        sim.lastSeenWave = w;
        sim.killsInWave = 0;
      }

      // Meat & Wood drops magnetic pickup
      for (let i = sim.drops.length - 1; i >= 0; i--) {
        const d = sim.drops[i];
        d.age += dt;
        d.bobPhase += dt * 4;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.88;
        d.vy *= 0.88;

        const dx = p.x - d.x;
        const dy = p.y - d.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145 && d.age > 0.18) {
          d.x += (dx / (dist || 1)) * 360 * dt;
          d.y += (dy / (dist || 1)) * 360 * dt;
        }
        if (dist < 28) {
          if (d.kind === 'meat') {
            p.meat += d.value;
            sim.totalMeat += d.value;
            p.score += d.value * 4;
            sim.texts.push({ x: p.x, y: p.y - 32, text: `+${d.value} Meat`, color: '#fca5a5', life: 0.75 });
          } else {
            p.wood += d.value;
            sim.totalWood += d.value;
            p.score += d.value * 4;
            sim.texts.push({ x: p.x, y: p.y - 32, text: `+${d.value} Wood`, color: '#fde68a', life: 0.75 });
          }
          sound.playPickup();
          sim.drops.splice(i, 1);
        }
      }

      // OST Supply Crates pickup
      for (let i = sim.crates.length - 1; i >= 0; i--) {
        const c = sim.crates[i];
        c.bobPhase += dt * 3;
        if (Math.hypot(p.x - c.x, p.y - c.y) < 38) {
          sim.crates.splice(i, 1);
          sound.playUpgrade();
          callbacksRef.current.onTriggerQuestion('crate');
          break;
        }
      }

      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const pt = sim.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) sim.particles.splice(i, 1);
      }
      for (let i = sim.texts.length - 1; i >= 0; i--) {
        const t = sim.texts[i];
        t.y -= 26 * dt;
        t.life -= dt;
        if (t.life <= 0) sim.texts.splice(i, 1);
      }

      sim.hudSyncTimer -= dt;
      if (sim.hudSyncTimer <= 0) {
        sim.hudSyncTimer = 0.1;
        callbacksRef.current.onHudUpdate({
          hp: Math.ceil(p.hp),
          maxHp: p.maxHp,
          warmth: Math.round(p.warmth),
          meat: p.meat,
          wood: p.wood,
          gold: p.gold,
          score: p.score,
          axesCount: totalAxes,
          killsInWave: Math.min(sim.killsInWave, sim.waveGoal),
          waveGoal: sim.waveGoal,
          wave: w,
          upgrades: { ...sim.upgrades },
          padQuestionsDone: { ...sim.padQuestionsDone },
          activeCratePresent: sim.crates.length > 0,
        });
      }
    };

    const drawMeatSteak = (x: number, y: number, scale = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Soft ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.beginPath();
      ctx.ellipse(0, 6.5, 10.5, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bone handle with twin marrow knobs
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(-7.5, 2, 5.2, 2.7, -0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-11.2, 1.5, 2.2, 0, Math.PI * 2);
      ctx.arc(-9.8, 4.2, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Rich seared meat ham body
      const meatGrad = ctx.createRadialGradient(1, -2, 1, 2, 0, 10);
      meatGrad.addColorStop(0, '#ef4444');
      meatGrad.addColorStop(0.75, '#dc2626');
      meatGrad.addColorStop(1, '#991b1b');
      ctx.fillStyle = meatGrad;
      ctx.strokeStyle = '#fef2f2';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(2, 0, 9.2, 6.4, 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fat marbling + specular shine
      ctx.strokeStyle = 'rgba(254, 226, 226, 0.85)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(3.2, -0.5, 3.6, -0.8, 1.3);
      ctx.stroke();
      ctx.fillStyle = '#fecaca';
      ctx.beginPath();
      ctx.ellipse(1.5, -2.5, 2.8, 1.2, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawWoodLog = (x: number, y: number, scale = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Soft ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.2)';
      ctx.beginPath();
      ctx.ellipse(0, 6.5, 11, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Log bark body with warm gradient
      const logGrad = ctx.createLinearGradient(0, -5, 0, 5);
      logGrad.addColorStop(0, '#9a5b25');
      logGrad.addColorStop(0.55, '#784212');
      logGrad.addColorStop(1, '#451a03');
      ctx.fillStyle = logGrad;
      ctx.strokeStyle = '#2e1002';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-10, -4.5, 20, 9, 3.5);
      ctx.fill();
      ctx.stroke();

      // Bark grain ridges + snow fleck
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, -1.8);
      ctx.lineTo(2, -1.8);
      ctx.moveTo(-4, 1.8);
      ctx.lineTo(4, 1.8);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(-2, -4.2, 4.5, 1.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cut timber face with growth ring
      ctx.fillStyle = '#f59e0b';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(8.2, 0, 3, 4.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(8.2, 0, 1.6, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawGoldCoin = (x: number, y: number, scale = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const coinGrad = ctx.createRadialGradient(-2, -2, 1, 0, 0, 7);
      coinGrad.addColorStop(0, '#fef08a');
      coinGrad.addColorStop(0.6, '#facc15');
      coinGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = coinGrad;
      ctx.strokeStyle = '#854d0e';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 4.2, -0.7, 2.1);
      ctx.stroke();
      ctx.restore();
    };

    const drawHarvestTree = (t: HarvestTree, territoryR: number) => {
      const dist = Math.hypot(t.x - CAMP_X, (t.y - CAMP_Y) / 0.78);
      const locked = dist > territoryR + 38;
      ctx.save();
      const wobble = t.shakeTimer > 0 ? Math.sin(t.shakeTimer * 45) * 4 : 0;
      ctx.translate(t.x + wobble, t.y);
      ctx.scale(t.scale, t.scale);

      if (t.cutDown) {
        // Tree stump on the snow!
        ctx.fillStyle = 'rgba(30, 64, 90, 0.16)';
        ctx.beginPath();
        ctx.ellipse(0, 6, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (structBank3d) {
          drawStructure3D(ctx, structBank3d.tree_stump, 0, 8, 44);
        } else {
          ctx.fillStyle = '#784821';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(-8, -4, 16, 10, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.ellipse(0, -4, 8, 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        return;
      }

      if (locked) ctx.globalAlpha = 0.65;

      // Ground shadow
      ctx.fillStyle = 'rgba(30, 64, 90, 0.2)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      if (structBank3d) {
        const treeSprite = t.tint > 0.5 ? structBank3d.tree_1 : structBank3d.tree_2;
        drawStructure3D(ctx, treeSprite, 0, 14, 108);
      } else {
        // Trunk
        ctx.fillStyle = '#6d411c';
        ctx.fillRect(-5, 0, 10, 14);

        const bodyColor = t.tint > 0.5 ? '#4f8cad' : '#619ec0';
        const tiers = [
          { topY: -36, botY: 6, halfW: 25, snowY: -12 },
          { topY: -50, botY: -10, halfW: 20, snowY: -26 },
          { topY: -62, botY: -24, halfW: 14, snowY: -40 },
        ];
        for (const tier of tiers) {
          ctx.fillStyle = bodyColor;
          ctx.beginPath();
          ctx.moveTo(0, tier.topY);
          ctx.lineTo(-tier.halfW, tier.botY);
          ctx.lineTo(tier.halfW, tier.botY);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#eef8fc';
          ctx.beginPath();
          ctx.moveTo(0, tier.topY);
          ctx.lineTo(-tier.halfW * 0.62, tier.snowY);
          ctx.quadraticCurveTo(0, tier.snowY + 5, tier.halfW * 0.62, tier.snowY);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Damaged tree HP bar
      if (t.hp < t.maxHp) {
        const bw = 32;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-bw / 2 - 1, -72, bw + 2, 6);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-bw / 2, -71, bw * Math.max(0, t.hp / t.maxHp), 4);
      }

      ctx.restore();
    };

    const drawAxe = (x: number, y: number, rot: number, scale = 1, tier = 1) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(scale, scale);

      // Ash handle with leather grip & brass pommel
      ctx.fillStyle = '#8b5a2b';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(-2.4, -18, 4.8, 34, 2.2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#5c2d0c';
      ctx.fillRect(-2.4, 4, 4.8, 8);
      ctx.fillStyle = tier >= 5 ? '#facc15' : '#94a3b8';
      ctx.beginPath();
      ctx.roundRect(-3, 13, 6, 3.5, 1.5);
      ctx.fill();

      // Forged crescent frost-steel blade with metallic gradient
      const bladeGrad = ctx.createLinearGradient(-16, -18, -2, -2);
      if (tier >= 5) {
        bladeGrad.addColorStop(0, '#e0f2fe');
        bladeGrad.addColorStop(0.5, '#7dd3fc');
        bladeGrad.addColorStop(1, '#334155');
      } else {
        bladeGrad.addColorStop(0, '#f8fafc');
        bladeGrad.addColorStop(0.55, '#cbd5e1');
        bladeGrad.addColorStop(1, '#64748b');
      }
      ctx.fillStyle = bladeGrad;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-2, -16);
      ctx.quadraticCurveTo(-15.5, -20.5, -16.5, -5);
      ctx.quadraticCurveTo(-12, 0.5, -2, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Razor edge bevel glint
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-14.6, -14.5);
      ctx.quadraticCurveTo(-16.2, -9.5, -15, -4.8);
      ctx.stroke();

      // Brass socket collar
      ctx.fillStyle = tier >= 3 ? '#f59e0b' : '#475569';
      ctx.fillRect(-3.2, -13, 6.4, 5);
      ctx.restore();
    };

    const render = () => {
      resizeCanvas();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      const p = sim.player;
      const camX = Math.max(0, Math.min(WORLD_W - cw, p.x - cw / 2));
      const camY = Math.max(0, Math.min(WORLD_H - ch, p.y - ch / 2));

      ctx.fillStyle = '#cde2ee';
      ctx.fillRect(0, 0, cw, ch);

      ctx.save();
      ctx.translate(-camX, -camY);

      const territoryR = getTerritoryRadius(sim.upgrades.territoryLevel);

      // Snow field gradient centered on base camp clearing
      const snowGrad = ctx.createRadialGradient(CAMP_X, CAMP_Y, 90, CAMP_X, CAMP_Y, territoryR + 280);
      snowGrad.addColorStop(0, '#f2f9fd');
      snowGrad.addColorStop(0.65, '#deedf6');
      snowGrad.addColorStop(1, '#9fc2d9');
      ctx.fillStyle = snowGrad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Territory frontier ring (elliptical clearing boundary)
      ctx.save();
      ctx.translate(CAMP_X, CAMP_Y);
      ctx.scale(1, 0.78);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, territoryR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Camp Warmth Zone Ring
      const warmthRadius = 220 + (sim.upgrades.furnaceLevel - 1) * 52;
      const fireGlow = ctx.createRadialGradient(CAMP_X, CAMP_Y, 18, CAMP_X, CAMP_Y, warmthRadius);
      fireGlow.addColorStop(0, 'rgba(255, 148, 54, 0.34)');
      fireGlow.addColorStop(0.65, 'rgba(255, 180, 90, 0.13)');
      fireGlow.addColorStop(1, 'rgba(255, 180, 90, 0)');
      ctx.fillStyle = fireGlow;
      ctx.beginPath();
      ctx.arc(CAMP_X, CAMP_Y, warmthRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(251, 146, 60, 0.5)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.arc(CAMP_X, CAMP_Y, warmthRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 1. EXPAND LAND: Balanced 4-Sided Palisade Stockade + Frontier Outpost Monument
      const landLvl = sim.upgrades.territoryLevel;
      const palisadeHalfW = 370 + (landLvl - 1) * 65;
      const palisadeTopY = CAMP_Y - 295 - (landLvl - 1) * 50;
      const palisadeBotY = CAMP_Y + 320 + (landLvl - 1) * 50;
      const nowMs = performance.now();
      const palSprite = structBank3d
        ? landLvl >= 5
          ? structBank3d.palisade_frost
          : landLvl >= 3
            ? structBank3d.palisade_iron
            : structBank3d.palisade_wood
        : null;
      const drawPalisadeLog = (lx: number, ly: number, isCorner = false) => {
        if (palSprite) {
          drawStructure3D(ctx, palSprite, lx, ly + 4, isCorner ? 46 : 38);
          return;
        }
        ctx.fillStyle = landLvl >= 5 ? '#334155' : '#784821';
        ctx.strokeStyle = landLvl >= 5 ? '#0f172a' : '#451a03';
        ctx.lineWidth = 1.2;
        const h = isCorner ? 30 : 24;
        ctx.fillRect(lx - 6.5, ly - h, 13, h + 2);
        ctx.strokeRect(lx - 6.5, ly - h, 13, h + 2);
        if (landLvl >= 3) {
          ctx.fillStyle = landLvl >= 5 ? '#38bdf8' : '#94a3b8';
          ctx.fillRect(lx - 6.5, ly - h * 0.55, 13, 3.2);
        }
        ctx.fillStyle = landLvl >= 5 ? '#64748b' : landLvl >= 3 ? '#b45309' : '#a16207';
        ctx.beginPath();
        ctx.moveTo(lx - 6.5, ly - h);
        ctx.lineTo(lx, ly - h - 9);
        ctx.lineTo(lx + 6.5, ly - h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(lx, ly - h - 4, 2.8, 0, Math.PI * 2);
        ctx.fill();
      };

      // North & South palisade walls with wide center gateways
      for (let lx = CAMP_X - palisadeHalfW; lx <= CAMP_X + palisadeHalfW; lx += 16) {
        if (Math.abs(lx - CAMP_X) < 58) continue;
        const corner = lx === CAMP_X - palisadeHalfW || lx + 16 > CAMP_X + palisadeHalfW;
        drawPalisadeLog(lx, palisadeTopY, corner);
        drawPalisadeLog(lx, palisadeBotY, corner);
      }
      // West & East palisade walls with wide side gateways
      for (let ly = palisadeTopY + 16; ly < palisadeBotY; ly += 16) {
        if (Math.abs(ly - CAMP_Y) < 46) continue;
        drawPalisadeLog(CAMP_X - palisadeHalfW, ly);
        drawPalisadeLog(CAMP_X + palisadeHalfW, ly);
      }

      // Frontier Outpost & Cartographer Banner (3D PBR + live fluttering flag)
      {
        const fx = CAMP_X - 288;
        const fy = CAMP_Y + 46;
        const outpostScale = 1 + Math.min(0.24, (landLvl - 1) * 0.032);
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.beginPath();
        ctx.ellipse(fx, fy + 18, 30 * outpostScale, 11 * outpostScale, 0, 0, Math.PI * 2);
        ctx.fill();

        let flagTopX = fx;
        let flagTopY = fy - 40 - landLvl * 4.5;

        if (structBank3d) {
          const outSprite =
            landLvl >= 4
              ? structBank3d.outpost_3
              : landLvl >= 2
                ? structBank3d.outpost_2
                : structBank3d.outpost_1;
          const outAnchors = drawStructure3D(ctx, outSprite, fx, fy + 16, 118 * outpostScale);
          if (outAnchors.flag) {
            flagTopX = outAnchors.flag.x;
            flagTopY = outAnchors.flag.y;
          }
        } else {
          ctx.translate(fx, fy);
          ctx.scale(outpostScale, outpostScale);
          ctx.translate(-fx, -fy);
          if (landLvl >= 2) {
            ctx.fillStyle = landLvl >= 5 ? '#334155' : '#64748b';
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(fx - 20, fy - 4, 40, 20, 4);
            ctx.fill();
            ctx.stroke();
          }
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(fx - 16, fy + 4, 32, 12, 3);
          ctx.fill();
          ctx.stroke();
          const poleH = 44 + landLvl * 4.5;
          ctx.fillStyle = landLvl >= 5 ? '#e2e8f0' : '#78350f';
          ctx.fillRect(fx - 2.5, fy + 4 - poleH, 5, poleH);
          flagTopX = fx + 2.5;
          flagTopY = fy + 6 - poleH;
        }

        // Fluttering sky-blue banner with gold stars attached to 3D flagpole tip
        const flagW = 24 + landLvl * 2.5;
        const flap = Math.sin(nowMs * 0.0055) * 3.5;
        ctx.fillStyle = landLvl >= 5 ? '#0369a1' : '#0ea5e9';
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(flagTopX, flagTopY);
        ctx.quadraticCurveTo(flagTopX + flagW * 0.55, flagTopY - 2 + flap, flagTopX + flagW, flagTopY + 5);
        ctx.lineTo(flagTopX, flagTopY + 15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        for (let st = 0; st < Math.min(3, landLvl); st++) {
          ctx.beginPath();
          ctx.arc(flagTopX + 7 + st * 5.5, flagTopY + 7 + flap * 0.3, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Camp Timber Rack & Meat Crate Stockpile (3D PBR)
      {
        ctx.save();
        if (structBank3d) {
          ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
          ctx.beginPath();
          ctx.ellipse(CAMP_X - 90, CAMP_Y + 28, 26, 9, 0, 0, Math.PI * 2);
          ctx.ellipse(CAMP_X + 88, CAMP_Y + 29, 24, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          drawStructure3D(ctx, structBank3d.stockpile_wood, CAMP_X - 90, CAMP_Y + 26, 72);
          drawStructure3D(ctx, structBank3d.stockpile_meat, CAMP_X + 88, CAMP_Y + 28, 66);
        } else {
          ctx.fillStyle = '#5c3415';
          ctx.fillRect(CAMP_X - 107, CAMP_Y + 20, 34, 8);
          for (let l = 0; l < 3; l++) {
            drawWoodLog(CAMP_X - 90, CAMP_Y + 20 - l * 5.5, 1.2);
          }
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(CAMP_X + 74, CAMP_Y + 14, 28, 16, 3);
          ctx.fill();
          ctx.stroke();
          drawMeatSteak(CAMP_X + 83, CAMP_Y + 18, 0.95);
          drawMeatSteak(CAMP_X + 95, CAMP_Y + 22, 0.9);
        }
        ctx.restore();
      }

      // 2. AXE FORGE (Top-Left, 3D PBR Smithy + Animated Chimney Smoke)
      {
        const axX = CAMP_X - 205;
        const axY = CAMP_Y - 182;
        const forgeLvl = sim.upgrades.axeLevel;
        const forgeScale = 1 + (forgeLvl - 1) * 0.036;
        ctx.save();

        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.beginPath();
        ctx.ellipse(axX, axY + 18, 44 * forgeScale, 16 * forgeScale, 0, 0, Math.PI * 2);
        ctx.fill();

        if (structBank3d) {
          const forgeSprite =
            forgeLvl >= 5
              ? structBank3d.forge_3
              : forgeLvl >= 2
                ? structBank3d.forge_2
                : structBank3d.forge_1;
          const forgeAnchors = drawStructure3D(ctx, forgeSprite, axX, axY + 18, 138 * forgeScale);
          if (forgeAnchors.smoke) {
            for (let pIdx = 0; pIdx < 2; pIdx++) {
              const puffY = ((nowMs * 0.024 + pIdx * 11) % 22);
              const alpha = Math.max(0, 0.52 - puffY / 42);
              ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(
                forgeAnchors.smoke.x + Math.sin(nowMs * 0.004 + pIdx * 2) * 2.5,
                forgeAnchors.smoke.y - 4 - puffY,
                4 + puffY * 0.2,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
        } else {
          ctx.translate(axX, axY);
          ctx.scale(forgeScale, forgeScale);
          ctx.translate(-axX, -axY);
          ctx.fillStyle = '#475569';
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.ellipse(axX, axY + 13, 36, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = forgeLvl >= 5 ? '#334155' : '#57534e';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(axX - 31, axY - 18, 62, 30, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = forgeLvl >= 5 ? '#1e3a8a' : '#7c2d12';
          ctx.beginPath();
          ctx.moveTo(axX - 38, axY - 16);
          ctx.lineTo(axX, axY - 40 - Math.min(8, forgeLvl));
          ctx.lineTo(axX + 38, axY - 16);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          drawAxe(axX - 5, axY - 24, -0.5, 0.78, forgeLvl);
        }
        ctx.restore();
      }

      // 3. WATCHTOWER (Top-Right, 3D PBR Bastion + Live Floating Frost Crystal Turret Orb)
      {
        const wx = CAMP_X + 205;
        const wy = CAMP_Y - 182;
        const tLvl = sim.upgrades.towerLevel;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.beginPath();
        ctx.ellipse(wx, wy + 18, 36 + tLvl * 1.6, 13 + tLvl * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();

        if (structBank3d) {
          const towerSprite =
            tLvl === 0
              ? structBank3d.tower_0
              : tLvl >= 5
                ? structBank3d.tower_3
                : tLvl >= 3
                  ? structBank3d.tower_2
                  : structBank3d.tower_1;
          const towerSize = tLvl === 0 ? 94 : 118 + Math.min(54, tLvl * 7.5);
          const towerAnchors = drawStructure3D(ctx, towerSprite, wx, wy + 18, towerSize);

          if (tLvl > 0 && towerAnchors.orb) {
            const orbX = towerAnchors.orb.x;
            const orbY = towerAnchors.orb.y + Math.sin(nowMs * 0.005) * 2.5;
            sim.towerOrbY = orbY;
            const pulse = 7 + Math.sin(nowMs * 0.009) * 1.6;
            ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
            ctx.beginPath();
            ctx.arc(orbX, orbY, pulse + 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = tLvl >= 5 ? '#e0f2fe' : '#38bdf8';
            ctx.strokeStyle = '#0284c7';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(orbX, orbY - pulse - 2);
            ctx.lineTo(orbX + pulse, orbY);
            ctx.lineTo(orbX, orbY + pulse + 2);
            ctx.lineTo(orbX - pulse, orbY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        } else if (tLvl === 0) {
          ctx.strokeStyle = '#92400e';
          ctx.lineWidth = 2;
          ctx.strokeRect(wx - 22, wy - 4, 44, 20);
          drawWoodLog(wx - 6, wy + 6, 0.9);
          drawWoodLog(wx + 8, wy + 9, 0.9);
        } else {
          const towerH = 44 + tLvl * 7;
          ctx.fillStyle = tLvl >= 3 ? '#475569' : '#6d411c';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(wx - 20, wy + 10);
          ctx.lineTo(wx - 15, wy + 10 - towerH);
          ctx.lineTo(wx + 15, wy + 10 - towerH);
          ctx.lineTo(wx + 20, wy + 10);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          const orbY = wy + 4 - towerH - 12;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(wx, orbY, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 4. ALLY HUNTER LODGE (Right side, 3D PBR Pack -> Tent -> Timber Cabin)
      {
        const hx = CAMP_X + 288;
        const hy = CAMP_Y + 46;
        const aLvl = sim.upgrades.allyLevel;
        const lodgeScale = 1 + Math.max(0, aLvl - 1) * 0.045;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.26)';
        ctx.beginPath();
        ctx.ellipse(hx, hy + 18, 34 * lodgeScale, 12 * lodgeScale, 0, 0, Math.PI * 2);
        ctx.fill();

        if (structBank3d) {
          const lodgeSprite =
            aLvl === 0
              ? structBank3d.lodge_0
              : aLvl <= 2
                ? structBank3d.lodge_1
                : structBank3d.lodge_2;
          const lodgeSize = aLvl === 0 ? 78 : aLvl <= 2 ? 112 * lodgeScale : 138 * lodgeScale;
          const lodgeAnchors = drawStructure3D(ctx, lodgeSprite, hx, hy + 18, lodgeSize);
          if (lodgeAnchors.smoke) {
            for (let pIdx = 0; pIdx < 2; pIdx++) {
              const puffY = ((nowMs * 0.02 + pIdx * 12) % 22);
              const alpha = Math.max(0, 0.48 - puffY / 44);
              ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(
                lodgeAnchors.smoke.x + Math.sin(nowMs * 0.004 + pIdx) * 2,
                lodgeAnchors.smoke.y - 3 - puffY,
                3.5 + puffY * 0.18,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
        } else if (aLvl === 0) {
          ctx.fillStyle = '#0f766e';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.roundRect(hx - 18, hy + 3, 36, 12, 5);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#0f766e';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(hx - 28, hy + 14);
          ctx.lineTo(hx, hy - 26);
          ctx.lineTo(hx + 28, hy + 14);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. FURNACE (Center Camp — 3D PBR Hearth -> Steam Boiler -> Golden Core Generator)
      {
        const fLvl = sim.upgrades.furnaceLevel;
        const flicker = Math.sin(nowMs * 0.015) * (2.2 + fLvl * 0.3);
        ctx.save();

        // Ground shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
        ctx.beginPath();
        ctx.ellipse(CAMP_X, CAMP_Y + 14, 42 + fLvl * 3, 18 + fLvl * 1.3, 0, 0, Math.PI * 2);
        ctx.fill();

        if (structBank3d) {
          const furnaceSprite =
            fLvl >= 5
              ? structBank3d.furnace_3
              : fLvl >= 3
                ? structBank3d.furnace_2
                : structBank3d.furnace_1;
          const furnaceSize = 128 + (fLvl - 1) * 7.5;
          const fAnchors = drawStructure3D(ctx, furnaceSprite, CAMP_X, CAMP_Y + 16, furnaceSize);

          // Live warm firebox glow pulse
          if (fAnchors.fire) {
            const glowR = 18 + fLvl * 2 + flicker;
            const fg = ctx.createRadialGradient(
              fAnchors.fire.x,
              fAnchors.fire.y,
              2,
              fAnchors.fire.x,
              fAnchors.fire.y,
              glowR
            );
            fg.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
            fg.addColorStop(0.5, 'rgba(249, 115, 22, 0.28)');
            fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
            ctx.fillStyle = fg;
            ctx.beginPath();
            ctx.arc(fAnchors.fire.x, fAnchors.fire.y, glowR, 0, Math.PI * 2);
            ctx.fill();
          }

          // Animated rising chimney smoke puffs
          if (fAnchors.smoke) {
            for (let pIdx = 0; pIdx < 2; pIdx++) {
              const cycle = ((nowMs * 0.022 + pIdx * 13) % 28);
              const puffAlpha = Math.max(0, 0.55 - cycle / 48);
              ctx.fillStyle = `rgba(226, 232, 240, ${puffAlpha.toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(
                fAnchors.smoke.x + Math.sin(nowMs * 0.004 + pIdx * 2) * 3,
                fAnchors.smoke.y - 4 - cycle,
                4.2 + cycle * 0.22,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
        } else {
          ctx.fillStyle = fLvl >= 5 ? '#334155' : fLvl >= 3 ? '#475569' : '#64748b';
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(CAMP_X, CAMP_Y + 7, 34 + fLvl * 2.4, 18 + fLvl * 1.3, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#44403c';
          ctx.beginPath();
          ctx.roundRect(CAMP_X - 24, CAMP_Y - 30, 48, 36, [12, 12, 5, 5]);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f97316';
          ctx.beginPath();
          ctx.arc(CAMP_X, CAMP_Y - 4, 9 + flicker * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Upgrade Pads (High-contrast frosted plates with dual Meat & Wood progress bars)
      for (const pad of pads) {
        const lvl = sim.upgrades[pad.key];
        const cost = getPadCost(pad);
        const reqQs = getRequiredQuestions(lvl);
        const doneQs = sim.padQuestionsDone[pad.key] || 0;
        const maxed = lvl >= pad.maxLevel;
        const meatReady = maxed || p.meat >= cost.meat;
        const woodReady = maxed || p.wood >= cost.wood;
        const canAfford = !maxed && meatReady && woodReady;
        const needsExit = sim.padNeedsExit[pad.key];

        ctx.save();
        // Outer glow halo when ready & affordable
        if (canAfford && !needsExit) {
          const pulseAlpha = 0.14 + Math.sin(nowMs * 0.006) * 0.06;
          ctx.fillStyle = `rgba(250, 204, 21, ${pulseAlpha})`;
          ctx.beginPath();
          ctx.roundRect(pad.x - 56, pad.y - 44, 112, 88, 13);
          ctx.fill();
        }

        ctx.fillStyle = needsExit
          ? 'rgba(15, 23, 42, 0.68)'
          : canAfford
          ? 'rgba(15, 23, 42, 0.88)'
          : 'rgba(15, 23, 42, 0.78)';
        ctx.strokeStyle = needsExit
          ? '#64748b'
          : canAfford
          ? '#facc15'
          : pad.key === 'territoryLevel'
          ? '#38bdf8'
          : '#94a3b8';
        ctx.lineWidth = canAfford && !needsExit ? 2.4 : 1.8;
        ctx.beginPath();
        ctx.roundRect(pad.x - 52, pad.y - 40, 104, 80, 10);
        ctx.fill();
        ctx.stroke();

        // Header bar inside pad
        ctx.fillStyle = canAfford && !needsExit ? 'rgba(250, 204, 21, 0.2)' : 'rgba(56, 189, 248, 0.13)';
        ctx.beginPath();
        ctx.roundRect(pad.x - 50, pad.y - 38, 100, 19, [8, 8, 2, 2]);
        ctx.fill();

        // Circular charge ring when standing on pad
        const prog = sim.padProgress[pad.key];
        if (prog > 0) {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.arc(pad.x, pad.y, 38, -Math.PI / 2, -Math.PI / 2 + prog * Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        const lvlTag = maxed ? `Lv.${lvl}` : lvl === 0 ? 'Locked' : `Lv.${lvl}`;
        ctx.fillText(`${pad.label} · ${lvlTag}`, pad.x, pad.y - 25);

        // Level progress pips
        const pipCount = pad.maxLevel;
        const pipSpacing = Math.min(9.5, 82 / pipCount);
        const pipStartX = pad.x - ((pipCount - 1) * pipSpacing) / 2;
        for (let pi = 0; pi < pipCount; pi++) {
          ctx.fillStyle = pi < lvl ? '#facc15' : 'rgba(148, 163, 184, 0.35)';
          ctx.beginPath();
          ctx.arc(pipStartX + pi * pipSpacing, pad.y - 14, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        if (maxed) {
          ctx.fillStyle = '#34d399';
          ctx.font = '800 11px "JetBrains Mono", monospace';
          ctx.fillText('MAXED', pad.x, pad.y + 14);
        } else if (needsExit && Math.hypot(p.x - pad.x, p.y - pad.y) < 62) {
          ctx.fillStyle = '#7dd3fc';
          ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('Step off pad', pad.x, pad.y + 10);
          ctx.fillText('to re-arm', pad.x, pad.y + 23);
        } else {
          // Dual Meat (M) and Wood (W) mini progress bars!
          const barX = pad.x - 32;
          const barW = 42;
          const drawMatBar = (
            rowY: number,
            tag: string,
            curVal: number,
            reqVal: number,
            fillColor: string,
            tagColor: string,
            isMet: boolean
          ) => {
            ctx.textAlign = 'left';
            ctx.fillStyle = isMet ? '#6ee7b7' : tagColor;
            ctx.font = '800 9px "JetBrains Mono", monospace';
            ctx.fillText(tag, pad.x - 45, rowY + 4);

            // Track
            ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
            ctx.beginPath();
            ctx.roundRect(barX, rowY - 2, barW, 6.5, 3);
            ctx.fill();

            // Fill
            const frac = Math.min(1, curVal / Math.max(1, reqVal));
            if (frac > 0) {
              ctx.fillStyle = isMet ? '#34d399' : fillColor;
              ctx.beginPath();
              ctx.roundRect(barX, rowY - 2, Math.max(4, barW * frac), 6.5, 3);
              ctx.fill();
            }

            // Ratio text
            ctx.textAlign = 'right';
            ctx.fillStyle = isMet ? '#6ee7b7' : '#e2e8f0';
            ctx.font = '700 8.5px "JetBrains Mono", monospace';
            ctx.fillText(`${Math.min(curVal, reqVal)}/${reqVal}`, pad.x + 46, rowY + 4);
          };

          drawMatBar(pad.y - 2, 'M', p.meat, cost.meat, '#ef4444', '#fca5a5', meatReady);
          drawMatBar(pad.y + 11, 'W', p.wood, cost.wood, '#f59e0b', '#fde68a', woodReady);

          // Bottom action / OST question line
          ctx.textAlign = 'center';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          if (canAfford) {
            ctx.fillStyle = '#fde047';
            const verb = lvl === 0 ? 'UNLOCK' : 'READY';
            ctx.fillText(
              doneQs > 0 ? `${verb} (${doneQs}/${reqQs} Qs)` : `${verb}! (${reqQs} OST ${reqQs === 1 ? 'Q' : 'Qs'})`,
              pad.x,
              pad.y + 30
            );
          } else {
            ctx.fillStyle = '#7dd3fc';
            ctx.fillText(
              doneQs > 0 ? `OST: ${doneQs}/${reqQs} Qs` : `+ ${reqQs} OST ${reqQs === 1 ? 'Q' : 'Qs'}`,
              pad.x,
              pad.y + 30
            );
          }
        }
        ctx.restore();
      }

      // 6. MEAT MARKET & TIMBER TRADER STALLS (3D PBR Booths + Clean Label Plates)
      const renderMarketLvl = sim.upgrades.marketLevel;
      const drawMarketStall = (
        sx: number,
        sy: number,
        title: string,
        subLabel: string,
        awningA: string,
        awningB: string,
        activeHighlight: boolean,
        isMeatMarket: boolean
      ) => {
        ctx.save();
        const boothScale = isMeatMarket ? 1 + (renderMarketLvl - 1) * 0.036 : 1 + (renderMarketLvl - 1) * 0.022;
        // Ground plaza plate
        ctx.fillStyle = activeHighlight ? 'rgba(15, 23, 42, 0.84)' : 'rgba(15, 23, 42, 0.68)';
        ctx.strokeStyle = activeHighlight ? '#facc15' : '#64748b';
        ctx.lineWidth = activeHighlight ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.roundRect(sx - 56, sy - 38, 112, 76, 10);
        ctx.fill();
        ctx.stroke();

        if (structBank3d) {
          const stallSprite = isMeatMarket
            ? renderMarketLvl >= 5
              ? structBank3d.stall_meat_2
              : structBank3d.stall_meat_1
            : structBank3d.stall_wood;
          drawStructure3D(ctx, stallSprite, sx, sy + 2, 92 * boothScale);
        } else {
          ctx.save();
          ctx.translate(sx, sy - 14);
          ctx.scale(boothScale, boothScale);
          ctx.translate(-sx, -(sy - 14));
          ctx.fillStyle = '#78350f';
          ctx.fillRect(sx - 30, sy - 28, 5, 20);
          ctx.fillRect(sx + 25, sy - 28, 5, 20);
          ctx.fillStyle = '#92400e';
          ctx.beginPath();
          ctx.roundRect(sx - 33, sy - 13, 66, 10, 3);
          ctx.fill();
          for (let s = 0; s < 5; s++) {
            ctx.fillStyle = s % 2 === 0 ? awningA : awningB;
            ctx.fillRect(sx - 34 + s * 13.6, sy - 33, 13.6, 11);
          }
          ctx.restore();
        }

        // Crisp readable labels below counter
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f8fafc';
        ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(title, sx, sy + 13);
        ctx.fillStyle = activeHighlight ? '#fde047' : '#cbd5e1';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText(subLabel, sx, sy + 26);
        ctx.restore();
      };

      const renderGoldPerMeat = 5 + (renderMarketLvl - 1) * 3;
      const renderScorePerMeat = 30 + (renderMarketLvl - 1) * 18;
      const renderWoodPerTenGold = 8 + (renderMarketLvl - 1) * 2;

      drawMarketStall(
        CAMP_X - 82,
        CAMP_Y + 148,
        `Sell Meat Lv.${renderMarketLvl}`,
        `1M → +${renderGoldPerMeat}G +${renderScorePerMeat}pt`,
        '#dc2626',
        '#fef2f2',
        p.meat > 0,
        true
      );
      drawMarketStall(
        CAMP_X + 82,
        CAMP_Y + 148,
        'Buy Wood',
        `10G → +${renderWoodPerTenGold} Wood`,
        '#059669',
        '#ecfdf5',
        p.gold >= 10,
        false
      );

      // Upgraded 3D Ally Hunter Ranger Model (with 2D fallback)
      if (sim.upgrades.allyLevel > 0) {
        ctx.save();
        ctx.translate(sim.ally.x, sim.ally.y);

        // Ground shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 15, 16, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        if (bank3d) {
          drawCharacter3D(ctx, bank3d.ally, sim.ally.facing, sim.ally.walkPhase, 0, 0, 62, false);
        } else {
          const allyBob = Math.abs(Math.sin(performance.now() * 0.008)) * 2;
          ctx.translate(0, -allyBob);
          ctx.fillStyle = '#1e293b';
          ctx.beginPath();
          ctx.ellipse(-5, 11, 4, 2.6, 0, 0, Math.PI * 2);
          ctx.ellipse(5, 11, 4, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#78350f';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.roundRect(-12, -8, 6, 14, 2);
          ctx.fill();
          ctx.stroke();
          const allyGrad = ctx.createRadialGradient(-3, -2, 2, 0, 2, 15);
          allyGrad.addColorStop(0, '#14b8a6');
          allyGrad.addColorStop(1, '#0f766e');
          ctx.fillStyle = allyGrad;
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(0, 2, 13.5, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0d9488';
          ctx.beginPath();
          ctx.arc(0, -5, 8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Resource Drops (Meat + Wood Logs)
      for (const d of sim.drops) {
        const by = Math.sin(d.bobPhase) * 2.5;
        if (d.kind === 'meat') drawMeatSteak(d.x, d.y + by, 1.08);
        else drawWoodLog(d.x, d.y + by, 1.1);
      }

      // OST Supply Crates (3D PBR Arctic Supply Chest with Beacon)
      for (const c of sim.crates) {
        const by = Math.sin(c.bobPhase) * 4;
        ctx.save();
        ctx.translate(c.x, c.y + by);

        // Ground frost beacon ring
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, 29 + Math.sin(c.bobPhase * 2) * 3, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle skyward cyan beacon beam
        const beamGrad = ctx.createLinearGradient(0, -68, 0, 0);
        beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0.24)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(-14, -68, 28, 68);

        if (structBank3d) {
          drawStructure3D(ctx, structBank3d.crate_ost, 0, 15, 68);
        } else {
          ctx.fillStyle = '#0369a1';
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(-18, -17, 36, 34, 6);
          ctx.fill();
          ctx.stroke();
        }

        // Floating OST medallion badge above crate
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-14, -36, 28, 15, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.font = '800 10.5px "Barlow Condensed", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OST', 0, -25);
        ctx.restore();
      }

      // 3D PBR Enemies (Wolves, Polar Bears, Armored Bears, Alpha Bosses)
      for (const e of sim.enemies) {
        ctx.save();
        ctx.translate(e.x, e.y);

        const isWolf = e.kind === 'wolf';
        const isAlpha = e.kind === 'alpha';
        const isArmored = e.kind === 'armored';

        // Alpha Frost Aura Ring
        if (isAlpha) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(0, 6, e.radius * 1.38, e.radius * 0.94, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Ground shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, e.radius * 0.72, e.radius * 1.05, e.radius * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();

        const angToPlayer = Math.atan2(p.y - e.y, p.x - e.x);

        if (bank3d) {
          const drawSize = isAlpha ? 116 : isArmored ? 88 : isWolf ? 58 : 78;
          drawCharacter3D(
            ctx,
            bank3d[e.kind],
            angToPlayer,
            e.stridePhase,
            0,
            0,
            drawSize,
            e.hitFlash > 0
          );
        } else {
          const stride = Math.sin(e.stridePhase) * 4;
          ctx.save();
          ctx.rotate(angToPlayer);
          ctx.fillStyle = e.hitFlash > 0 ? '#ffffff' : isWolf ? '#94a3b8' : '#eef4f8';
          ctx.strokeStyle = isAlpha ? '#1d4ed8' : '#475569';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(0, stride * 0.1, e.radius * 1.08, e.radius * 0.78, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Crisp Green/Dark HP Bar above beast
        const barW = isAlpha ? 60 : 38;
        const barH = 5.5;
        const barY = bank3d
          ? isAlpha
            ? -62
            : isArmored
              ? -46
              : isWolf
                ? -32
                : -42
          : isAlpha
            ? -e.radius - 26
            : -e.radius - 15;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-barW / 2 - 1, barY - 1, barW + 2, barH + 2);
        const hpRatio = Math.max(0, e.hp / e.maxHp);
        ctx.fillStyle = isAlpha ? '#f59e0b' : '#22c55e';
        ctx.fillRect(-barW / 2, barY, barW * hpRatio, barH);

        ctx.restore();
      }

      // Survivor Orbiting Axes Ring
      const totalAxes = Math.min(16, 4 + (sim.upgrades.axeLevel - 1) + p.bonusAxes);
      const axeOrbitRadius = 78 + Math.min(36, (sim.upgrades.axeLevel - 1) * 5.5);

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, axeOrbitRadius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, axeOrbitRadius, 0, Math.PI * 2);
      ctx.stroke();

      for (let a = 0; a < totalAxes; a++) {
        const theta = p.axeAngle + (Math.PI * 2 * a) / totalAxes;
        const ax = p.x + Math.cos(theta) * axeOrbitRadius;
        const ay = p.y + Math.sin(theta) * axeOrbitRadius;
        drawAxe(ax, ay, p.axeAngle * 2.6 + a, 1.12, sim.upgrades.axeLevel);
      }
      ctx.restore();

      // Upgraded 3D PBR Blue-Hooded Whiteout Survivor Character Model
      ctx.save();
      ctx.translate(p.x, p.y);
      // Soft ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
      ctx.beginPath();
      ctx.ellipse(0, 17, 19, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const isFlashing = p.invulnTimer > 0 && Math.floor(p.invulnTimer * 15) % 2 === 0;

      if (bank3d) {
        drawCharacter3D(ctx, bank3d.survivor, p.facing, p.walkPhase, 0, 0, 72, isFlashing);

        // Dynamic carried Meat & Wood visual stack beside backpack
        const meatVisualCount = Math.min(4, Math.floor(p.meat / 4));
        const woodVisualCount = Math.min(4, Math.floor(p.wood / 4));
        for (let s = 0; s < meatVisualCount; s++) {
          drawMeatSteak(-21, 5 - s * 4.5, 0.62);
        }
        for (let s = 0; s < woodVisualCount; s++) {
          drawWoodLog(21, 5 - s * 4.5, 0.62);
        }

        // Dynamic swing slash arc when chopping trees or close-range enemies
        if (p.swingTimer > 0) {
          ctx.save();
          ctx.rotate(p.facing);
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(10, 0, 26, -0.85, 0.85);
          ctx.stroke();
          ctx.restore();
        }
      } else {
        const bob = Math.abs(Math.sin(p.walkPhase)) * 3;
        ctx.translate(0, -bob);
        const parkaGrad = ctx.createRadialGradient(-4, -2, 2, 0, 2, 18);
        parkaGrad.addColorStop(0, isFlashing ? '#bfdbfe' : '#3b82f6');
        parkaGrad.addColorStop(1, isFlashing ? '#60a5fa' : '#1d4ed8');
        ctx.fillStyle = parkaGrad;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 3, 16, 13.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.arc(0, -5, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Projectiles
      for (const pr of sim.projectiles) {
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(Math.atan2(pr.vy, pr.vx));
        ctx.fillStyle = pr.fromAlly ? '#fbbf24' : '#38bdf8';
        ctx.fillRect(-8, -2.2, 16, 4.4);
        ctx.restore();
      }

      // Harvestable & Perimeter Pine Trees sorted by y
      for (const t of sim.trees) {
        drawHarvestTree(t, territoryR);
      }

      // Particles
      for (const pt of sim.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating Texts
      for (const ft of sim.texts) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ft.life * 1.4);
        ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.lineWidth = 3.5;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      // Snowflakes
      ctx.fillStyle = '#ffffff';
      for (const s of sim.snowflakes) {
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.restore(); // End world camera

      // Off-screen directional pointers for Crates, Alpha Bosses & Camp Furnace
      const drawEdgeIndicator = (
        worldX: number,
        worldY: number,
        label: string,
        bgColor: string,
        borderColor: string
      ) => {
        const sx = worldX - camX;
        const sy = worldY - camY;
        if (sx >= 24 && sx <= cw - 24 && sy >= 24 && sy <= ch - 24) return;
        const ang = Math.atan2(sy - ch / 2, sx - cw / 2);
        const padX = 56;
        const padY = 42;
        const ex = Math.max(padX, Math.min(cw - padX, cw / 2 + Math.cos(ang) * (cw * 0.45)));
        const ey = Math.max(padY, Math.min(ch - padY, ch / 2 + Math.sin(ang) * (ch * 0.42)));

        ctx.save();
        ctx.translate(ex, ey);
        ctx.fillStyle = bgColor;
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-38, -12, 76, 24, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, 0, 3.5);
        ctx.restore();
      };

      for (const c of sim.crates) {
        drawEdgeIndicator(c.x, c.y, 'OST Crate', 'rgba(3, 105, 161, 0.92)', '#38bdf8');
      }
      for (const e of sim.enemies) {
        if (e.kind === 'alpha') {
          drawEdgeIndicator(e.x, e.y, 'Alpha Bear', 'rgba(154, 52, 18, 0.92)', '#fb923c');
        }
      }
      if (Math.hypot(p.x - CAMP_X, p.y - CAMP_Y) > 540) {
        drawEdgeIndicator(CAMP_X, CAMP_Y, 'Camp Fire', 'rgba(30, 41, 59, 0.88)', '#f59e0b');
      }

      // Virtual joystick
      if (sim.joystick.active) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(sim.joystick.originX, sim.joystick.originY, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const jdx = sim.joystick.currX - sim.joystick.originX;
        const jdy = sim.joystick.currY - sim.joystick.originY;
        const jlen = Math.hypot(jdx, jdy);
        const clamped = Math.min(34, jlen);
        const jang = Math.atan2(jdy, jdx);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.beginPath();
        ctx.arc(
          sim.joystick.originX + Math.cos(jang) * clamped,
          sim.joystick.originY + Math.sin(jang) * clamped,
          16,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }

      // Low-warmth frost vignette
      if (p.warmth < 35) {
        const intensity = (35 - p.warmth) / 35;
        const vig = ctx.createRadialGradient(cw / 2, ch / 2, cw * 0.28, cw / 2, ch / 2, cw * 0.72);
        vig.addColorStop(0, 'rgba(186, 230, 253, 0)');
        vig.addColorStop(1, `rgba(125, 211, 252, ${(0.42 * intensity).toFixed(2)})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, cw, ch);
      }

      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      update(dt);
      render();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block touch-none select-none cursor-crosshair"
    />
  );
};
