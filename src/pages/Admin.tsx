
import React, { useState, useEffect } from 'react';

import { 
  MessageSquare, FileJson, BarChart3, 
  Trash2, 
  Crown, Trophy, Zap, Trash
} from 'lucide-react';
import { VIP, TopBuyer, UpdateLog, Feedback } from '../types';
import { playSelectSound } from '../utils/sounds';

const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [spawnInput, setSpawnInput] = useState('');
  
  const [spawns, setSpawns] = useState<any[]>([]);
  const [vips, setVips] = useState<VIP[]>([]);
  const [updates, setUpdates] = useState<UpdateLog[]>([]);
  const [topBuyers, setTopBuyers] = useState<TopBuyer[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  // Carrega do localStorage ao montar o componente
  useEffect(() => {
    setSpawns(JSON.parse(localStorage.getItem('cg_spawns') || '[]'));
    setVips(JSON.parse(localStorage.getItem('cg_vips') || '[]'));
    setUpdates(JSON.parse(localStorage.getItem('cg_updates') || '[]'));
    setTopBuyers(JSON.parse(localStorage.getItem('cg_ranking') || '[]'));
    setFeedbacks(JSON.parse(localStorage.getItem('cg_feedbacks') || '[]'));
  }, []);

  const sync = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const tabs = [
    { id: 'stats', label: 'Painel', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'spawns', label: 'Spawns (JSON)', icon: <FileJson className="w-4 h-4" /> },
    { id: 'vips', label: 'Gerenciar VIPs', icon: <Crown className="w-4 h-4" /> },
    { id: 'updates', label: 'Update Logs', icon: <Zap className="w-4 h-4" /> },
    { id: 'ranking', label: 'Ranking', icon: <Trophy className="w-4 h-4" /> },
    { id: 'feedback', label: 'Feedbacks', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  const doImportSpawns = () => {
    playSelectSound();
    try {
      const json = JSON.parse(spawnInput);
      let raw = [];
      if (json['minecraft:spawn_rules']?.conditions) raw = json['minecraft:spawn_rules'].conditions;
      else if (Array.isArray(json)) raw = json;

      const mapped = raw.map((c: any) => {
        const idRaw = c['minecraft:permute_type']?.[0]?.entity_type || c['minecraft:delay_filter']?.identifier || "p1";
        const id = parseInt(idRaw.split(':p')[1] || idRaw.split(':')[1] || idRaw) || 1;
        const chance = c['minecraft:delay_filter']?.spawn_chance || 1;
        const biome = c['minecraft:biome_filter']?.value || "Variado";
        
        // Extrai Ticks do formato Bedrock
        const minTicks = c['minecraft:delay_filter']?.min || 0;
        const maxTicks = c['minecraft:delay_filter']?.max || 0;

        return {
          id, 
          name: `P${id}`, 
          biome: biome, 
          spawnRate: `${chance}%`,
          rarity: chance < 1 ? 'Legendary' : 'Common', 
          time: `${(minTicks/20).toFixed(0)}s - ${(maxTicks/20).toFixed(0)}s`, // Converte ticks para segundos
          dimension: biome === 'hell' ? 'Nether' : 'Overworld', 
          types: ['normal'],
          ticks: { min: minTicks, max: maxTicks }
        };
      });
      setSpawns(mapped);
      sync('cg_spawns', mapped);
      localStorage.setItem('cobbleghost_custom_spawns', JSON.stringify(mapped));
      alert('Spawns Importados!');
    } catch (e) { alert('Erro no JSON'); }
  };

  const doAddVIP = () => {
    playSelectSound();
    const n = prompt('Nome:');
    const c = prompt('NOME DA CATEGORIA (Ex: VIPS, CHAVES, ITENS):', 'VIPS') || 'VIPS';
    const p = prompt('Preço:');
    const pk = prompt('Pokémon (GIF):', 'gengar') || 'gengar';
    const b = prompt('Vantagens (vírgula):');
    if (n && p && b) {
      const nl: VIP[] = [...vips, { 
        id: Math.random().toString(), 
        name: n, 
        category: c.toUpperCase(), 
        price: p, 
        pokemon: pk.toLowerCase(), 
        duration: 'Acesso', 
        color: '#7c3aed', 
        benefits: b.split(',').map(x => x.trim()) 
      }];
      setVips(nl); sync('cg_vips', nl);
    }
  };

  const doAddUpdate = () => {
    playSelectSound();
    const t = prompt('Título:');
    const d = prompt('Descrição:');
    if (t && d) {
      const nl = [{ id: Math.random().toString(), title: t, description: d, date: new Date().toLocaleDateString() }, ...updates];
      setUpdates(nl); sync('cg_updates', nl);
    }
  };

  const doAddRanking = () => {
    playSelectSound();
    const u = prompt('Jogador:');
    const v = Number(prompt('Valor Gasto:'));
    if (u && v) {
      const nl = [...topBuyers, { id: Math.random().toString(), username: u, totalSpent: v, rank: 0 }]
        .sort((a,b) => b.totalSpent - a.totalSpent).slice(0,10).map((x,i) => ({...x, rank: i+1}));
      setTopBuyers(nl); sync('cg_ranking', nl);
    }
  };

  const doDelete = (t: string, id: string) => {
    playSelectSound();
    if (t === 'vip') { const nl = vips.filter(x => x.id !== id); setVips(nl); sync('cg_vips', nl); }
    if (t === 'update') { const nl = updates.filter(x => x.id !== id); setUpdates(nl); sync('cg_updates', nl); }
    if (t === 'ranking') { const nl = topBuyers.filter(x => x.id !== id); setTopBuyers(nl); sync('cg_ranking', nl); }
    if (t === 'feedback') { const nl = feedbacks.filter(x => x.id !== id); setFeedbacks(nl); sync('cg_feedbacks', nl); }
  };

  const totalSales = topBuyers.reduce((acc, curr) => acc + curr.totalSpent, 0);

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-cobble-dark">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        <aside className="md:w-64 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                playSelectSound();
                setActiveTab(tab.id);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-cobble-ghost text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </aside>
        <main className="flex-grow">
          {activeTab === 'stats' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-gamer p-6 border-cobble-ghost/30">
                <h3 className="text-gray-400 text-xs uppercase mb-2">Total de Vendas Acumulado</h3>
                <p className="text-3xl font-bold font-rajdhani text-cobble-ghost">R$ {totalSales.toFixed(2)}</p>
              </div>
              <div className="card-gamer p-6">
                <h3 className="text-gray-400 text-xs uppercase mb-2">Servidor IP:Porta</h3>
                <p className="text-sm font-mono text-cobble-gold">lindacobbleghost.bedhost.com.br:14180</p>
              </div>
            </div>
          )}
          {activeTab === 'spawns' && (
            <div className="space-y-6">
              <div className="card-gamer p-6">
                <textarea 
                  className="w-full h-48 bg-cobble-dark border border-white/10 rounded-xl p-4 text-xs font-mono mb-4 outline-none focus:border-cobble-ghost"
                  placeholder='Cole o spawn_rules.json aqui...'
                  value={spawnInput} onChange={(e) => setSpawnInput(e.target.value)}
                />
                <button className="btn-primary" onClick={doImportSpawns}>Importar Agora</button>
              </div>
              <div className="card-gamer overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 uppercase font-bold text-gray-500">
                    <tr><th className="p-4">Pokémon</th><th className="p-4">Bioma</th><th className="p-4">Taxa</th></tr>
                  </thead>
                  <tbody>
                    {spawns.map((s, i) => (
                      <tr key={i} className="border-t border-white/5">
                        <td className="p-4 font-bold">{s.name}</td>
                        <td className="p-4 text-gray-400">{s.biome}</td>
                        <td className="p-4">{s.spawnRate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeTab === 'vips' && (
            <div className="space-y-6">
              <button className="btn-primary" onClick={doAddVIP}>+ Criar VIP</button>
              <div className="grid grid-cols-1 gap-4">
                {vips.map(v => (
                  <div key={v.id} className="card-gamer p-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <img src={`https://play.pokemonshowdown.com/sprites/ani/${v.pokemon}.gif`} className="w-12 h-12 object-contain" alt="p" />
                      <div>
                        <h4 className="font-bold">{v.name}</h4>
                        <p className="text-[10px] text-cobble-ghost uppercase font-bold">{v.category}</p>
                        <p className="text-xs text-gray-400">R$ {v.price}</p>
                      </div>
                    </div>
                    <button onClick={() => doDelete('vip', v.id)} className="text-red-500 p-2 hover:bg-red-500/10 rounded-lg"><Trash className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'updates' && (
            <div className="space-y-6">
              <button className="btn-primary" onClick={doAddUpdate}>+ Nova Log</button>
              {updates.map(u => (
                <div key={u.id} className="card-gamer p-6 flex justify-between items-center">
                  <div><h4 className="font-bold">{u.title}</h4><p className="text-sm text-gray-400">{u.description}</p></div>
                  <button onClick={() => doDelete('update', u.id)} className="text-red-500"><Trash className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'ranking' && (
            <div className="space-y-6">
              <button className="btn-primary" onClick={doAddRanking}>+ Registrar Comprador</button>
              <div className="card-gamer overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-xs text-gray-500 uppercase">
                    <tr><th className="p-4">Rank</th><th className="p-4">Jogador</th><th className="p-4">Total</th><th className="p-4">Ação</th></tr>
                  </thead>
                  <tbody>
                    {topBuyers.map(t => (
                      <tr key={t.id} className="border-t border-white/5">
                        <td className="p-4 font-bold">#{t.rank}</td>
                        <td className="p-4">{t.username}</td>
                        <td className="p-4 text-cobble-ghost font-bold">R$ {t.totalSpent}</td>
                        <td className="p-4"><button onClick={() => doDelete('ranking', t.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeTab === 'feedback' && (
            <div className="space-y-4">
              {feedbacks.map(f => (
                <div key={f.id} className="card-gamer p-6 flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-cobble-ghost">{f.username}</span>
                      <span className={`text-[8px] px-1 rounded font-black uppercase ${f.status === 'Resolved' ? 'bg-green-500 text-black' : 'bg-yellow-500 text-black'}`}>
                        {f.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300">{f.message}</p>
                  </div>
                  <div className="flex gap-2">
                    {f.status !== 'Resolved' && (
                      <button onClick={() => { playSelectSound(); const nl: Feedback[] = feedbacks.map(x => x.id === f.id ? {...x, status: 'Resolved'} : x); setFeedbacks(nl); sync('cg_feedbacks', nl); }} className="px-3 py-1 bg-green-600 text-white text-[10px] font-bold rounded">Resolver</button>
                    )}
                    <button onClick={() => doDelete('feedback', f.id)} className="px-3 py-1 bg-red-600/20 text-red-500 text-[10px] font-bold rounded">Excluir</button>
                  </div>
                </div>
              ))}
              {feedbacks.length === 0 && <p className="text-center text-gray-500 py-10">Nenhum feedback recebido.</p>}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Admin;
