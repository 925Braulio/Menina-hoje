# Guia de Configuração do Supabase

Siga os passos abaixo para configurar o backend do projeto **Menina Hoje, Líder Amanhã**.

## 1. Criar o Projeto
Acesse [supabase.com](https://supabase.com), crie uma conta e um novo projeto.

## 2. Configurar o Banco de Dados
No painel do Supabase, vá em **SQL Editor** e execute o script abaixo para criar a tabela e configurar as permissões:

```sql
-- Criar a tabela de inscrições
CREATE TABLE inscricoes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nome TEXT NOT NULL,
  idade INTEGER,
  email TEXT NOT NULL,
  telefone TEXT NOT NULL,
  tipo TEXT NOT NULL,
  mensagem TEXT,
  status TEXT DEFAULT 'pendente',
  resposta_admin TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE inscricoes ENABLE ROW LEVEL SECURITY;

-- Política: Permitir inserção pública (qualquer pessoa pode se inscrever)
CREATE POLICY "Permitir inserções públicas" 
ON inscricoes FOR INSERT 
TO public 
WITH CHECK (true);

-- Política: Apenas usuários autenticados (admin) podem ver, editar ou deletar
CREATE POLICY "Permitir gestão para admins" 
ON inscricoes FOR ALL 
TO authenticated 
USING (true)
WITH CHECK (true);
```

## 3. Configurar Autenticação
1. Vá em **Authentication** -> **Providers**.
2. Certifique-se de que o provedor **Email/Password** está ativado.
3. Desative a opção "Confirm email" se desejar testes mais rápidos (não recomendado para produção real).
4. Vá em **Users** e clique em **Add User** -> **Create new user**.
   - Email: `braulio@gmail.com`
   - Senha: `1234567` (ou a senha de sua preferência)

## 4. Conectar o Frontend
Vá em **Project Settings** -> **API** e copie o **Project URL** e a **API Key (anon/public)**.
Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`) e preencha:

```env
VITE_SUPABASE_URL=SUA_URL_AQUI
VITE_SUPABASE_ANON_KEY=SUA_KEY_AQUI
```

## 5. Pronto!
O sistema está pronto para uso. O formulário de inscrição salvará os dados diretamente no Supabase, e o painel administrativo permitirá a gestão completa após o login.
