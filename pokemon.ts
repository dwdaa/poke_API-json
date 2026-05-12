export interface Pokemon {
  name: string;
  base_experience: number;
  types: { type: { name: string } }[];
}

export const fetchPokemon = async (id: number): Promise<Pokemon> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  return response.json();
};

export const isReadyForBattle = (poke: Pokemon): boolean => {
  const isFire = poke.types.some(t => t.type.name === 'fire');
  return isFire ? poke.base_experience >= 100 : poke.base_experience >= 50;
};