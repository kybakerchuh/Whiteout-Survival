export interface CampUpgrades {
  axeLevel: number;       // Controls axe count & damage
  furnaceLevel: number;   // Controls max HP, warmth radius & heal rate
  towerLevel: number;     // Controls automated watchtower bolts
  allyLevel: number;      // Controls camp hunter ally
  territoryLevel: number; // Controls expandable clearing & palisade frontier
  marketLevel: number;    // Controls Meat Market gold/score rates & trade perks
}

export interface CampUpgradeConfig {
  key: keyof CampUpgrades;
  label: string;
  shortLabel: string;
  xOffset: number;
  yOffset: number;
  meatBase: number;
  meatStep: number;
  woodBase: number;
  woodStep: number;
  maxLevel: number;
  benefitText: string;
}

export const CAMP_UPGRADE_CONFIGS: CampUpgradeConfig[] = [
  {
    key: 'axeLevel',
    label: 'Axe Forge',
    shortLabel: 'Forge',
    xOffset: -205,
    yOffset: -88,
    meatBase: 8,
    meatStep: 7,
    woodBase: 4,
    woodStep: 4,
    maxLevel: 8,
    benefitText: '+1 Axe, speed & dmg',
  },
  {
    key: 'furnaceLevel',
    label: 'Furnace',
    shortLabel: 'Furnace',
    xOffset: 0,
    yOffset: -144,
    meatBase: 10,
    meatStep: 8,
    woodBase: 6,
    woodStep: 5,
    maxLevel: 7,
    benefitText: '+30 Max HP & warmth',
  },
  {
    key: 'towerLevel',
    label: 'Watchtower',
    shortLabel: 'Tower',
    xOffset: 205,
    yOffset: -88,
    meatBase: 8,
    meatStep: 6,
    woodBase: 10,
    woodStep: 8,
    maxLevel: 6,
    benefitText: 'Auto frost bolts',
  },
  {
    key: 'allyLevel',
    label: 'Ally Hunter',
    shortLabel: 'Ally',
    xOffset: 178,
    yOffset: 46,
    meatBase: 14,
    meatStep: 9,
    woodBase: 4,
    woodStep: 4,
    maxLevel: 5,
    benefitText: 'Patrol archer ally',
  },
  {
    key: 'territoryLevel',
    label: 'Expand Land',
    shortLabel: 'Land',
    xOffset: -178,
    yOffset: 46,
    meatBase: 10,
    meatStep: 10,
    woodBase: 14,
    woodStep: 12,
    maxLevel: 8,
    benefitText: 'Bigger camp & pines',
  },
  {
    key: 'marketLevel',
    label: 'Meat Market',
    shortLabel: 'Market',
    xOffset: 0,
    yOffset: 246,
    meatBase: 8,
    meatStep: 7,
    woodBase: 6,
    woodStep: 5,
    maxLevel: 6,
    benefitText: 'Higher Meat Gold/pts',
  },
];

export function getUpgradeCost(cfg: CampUpgradeConfig, currentLevel: number): { meat: number; wood: number } {
  return {
    meat: cfg.meatBase + currentLevel * cfg.meatStep,
    wood: cfg.woodBase + currentLevel * cfg.woodStep,
  };
}

export function getRequiredOstQuestions(currentLevel: number): number {
  if (currentLevel >= 4) return 3;
  if (currentLevel >= 2) return 2;
  return 1;
}
