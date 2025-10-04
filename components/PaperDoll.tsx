
import React from 'react';
import type { EquippedGear } from '../types';
import { paperDollAssets } from './PaperDollAssets';

interface PaperDollProps {
  equipped: EquippedGear;
}

const PaperDoll: React.FC<PaperDollProps> = ({ equipped }) => {
  return (
    <div className="bg-slate-800 border-2 border-slate-600 p-4 rounded-lg shadow-inner flex flex-col items-center">
      <h2 className="text-lg mb-4 text-center text-yellow-400 border-b-2 border-slate-600 pb-2 w-full">EQUIPPED</h2>
      <div className="relative w-48 h-72">
        <img 
            src={paperDollAssets.base} 
            alt="Pixel art of Dratini, a jacked Indigenous woman with dark hair"
            className="absolute top-0 left-0 w-full h-full object-contain bg-slate-700 rounded"
            style={{ imageRendering: 'pixelated' }}
        />
        {equipped.legs && <img src={paperDollAssets.legs} alt={equipped.legs.name} className="absolute top-0 left-0 w-full h-full object-contain" style={{ imageRendering: 'pixelated' }} />}
        {equipped.body && <img src={paperDollAssets.body} alt={equipped.body.name} className="absolute top-0 left-0 w-full h-full object-contain" style={{ imageRendering: 'pixelated' }} />}
        {equipped.head && <img src={paperDollAssets.head} alt={equipped.head.name} className="absolute top-0 left-0 w-full h-full object-contain" style={{ imageRendering: 'pixelated' }} />}
        {equipped.tool && <img src={paperDollAssets.tool} alt={equipped.tool.name} className="absolute top-0 left-0 w-full h-full object-contain" style={{ imageRendering: 'pixelated' }} />}
      </div>
    </div>
  );
};

export default PaperDoll;
