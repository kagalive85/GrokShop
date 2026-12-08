import React from 'react';
import { useGame } from '../GameContext';
import { RESOURCES } from '../data';

export default function Header() {
  const { state, upgradeShop, resetGame, SHOP_UPGRADES } = useGame();
  const nextUpgrade = SHOP_UPGRADES.find(u => u.level === state.shopLevel + 1);

  return (
    <header className="header">
      <div className="logo">
        <span className="logo-emoji">🏪</span>
        <h1>GrokShop</h1>
        <span className="shop-level">Lv. {state.shopLevel}</span>
      </div>
      <div className="resources-bar">
        <div className="resource gold">
          <span>🪙</span> {Math.floor(state.gold)}
        </div>
        <div className="resource gems">
          <span>💎</span> {state.gems}
        </div>
        {Object.entries(state.resources).map(([key, r]) => {
          const meta = RESOURCES[key] || {};
          return (
            <div key={key} className="resource" style={{ borderColor: meta.color || '#666' }}>
              <span>{meta.emoji || '❓'}</span>
              <span>{Math.floor(r.amount)}/{r.max}</span>
            </div>
          );
        })}
      </div>
      <div className="header-actions">
        {nextUpgrade && (
          <button className="btn upgrade" onClick={upgradeShop} disabled={state.gold < nextUpgrade.cost}>
            Upgrade Shop ({nextUpgrade.cost} 🪙)
          </button>
        )}
        <button className="btn small" onClick={resetGame}>Reset</button>
      </div>
    </header>
  );
}
