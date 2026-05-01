import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Inscricao } from '../types';

const LOCAL_STORAGE_KEY = 'adeja_inscricoes';

// Mock de dados iniciais para o dashboard parecer populado no primeiro uso (opcional)
const MOCK_DATA: Inscricao[] = [];

export const dataService = {
  async getInscricoes(): Promise<Inscricao[]> {
    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('inscricoes')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error) return data || [];
        console.error('Supabase error, falling back to LocalStorage:', error);
      } catch (e) {
        console.error('Fetch failed, falling back to LocalStorage:', e);
      }
    }

    // Fallback para LocalStorage
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : MOCK_DATA;
  },

  async addInscricao(inscricao: Omit<Inscricao, 'id' | 'created_at' | 'status' | 'resposta_admin'>): Promise<void> {
    const newInscricao: Inscricao = {
      ...inscricao,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      status: 'pendente',
      resposta_admin: ''
    };

    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase.from('inscricoes').insert([newInscricao]);
        if (!error) return;
        console.error('Supabase insert error, saving to LocalStorage:', error);
      } catch (e) {
        console.error('Insert failed, saving to LocalStorage:', e);
      }
    }

    // Fallback para LocalStorage
    const current = await this.getInscricoes();
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([newInscricao, ...current]));
  },

  async updateInscricao(id: string, updates: Partial<Inscricao>): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase
          .from('inscricoes')
          .update(updates)
          .eq('id', id);
        
        if (!error) return;
      } catch (e) {
        console.error('Update failed:', e);
      }
    }

    // LocalStorage update
    const current = await this.getInscricoes();
    const updated = current.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  },

  async deleteInscricao(id: string): Promise<void> {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase
          .from('inscricoes')
          .delete()
          .eq('id', id);
        
        if (!error) return;
      } catch (e) {
        console.error('Delete failed:', e);
      }
    }

    // LocalStorage delete
    const current = await this.getInscricoes();
    const filtered = current.filter(item => item.id !== id);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  }
};
