
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ghost, Lock, User as UserIcon, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { playSelectSound } from '../utils/sounds';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Novo Login Admin
    if (username === 'cleitonpericlesgulosoresenha5151' && password === 'periclescleitongulosoguilsafado214214214') {
      playSelectSound();
      login('Admin Cobbleghost', 'admin');
      navigate('/admin');
    } else if (username && password) {
      playSelectSound();
      login(username, 'player');
      navigate('/');
    } else {
      setError('Por favor, preencha todos os campos.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="card-gamer p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Ghost className="w-24 h-24 text-cobble-ghost" />
          </div>
          
          <div className="text-center mb-10 relative z-10">
            <div className="w-16 h-16 bg-cobble-ghost/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-cobble-ghost/20">
              <Lock className="w-8 h-8 text-cobble-ghost" />
            </div>
            <h1 className="text-3xl font-rajdhani font-bold mb-2 uppercase tracking-tight">Portal do Treinador</h1>
            <p className="text-gray-500 text-sm">Entre na sua conta para gerenciar seu progresso.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Usuário</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Seu nome de usuário"
                  className="w-full pl-12 pr-4 py-3 bg-cobble-dark border border-white/5 rounded-xl focus:outline-none focus:border-cobble-ghost transition-colors"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-5 h-5" />
                <input
                  type="password"
                  placeholder="Sua senha secreta"
                  className="w-full pl-12 pr-4 py-3 bg-cobble-dark border border-white/5 rounded-xl focus:outline-none focus:border-cobble-ghost transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-xs">
                <ShieldAlert className="w-4 h-4" />
                {error}
              </div>
            )}

            <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center gap-2 group">
              Acessar Conta
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="pt-4 text-center">
              <p className="text-gray-500 text-xs">Não tem uma conta? <span className="text-cobble-ghost cursor-pointer hover:underline">Cadastre-se no Minecraft</span></p>
            </div>
          </form>
          
          <div className="mt-8 pt-8 border-t border-white/5">
            <div className="flex items-center gap-2 text-[10px] text-gray-600 font-bold uppercase tracking-tighter">
              <ShieldAlert className="w-3 h-3" />
              <span>Acesso restrito para administradores com credenciais oficiais.</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
