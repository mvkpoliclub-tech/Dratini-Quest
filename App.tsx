import React, { useState, useEffect, useCallback } from 'react';
import type { PlayerStats as PlayerStatsType, GameState, PokemonEncounter, GeminiResponse, InventoryItem, ItemSlot } from './types';
import { INITIAL_PLAYER_STATS } from './constants';
import { getGameUpdate } from './services/geminiService';
import PlayerStats from './components/PlayerStats';
import AdventureLog from './components/AdventureLog';
import ActionButtons from './components/ActionButtons';
import PokemonDisplay from './components/PokemonDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import FishingGame from './components/FishingGame';
import PaperDoll from './components/PaperDoll';
import Inventory from './components/Inventory';

const App: React.FC = () => {
  const [stats, setStats] = useState<PlayerStatsType>(INITIAL_PLAYER_STATS);
  const [gameState, setGameState] = useState<GameState>('INTRO');
  const [log, setLog] = useState<string[]>([]);
  const [choices, setChoices] = useState<string[]>([]);
  const [encounter, setEncounter] = useState<PokemonEncounter | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processResponse = useCallback((response: GeminiResponse) => {
    setLog(prev => [...prev, response.storyText]);
    setChoices(response.choices);
    setGameState(response.gameState);
    setEncounter(response.encounter || null);
    
    let statsUpdate = { ...response.updatedStats };
    let inventoryUpdate = {};

    if (response.newItem) {
        const newItem: InventoryItem = {
            ...response.newItem,
            id: `${response.newItem.name}-${Date.now()}`
        };
        inventoryUpdate = { inventory: [...stats.inventory, newItem] };
        setLog(prev => [...prev, `Dratini found: ${newItem.name}!`]);
    }

    setStats(prev => ({ ...prev, ...statsUpdate, ...inventoryUpdate }));

  }, [stats.inventory]);

  const handleAction = useCallback(async (action: string) => {
    setGameState('LOADING');
    setChoices([]);
    setError(null);
    setEncounter(null);

    try {
      const response = await getGameUpdate(action, stats, log);
      processResponse(response);
    } catch (err) {
      setError('An ancient Pokémon power is interfering with transmissions. Please try again.');
      setGameState('ERROR');
      setChoices(['Try again']);
    }
  }, [stats, log, processResponse]);
  
  const handleFishingResult = (result: 'success' | 'failure') => {
    handleAction(`The fishing attempt was a ${result}.`);
  };

  const handleEquipItem = (item: InventoryItem) => {
    if (!item.slot) return;
    setStats(prev => ({
        ...prev,
        equipped: {
            ...prev.equipped,
            [item.slot!]: item,
        }
    }));
  };

  const handleUnequipItem = (slot: ItemSlot) => {
    setStats(prev => {
        const newEquipped = { ...prev.equipped };
        delete newEquipped[slot];
        return { ...prev, equipped: newEquipped };
    });
  };

  useEffect(() => {
    if (gameState === 'INTRO') {
        handleAction("Start the game.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-slate-900 text-white min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto space-y-4">
        <header className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl text-yellow-400 tracking-wider">Yellowknife Pokedex Quest</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <aside className="lg:col-span-1 space-y-4">
                <PlayerStats stats={stats} />
                <PaperDoll equipped={stats.equipped} />
                <Inventory 
                    inventory={stats.inventory} 
                    equipped={stats.equipped} 
                    onEquip={handleEquipItem} 
                    onUnequip={handleUnequipItem}
                />
            </aside>

            {/* Right Column */}
            <main className="lg:col-span-2 space-y-4">
                {encounter && <PokemonDisplay encounter={encounter} />}
                <AdventureLog log={log} />
                {gameState === 'FISHING' && <FishingGame onResult={handleFishingResult} />}
                {error && <p className="text-red-500 bg-red-900/50 p-3 rounded-md border border-red-600">{error}</p>}
                {gameState === 'LOADING' && <LoadingSpinner />}
                {choices.length > 0 && (
                    <ActionButtons choices={choices} onAction={handleAction} disabled={gameState === 'LOADING'} />
                )}
            </main>
        </div>
      </div>
    </div>
  );
};

export default App;
