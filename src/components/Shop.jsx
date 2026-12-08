import React, { useState } from 'react';
import { useGame } from '../GameContext';

export default function Shop() {
  const { state, stockItem, unstockItem } = useGame();
  const [selectedItem, setSelectedItem] = useState(null);

  const availableItems = state.inventory.filter(it => !state.stocked.includes(it.id));

  return (
    <div className="panel shop-panel">
      <h2>🛍️ Your Shop</h2>
      <p className="subtitle">Stock items for customers to buy! Sales happen automatically over time.</p>
      
      <div className="shop-slots">
        {state.stocked.map((itemId, idx) => {
          const item = state.inventory.find(it => it.id === itemId);
          return (
            <div key={idx} className={`shop-slot ${item ? 'filled' : 'empty'}`}>
              {item ? (
                <>
                  <div className="item-emoji">{item.emoji}</div>
                  <div className="item-name">{item.name}</div>
                  <div className="item-value">{item.value} 🪙</div>
                  <button className="btn small" onClick={() => unstockItem(idx)}>Remove</button>
                </>
              ) : (
                <div className="empty-slot">
                  Empty Slot
                  {selectedItem && (
                    <button className="btn" onClick={() => { stockItem(selectedItem, idx); setSelectedItem(null); }}>
                      Stock Here
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <h3>Inventory ({availableItems.length})</h3>
      <div className="inventory-grid">
        {availableItems.length === 0 && <p className="empty">No items. Craft some!</p>}
        {availableItems.map(item => (
          <div
            key={item.id}
            className={`inv-item ${selectedItem === item.id ? 'selected' : ''}`}
            onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
          >
            <div className="item-emoji">{item.emoji}</div>
            <div className="item-name">{item.name}</div>
            <div className="item-power">⚡ {item.power}</div>
            <div className="item-value">{item.value} 🪙</div>
          </div>
        ))}
      </div>
      <div className="stats">
        Total sales: {state.totalSales} • Crafted: {state.totalCrafted}
      </div>
    </div>
  );
}
