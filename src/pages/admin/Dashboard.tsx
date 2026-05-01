
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import type * as React from 'react';
import { 
  Users, Search, Filter, LogOut, ChevronRight, 
  CheckCircle, XCircle, Trash2, Edit2, Loader2, 
  RefreshCcw, User, UserPlus, Heart, HandIcon, Coins,
  Calendar, Phone, Mail, MessageSquare, Settings, X
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '@/src/lib/supabase';
import { dataService } from '@/src/services/dataService';
import { Inscricao } from '@/src/types';
import { cn } from '@/src/lib/utils';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [inscricoes, setInscricoes] = useState<Inscricao[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedInscricao, setSelectedInscricao] = useState<Inscricao | null>(null);
  const [editLoading, setEditLoading] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
  const [profileForm, setProfileForm] = useState({ email: '', password: '', confirmPassword: '' });

  useEffect(() => {
    checkAuth();
    fetchInscricoes();
  }, []);

  const checkAuth = async () => {
    const isDemoAuth = localStorage.getItem('adeja_demo_auth') === 'true';
    const demoEmail = localStorage.getItem('adeja_admin_email') || 'braulio@gmail.com';
    
    if (isSupabaseConfigured) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user && !isDemoAuth) {
        navigate('/admin');
      } else {
        setAdminUser(user || { email: demoEmail });
        setProfileForm(prev => ({ ...prev, email: user?.email || demoEmail }));
      }
    } else {
      if (!isDemoAuth) {
        navigate('/admin');
      } else {
        setAdminUser({ email: demoEmail });
        setProfileForm(prev => ({ ...prev, email: demoEmail }));
      }
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg({ type: '', text: '' });

    if (profileForm.password && profileForm.password !== profileForm.confirmPassword) {
      setProfileMsg({ type: 'error', text: 'As senhas não coincidem.' });
      return;
    }

    setLoading(true);
    try {
      if (isSupabaseConfigured && adminUser?.id) {
        const updates: any = { email: profileForm.email };
        if (profileForm.password) updates.password = profileForm.password;
        
        const { error } = await supabase.auth.updateUser(updates);
        if (error) throw error;
      } else {
        // Modo Demo: Salvar no localStorage
        localStorage.setItem('adeja_admin_email', profileForm.email);
        if (profileForm.password) {
          localStorage.setItem('adeja_admin_pass', profileForm.password);
        }
      }
      
      setProfileMsg({ type: 'success', text: 'Perfil atualizado com sucesso!' });
      setAdminUser((prev: any) => ({ ...prev, email: profileForm.email }));
      setTimeout(() => setShowProfile(false), 2000);
    } catch (err: any) {
      setProfileMsg({ type: 'error', text: err.message || 'Erro ao atualizar perfil.' });
    } finally {
      setLoading(false);
    }
  };

  const fetchInscricoes = async () => {
    setLoading(true);
    try {
      const data = await dataService.getInscricoes();
      setInscricoes(data);
    } catch (err: any) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('adeja_demo_auth');
    navigate('/admin');
  };

  const updateStatus = async (id: string, newStatus: string, response?: string) => {
    setEditLoading(true);
    try {
      const updates = { 
        status: newStatus as any,
        resposta_admin: response === undefined ? selectedInscricao?.resposta_admin : response
      };
      
      await dataService.updateInscricao(id, updates);
      
      // Update local state
      setInscricoes(prev => prev.map(item => 
        item.id === id ? { ...item, ...updates } : item
      ));
      
      if (selectedInscricao?.id === id) {
        setSelectedInscricao(prev => prev ? { ...prev, ...updates } : null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEditLoading(false);
    }
  };

  const deleteInscricao = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta inscrição?')) return;
    
    setEditLoading(true);
    try {
      await dataService.deleteInscricao(id);
      
      setInscricoes(prev => prev.filter(item => item.id !== id));
      setSelectedInscricao(null);
    } catch (err) {
      console.error(err);
    } finally {
      setEditLoading(false);
    }
  };

  const filteredInscricoes = inscricoes.filter(item => {
    const matchesFilter = filterType === 'all' || item.tipo === filterType;
    const matchesSearch = item.nome.toLowerCase().includes(search.toLowerCase()) || 
                          item.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aprovada': return 'text-green-700 bg-green-50 border-green-200 font-black';
      case 'rejeitada': return 'text-red-700 bg-red-50 border-red-200 font-black';
      default: return 'text-amber-700 bg-amber-50 border-amber-200 font-black';
    }
  };

  const getTypeIcon = (tipo: string) => {
    switch (tipo) {
      case 'Beneficiária': return <UserPlus size={22} strokeWidth={3} className="text-pink-600" />;
      case 'Voluntário': return <HandIcon size={22} strokeWidth={3} className="text-blue-600" />;
      case 'Apoiador': return <Heart size={22} strokeWidth={3} className="text-red-600" />;
      case 'Investidor': return <Coins size={22} strokeWidth={3} className="text-amber-600" />;
      default: return <Users size={22} strokeWidth={3} className="text-slate-800" />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col hidden md:flex">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 bg-orange-gradient rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-white font-bold">MH</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-gray-900 leading-none">Menina Hoje</span>
              <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold font-sans">Admin Panel</span>
            </div>
          </div>

          <div className="space-y-1">
            <button 
              onClick={() => {setFilterType('all'); setSelectedInscricao(null);}}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                filterType === 'all' ? "bg-orange-50 text-brand-orange" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Users size={18} />
              <span>Todas as Inscrições</span>
            </button>
            <div className="pt-4 pb-2 px-4">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Filtrar por Tipo</span>
            </div>
            {['Beneficiária', 'Voluntário', 'Apoiador', 'Investidor'].map(type => (
              <button 
                key={type}
                onClick={() => setFilterType(type)}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all capitalize",
                  filterType === type ? "bg-orange-50 text-brand-orange" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                {getTypeIcon(type)}
                <span>{type}s</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto p-6 space-y-3 border-t border-gray-100">
          <button 
            onClick={() => setShowProfile(true)}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-slate-50 text-slate-900 rounded-xl text-sm font-black hover:bg-slate-100 transition-all border border-slate-200"
          >
            <Settings size={20} strokeWidth={3} />
            <span>Meu Perfil</span>
          </button>
          
          <div className="flex items-center space-x-3 p-3 rounded-2xl bg-slate-100 border border-slate-200">
            <div className="w-10 h-10 bg-brand-orange-light rounded-full flex items-center justify-center text-white shadow-sm">
              <User size={22} strokeWidth={3} />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-black text-slate-900 truncate">{adminUser?.email}</span>
              <span className="text-[10px] text-slate-600 uppercase font-bold tracking-tight">Administrador</span>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 border-2 border-red-100 text-red-600 rounded-xl text-sm font-black hover:bg-red-600 hover:text-white transition-all shadow-sm"
          >
            <LogOut size={20} strokeWidth={3} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center space-x-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar por nome ou e-mail..." 
                className="w-full pl-12 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/20"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowProfile(true)}
              className="p-2 text-slate-900 hover:text-brand-orange transition-colors"
            >
              <Settings size={22} strokeWidth={3} />
            </button>
             <button onClick={handleLogout} className="p-2 text-red-600"><LogOut size={22} strokeWidth={3} /></button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* List Wrapper */}
          <div className={cn(
            "flex-1 overflow-y-auto p-8",
            selectedInscricao ? "hidden lg:block lg:flex-initial lg:w-[400px] xl:w-[500px]" : "w-full"
          )}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Inscrições <span className="text-gray-400 font-medium text-lg ml-2">({filteredInscricoes.length})</span>
              </h2>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p className="font-medium">Carregando inscrições...</p>
              </div>
            ) : filteredInscricoes.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400 bg-white rounded-3xl border border-dashed border-gray-200">
                <Users className="mb-4 opacity-20" size={48} />
                <p className="font-medium">Nenhuma inscrição encontrada.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredInscricoes.map(inscricao => (
                  <button
                    key={inscricao.id}
                    onClick={() => setSelectedInscricao(inscricao)}
                    className={cn(
                      "group p-6 rounded-3xl border text-left transition-all relative overflow-hidden",
                      selectedInscricao?.id === inscricao.id 
                        ? "bg-white border-brand-orange shadow-xl shadow-orange-500/10 ring-1 ring-brand-orange" 
                        : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-lg"
                    )}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 bg-gray-50 rounded-xl group-hover:bg-orange-50 transition-colors">
                        {getTypeIcon(inscricao.tipo)}
                      </div>
                      <div className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                        getStatusColor(inscricao.status)
                      )}>
                        {inscricao.status}
                      </div>
                    </div>
                    
                    <h4 className="font-black text-slate-900 text-lg mb-1 truncate leading-tight">{inscricao.nome}</h4>
                    <p className="text-sm text-slate-700 font-bold truncate mb-2">{inscricao.email}</p>
                    <div className="flex items-center text-[11px] text-slate-500 uppercase font-black tracking-widest bg-slate-50 px-2 py-1 rounded-lg w-fit">
                      <Calendar size={12} className="mr-1.5" />
                      {new Date(inscricao.created_at).toLocaleDateString('pt-BR', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detail Pane */}
          <div className={cn(
            "flex-1 bg-white border-l border-gray-50 overflow-y-auto",
            !selectedInscricao ? "hidden bg-gray-50/30 lg:flex items-center justify-center text-gray-400 p-20" : "block"
          )}>
            {!selectedInscricao ? (
              <div className="text-center max-w-xs">
                <div className="w-20 h-20 bg-gray-100 rounded-[30px] flex items-center justify-center mb-6 mx-auto">
                  <Users size={32} className="opacity-20" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Selecione uma inscrição</h3>
                <p className="text-sm">Escolha uma inscrição na lista à esquerda para ver os detalhes completos e gerenciar o status.</p>
              </div>
            ) : (
              <div className="p-8 lg:p-12 animate-fade-in relative">
                {/* Mobile back button */}
                <button 
                  onClick={() => setSelectedInscricao(null)}
                  className="lg:hidden flex items-center space-x-2 text-gray-400 mb-8"
                >
                  <ArrowBackIcon /> <span>Voltar para a lista</span>
                </button>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-orange-gradient rounded-[30px] flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-orange-500/20">
                      {selectedInscricao.nome.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedInscricao.nome}</h2>
                      <div className="flex items-center space-x-3">
                         <div className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border flex items-center space-x-1.5",
                          getStatusColor(selectedInscricao.status)
                        )}>
                          <span className={cn("w-1.5 h-1.5 rounded-full bg-current")}></span>
                          <span>{selectedInscricao.status}</span>
                        </div>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center space-x-1.5 text-gray-500 font-medium text-sm">
                          {getTypeIcon(selectedInscricao.tipo)}
                          <span>{selectedInscricao.tipo}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => deleteInscricao(selectedInscricao.id)}
                      className="p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                      title="Eliminar inscrição"
                    >
                      <Trash2 size={24} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="p-8 rounded-[32px] bg-white border-4 border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-3 text-slate-400 mb-4">
                      <Mail size={18} strokeWidth={3} className="text-brand-orange" />
                      <span className="text-xs font-black uppercase tracking-[0.2em]">E-mail</span>
                    </div>
                    <p className="text-slate-900 font-black text-xl break-all">{selectedInscricao.email}</p>
                  </div>
                  <div className="p-8 rounded-[32px] bg-white border-4 border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-3 text-slate-400 mb-4">
                      <Phone size={18} strokeWidth={3} className="text-brand-orange" />
                      <span className="text-xs font-black uppercase tracking-[0.2em]">Telefone</span>
                    </div>
                    <p className="text-slate-900 font-black text-xl">{selectedInscricao.telefone}</p>
                  </div>
                  <div className="p-8 rounded-[32px] bg-white border-4 border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-3 text-slate-400 mb-4">
                      <Calendar size={18} strokeWidth={3} className="text-brand-orange" />
                      <span className="text-xs font-black uppercase tracking-[0.2em]">Idade</span>
                    </div>
                    <p className="text-slate-900 font-black text-xl">{selectedInscricao.idade} anos</p>
                  </div>
                   <div className="p-8 rounded-[32px] bg-white border-4 border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-3 text-slate-400 mb-4">
                      <Calendar size={18} strokeWidth={3} className="text-brand-orange" />
                      <span className="text-xs font-black uppercase tracking-[0.2em]">Inscrição</span>
                    </div>
                    <p className="text-slate-900 font-black text-xl">
                       {new Date(selectedInscricao.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>

                {selectedInscricao.mensagem && (
                   <div className="mb-12">
                    <div className="flex items-center space-x-3 text-gray-400 mb-4">
                      <MessageSquare size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">Mensagem do Candidato</span>
                    </div>
                    <div className="p-8 rounded-[32px] bg-slate-900 text-white font-medium leading-relaxed text-lg relative border-l-8 border-brand-orange shadow-lg">
                      <div className="absolute top-2 left-4 text-brand-orange opacity-40 text-6xl font-serif">"</div>
                      <p className="relative z-10 pl-6">{selectedInscricao.mensagem}</p>
                    </div>
                  </div>
                )}

                <div className="mb-12 pt-12 border-t border-gray-100">
                  <div className="flex items-center space-x-3 text-slate-900 mb-6 font-black uppercase tracking-[0.2em] text-xs">
                    <Edit2 size={18} strokeWidth={3} className="text-brand-orange" />
                    <span>Ações e Resposta Admin</span>
                  </div>
                  
                  <div className="space-y-8">
                    <div>
                      <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-4 ml-1">Observações ou Resposta Interna</label>
                      <textarea 
                        className="w-full p-8 bg-slate-50 border-4 border-slate-100 rounded-[32px] focus:outline-none focus:ring-4 focus:ring-brand-orange/10 font-bold text-slate-900 text-lg"
                        placeholder="Escreva uma resposta ou nota sobre este candidato..."
                        defaultValue={selectedInscricao.resposta_admin || ''}
                        onBlur={(e) => updateStatus(selectedInscricao.id, selectedInscricao.status, e.target.value)}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                      <button 
                        disabled={editLoading || selectedInscricao.status === 'aprovada'}
                        onClick={() => updateStatus(selectedInscricao.id, 'aprovada')}
                        className={cn(
                          "flex items-center justify-center space-x-2 px-8 py-5 rounded-2xl font-black text-lg transition-all shadow-md",
                          selectedInscricao.status === 'aprovada' 
                            ? "bg-green-600 text-white cursor-default shadow-inner" 
                            : "bg-white border-4 border-green-600 text-green-700 hover:bg-green-600 hover:text-white"
                        )}
                      >
                        <CheckCircle size={24} />
                        <span>{selectedInscricao.status === 'aprovada' ? 'Inscrição Aprovada' : 'Aprovar Inscrição'}</span>
                      </button>
                      
                      <button 
                         disabled={editLoading || selectedInscricao.status === 'rejeitada'}
                         onClick={() => updateStatus(selectedInscricao.id, 'rejeitada')}
                         className={cn(
                          "flex items-center justify-center space-x-2 px-8 py-5 rounded-2xl font-black text-lg transition-all shadow-md",
                          selectedInscricao.status === 'rejeitada' 
                            ? "bg-red-600 text-white cursor-default shadow-inner" 
                            : "bg-white border-4 border-red-600 text-red-700 hover:bg-red-600 hover:text-white"
                        )}
                      >
                        <XCircle size={24} />
                        <span>{selectedInscricao.status === 'rejeitada' ? 'Inscrição Rejeitada' : 'Rejeitar Inscrição'}</span>
                      </button>

                      {selectedInscricao.status !== 'pendente' && (
                         <button 
                          disabled={editLoading}
                          onClick={() => updateStatus(selectedInscricao.id, 'pendente')}
                          className="md:col-span-2 flex items-center justify-center space-x-2 px-8 py-5 bg-slate-100 text-slate-800 border-2 border-slate-300 rounded-2xl font-bold hover:bg-slate-200 transition-all shadow-sm"
                        >
                          <RefreshCcw size={20} />
                          <span>Voltar para Pendente</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProfile(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-slate-50">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-orange-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Settings className="text-white" size={24} strokeWidth={3} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900">Meu Perfil</h2>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Configurações de Acesso</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowProfile(false)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-900"
                >
                  <X size={24} strokeWidth={3} />
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="p-8 space-y-6">
                {profileMsg.text && (
                  <div className={cn(
                    "p-4 rounded-2xl text-sm font-bold border",
                    profileMsg.type === 'error' ? "bg-red-50 border-red-100 text-red-600" : "bg-green-50 border-green-100 text-green-600"
                  )}>
                    {profileMsg.text}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">E-mail de Acesso</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="email" 
                        required
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-orange focus:outline-none font-bold text-slate-900"
                        value={profileForm.email}
                        onChange={e => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Alterar Senha (Opcional)</p>
                    <div className="space-y-4">
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="password" 
                          placeholder="Nova senha"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-orange focus:outline-none font-bold text-slate-900"
                          value={profileForm.password}
                          onChange={e => setProfileForm(prev => ({ ...prev, password: e.target.value }))}
                        />
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="password" 
                          placeholder="Confirmar nova senha"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-brand-orange focus:outline-none font-bold text-slate-900"
                          value={profileForm.confirmPassword}
                          onChange={e => setProfileForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-5 orange-gradient text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin mx-auto" size={24} /> : "Salvar Alterações"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ArrowBackIcon() {
  return <ChevronRight className="rotate-180" size={18} />;
}
