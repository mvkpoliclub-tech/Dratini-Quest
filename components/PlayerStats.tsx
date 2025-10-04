
import React from 'react';
import type { PlayerStats as PlayerStatsType } from '../types';

interface PlayerStatsProps {
  stats: PlayerStatsType;
}

const StatItem: React.FC<{ label: string; value: number; icon: string }> = ({ label, value, icon }) => (
  <div className="flex items-center justify-between bg-slate-700 p-2 rounded text-xs transition-all duration-300 hover:bg-slate-600">
    <div className="flex items-center">
      <span className="mr-2 text-lg">{icon}</span>
      <span>{label}</span>
    </div>
    <span className="font-bold text-yellow-300">{value}</span>
  </div>
);

const PlayerStats: React.FC<PlayerStatsProps> = ({ stats }) => {
  return (
    <div className="bg-slate-800 border-2 border-slate-600 p-4 rounded-lg shadow-inner w-full">
      <h2 className="text-lg mb-4 text-center text-yellow-400 border-b-2 border-slate-600 pb-2">DRATINI'S STATS</h2>
      <div className="space-y-2">
        <StatItem label="Pokedex" value={stats.pokedexCount} icon="📚" />
        <StatItem label="Pokeballs" value={stats.pokeballs} icon="⚪" />
        <StatItem label="Artist Cred" value={stats.artistCred} icon="🎨" />
        <StatItem label="Muscle Mass" value={stats.muscleMass} icon="💪" />
      </div>
    </div>
  );
};

export default PlayerStats;
