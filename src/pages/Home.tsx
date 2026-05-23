
import React from 'react';
import { motion } from 'framer-motion';
import { Sword, Trophy, MessageSquare, ExternalLink, Copy, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { playSelectSound } from '../utils/sounds';

const Home: React.FC = () => {
  const [updates, setUpdates] = React.useState<any[]>([]);
  const [ranking, setRanking] = React.useState<any[]>([]);

  React.useEffect(() => {
    setUpdates(JSON.parse(localStorage.getItem('cg_updates') || '[]'));
    setRanking(JSON.parse(localStorage.getItem('cg_ranking') || '[]'));
  }, []);

  const handleCopyIP = () => {
    playSelectSound();
    navigator.clipboard.writeText('lindacobbleghost.bedhost.com.br:14180');
    alert('IP Copiado!');
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cobble-dark/40 via-cobble-dark/80 to-cobble-dark z-10" />
          <img 
            src="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover scale-110 blur-[2px]"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-cobble-ghost font-rajdhani font-bold tracking-[0.3em] uppercase mb-4">Bem-vindo ao Cobbleghost</h2>
            <h1 className="text-5xl md:text-8xl font-rajdhani font-bold mb-8 leading-tight">
              SUA JORNADA <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cobble-ghost to-cobble-accent">LENDÁRIA</span> COMEÇA AQUI
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              O mais completo servidor de Cobblemon. Captura, treine e batalhe em um mundo 
              totalmente customizado com economia real e eventos diários.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/spawns" onClick={playSelectSound} className="btn-primary flex items-center gap-2 group">
                <Sword className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Explorar Mundo
              </Link>
              <button onClick={handleCopyIP} className="btn-secondary flex items-center gap-2 border border-white/10 hover:border-cobble-ghost/50">
                <Copy className="w-5 h-5" />
                Copiar IP do Servidor
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Info Section */}
      <section className="py-24 bg-cobble-dark relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a 
              href="https://cbg-67-aura.vercel.app/" 
              target="_blank" 
              rel="noreferrer" 
              onClick={playSelectSound}
              className="card-gamer p-8 bg-gradient-to-br from-cobble-card to-cobble-dark group border-cobble-ghost/30 hover:scale-105 transition-all"
            >
              <div className="w-14 h-14 bg-cobble-ghost/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cobble-ghost/20 transition-colors">
                <Trophy className="w-8 h-8 text-cobble-ghost" />
              </div>
              <h3 className="text-2xl font-rajdhani mb-2 flex items-center gap-2">Campeonatos <ExternalLink className="w-4 h-4" /></h3>
              <p className="text-gray-400">Acompanhe as chaves, resultados e premiações em nosso site oficial de torneios.</p>
            </a>
            
            <div className="card-gamer p-8 bg-gradient-to-br from-cobble-card to-cobble-dark group">
              <div className="w-14 h-14 bg-cobble-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cobble-accent/20 transition-colors">
                <Globe className="w-8 h-8 text-cobble-accent" />
              </div>
              <h3 className="text-2xl font-rajdhani mb-2">Comunidade Ativa</h3>
              <p className="text-gray-400">Junte-se a centenas de treinadores em nosso mundo vivo com IP fixo e estável.</p>
            </div>

            <div className="card-gamer p-8 bg-gradient-to-br from-cobble-card to-cobble-dark group">
              <div className="w-14 h-14 bg-cobble-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cobble-gold/20 transition-colors">
                <Trophy className="w-8 h-8 text-cobble-gold" />
              </div>
              <h3 className="text-2xl font-rajdhani mb-2">Torneios Épicos</h3>
              <p className="text-gray-400">Premiações em dinheiro, itens raros e títulos exclusivos para os melhores mestres.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Content Section */}
      <section className="py-24 bg-cobble-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Update Logs Preview */}
            <div className="card-gamer p-8">
              <div className="flex items-center gap-3 mb-6">
                <Zap className="w-6 h-6 text-cobble-ghost" />
                <h3 className="text-2xl font-rajdhani font-bold uppercase">Últimos Updates</h3>
              </div>
              <div className="space-y-6">
                {updates.length > 0 ? updates.slice(0, 3).map(u => (
                  <div key={u.id} className="border-l-2 border-cobble-ghost/30 pl-4 py-1">
                    <span className="text-[10px] text-gray-500 font-bold uppercase">{u.date}</span>
                    <h4 className="font-bold text-white mb-1">{u.title}</h4>
                    <p className="text-sm text-gray-400">{u.description}</p>
                  </div>
                )) : <p className="text-gray-500 text-sm italic">Nenhum update registrado.</p>}
              </div>
            </div>

            {/* Top Compradores Preview */}
            <div className="card-gamer p-8 border-cobble-gold/20">
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="w-6 h-6 text-cobble-gold" />
                <h3 className="text-2xl font-rajdhani font-bold uppercase">Top Compradores</h3>
              </div>
              <div className="space-y-4">
                {ranking.length > 0 ? ranking.slice(0, 10).map((p, i) => (
                  <div key={p.id} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-cobble-gold text-black' : 'bg-white/10 text-gray-400'}`}>
                        {i + 1}º
                      </span>
                      <span className="font-bold">{p.username}</span>
                    </div>
                    <span className="text-cobble-ghost font-bold text-sm">R$ {p.totalSpent.toFixed(2)}</span>
                  </div>
                )) : <p className="text-gray-500 text-sm italic">O ranking será atualizado em breve.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discord Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-cobble-accent/20 to-cobble-ghost/20 border border-cobble-ghost/30 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-rajdhani font-bold mb-6">Comunidade Oficial</h2>
              <p className="text-gray-300 text-lg mb-8">
                Junte-se ao nosso Discord para ficar por dentro de todos os eventos e novidades.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => {
                    playSelectSound();
                    navigator.clipboard.writeText('https://discord.gg/92Ps63DP6D');
                    alert('Link do Discord copiado!');
                  }}
                  className="px-8 py-4 bg-[#5865F2] text-white font-bold rounded-xl hover:bg-[#4752C4] transition-all transform hover:-translate-y-1 shadow-xl flex items-center gap-3"
                >
                  <MessageSquare className="w-6 h-6" />
                  Copiar Link Discord
                </button>
                <div className="bg-cobble-card border border-white/10 px-6 py-4 rounded-xl flex flex-col justify-center">
                  <span className="text-[10px] text-gray-500 uppercase font-bold mb-1">IP do Servidor</span>
                  <span className="text-sm font-mono text-cobble-gold">lindacobbleghost.bedhost.com.br:14180</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
