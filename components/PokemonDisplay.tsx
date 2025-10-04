
import React from 'react';
import type { PokemonEncounter } from '../types';

interface PokemonDisplayProps {
  encounter: PokemonEncounter | null;
}

const PokemonDisplay: React.FC<PokemonDisplayProps> = ({ encounter }) => {
  if (!encounter) return null;

  const imageUrl = `https://img.pokemondb.net/artwork/large/${encounter.name.toLowerCase()}.jpg`;

  return (
    <div className="bg-slate-800 border-2 border-slate-600 p-4 rounded-lg shadow-inner w-full flex flex-col items-center animate-fade-in">
      <h3 className="text-xl mb-2 text-red-500">WILD POKEMON APPEARED!</h3>
      <img
        src={imageUrl}
        alt={`Image of ${encounter.name}`}
        className="h-40 w-40 object-contain bg-slate-700 rounded-md p-2 border border-slate-500 my-2"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'https://picsum.photos/160/160';
          (e.target as HTMLImageElement).alt = `Placeholder for ${encounter.name}`;
        }}
      />
      <p className="text-center text-sm mt-2 text-gray-300">{encounter.description}</p>
    </div>
  );
};

export default PokemonDisplay;
