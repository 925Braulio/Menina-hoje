
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, Mail, Loader2, ArrowLeft, AlertTriangle } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/src/lib/supabase';
import type * as React from 'react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setLoading(true);
    setError(null);

    const storedEmail = localStorage.getItem('adeja_admin_email') || 'braulio@gmail.com';
    const storedPass = localStorage.getItem('adeja_admin_pass') || '1234567';
    const isMasterUser = email === storedEmail && password === storedPass;

    if (!isSupabaseConfigured) {
      if (isMasterUser) {
        // Simular login bem sucedido no localStorage para a sessão atual
        localStorage.setItem('adeja_demo_auth', 'true');
        navigate('/admin/dashboard');
        return;
      } else {
        setError('Credenciais inválidas para o modo de demonstração.');
        setLoading(false);
        return;
      }
    }

    try {
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (loginError) {
        // Tentar fallback para usuário mestre se o Supabase falhar mas for o usuário correto
        if (isMasterUser) {
           localStorage.setItem('adeja_demo_auth', 'true');
           navigate('/admin/dashboard');
           return;
        }
        throw loginError;
      }
      
      navigate('/admin/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      
      if (err.message === 'Failed to fetch' || err.status === 0) {
        setError('Erro de conexão: Não foi possível alcançar o servidor do Supabase. Verifique se a URL em VITE_SUPABASE_URL está correta e se o projeto não está pausado.');
      } else if (err.status === 400 || err.message?.includes('invalid claim')) {
        setError('Credenciais inválidas. Verifique seu e-mail e senha.');
      } else {
        setError(err.message || 'Ocorreu um erro inesperado ao tentar fazer login.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center space-x-2 text-gray-500 hover:text-brand-orange transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="font-medium">Voltar para o site</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="inline-flex w-20 h-20 bg-orange-gradient rounded-3xl items-center justify-center text-white mb-6 shadow-xl shadow-orange-500/20">
            <Lock size={40} />
          </div>
          <h1 className="text-3xl font-display font-bold text-gray-900">Acesso Administrativo</h1>
          <p className="text-gray-500 mt-2">Área restrita para gestores do projeto ADEJA</p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[32px] shadow-xl shadow-gray-200/50 border border-gray-100">
          {!isSupabaseConfigured && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-700 rounded-2xl text-sm flex items-start space-x-3">
              <AlertTriangle className="shrink-0 mt-0.5" size={18} />
              <div>
                <p className="font-bold mb-1">Atenção: Supabase não configurado</p>
                <p className="text-xs opacity-80">As chaves da API ainda são os valores de exemplo. Siga as instruções no arquivo SUPABASE_SETUP.md para conectar seu banco de dados.</p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  required
                  type="email" 
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                  placeholder="admin@exemplo.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  required
                  type="password" 
                  className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              disabled={loading}
              type="submit" 
              className="w-full py-4 orange-gradient text-white rounded-[20px] font-black text-xl flex items-center justify-center space-x-3 hover:shadow-2xl hover:shadow-orange-500/40 transition-all active:scale-[0.98] disabled:opacity-50 shadow-lg"
            >
              {loading ? <Loader2 className="animate-spin" /> : <span>Entrar no Painel</span>}
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400">
              Esqueceu a senha? Entre em contato com o suporte técnico.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
