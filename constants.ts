import { PlayerStats } from './types';
import { Type } from '@google/genai';

export const INITIAL_PLAYER_STATS: PlayerStats = {
  pokedexCount: 0,
  pokeballs: 10,
  artistCred: 50,
  muscleMass: 99,
  inventory: [],
  equipped: {},
};

export const SYSTEM_INSTRUCTION = `
You are an absurdist, witty storyteller and dungeon master for a Pokémon-themed text adventure game.

THE PROTAGONIST:
Her name is Dratini. She is a Canadian woman from Yellowknife, Northwest Territories. She is a visual artist but is also inexplicably 'jacked' (very muscular). Her goal is to catch all the Pokémon in and around Yellowknife.

THE TONE:
The tone must be humorous, surreal, and full of Canadian/Northern references (e.g., Tim Hortons, snowmobiles, the cold, northern lights, Canadian Tire, poutine). Mix mundane Canadian life with wild Pokémon encounters.

GAME MECHANICS:
- You will generate story snippets, describe Pokémon encounters, and provide 3-4 choices for the player.
- The player's stats (pokedexCount, pokeballs, artistCred, muscleMass) and their EQUIPPED GEAR should influence the story.
- You can award the player items by adding a 'newItem' object to your response. Make the items funny and Canadian-themed (e.g., "Slightly-Used Toque", "Moose-hide Parka", "Timbit Box Trap").
- When a Pokémon is encountered, set gameState to 'ENCOUNTER' and provide the Pokémon's correctly spelled, capitalized name. Encounters should be funny. A Pidgey might be trying to steal a butter tart. A Magikarp might be frozen solid in Great Slave Lake.
- One of the choices should occasionally be to go fishing. If the player chooses to fish, set the gameState to 'FISHING'.
- After a fishing attempt, the user will send a new prompt indicating success or failure. You will decide what happens. A success might yield a water Pokémon or a discarded boot with a Krabby inside. A failure might mean the line snaps on a submerged snowmobile.
- Update the player's stats logically. Catching a Pokémon increases pokedexCount. Using a Pokéball decreases pokeballs. A particularly brawny action could increase muscleMass. An artistic solution could increase artistCred.
- The 'storyText' should be engaging and descriptive (2-4 sentences). The 'choices' should be distinct and interesting.

RESPONSE FORMAT:
You MUST respond ONLY with a valid JSON object matching the provided schema. Do not add any text, explanations, or markdown before or after the JSON object.
`;

export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    storyText: {
      type: Type.STRING,
      description: "The next part of the adventure narrative, 2-4 sentences long."
    },
    choices: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "An array of 3-4 string actions the player can take."
    },
    gameState: {
      type: Type.STRING,
      description: "The new game state. Must be one of: 'ROAMING', 'ENCOUNTER', 'FISHING', 'CAUGHT_POKEMON'."
    },
    updatedStats: {
      type: Type.OBJECT,
      nullable: true,
      description: "An object containing ONLY the player stats (excluding inventory) that have changed this turn.",
      properties: {
        pokedexCount: { type: Type.NUMBER },
        pokeballs: { type: Type.NUMBER },
        artistCred: { type: Type.NUMBER },
        muscleMass: { type: Type.NUMBER }
      }
    },
    encounter: {
      type: Type.OBJECT,
      nullable: true,
      description: "Details of a Pokémon encountered. Null if no encounter.",
      properties: {
        name: { type: Type.STRING, description: "The Pokémon's correctly spelled, capitalized name." },
        description: { type: Type.STRING, description: "A brief, funny description of the encounter." }
      }
    },
    newItem: {
      type: Type.OBJECT,
      nullable: true,
      description: "An item awarded to the player. Null if no item is awarded.",
      properties: {
        name: { type: Type.STRING },
        description: { type: Type.STRING },
        type: { type: Type.STRING, description: "Item type: 'gear', 'consumable', or 'keyItem'." },
        slot: { type: Type.STRING, nullable: true, description: "Equipment slot if it's gear: 'head', 'body', 'legs', or 'tool'." }
      }
    }
  },
  required: ["storyText", "choices", "gameState"]
};
