
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bug, Lightbulb, HelpCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { playSelectSound } from '../utils/sounds';
import { supabase } from '../lib/supabase';

const Feedback: React.FC = () => {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState('Bug');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playSelectSound();
    
    const feedbackData = {
      username: user?.username || 'Visitante',
      type: type,
      message: `${subject}: ${message}`,
      status: 'Pending'
    };

    // Tenta Supabase
    try {
      await supabase.from('feedbacks').insert([feedbackData]);
    } catch (err) {
      console.error(err);
    }

    // Fallback LocalStorage
    const existing = JSON.parse(localStorage.getItem('cg_feedbacks') || '[]');
    localStorage.setItem('cg_feedbacks', JSON.stringify([...existing, { ...feedbackData, id: Date.now().toString(), date: new Date().toLocaleDateString() }]));
    
    setSubmitted(true);
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-rajdhani font-bold mb-4 uppercase tracking-tight">FEEDBACK & SUPORTE</h1>
          <p className="text-gray-400">Sua opinião é fundamental para evoluirmos o Cobbleghost. Reporte bugs ou sugira melhorias.</p>
        </header>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card-gamer p-12 text-center"
          >
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-rajdhani font-bold mb-4">Feedback Enviado!</h2>
            <p className="text-gray-400 mb-8">Obrigado por contribuir. Nossa equipe analisará sua mensagem em breve.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="btn-primary"
            >
              Enviar Outro
            </button>
          </motion.div>
        ) : (
          <div className="card-gamer p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'Bug', icon: <Bug className="w-5 h-5" />, label: 'Bug / Erro' },
                  { id: 'Sugestão', icon: <Lightbulb className="w-5 h-5" />, label: 'Sugestão' },
                  { id: 'Outro', icon: <HelpCircle className="w-5 h-5" />, label: 'Outro' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    className={`flex items-center justify-center gap-3 p-4 rounded-xl border transition-all ${
                      type === t.id 
                        ? 'bg-cobble-ghost/10 border-cobble-ghost text-cobble-ghost' 
                        : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'
                    }`}
                  >
                    {t.icon}
                    <span className="font-bold text-sm">{t.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Assunto</label>
                  <input 
                    type="text" 
                    placeholder="Resuma o motivo do seu contato"
                    className="w-full px-4 py-3 bg-cobble-dark border border-white/5 rounded-xl focus:outline-none focus:border-cobble-ghost transition-colors"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Mensagem Detalhada</label>
                  <textarea 
                    rows={6}
                    placeholder="Explique detalhadamente o que aconteceu ou qual sua ideia..."
                    className="w-full px-4 py-3 bg-cobble-dark border border-white/5 rounded-xl focus:outline-none focus:border-cobble-ghost transition-colors resize-none"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-cobble-ghost flex-shrink-0" />
                <p className="text-xs text-gray-400 leading-relaxed">
                  Você está enviando este feedback como <strong>{user?.username || 'Visitante'}</strong>. 
                  Sua identidade e logs básicos do servidor serão vinculados a este ticket para facilitar a resolução.
                </p>
              </div>

              <button type="submit" className="w-full btn-primary py-4 flex items-center justify-center gap-2 group">
                <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                Enviar Feedback
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedback;
