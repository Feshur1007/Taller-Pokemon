export interface Region {
  name: string;
  url: string;
}

export interface Type {
  name: string;
  url: string;
}

export interface PokemonSpecies {
  name: string;
  url: string;
}

export interface PokemonDetail {
  name: string;
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  types: { type: { name: string } }[];
  moves: { move: { name: string } }[];
}

export const getRegions = async (): Promise<{ results: Region[] }> => {
  const res = await fetch('https://pokeapi.co/api/v2/region/');
  return await res.json();
};

export const getPokedexByRegion = async (region: string): Promise<{ pokemon_entries: { pokemon_species: PokemonSpecies }[] }> => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokedex/${region}/`);
  return await res.json();
};

export const getPokemonDetail = async (nameOrId: string): Promise<PokemonDetail> => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}/`);
  return await res.json();
};

export const getTypes = async (): Promise<{ results: Type[] }> => {
  const res = await fetch('https://pokeapi.co/api/v2/type/');
  return await res.json();
};

export const getEvolutionChain = async (id: string): Promise<any> => {
  const res = await fetch(`https://pokeapi.co/api/v2/evolution-chain/${id}/`);
  return await res.json();
};