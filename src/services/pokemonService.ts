
import axios from 'axios';
import { Pokemon } from '../types';

const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export const fetchPokemonData = async (idOrName: string | number): Promise<Partial<Pokemon>> => {
  try {
    const response = await axios.get(`${POKEAPI_BASE}/pokemon/${idOrName.toString().toLowerCase()}`);
    const data = response.data;
    
    return {
      id: data.id,
      name: data.name,
      types: data.types.map((t: any) => t.type.name),
      sprite: data.sprites.front_default,
      gif: `https://play.pokemonshowdown.com/sprites/ani/${data.name}.gif`,
      cry: `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${data.id}.ogg`
    };
  } catch (error) {
    console.error('Error fetching pokemon data:', error);
    return {};
  }
};

export const getPokemonShowdownGif = (name: string) => {
  return `https://play.pokemonshowdown.com/sprites/ani/${name.toLowerCase()}.gif`;
};

export const getPokemonCry = (id: number) => {
  return `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`;
};
