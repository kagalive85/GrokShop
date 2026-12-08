import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { RESOURCES, RECIPES, HERO_CLASSES, QUESTS, SHOP_UPGRADES } from './data';

const GameContext = createContext();

const STORAGE_KEY = 'grokshop_save';

const defaultState = {
  gold: 500,
  gems: 10,
  resources: {
    iron: { amount: 40, max: 100, regen: 0.8 },
    wood: { amount: 40, max: 100, regen: 0.8 },
    leather: { amount: 25, max: 80, regen: 0.5 },
    herbs: { amount: 20, max: 60, regen: 0.4 },
  },
  lastUpdate: Date.now(),
  inventory: [],
  craftingQueue: [],
  nextItemId: 1,
  shopLevel: 1,
  stocked: [null, null, null],
  heroes: [],
  nextHeroId: 1,
  activeQuests: [],
  nextQuestId: 1,
  totalSales: 0,
  totalCrafted: 0,
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...defaultState, ...parsed };
    }
  } catch (e) {
    console.warn('Failed to load save', e);
  }
  return defaultState;
}

export function GameProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setState(prev => {
      const now = Date.now();
      const deltaMs = now - prev.lastUpdate;
      const deltaMin = deltaMs / 60000;
      if (deltaMin <= 0) return prev;

      const newResources = { ...prev.resources };
      for (const key of Object.keys(newResources)) {
        const r = newResources[key];
        const regen = Math.min(r.max - r.amount, r.regen * deltaMin);
        newResources[key] = { ...r, amount: Math.floor((r.amount + regen) * 10) / 10 };
      }

      const finishedCrafting = prev.craftingQueue.filter(c => c.finishTime <= now);
      const remainingCrafting = prev.craftingQueue.filter(c => c.finishTime > now);
      let newInventory = [...prev.inventory];
      let nextId = prev.nextItemId;
      let craftedCount = prev.totalCrafted;
      for (const c of finishedCrafting) {
        const recipe = RECIPES[c.recipeId];
        if (recipe) {
          newInventory.push({
            id: nextId++,
            recipeId: c.recipeId,
            name: recipe.name,
            emoji: recipe.emoji,
            type: recipe.type,
            value: recipe.value,
            power: recipe.power,
            quality: 1,
          });
          craftedCount++;
        }
      }

      const finishedQuests = prev.activeQuests.filter(q => q.finishTime <= now);
      const remainingQuests = prev.activeQuests.filter(q => q.finishTime > now);
      let newGold = prev.gold;
      let newGems = prev.gems;
      let newHeroes = prev.heroes.map(h => ({ ...h }));
      for (const q of finishedQuests) {
        const quest = QUESTS[q.questId];
        if (quest) {
          newGold += quest.rewards.gold || 0;
          newGems += quest.rewards.gems || 0;
          if (quest.rewards.iron) newResources.iron.amount = Math.min(newResources.iron.max, newResources.iron.amount + quest.rewards.iron);
          if (quest.rewards.wood) newResources.wood.amount = Math.min(newResources.wood.max, newResources.wood.amount + quest.rewards.wood);
          if (quest.rewards.leather) newResources.leather.amount = Math.min(newResources.leather.max, newResources.leather.amount + quest.rewards.leather);
          if (quest.rewards.herbs) newResources.herbs.amount = Math.min(newResources.herbs.max, newResources.herbs.amount + quest.rewards.herbs);
          const hero = newHeroes.find(h => h.id === q.heroId);
          if (hero) {
            hero.status = 'idle';
            hero.power = Math.min(hero.power + 1, hero.basePower + 20);
          }
        }
      }

      let sales = prev.totalSales;
      let newStocked = [...prev.stocked];
      if (Math.random() < 0.07 && prev.stocked.some(s => s !== null)) {
        const stockedIndices = prev.stocked.map((s, i) => s !== null ? i : -1).filter(i => i >= 0);
        if (stockedIndices.length > 0) {
          const idx = stockedIndices[Math.floor(Math.random() * stockedIndices.length)];
          const itemId = prev.stocked[idx];
          const item = newInventory.find(it => it.id === itemId);
          if (item) {
            newGold += item.value;
            sales++;
            newStocked[idx] = null;
            newInventory = newInventory.filter(it => it.id !== itemId);
          }
        }
      }

      return {
        ...prev,
        gold: newGold,
        gems: newGems,
        resources: newResources,
        inventory: newInventory,
        craftingQueue: remainingCrafting,
        nextItemId: nextId,
        totalCrafted: craftedCount,
        activeQuests: remainingQuests,
        heroes: newHeroes,
        stocked: newStocked,
        totalSales: sales,
        lastUpdate: now,
      };
    });
  }, [tick]);

  const craft = useCallback((recipeId) => {
    setState(prev => {
      const recipe = RECIPES[recipeId];
      if (!recipe) return prev;
      if (recipe.unlockLevel && prev.shopLevel < recipe.unlockLevel) return prev;

      for (const [res, amount] of Object.entries(recipe.cost)) {
        if ((prev.resources[res]?.amount || 0) < amount) return prev;
      }

      const newResources = { ...prev.resources };
      for (const [res, amount] of Object.entries(recipe.cost)) {
        newResources[res] = { ...newResources[res], amount: newResources[res].amount - amount };
      }

      const finishTime = Date.now() + recipe.craftTime * 1000;
      return {
        ...prev,
        resources: newResources,
        craftingQueue: [...prev.craftingQueue, { recipeId, finishTime }],
      };
    });
  }, []);

  const stockItem = useCallback((itemId, slotIndex) => {
    setState(prev => {
      if (slotIndex < 0 || slotIndex >= prev.stocked.length) return prev;
      const item = prev.inventory.find(it => it.id === itemId);
      if (!item) return prev;
      const newStocked = [...prev.stocked];
      newStocked[slotIndex] = itemId;
      return { ...prev, stocked: newStocked };
    });
  }, []);

  const unstockItem = useCallback((slotIndex) => {
    setState(prev => {
      const newStocked = [...prev.stocked];
      newStocked[slotIndex] = null;
      return { ...prev, stocked: newStocked };
    });
  }, []);

  const hireHero = useCallback((classKey) => {
    setState(prev => {
      const cls = HERO_CLASSES[classKey];
      if (!cls) return prev;
      const upgrade = SHOP_UPGRADES.find(u => u.level === prev.shopLevel) || SHOP_UPGRADES[0];
      if (prev.heroes.length >= upgrade.maxHeroes) return prev;
      const cost = 200 + prev.heroes.length * 150;
      if (prev.gold < cost) return prev;

      const hero = {
        id: prev.nextHeroId,
        name: `${cls.name} ${prev.nextHeroId}`,
        class: classKey,
        emoji: cls.emoji,
        level: 1,
        power: cls.basePower,
        basePower: cls.basePower,
        status: 'idle',
        color: cls.color,
      };
      return {
        ...prev,
        gold: prev.gold - cost,
        heroes: [...prev.heroes, hero],
        nextHeroId: prev.nextHeroId + 1,
      };
    });
  }, []);

  const sendOnQuest = useCallback((heroId, questId) => {
    setState(prev => {
      const hero = prev.heroes.find(h => h.id === heroId);
      const quest = QUESTS[questId];
      if (!hero || hero.status !== 'idle' || !quest) return prev;
      if (hero.power < quest.minPower) return prev;
      if (quest.unlockLevel && prev.shopLevel < quest.unlockLevel) return prev;

      const finishTime = Date.now() + quest.duration * 1000;
      const newHeroes = prev.heroes.map(h => h.id === heroId ? { ...h, status: 'questing' } : h);
      return {
        ...prev,
        heroes: newHeroes,
        activeQuests: [...prev.activeQuests, { heroId, questId, finishTime }],
      };
    });
  }, []);

  const upgradeShop = useCallback(() => {
    setState(prev => {
      const nextLevel = prev.shopLevel + 1;
      const upgrade = SHOP_UPGRADES.find(u => u.level === nextLevel);
      if (!upgrade || !upgrade.cost || prev.gold < upgrade.cost) return prev;
      const newSlots = Array(upgrade.slots).fill(null);
      for (let i = 0; i < Math.min(prev.stocked.length, newSlots.length); i++) {
        newSlots[i] = prev.stocked[i];
      }
      return {
        ...prev,
        gold: prev.gold - upgrade.cost,
        shopLevel: nextLevel,
        stocked: newSlots,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...defaultState, lastUpdate: Date.now() });
  }, []);

  const value = {
    state,
    craft,
    stockItem,
    unstockItem,
    hireHero,
    sendOnQuest,
    upgradeShop,
    resetGame,
    RESOURCES,
    RECIPES,
    HERO_CLASSES,
    QUESTS,
    SHOP_UPGRADES,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
