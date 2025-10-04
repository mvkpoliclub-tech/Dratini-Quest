
import React from 'react';
import type { InventoryItem, EquippedGear, ItemSlot } from '../types';

interface InventoryProps {
  inventory: InventoryItem[];
  equipped: EquippedGear;
  onEquip: (item: InventoryItem) => void;
  onUnequip: (slot: ItemSlot) => void;
}

const Inventory: React.FC<InventoryProps> = ({ inventory, equipped, onEquip, onUnequip }) => {
  const isEquipped = (item: InventoryItem): boolean => {
    if (!item.slot) return false;
    return equipped[item.slot]?.id === item.id;
  };

  return (
    <div className="bg-slate-800 border-2 border-slate-600 p-4 rounded-lg shadow-inner">
       <h2 className="text-lg mb-4 text-center text-yellow-400 border-b-2 border-slate-600 pb-2 w-full">INVENTORY</h2>
      {inventory.length === 0 ? (
        <p className="text-slate-400 text-center text-sm py-4">Your pockets are empty...</p>
      ) : (
        <ul className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {inventory.map((item) => (
            <li key={item.id} className="bg-slate-700 p-2 rounded flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-yellow-300">{item.name}</p>
                <p className="text-slate-300 text-[10px] italic">{item.description}</p>
              </div>
              {item.slot && (
                isEquipped(item) ? (
                   <button 
                    onClick={() => onUnequip(item.slot!)}
                    className="bg-red-600 text-white px-2 py-1 rounded text-[10px] hover:bg-red-500"
                    >Unequip</button>
                ) : (
                    <button 
                    onClick={() => onEquip(item)}
                    className="bg-green-600 text-white px-2 py-1 rounded text-[10px] hover:bg-green-500"
                    >Equip</button>
                )
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Inventory;
