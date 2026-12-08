import React from 'react';
import { useGame } from '../GameContext';

export default function Crafting() {
  const { state, craft, RECIPES } = useGame();

  const canCraft = (recipe) => {
    if (recipe.unlockLevel && state.shopLevel < recipe.unlockLevel) return false;
    for (const [res, amt] of Object.entries(recipe.cost)) {
      if ((state.resources[res]?.amount || 0) < amt) return false;
    }
    return true;
  };

  return (
    <div className="panel">
      <h2>🔨 Crafting</h2>
      <p className="subtitle">Craft gear to sell or equip your heroes!</p>

      {state.craftingQueue.length > 0 && (
        <div className="queue">
          <h3>In Progress</h3>
          {state.craftingQueue.map((c, i) => {
            const recipe = RECIPES[c.recipeId];
            const remaining = Math.max(0, Math.ceil((c.finishTime - Date.now()) / 1000));
            return (
              <div key={i} className="queue-item">
                {recipe?.emoji} {recipe?.name} — {remaining}s left
              </div>
            );
          })}
        </div>
      )}

      <div className="recipes-grid">
        {Object.values(RECIPES).map(recipe => {
          const locked = recipe.unlockLevel && state.shopLevel < recipe.unlockLevel;
          const affordable = canCraft(recipe);
          return (
            <div key={recipe.id} className={`recipe-card ${locked ? 'locked' : ''} ${affordable ? 'can-craft' : ''}`}>
              <div className="recipe-header">
                <span className="item-emoji">{recipe.emoji}</span>
                <div>
                  <strong>{recipe.name}</strong>
                  <div className="tier">Tier {recipe.tier}</div>
                </div>
              </div>
              <p className="desc">{recipe.description}</p>
              <div className="cost">
                {Object.entries(recipe.cost).map(([res, amt]) => (
                  <span key={res} className={state.resources[res]?.amount >= amt ? 'ok' : 'missing'}>
                    {amt} {res}
                  </span>
                ))}
              </div>
              <div className="stats-row">
                <span>Value: {recipe.value} 🪙</span>
                <span>Power: ⚡{recipe.power}</span>
                <span>Time: {recipe.craftTime}s</span>
              </div>
              {locked ? (
                <div className="locked-msg">Unlocks at Shop Lv. {recipe.unlockLevel}</div>
              ) : (
                <button
                  className="btn craft-btn"
                  disabled={!affordable}
                  onClick={() => craft(recipe.id)}
                >
                  {affordable ? 'Craft' : 'Not enough resources'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
