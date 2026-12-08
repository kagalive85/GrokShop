import React from 'react';
import { useGame } from '../GameContext';

export default function Quests() {
  const { state, QUESTS } = useGame();

  return (
    <div className="panel">
      <h2>🗺️ Quests</h2>
      <p className="subtitle">Available adventures for your heroes.</p>
      <div className="quests-list">
        {Object.values(QUESTS).map(quest => {
          const locked = quest.unlockLevel && state.shopLevel < quest.unlockLevel;
          const active = state.activeQuests.some(q => q.questId === quest.id);
          return (
            <div key={quest.id} className={`quest-card ${locked ? 'locked' : ''}`}>
              <div className="quest-header">
                <span className="item-emoji">{quest.emoji}</span>
                <strong>{quest.name}</strong>
                {active && <span className="active-badge">Active</span>}
              </div>
              <p>{quest.description}</p>
              <div className="quest-details">
                <span>Duration: {quest.duration}s</span>
                <span>Min Power: ⚡{quest.minPower}</span>
              </div>
              <div className="rewards">
                Rewards: {quest.rewards.gold && `${quest.rewards.gold} 🪙`}
                {quest.rewards.iron && ` • ${quest.rewards.iron} iron`}
                {quest.rewards.wood && ` • ${quest.rewards.wood} wood`}
                {quest.rewards.leather && ` • ${quest.rewards.leather} leather`}
                {quest.rewards.herbs && ` • ${quest.rewards.herbs} herbs`}
                {quest.rewards.gems && ` • ${quest.rewards.gems} 💎`}
              </div>
              {locked && <div className="locked-msg">Unlocks at Shop Level {quest.unlockLevel}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
