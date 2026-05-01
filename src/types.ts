
export interface Inscricao {
  id: string;
  nome: string;
  idade: number;
  email: string;
  telefone: string;
  tipo: 'Beneficiária' | 'Apoiador' | 'Voluntário' | 'Investidor';
  mensagem?: string;
  status: 'pendente' | 'aprovada' | 'rejeitada';
  resposta_admin?: string;
  created_at: string;
}

export type TipoParticipacao = Inscricao['tipo'];
