
import { createClient } from '@supabase/supabase-js';

// No Vite, as variáveis VITE_ são expostas automaticamente via import.meta.env
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY;

const isConfigured = Boolean(supabaseUrl && supabaseUrl !== 'https://your-project-ref.supabase.co' && supabaseAnonKey && supabaseAnonKey !== 'your-anon-key');

if (!isConfigured) {
  console.warn('Supabase: Credenciais não configuradas ou usando placeholders. Verifique o arquivo .env ou o painel de Secrets.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export const isSupabaseConfigured = isConfigured;
