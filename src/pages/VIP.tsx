
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Crown, Zap, Shield, Gift, Copy, CheckCircle2, QrCode } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { playRandomClick, playSelectSound } from '../utils/sounds';

const VIP: React.FC = () => {
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [vips, setVips] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('cg_vips');
    if (saved) setVips(JSON.parse(saved));
  }, []);

  const copyPix = () => {
    playSelectSound();
    navigator.clipboard.writeText('neverctt@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyDiscord = () => {
    playSelectSound();
    navigator.clipboard.writeText('https://discord.gg/92Ps63DP6D');
    alert('Link do Discord copiado!');
  };

  const categories = Array.from(new Set(vips.map(v => v.category)));

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cobble-ghost/10 border border-cobble-ghost/20 text-cobble-ghost text-sm font-bold uppercase tracking-widest mb-6"
          >
            <Crown className="w-4 h-4" /> Loja Cobbleghost
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-rajdhani font-bold mb-6">LOJA DE <span className="text-cobble-ghost">VANTAGENS</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
            Escolha sua categoria e turbine sua jornada no servidor.
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={copyDiscord} className="bg-[#5865F2] hover:bg-[#4752C4] px-6 py-2 rounded-lg font-bold text-sm transition-all">Copiar Discord</button>
            <div className="bg-cobble-card border border-white/10 px-6 py-2 rounded-lg text-xs font-mono text-cobble-gold flex items-center gap-2">
               IP: lindacobbleghost.bedhost.com.br:14180
            </div>
          </div>
        </header>

        {vips.length > 0 ? (
          <div className="space-y-20">
            {categories.map(cat => (
              <div key={cat} className="space-y-12">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-grow bg-gradient-to-r from-transparent to-cobble-ghost/30"></div>
                  <h2 className="text-3xl font-rajdhani font-bold uppercase tracking-[0.2em] text-cobble-ghost px-4">{cat}</h2>
                  <div className="h-px flex-grow bg-gradient-to-l from-transparent to-cobble-ghost/30"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {vips.filter(v => v.category === cat).map((plan) => (
                    <motion.div
                      key={plan.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="card-gamer group relative flex flex-col p-8 bg-gradient-to-br from-cobble-card to-cobble-dark"
                    >
                      <div className="mb-8 relative">
                        <div className="absolute -top-12 -right-4 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all pointer-events-none">
                          <img 
                            src={`https://play.pokemonshowdown.com/sprites/ani/${plan.pokemon}.gif`} 
                            alt="pk" 
                            className="w-20 h-20 object-contain"
                          />
                        </div>
                        <h3 className="text-2xl font-rajdhani font-bold mb-2 text-cobble-ghost uppercase">{plan.name}</h3>
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold text-white">R$ {plan.price}</span>
                        </div>
                      </div>

                      <ul className="space-y-4 mb-10 flex-grow">
                        {plan.benefits.map((benefit: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                            <Check className="w-5 h-5 text-cobble-ghost flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <button 
                        onClick={() => {
                          playRandomClick();
                          setSelectedPlan(plan);
                        }}
                        className="w-full py-4 bg-cobble-accent hover:bg-cobble-ghost rounded-xl font-bold text-white transition-all transform active:scale-95"
                      >
                        Adquirir Agora
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-cobble-card/50 rounded-3xl border border-dashed border-white/10">
            <p className="text-gray-500">Nenhum pacote disponível no momento.</p>
            <p className="text-xs text-gray-600 mt-2">O administrador deve cadastrar as categorias e pacotes no painel.</p>
          </div>
        )}

        <section className="mt-40">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-rajdhani font-bold mb-4 uppercase tracking-widest">Diferenciais da Loja</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: <Shield className="w-8 h-8" />, title: 'Estabilidade', desc: 'Investimento total em infraestrutura 24/7.' },
                { icon: <Zap className="w-8 h-8" />, title: 'Vantagens', desc: 'Comandos que facilitam sua jogabilidade.' },
                { icon: <Gift className="w-8 h-8" />, title: 'Exclusividade', desc: 'Itens que você só encontra aqui.' },
                { icon: <Crown className="w-8 h-8" />, title: 'Status', desc: 'Destaque-se com cores e tags únicas.' },
              ].map((item, i) => (
                <div key={i} className="card-gamer p-6 border-white/5 hover:border-cobble-ghost/20">
                  <div className="text-cobble-ghost flex justify-center mb-4">{item.icon}</div>
                  <h4 className="font-rajdhani font-bold text-lg mb-2 uppercase tracking-tighter">{item.title}</h4>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {selectedPlan && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-cobble-dark/95 backdrop-blur-md"
                onClick={() => setSelectedPlan(null)}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-cobble-card border border-white/10 rounded-3xl w-full max-w-md overflow-hidden relative z-10 shadow-2xl"
              >
                <div className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-rajdhani font-bold">Checkout Seguro</h2>
                    <button onClick={() => setSelectedPlan(null)} className="text-gray-500 hover:text-white transition-colors">
                      <Zap className="w-6 h-6 rotate-45" />
                    </button>
                  </div>

                  <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-400">Produto</span>
                      <span className="font-bold text-cobble-ghost">{selectedPlan.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold">
                      <span>Total</span>
                      <span>R$ {selectedPlan.price}</span>
                    </div>
                  </div>

                  <div className="space-y-6 text-center">
                    <div className="w-48 h-48 bg-white p-2 rounded-xl mx-auto mb-4">
                      <QrCode className="w-full h-full text-black" />
                    </div>
                    <div className="relative">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Chave Pix (E-mail)</p>
                      <div className="flex items-center gap-2">
                        <input 
                          type="text" 
                          readOnly 
                          value="neverctt@gmail.com" 
                          className="flex-grow bg-cobble-dark border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-gray-300 focus:outline-none"
                        />
                        <button 
                          onClick={copyPix}
                          className="p-3 bg-cobble-accent hover:bg-cobble-ghost text-white rounded-xl transition-colors"
                        >
                          {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                    <p className="text-[10px] text-yellow-200 leading-relaxed text-center">
                      <strong>Importante:</strong> Após pagar, envie o comprovante no Discord oficial. 
                      Nickname: <strong>{user?.username || 'Visitante'}</strong>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VIP;
