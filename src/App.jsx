import React, { useState } from 'react';
import { GameProvider } from './GameContext';
import Header from './components/Header';
import Shop from './components/Shop';
import Crafting from './components/Crafting';
import Heroes from './components/Heroes';
import Quests from './components/Quests';
import './App.css';

function GameApp() {
  const [tab, setTab] = useState('shop');

  return (
    <div className="app">
      <Header />
      <nav className="tabs">
        <button className={tab === 'shop' ? 'active' : ''} onClick={() => setTab('shop')}>🛍️ Shop</button>
        <button className={tab === 'craft' ? 'active' : ''} onClick={() => setTab('craft')}>🔨 Craft</button>
        <button className={tab === 'heroes' ? 'active' : ''} onClick={() => setTab('heroes')}>⚔️ Heroes</button>
        <button className={tab === 'quests' ? 'active' : ''} onClick={() => setTab('quests')}>🗺️ Quests</button>
      </nav>
      <main className="main">
        {tab === 'shop' && <Shop />}
        {tab === 'craft' && <Crafting />}
        {tab === 'heroes' && <Heroes />}
        {tab === 'quests' && <Quests />}
      </main>
      <footer className="footer">
        GrokShop — a Shop Titans-inspired web game. Single-player, saves locally.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameApp />
    </GameProvider>
  );
}
