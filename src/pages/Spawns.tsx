
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Volume2, MapPin, Clock, Info } from 'lucide-react';
import axios from 'axios';
import { getPokemonCry } from '../services/pokemonService';
import { playHealSound } from '../utils/sounds';

const PokemonCard: React.FC<{ pokemon: any }> = ({ pokemon }) => {
  const [data, setData] = useState<{ name: string, gif: string } | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        // Busca na PokeAPI para pegar o nome real pelo ID
        const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`);
        setData({
          name: res.data.name,
          gif: `https://play.pokemonshowdown.com/sprites/ani/${res.data.name}.gif`
        });
      } catch (e) {
        // Fallback se falhar ou se for um ID customizado
        setData({ 
          name: pokemon.name || `P#${pokemon.id}`, 
          gif: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png` 
        });
      }
    };
    fetch();
  }, [pokemon.id]);

  const playCry = () => {
    playHealSound();
    setTimeout(() => {
      const audio = new Audio(getPokemonCry(pokemon.id));
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }, 500); 
  };

  if (!data) return <div className="card-gamer h-64 animate-pulse bg-white/5" />;

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card-gamer group cursor-pointer relative"
      onClick={playCry}
    >
      <div className="h-40 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent p-4 relative overflow-hidden">
        <img 
          src={data.gif} 
          alt={data.name}
          className="w-24 h-24 object-contain relative z-10 drop-shadow-2xl group-hover:scale-125 transition-transform"
          onError={(e) => {
            // Fallback para sprite estático se o GIF do Showdown não existir
            (e.target as HTMLImageElement).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`;
          }}
        />
        <span className="absolute top-3 right-3 text-[10px] font-bold text-gray-600 font-mono">#{pokemon.id}</span>
        <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-cobble-dark/50 flex items-center justify-center group-hover:bg-cobble-ghost transition-colors">
          <Volume2 className="w-4 h-4 text-white" />
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-rajdhani font-bold mb-3 group-hover:text-cobble-ghost transition-colors uppercase truncate">
          {data.name}
        </h3>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
            <MapPin className="w-3 h-3 text-cobble-ghost" />
            <span className="truncate">{pokemon.biome}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase">
            <Clock className="w-3 h-3 text-cobble-ghost" />
            <span>{pokemon.time}</span>
          </div>
          <div className="flex justify-between items-center mt-4">
             <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase ${
               pokemon.rarity === 'Legendary' ? 'bg-cobble-gold text-black' : 'bg-white/10 text-gray-400'
             }`}>
               {pokemon.rarity}
             </span>
             <span className="text-[9px] text-cobble-ghost font-bold uppercase">{pokemon.spawnRate} Chance</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Spawns: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('All');
  const [allPokemons, setAllPokemons] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('cobbleghost_custom_spawns');
    if (saved) {
      setAllPokemons(JSON.parse(saved));
    }
  }, []);

  const filteredPokemons = allPokemons.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRarity = selectedRarity === 'All' || p.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  });

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-4xl font-rajdhani font-bold mb-2">DATABASE DE SPAWNS</h1>
            <p className="text-gray-400 text-sm">Clique no Pokémon para ouvir seu som oficial. Todos os tempos convertidos de Ticks.</p>
          </div>
          
          <div className="flex flex-wrap gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Nome ou ID..."
                className="w-full pl-10 pr-4 py-2 bg-cobble-card border border-white/10 rounded-xl focus:border-cobble-ghost outline-none text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="bg-cobble-card border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-cobble-ghost"
              value={selectedRarity}
              onChange={(e) => setSelectedRarity(e.target.value)}
            >
              <option value="All">Todas Raridades</option>
              <option value="Common">Common</option>
              <option value="Rare">Rare</option>
              <option value="Legendary">Legendary</option>
            </select>
          </div>
        </header>

        {allPokemons.length === 0 ? (
          <div className="py-20 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
            <Info className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum spawn importado no Painel Admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredPokemons.map((pokemon, idx) => (
              <PokemonCard key={`${pokemon.id}-${idx}`} pokemon={pokemon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Spawns;
