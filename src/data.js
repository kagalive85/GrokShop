// Game data definitions for GrokShop (Shop Titans clone)

export const RESOURCES = {
  iron: { name: 'Iron', emoji: '⛏️', color: '#8B7355' },
  wood: { name: 'Wood', emoji: '🪵', color: '#8B4513' },
  leather: { name: 'Leather', emoji: '👜', color: '#A0522D' },
  herbs: { name: 'Herbs', emoji: '🌿', color: '#228B22' },
};

export const RECIPES = {
  iron_sword: {
    id: 'iron_sword',
    name: 'Iron Sword',
    emoji: '⚔️',
    type: 'weapon',
    tier: 1,
    cost: { iron: 10 },
    craftTime: 30,
    value: 50,
    power: 8,
    description: 'A sturdy iron blade.',
  },
  wooden_shield: {
    id: 'wooden_shield',
    name: 'Wooden Shield',
    emoji: '🛡️',
    type: 'armor',
    tier: 1,
    cost: { wood: 8 },
    craftTime: 25,
    value: 40,
    power: 6,
    description: 'Basic wooden protection.',
  },
  leather_boots: {
    id: 'leather_boots',
    name: 'Leather Boots',
    emoji: '👢',
    type: 'armor',
    tier: 1,
    cost: { leather: 6 },
    craftTime: 20,
    value: 35,
    power: 4,
    description: 'Comfortable travel boots.',
  },
  health_potion: {
    id: 'health_potion',
    name: 'Health Potion',
    emoji: '🧪',
    type: 'consumable',
    tier: 1,
    cost: { herbs: 5 },
    craftTime: 15,
    value: 25,
    power: 0,
    description: 'Restores vitality.',
  },
  steel_sword: {
    id: 'steel_sword',
    name: 'Steel Sword',
    emoji: '🗡️',
    type: 'weapon',
    tier: 2,
    cost: { iron: 20, wood: 5 },
    craftTime: 60,
    value: 120,
    power: 15,
    description: 'Sharpened steel weapon.',
    unlockLevel: 3,
  },
};

export const HERO_CLASSES = {
  warrior: { name: 'Warrior', emoji: '⚔️', basePower: 12, color: '#C0392B' },
  rogue: { name: 'Rogue', emoji: '🗡️', basePower: 10, color: '#27AE60' },
  mage: { name: 'Mage', emoji: '🔮', basePower: 9, color: '#8E44AD' },
  ranger: { name: 'Ranger', emoji: '🏹', basePower: 11, color: '#2980B9' },
};

export const QUESTS = {
  woods_1: {
    id: 'woods_1',
    name: 'Howling Woods',
    emoji: '🌲',
    duration: 120,
    minPower: 10,
    rewards: { gold: 80, wood: 15, leather: 8 },
    description: 'Gather materials from the forest.',
    unlockLevel: 1,
  },
  mine_1: {
    id: 'mine_1',
    name: 'Iron Mines',
    emoji: '⛏️',
    duration: 180,
    minPower: 15,
    rewards: { gold: 100, iron: 20 },
    description: 'Delve into the mines for ore.',
    unlockLevel: 2,
  },
  dungeon_1: {
    id: 'dungeon_1',
    name: 'Goblin Cave',
    emoji: '🕳️',
    duration: 300,
    minPower: 25,
    rewards: { gold: 200, herbs: 12, gems: 2 },
    description: 'Clear out goblin pests.',
    unlockLevel: 4,
  },
};

export const SHOP_UPGRADES = [
  { level: 1, slots: 3, maxHeroes: 2 },
  { level: 2, slots: 4, maxHeroes: 3, cost: 500 },
  { level: 3, slots: 5, maxHeroes: 4, cost: 1500 },
  { level: 4, slots: 6, maxHeroes: 5, cost: 4000 },
  { level: 5, slots: 8, maxHeroes: 6, cost: 10000 },
];
