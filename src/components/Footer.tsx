
import React from 'react';
import { Link } from 'react-router-dom';
import { Ghost, MessageSquare, ExternalLink, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cobble-dark border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <Ghost className="w-8 h-8 text-cobble-ghost" />
              <span className="text-xl font-rajdhani font-bold tracking-tighter text-white">
                COBBLE<span className="text-cobble-ghost">GHOST</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              O portal definitivo para a sua jornada no servidor Cobbleghost. 
              Explore spawns, participe de eventos e torne-se o mestre lendário.
            </p>
            <div className="flex gap-4">
              <a href="https://discord.gg/92Ps63DP6D" target="_blank" rel="noreferrer" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-cobble-ghost hover:text-white transition-all text-gray-400">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-red-500 hover:text-white transition-all text-gray-400">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-pink-500 hover:text-white transition-all text-gray-400">
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-rajdhani font-bold mb-6 uppercase tracking-widest text-sm">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><Link to="/spawns" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Spawns dos Pokémons</Link></li>
              <li><Link to="/vip" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Vantagens VIP</Link></li>
              <li><Link to="/regras" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Regras do Servidor</Link></li>
              <li><Link to="/patch-notes" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Notas de Atualização</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-rajdhani font-bold mb-6 uppercase tracking-widest text-sm">Suporte</h4>
            <ul className="space-y-4">
              <li><Link to="/feedback" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Enviar Feedback</Link></li>
              <li><Link to="/ajuda" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Central de Ajuda</Link></li>
              <li><a href="https://discord.gg/92Ps63DP6D" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Suporte via Discord</a></li>
              <li><Link to="/termos" className="text-gray-400 hover:text-cobble-ghost transition-colors text-sm">Termos de Uso</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-rajdhani font-bold mb-6 uppercase tracking-widest text-sm">Servidor</h4>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-white">Servidor Online</span>
              </div>
              <p className="text-xs text-gray-400 mb-3">IP: jogar.cobbleghost.com</p>
              <button className="w-full py-2 bg-cobble-accent text-white rounded-lg text-xs font-bold hover:bg-cobble-ghost transition-colors">
                Copiar IP
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            &copy; 2024 Cobbleghost. Todos os direitos reservados. Pokémon é marca registrada da Nintendo.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-gray-500">Desenvolvido com ❤️ para treinadores</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
