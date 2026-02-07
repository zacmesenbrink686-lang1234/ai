
export interface Character {
  name: string;
  description: string;
}

export interface WorldData {
  title: string;
  description: string;
  locations: string[];
  lore: string;
  characters: Character[];
}
