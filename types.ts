export type ItemSlot = 'head' | 'body' | 'legs' | 'tool';
export type ItemType = 'gear' | 'consumable' | 'keyItem';

export interface InventoryItem {
  id: string; // Unique ID for React keys
  name: string;
  description: string;
  type: ItemType;
  slot: ItemSlot | null; // null for non-equippable items
}

export type EquippedGear = {
  [key in ItemSlot]?: InventoryItem;
};

export interface PlayerStats {
  pokedexCount: number;
  pokeballs: number;
  artistCred: number;
  muscleMass: number;
  inventory: InventoryItem[];
  equipped: EquippedGear;
}

export interface PokemonEncounter {
  name: string;
  description: string;
}

export type GameState = 'INTRO' | 'ROAMING' | 'ENCOUNTER' | 'FISHING' | 'CAUGHT_POKEMON' | 'ERROR' | 'LOADING';

export interface GeminiResponse {
  storyText: string;
  choices: string[];
  gameState: GameState;
  updatedStats?: Partial<Pick<PlayerStats, 'pokedexCount' | 'pokeballs' | 'artistCred' | 'muscleMass'>>;
  encounter?: PokemonEncounter | null;
  newItem?: Omit<InventoryItem, 'id'>;
}
