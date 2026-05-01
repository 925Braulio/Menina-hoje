
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, Loader2, AlertTriangle } from 'lucide-react';
import { isSupabaseConfigured } from '@/src/lib/supabase';
import { dataService } from '@/src/services/dataService';
import { cn } from '@/src/lib/utils';
import type * as React from 'react';

export default function RegisterForm() {
  const location = useLocation();
  const initialType = location.state?.type || '';

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    nome: '',
    idade: '',
    email: '',
    telefone: '',
    tipo: initialType,
    mensagem: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await dataService.addInscricao({
        nome: form.nome,
        idade: parseInt(form.idade) || 0,
        email: form.email,
        telefone: form.telefone,
        tipo: form.tipo as any,
        mensagem: form.mensagem
      });

      setSuccess(true);
      window.scrollTo(0, 0);
    } catch (err: any) {
      console.error('Registration error:', err);
      setError('Ocorreu um erro ao enviar sua inscrição. Os dados foram salvos localmente se possível.');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = "w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all";
  const labelClasses = "block text-sm font-semibold text-gray-700 mb-2 ml-1";

  if (success) {
    return (
      <div className="py-24 max-w-2xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] shadow-xl text-center flex flex-col items-center"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">Inscrição Enviada!</h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Obrigado por querer fazer parte do projeto <strong>Menina Hoje, Líder Amanhã</strong>. 
            Nossa equipe analisará sua inscrição e entrará em contato em breve.
          </p>
          <Link 
            to="/" 
            className="px-8 py-4 bg-orange-gradient text-white rounded-full font-bold hover:shadow-lg transition-all"
          >
            Voltar para o Início
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-24 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl font-bold mb-8 text-gray-900">
              Faça sua <br />
              <span className="text-brand-orange">Inscrição</span>
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed mb-12">
              Preencha o formulário e nossa equipe da ADEJA entrará em contato com você o mais breve possível. Cada passo conta para um futuro melhor.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Processo Simples</h4>
                  <p className="text-gray-500">Inscrição gratuita e rápida para todas as categorias.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-brand-orange shrink-0">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Segurança de Dados</h4>
                  <p className="text-gray-500">Seus dados serão utilizados exclusivamente para o gerenciamento do projeto.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-gray-200/50 border border-gray-100">
            {error && (
              <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>Nome Completo *</label>
                  <input 
                    required
                    type="text" 
                    className={inputClasses} 
                    placeholder="Seu nome"
                    value={form.nome}
                    onChange={e => setForm({...form, nome: e.target.value})}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Idade *</label>
                  <input 
                    required
                    type="number" 
                    className={inputClasses} 
                    placeholder="Sua idade"
                    value={form.idade}
                    onChange={e => setForm({...form, idade: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClasses}>E-mail *</label>
                  <input 
                    required
                    type="email" 
                    className={inputClasses} 
                    placeholder="email@exemplo.com"
                    value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className={labelClasses}>Telefone *</label>
                  <input 
                    required
                    type="tel" 
                    className={inputClasses} 
                    placeholder="+244 9..."
                    value={form.telefone}
                    onChange={e => setForm({...form, telefone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className={labelClasses}>Tipo de Participação *</label>
                <select 
                  required
                  className={inputClasses}
                  value={form.tipo}
                  onChange={e => setForm({...form, tipo: e.target.value})}
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Beneficiária">Beneficiária</option>
                  <option value="Voluntário">Voluntário</option>
                  <option value="Apoiador">Apoiador</option>
                  <option value="Investidor">Investidor</option>
                </select>
              </div>

              <div>
                <label className={labelClasses}>Mensagem (Opcional)</label>
                <textarea 
                  className={inputClasses} 
                  rows={4}
                  placeholder="Como você gostaria de colaborar?"
                  value={form.mensagem}
                  onChange={e => setForm({...form, mensagem: e.target.value})}
                />
              </div>

              <button 
                disabled={loading}
                type="submit" 
                className="w-full py-5 orange-gradient text-white rounded-[24px] font-black text-xl flex items-center justify-center space-x-3 hover:shadow-2xl hover:shadow-orange-500/50 transition-all active:scale-[0.98] disabled:opacity-50 disabled:scale-100 shadow-lg"
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <>
                    <span>Enviar Inscrição</span>
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
