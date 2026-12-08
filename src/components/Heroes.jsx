import React from 'react';
import { useGame } from '../GameContext';

export default function Heroes() {
  const { state, hireHero, sendOnQuest, HERO_CLASSES, QUESTS, SHOP_UPGRADES } = useGame();
  const upgrade = SHOP_UPGRADES.find(u => u.level === state.shopLevel) || SHOP_UPGRADES[0];

  const availableQuests = Object.values(QUESTS).filter(q => !q.unlockLevel || state.shopLevel >= q.unlockLevel);

  return (
    <div className="panel">
      <h2>⚔️ Heroes</h2>
      <p className="subtitle">Hire adventurers and send them on quests for loot!</p>
      <p>Heroes: {state.heroes.length} / {upgrade.maxHeroes}</p>

      <div className="hire-section">
        <h3>Hire New Hero</h3>
        <div className="class-buttons">
          {Object.entries(HERO_CLASSES).map(([key, cls]) => {
            const cost = 200 + state.heroes.length * 150;
            return (
              <button
                key={key}
                className="btn class-btn"
                style={{ borderColor: cls.color }}
                onClick={() => hireHero(key)}
                disabled={state.heroes.length >= upgrade.maxHeroes || state.gold < cost}
              >
                {cls.emoji} {cls.name}<br />
                <small>{cost} 🪙</small>
              </button>
            );
          })}
        </div>
      </div>

      <div className="heroes-list">
        {state.heroes.length === 0 && <p className="empty">No heroes yet. Hire one!</p>}
        {state.heroes.map(hero => (
          <div key={hero.id} className={`hero-card ${hero.status}`} style={{ borderLeft: `4px solid ${hero.color}` }}>
            <div className="hero-header">
              <span className="item-emoji">{hero.emoji}</span>
              <div>
                <strong>{hero.name}</strong>
                <div className="class">{HERO_CLASSES[hero.class]?.name}</div>
              </div>
              <div className="power">⚡ {hero.power}</div>
            </div>
            <div className="status">Status: {hero.status === 'questing' ? 'On quest' : 'Idle'}</div>
            {hero.status === 'idle' && (
              <div className="quest-select">
                <select onChange={(e) => e.target.value && sendOnQuest(hero.id, e.target.value)} defaultValue="">
                  <option value="">Send on quest...</option>
                  {availableQuests.map(q => (
                    <option key={q.id} value={q.id} disabled={hero.power < q.minPower}>
                      {q.emoji} {q.name} (need ⚡{q.minPower})
                    </option>
                  ))}
                </select>
              </div>
            )}
            {hero.status === 'questing' && (
              <div className="questing">
                {(() => {
                  const aq = state.activeQuests.find(q => q.heroId === hero.id);
                  if (!aq) return null;
                  const remaining = Math.max(0, Math.ceil((aq.finishTime - Date.now()) / 1000));
                  const quest = QUESTS[aq.questId];
                  return `${quest?.name} — ${remaining}s remaining`;
                })()}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
